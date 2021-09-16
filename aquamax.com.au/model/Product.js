'use strict'

const fs = require('fs')
const redis = require('redis')
const ContentfulCms = require('../lib/ContentfulCms')

class Product {
  constructor() {
    this.cache = redis.createClient()
    this.contentful = new ContentfulCms()
    this.tree = {}

    this.load_category_tree = this.load_category_tree.bind(this)
    this.get_solar_categories = this.get_solar_categories.bind(this)
    this.get_solar_category = this.get_solar_category.bind(this)
    this.get_solar_list = this.get_solar_list.bind(this)
    this.get_solar_filtered = this.get_solar_filtered.bind(this)
    // this.get_solar_category_tree_by_id = this.get_solar_category_tree_by_id.bind(this)
    this.solar_augment = this.solar_augment.bind(this)


  }


  get_simple_product_tree() {
    let markets = [
      this.get_market('residential'),
      this.get_market('commercial')
    ], tree = []

    markets.forEach((market, i) => {
      tree.push({})

      market.categories.forEach((category, j) => {
        tree[i][category.id] = '- ' + category.title

        if(category.sub_categories.length > 2) {
          category.sub_categories.forEach(sub_category => {
            tree[i][sub_category.id] = sub_category.title
          })
        }
      })
    })

    return tree
  }

  get_sub_category(market_slug, category_slug, sub_category_slug) {
    let sub_categories = this.get_category(market_slug, category_slug).sub_categories

    for(let i = 0; i < sub_categories.length; i++) {
      if(sub_categories[i].slug === sub_category_slug) {
        return sub_categories[i]
      }
    }
  }

  get_sub_category_tree_by_id(id) {
    for(let i in this.tree) {
      for(let j = 0; j < this.tree[i].categories.length; j++) {
        for(let k = 0; k < this.tree[i].categories[j].sub_categories.length; k++) {
          let sub_category = this.tree[i].categories[j].sub_categories[k]

          if(sub_category.id === id) {
            let market = this.tree[i]
            let category = this.tree[i].categories[j]

            sub_category.market_slug = market.slug
            sub_category.category_slug = category.slug

            return sub_category
          }
        }
      }
    }
  }

  get_category(market_slug, category_slug, category_id) {
    if(typeof market_slug === 'undefined') {
      return null
    }

    if(typeof category_slug === 'undefined') {
      category_slug = ''
    }

    if(typeof category_id === 'undefined') {
      category_id = ''
    }

    let categories = this.get_market(market_slug).categories

    for(let i = 0; i < categories.length; i++) {
      if(categories[i].slug === category_slug || categories[i].id === category_id) {
        return categories[i]
      }
    }
  }

  get_market(market_slug) {
    return this.tree[market_slug]
  }

  augment(product, url_params) {
    try {
      if(!url_params) {
        let sub_category_tree = this.get_sub_category_tree_by_id(product.sub_category.id)

        if(!sub_category_tree) {
          console.log('ERROR product.id', product.id)
          let error_message = `Product::augment: sub_category_tree not found for sub_category id ${product.sub_category.id}`

          throw new Error(error_message)
        }

        url_params = {
          market: sub_category_tree.market_slug,
          category: sub_category_tree.category_slug,
          sub_category: product.sub_category.slug
        }
      }

      product.slug = product.title.toLowerCase().replace(/[^\w ]/g, '').replace('  ', ' ').replace(/ /g, '-') + '-' + product.id
      product.path = `/products/${url_params.market}/${url_params.category}/${product.sub_category.slug}/${product.slug}`
      product.sub_category = this.get_sub_category(url_params.market, url_params.category, url_params.sub_category)
      product.category = this.get_category(url_params.market, url_params.category)

      return product
    } catch (e) {
      return;
        console.log(e);   // caught
    }
  }

  /*
   * get products by title and model match search
   */
  search(term) {
    let results = [], ids = {},
      by_title = this.get_filtered([{ field: 'title', operator: 'match', value: term }]),
      by_model = this.get_filtered([{ field: 'model', operator: 'match', value: term }]),
      by_similar_model = this.get_filtered([{ field: 'similar_model', operator: 'match', value: term }])

    return Promise.all([by_title, by_model, by_similar_model]).then(results => {
      let products_search = [],
      products = []

      if(results[0].length > 0) {
        products_search = products.concat(results[0])
      }

      if(results[1].length > 0) {
        products_search = products.concat(results[1])
      }

      if(results[2].length > 0) {
        products_search = products.concat(results[2])
      }

      products_search.forEach(product => {

        var product_exist = false;

        if(products){
          products.forEach(function (product_search) {
            if(product.model == product_search.model) {
              product_exist = true;
            }
          });
        }

        products.push(product)

        if(product_exist == false) {
          if(!ids[product.id]) {
            ids[product.id] = true
            results.push({ title: product.title, model: product.model, path: product.path })
          }
        }

      })

      return products
    })
  }

