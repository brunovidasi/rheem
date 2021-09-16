'use strict'

const fs = require('fs')
const redis = require('redis')
const ContentfulCms = require('../lib/ContentfulCms')

class Product {
  constructor() {
    this.cache = redis.createClient()
    this.contentful = new ContentfulCms()
    this.tree = {}

    this.load_market_tree = this.load_market_tree.bind(this)
    this.get_sub_category_tree_by_id = this.get_sub_category_tree_by_id.bind(this)
    this.get_list = this.get_list.bind(this)
    this.get_list_by_models = this.get_list_by_models.bind(this)
    this.search = this.search.bind(this)
    this.get_filtered = this.get_filtered.bind(this)
    this.augment = this.augment.bind(this)
  }

  load_market_tree() {
    return this.contentful.get('market', { include: 2 })
      .then(data => {
        data.forEach(item => this.tree[item.slug] = item)

        return Promise.resolve()
      })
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

    let filters = {
      number_of_people: (value, products) => {
        let range = value.replace(/\s/gi, '').split('-'),
          from = range[0], to = range[1], regex = `.*${from}.${to}.*`

        return products.filter(product => product.number_of_people.match(regex) !== null)
      }
    }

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

    let number_of_people = this.get_filter_number_of_people_data(),
    number_of_people_result = ""

    contentful_filters.forEach(filter => {
      query[`fields.${filter.field}[${filter.operator}]`] = filter.value
      cache_key += `${filter.field}|${filter.value}`
    })

    if(typeof site_filters !== 'undefined') {

    site_filters.forEach(filter => {
      if(filter.field == "number_of_people") {
        var arr = filter.value.split(",").map(function (val) {
          return Number(val);
        });
        arr.forEach(number => {
          number_of_people_result += number_of_people[number] + ","
        })
        number_of_people_result = number_of_people_result.substring(0, number_of_people_result.length-1);
        query[`fields.number_people[in]`] = number_of_people_result
        cache_key += `number_people|${number_of_people_result}`
      }
    })

    }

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

        this.contentful.get('product', query)
          .then(products => {
            if(typeof site_filters !== 'undefined') {
              // products = this.get_site_filtered(products, site_filters)
            }

            products.forEach(product => product = this.augment(product, url_params))

            this.cache.set(cache_key, JSON.stringify(products))

            return resolve(products)
          })
          .catch(reject)
      })
    })
  }

  get_filter_data() {
    let path = __dirname + `/../../../data/products_filters.json`

    return JSON.parse(fs.readFileSync(path))
  }

  get_filter_number_of_people_data() {
    let path = __dirname + `/../../../data/products_filters_number_of_people.json`

    return JSON.parse(fs.readFileSync(path))
  }

  get_one(product_id, url_params) {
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

       this.contentful.get('product', {'sys.id': product_id})
         .then(data => {
           let product_data = this.augment(data.pop(), url_params)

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

  get_list(sub_categories, url_params, filter_query) {
    let sub_category_ids = []
    sub_categories.forEach(sub_category => sub_category_ids.push(sub_category.id))

    let cache_key = `contentful.products.sub_categories(${sub_category_ids.join(',')})`,
      contentful_filters = [],
      site_filters = []

    if(filter_query && filter_query['range']) {
      contentful_filters.push({ field: 'sub_category.sys.id', operator: 'in', value: filter_query.range })
      delete filter_query['range']
    }
    else {
      contentful_filters.push({ field: 'sub_category.sys.id', operator: 'in', value: sub_category_ids.join(',') })
    }

    for(let field in filter_query) {
      if(field === 'number_of_people') {
        site_filters.push({ field: 'number_of_people', value: filter_query[field] })
      }
      else {
        contentful_filters.push({ field: field, operator: 'in', value: filter_query[field] })
      }
    }

    return this.get_filtered(contentful_filters, site_filters, url_params)
  }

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
}

module.exports = Product
