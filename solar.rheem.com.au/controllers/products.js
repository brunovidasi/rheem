'use strict'

const shuffle_array = array => array.sort(() => Math.random() - 0.5)
const express = require('express')
const fs = require('fs')
const router = express.Router()
const ContentfulCms = require('../lib/ContentfulCms')
const RCCalculator = require('../lib/RCCalculator')
const Product = require('../model/Product')
const QuestionAnswer = require('../model/QuestionAnswer')

const get_json_data = (name) => {
  let path = __dirname + `/../../../data/${name}.json`

  return JSON.parse(fs.readFileSync(path))
}

let product = new Product()

let load_product_list = (req, res, next) => {

  let params = req.params,
    category = product.get_solar_category(params.category),
    dal = req.app.locals.dal,
    category_filtered = "";

    console.log(category);

  dal.get_all({ drupal: ['rs_product_t1'] })
    .then(data => {
      data = data.drupal

      res.locals.specific_data = data.rs_product_t1.pop()

    })
    .then(() => product.get_solar_list(req.categories, params, req.query))

    .then(products => {
      let filter_data = []

      res.locals.specific_data_2 = {
        title: `${category.title} - Products`,
        breadcrumbs_title: category.title,
        category: category,
        products: products,
        header: category,
        filter_data: filter_data.concat(product.get_filter_data()),
        product_slot: product.get_product_slot_images()
      }

      res.locals.specific_data = Object.assign(res.locals.specific_data, res.locals.specific_data_2);

      req.view_name = 'products_list'

      next()
    })
    .catch(next)
}

router.use((req, res, next) => {
  res.locals.js.push('jquery.easy-autocomplete.min')
  res.locals.js.push('products')

  product.load_category_tree().then(next)
})

// router.get('/residential/gas', (req, res, next) => {
//   res.redirect('/products/residential/gas-storage');
// });
//
// router.get('/guides/:by/:id', (req, res, next) => {
//   let params = req.params,
//     sub_categories = [],
//     search = null
//
//   if(params.by === 'by-category' || params.by === 'by-subcategory') {
//     if(params.by === 'by-category') {
//       var residential = product.get_category('residential', null, params.id),
//         commercial = product.get_category('commercial', null, params.id)
//
//       sub_categories = residential ? residential.sub_categories : commercial.sub_categories
//     }
//
//     if(params.by === 'by-subcategory') {
//       sub_categories.push({ id: params.id })
//     }
//
//     search = product.get_list(sub_categories)
//   }
//   else if(params.by === 'by-search') {
//     search = product.search(params.id)
//   }
//
//   search
//     .then(products => {
//       let guides = []
//
//       products.forEach(product => {
//         let file_size = parseInt(product.guide.file.details.size) / 1000000,
//           file_postfix = 'MB'
//
//         if(file_size < 1) {
//           file_size *= 1000
//           file_postfix = 'KB'
//         }
//
//         let result = {
//           id: product.id,
//           title: product.guide.title,
//           url: product.guide.file.url,
//           content_type: product.guide.file.contentType.replace('application/', ''),
//           size: file_size.toFixed(2) + file_postfix
//         }
//
//         guides.push(result)
//
//         if(typeof product.guide2 !== 'undefined') {
//
//           file_size = parseInt(product.guide2.file.details.size) / 1000000,
//             file_postfix = 'MB'
//
//           if(file_size < 1) {
//             file_size *= 1000
//             file_postfix = 'KB'
//           }
//
//           let result2 = {
//             id: product.id,
//             title: product.guide2.title,
//             url: product.guide2.file.url,
//             content_type: product.guide2.file.contentType.replace('application/', ''),
//             size: file_size.toFixed(2) + file_postfix
//           }
//
//           guides.push(result2)
//
//         }
//
//
//       })
//
//       res.send(guides)
//     })
//     .catch(next)
// })
//


// router.post('/:market/:category/:sub_category/:product', (req, res, next) => {
//
//   let response = {},
//     params = req.params,
//     rcc = new RCCalculator(req.body)
//
//     console.log(params)
//
//   rcc.load()
//     .then(() => {
//       response = rcc.calculator(params)
//       res.send(response)
//     })
//
//     .catch(error => {
//       console.log('HelpMeDecide ERROR', error)
//       res.status(500)
//       res.send(error)
//     })
// })
//
// router.get('/:market/:category/:sub_category', (req, res, next) => {
//   let params = req.params
//
//   req.sub_categories = [product.get_sub_category(
//     params.market, params.category, params.sub_category
//   )]
//
//   next()
// }, load_product_list)
//
//
// router.get('/:market/:category', (req, res, next) => {
//   let params = req.params,
//     category = {}
//
//   if(params.market === 'residential') {
//     req.session.flow = 'residential'
//   } else if (params.market === 'commercial') {
//     req.session.flow = 'commercial'
//   }
//
//   if(params.market === 'compare' || (params.market === 'residential' && params.category === 'help-me-decide')) {
//     req.sub_categories = null
//
//     return next()
//   }
//
//   category = product.get_category(params.market, params.category)
//   req.sub_categories = category.sub_categories
//
//   if(
//     category.sub_categories.length === 1 &&
//     params.category === category.sub_categories[0].slug
//   ) {
//     category.sub_categories = []
//   }
//
//   // req.query - I GOT THE RANGE HERE
//   req.sub_category_filtered = req.query
//
//   console.log('RANGE', req.sub_category_filtered)
//
//   next()
// }, load_product_list)
//
//
//
//
// router.get('/search', (req, res, next) => {
//   let query = req.query.q
//
//   product.search(query)
//     .then(results => res.send(results))
//     .catch(next)
// })
//

// PRODUCTS T1
router.get('/', (req, res, next) => {
    let log = req.app.locals.log, dal = req.app.locals.dal

    dal.get_all({ drupal: ['home', 'rs_product_t1'] })
      .then(data => {
        data = data.drupal
        res.locals.specific_data = data.rs_product_t1.pop()

      })
      .then(() => product.get_solar_categories())
      .then(categories => {

          categories.sort(function(a, b) {
            return parseFloat(a.order) - parseFloat(b.order);
          });

          res.locals.specific_data.categories = categories

        next()
      })

      .catch(next)
})

// PRODUCTS T2
router.get('/:category', (req, res, next) => {
  let params = req.params

  req.categories = [product.get_solar_category(
    params.category
  )]

  next()
}, load_product_list)


// PRODUCTS T3
router.get('/:category/:product', (req, res, next) => {

  let params = req.params, dal = req.app.locals.dal,
    product_id = params.product.split('-').pop()

  product.get_solar_product(product_id, params)
    .then(product => res.locals.specific_data = product)
    .then(() => { // load related products
      let category = res.locals.specific_data.category

      return product.get_solar_list([category], params)
    })
    .then(related_products => {

      var related_products_final = []

      if(related_products.length > 0) {

        related_products.forEach(related_product => {

          if(related_product.model != res.locals.specific_data.model) {
            related_products_final.push(related_product)
          }

        })

      }

      res.locals.specific_data.related = shuffle_array(related_products_final).slice(0, 2)

    })
    .then(() => {

      res.locals.specific_data.category = req.params.category

      // res.locals.js.push('rccalculator')
      // res.locals.js.push('calculators')

      req.view_name = 'products_detail'

      // console.log(res.locals.specific_data);

      next()
    })

    .catch(next)
})


module.exports = router