  /*
   * get products filtered by values that are not done via Contentful
   *
   * filters is an array of objects, in the form of
   * [
   *  { field: 'number_of_people', value: '2 - 4' }
   * ]
   */
  get_site_filtered(products, site_filters) {
    let filtered_products = products

    site_filters.forEach(filter => {
      filtered_products = filters[filter.field](filter.value, filtered_products)
    })

    return filtered_products
  }

  /*
   * get products filtered by various fields
   *
   * filters is an array of objects, in the form of
   * [
   *  { field: 'title',          operator: 'match', value: 'gas' }
   *  { field: 'warranty_years', operator: 'in',    value: '5'   }
   * ]
   */
  get_filtered(contentful_filters, site_filters, url_params) {
    let query = {},
      cache_key = ''


    contentful_filters.forEach(filter => {
      query[`fields.${filter.field}[${filter.operator}]`] = filter.value
      cache_key += `${filter.field}|${filter.value}`
    })

    console.log(query);
    console.log(cache_key);

    return new Promise((resolve, reject) => {
      this.cache.get(cache_key, (err, value) => {
        if(err) {
          return reject(err)
        }

        if(value) {
          return resolve(JSON.parse(value))
        }

        this.contentful.get('aquamax_product', query)
          .then(products => {
            if(typeof site_filters !== 'undefined') {
              products = this.get_site_filtered(products, site_filters)
            }

            products.forEach(product => product = this.solar_augment(product, url_params))

            this.cache.set(cache_key, JSON.stringify(products))

            return resolve(products)
          })
          .catch(reject)
      })
    })
  }

  /////

  get_list_by_models(models) {
    let cache_key = `contentful.products.models(${models.join(',')})`

    return this.contentful.get('product', {'fields.model[in]': models.join(',')})
      .then(products => {
        products = products.map(product => this.augment(product, null))

        this.cache.set(cache_key, JSON.stringify(products))

        return products
      })
  }

  get_list_by_ids(ids) {
    let cache_key = `contentful.products.models(${ids.join(',')})`

    return this.contentful.get('product', {'sys.id[in]': ids.join(',')})
      .then(products => {
        products = products.map(product => this.augment(product, null))

        this.cache.set(cache_key, JSON.stringify(products))

        return products
      })
  }

  ///////////////////////////////////////////////////////////////////////////

  load_category_tree() {
    return this.contentful.get('aquamax_category')
      .then(data => {
        data.forEach(item => this.tree[item.slug] = item)

        return Promise.resolve()
      })
  }

  get_solar_categories() {
    let cache_key = `contentful.aquamax_category`

    return this.contentful.get('aquamax_category')
      .then(categories => {
        // categories = categories.map(categories => this.augment(categories, null))
        categories = categories.reverse();

        this.cache.set(cache_key, JSON.stringify(categories))

        return categories
      })
  }

  get_solar_category(category_slug) {
    return this.tree[category_slug]
  }

  get_solar_product(product_id, url_params) {
   let cache_key = `contentful.product.${product_id}`

   console.log("GETTING PRODUCT ID ", product_id);
   console.log("url params: ", url_params);

   return new Promise((resolve, reject) => {
     console.log("-- Promise get_one product");
     this.cache.get(cache_key, (err, value) => {
       if(err) {
         console.log("-- Error founded: ", err);
         return reject(err)
       }

       if(value) {
         console.log("-- Cache founded: (won't get from contentful)");
         console.log("-- Cache founded value:" , value);
         // return resolve(JSON.parse(value))
       }

       this.contentful.get('aquamax_product', {'sys.id': product_id})
         .then(data => {
           let product_data = this.solar_augment(data.pop(), url_params)

           console.log("-- Cache not founded - will get value from contentful and write on cache");
           console.log("cache_key: ", cache_key);
           console.log("product_data: ", product_data);
           console.log("product_data (stringfy): ", JSON.stringify(product_data));

           if(product_data !== undefined) {
             this.cache.set(cache_key, JSON.stringify(product_data))
           }

           console.log("-- Cache writed. Done.");
           console.log("-- Cache writed:", JSON.stringify(product_data));


           return resolve(product_data)
         })
     })
   })
 }

  get_solar_list(categories, url_params, filter_query) {

    let category_ids = []
    categories.forEach(category => category_ids.push(category.id))

    let cache_key = `contentful.products.categories(${category_ids.join(',')})`,
      contentful_filters = [],
      site_filters = []


    contentful_filters.push({ field: 'category.sys.id', operator: 'in', value: category_ids.join(',') })

    for(let field in filter_query) {
      contentful_filters.push({ field: field, operator: 'in', value: filter_query[field] })
    }

    return this.get_solar_filtered(contentful_filters, site_filters, url_params)
  }

  get_solar_all(categories) {

    let query = {},
      cache_key = 'solar_all_products',
      url_params = {
        categories: categories
      }

    // console.log('CATEGGGGG', categories);

    return new Promise((resolve, reject) => {
      this.cache.get(cache_key, (err, value) => {
        if(err) {
          return reject(err)
        }

        if(value) {
          return resolve(JSON.parse(value))
        }

        this.contentful.get('aquamax_product')
          .then(products => {
            if(typeof site_filters !== 'undefined') {
              products = this.get_site_filtered(products, site_filters)
            }

            products.forEach(product => product = this.solar_augment(product, url_params))

            // console.log('PRODUCTS', products);

            this.cache.set(cache_key, JSON.stringify(products))

            return resolve(products)
          })
          .catch(reject)
      })
    })

  }

