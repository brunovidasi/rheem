'use strict'

const express = require('express')
const router = express.Router()
const fs = require('fs')
const Product = require('../model/Product')
const ForPlumbers = require('../model/ForPlumbers')

let model = new ForPlumbers(),
  product = new Product()

router.get('/', (req, res, next) => {
  let log = req.app.locals.log, dal = req.app.locals.dal

  dal.get_all({ drupal: ['for_plumbers', 'for_plumbers_alerts', 'for_plumber_promotional_banner'] })
    .then(data => {
      data = data.drupal

      res.locals.js.push('for_plumbers')

      res.locals.specific_data = data.for_plumbers.pop()
      res.locals.specific_data.alerts = data.for_plumbers_alerts
      res.locals.specific_data.banners = data.for_plumber_promotional_banner

      console.log('banners', res.locals.specific_data.banners)
    })
    .then(() => product.load_market_tree()) // load product market tree
    .then(() => {
      res.locals.specific_data.simple_product_tree = product.get_simple_product_tree()

      res.locals.js.push('guides')

      next()
    })
    .catch(next)
})

router.get('/gas-relighting-videos/:category', model.get_video_data, (req, res, next) => {
  let category = res.locals.specific_data.video_data[req.params.category]

  res.locals.specific_data.title = `Gas Relighting Videos - ${category.label}`
  res.locals.specific_data.category_title = category.label
  res.locals.specific_data.breadcrumbs_title = category.label
  res.locals.specific_data.body = category.body

  next()
})

router.get('/gas-relighting-videos', model.get_video_data, (req, res, next) => {
  let new_location = `/for-plumbers/gas-relighting-videos/${res.locals.specific_data.first_category_slug}`

  res.redirect(302, new_location)
})

router.get('/handbook', model.get_handbook)
router.post('/handbook', model.post_handbook, model.get_handbook)

module.exports = router
