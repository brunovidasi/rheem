'use strict'

const express = require('express')
const router = express.Router()
const date = require('date-and-time')

const Search = require('../model/Search')
const Product = require('../model/Product')

let model = new Search()
let model_product = new Product()

router.get('/', (req, res, next) => {
  let log = req.app.locals.log,
  dal = req.app.locals.dal,
  query = req.query,
  q = query.q,
  search_results = 'rs_search_results/'+q

  dal.get_all({ drupal: ['rs_search', search_results, 'rs_news', 'rs_offers_and_incentives', 'rs_generic_pages'] })
    .then(data => {
      data = data.drupal

      res.locals.specific_data = data.rs_search.pop()
      res.locals.specific_data.q = q

      let drupal_results = data[search_results]

      let generic_pages = data.rs_generic_pages
      let all_offers = data.rs_offers_and_incentives
      let all_news = data.rs_news

      drupal_results.forEach((result, index) => {

        result.path = '/' + result.slug

        all_offers.forEach((offer, index_gp) => {
          if(result.nid == offer.nid) {
            result.path = '/offers-and-incentives/' + result.slug
          }
        })

        all_news.forEach((news, index_gp) => {
          if(result.nid == news.nid) {
            result.path = '/news/' + result.slug
          }
        })

      })

      res.locals.specific_data.drupal_results = drupal_results;

    })
    .then(() => model_product.get_solar_categories())
    .then(categories => {
        res.locals.specific_data.categories = categories
    })
    .then(() => model.get_products(q, res.locals.specific_data.categories))
    .then(products => {

      res.locals.specific_data.products = products;
      res.locals.specific_data.products_number = products.length;
      res.locals.specific_data.pages_number = res.locals.specific_data.drupal_results.length;
      res.locals.specific_data.total_search_number = res.locals.specific_data.products_number + res.locals.specific_data.pages_number;

      res.locals.js.push('search')

      next()
    })

    .catch(next)
})


module.exports = router