  get_solar_filtered(contentful_filters, site_filters, url_params) {
    let query = {},
      cache_key = ''

    contentful_filters.forEach(filter => {
      query[`fields.${filter.field}[${filter.operator}]`] = filter.value
      cache_key += `${filter.field}|${filter.value}`
    })

    return new Promise((resolve, reject) => {
      this.cache.get(cache_key, (err, value) => {
        if(err) {
          return reject(err)
        }

        if(value) {
          return resolve(JSON.parse(value))
        }

        this.contentful.get('aquamax_product', query)
          .then(products => {
            if(typeof site_filters !== 'undefined') {
              products = this.get_site_filtered(products, site_filters)
            }

            products.forEach(product => product = this.solar_augment(product, url_params))

            this.cache.set(cache_key, JSON.stringify(products))

            return resolve(products)
          })
          .catch(reject)
      })
    })
  }

  get_search_filtered(contentful_filters, url_params) {
    let query = {},
      cache_key = ''

    contentful_filters.forEach(filter => {
      query[`query`] = filter.value

      cache_key += `query|${filter.value}`
    })

    return new Promise((resolve, reject) => {
      this.cache.get(cache_key, (err, value) => {
        if(err) {
          return reject(err)
        }

        if(value) {
          // console.log('GET FROM CACHE');
          return resolve(JSON.parse(value))
        }

        // console.log('GET FROM CONTENTFUL');

        this.contentful.get('aquamax_product', query)
          .then(products => {

            products.forEach(product => product = this.solar_augment(product, url_params))

            this.cache.set(cache_key, JSON.stringify(products))

            return resolve(products)
          })
          .catch(reject)
      })
    })
  }

  solar_augment(product, url_params) {
    try {
      if(!url_params) {
        let category_tree = this.get_solar_category_tree_by_id(product.category.id)

        if(!category_tree) {
          console.log('ERROR product.id', product.id)
          let error_message = `Product::augment: category_tree not found for category id ${product.category.id}`

          throw new Error(error_message)
        }

        url_params = {
          category: category_tree.category_slug
        }
      }

      if(typeof url_params.categories !== 'undefined') {
        url_params.categories.forEach(category => {
          if(category.id == product.category.id) {
            url_params.category = category.slug;
          }
        });
      }

      product.slug = product.title.toLowerCase().replace(/[^\w ]/g, '').replace('  ', ' ').replace(/ /g, '-') + '-' + product.id
      product.path = `/products/${url_params.category}/${product.slug}`
      product.category = this.get_solar_category(url_params.category)

      return product
    } catch (e) {
      return;
        console.log(e);   // caught
    }
  }

  get_solar_category_tree_by_id(id) {
    for(let i in this.tree) {
        for(let k = 0; k < this.tree.length; k++) {
          let category = this.tree[k]

          if(category.id === id) {
            let category = this.tree[k]

            category.category_slug = category.slug

            return category
          }
        }
      }
  }

  get_filter_data() {
    let path = __dirname + `/../../../data/products_filters_solar.json`

    return JSON.parse(fs.readFileSync(path))
  }

  get_product_slot_images() {

    let product_slot = []

    product_slot['5 year warranty'] = '5YrWarranty.svg';
    product_slot['7 year warranty'] = '7YrWarranty.svg';
    product_slot['10 year warranty'] = '10YrWarranty.svg';
    product_slot['Warranty'] = '0Warranty.svg';
    product_slot['Full frost protection'] = 'Full frost protection.svg';
    product_slot['Light frost protection'] = 'Light frost protection.svg';
    product_slot['No frost protection'] = 'No frost protection.svg';
    product_slot["Harsh/hard water"] = 'Hard water.svg';
    product_slot["Good/soft water"] = 'Good water.svg';
    product_slot['Stainless steel'] = 'Stainless steel.svg';
    product_slot['Vitreous enamel'] = 'Vitreous enamel.svg';
    product_slot["4 Colorbond® colours"] = 'Four colours.svg';
    product_slot['people'] = '0People.svg';
    product_slot['capacity'] = 'Capacity.svg';
    product_slot['altitude'] = 'altitude.svg';
    product_slot['Gas booster'] = 'Gas booster.svg';
    product_slot['Electric booster'] = 'Electric booster.svg';
    product_slot['Booster available'] = 'Booster available.svg';
    product_slot['Back-up element'] = 'Backup element.svg';
    product_slot['Tropical climates'] = 'Full sin.svg';
    product_slot['Temperate climates'] = 'Medium sun.svg';
    product_slot['Cold climates'] = 'Cold climates.svg';
    product_slot['All climates'] = 'All climates.svg';

    return product_slot;

  }

}

module.exports = Product
