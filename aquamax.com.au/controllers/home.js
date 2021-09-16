'use strict'

const express = require('express')
const router = express.Router()
const ContentfulCms = require('../lib/ContentfulCms')
const Product = require('../model/Product')

let product = new Product()

router.get('/', (req, res, next) => {
  let log = req.app.locals.log, dal = req.app.locals.dal

  req.session.flow = 'solar'

  dal.get_all({ drupal: ['aq_homepage', 'aq_home_banner', 'aq_where_to_buy'] })
    .then(data => {

      res.locals.js.push('jquery.easy-autocomplete.min')
      res.locals.js.push('where_to_buy')

      data = data.drupal
      res.locals.specific_data = data.aq_homepage.pop()
      res.locals.specific_data.banner = data.aq_home_banner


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

module.exports = router
