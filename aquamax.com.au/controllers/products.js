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

  dal.get_all({ drupal: ['aq_product_t1'] })
    .then(data => {
      data = data.drupal

      res.locals.specific_data = data.aq_product_t1.pop()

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

// PRODUCTS T1
router.get('/', (req, res, next) => {
    let log = req.app.locals.log, dal = req.app.locals.dal

    dal.get_all({ drupal: ['home', 'aq_product_t1'] })
      .then(data => {
        data = data.drupal
        res.locals.specific_data = data.aq_product_t1.pop()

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
