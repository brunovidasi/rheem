'use strict'

const express = require('express')
const router = express.Router()
const ContentfulCms = require('../lib/ContentfulCms')
const Product = require('../model/Product')

let product = new Product()

router.get('/', (req, res, next) => {
  let log = req.app.locals.log, dal = req.app.locals.dal

  req.session.flow = 'solar'

  dal.get_all({ drupal: ['rs_homepage', 'rs_home_banner', 'rs_news'] })
    .then(data => {

      data = data.drupal
      res.locals.specific_data = data.rs_homepage.pop()
      res.locals.specific_data.banner = data.rs_home_banner
      res.locals.specific_data.news = data.rs_news.slice(0, 3)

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
