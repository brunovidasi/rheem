'use strict'

const express = require('express')
const router = express.Router()
const HelpMeDecideTool = require('../lib/HelpMeDecideTool')
const Product = require('../model/Product')

let product = new Product()

router.get('/', (req, res, next) => {
  let log = req.app.locals.log, dal = req.app.locals.dal

  dal.get_all({ drupal: ['help_me_decide'] })
    .then(data => {
      data = data.drupal

      res.locals.js.push('help_me_decide')

      res.locals.specific_data = data.help_me_decide.pop()

      next()
    })
    .catch(next)
})

router.post('/', (req, res, next) => {
  console.log('POST help_me_decide', req.body)

  let response = {},
    hmd = new HelpMeDecideTool(req.body),
    product_options = [],
    product_options_ordered = []


  hmd.load()
    .then(() => response = hmd.get_decision())
    .then(() => product.load_market_tree())
    .then(() => product.get_list_by_models(response.options))
    .then(products => {
      products.forEach(product => {
        product_options.push({
          id: product.id,
          photo: product.photo,
          path: product.path,
          title: product.title,
          short_description: product.short_description,
          model: product.model,
          similar_model: product.similar_model
        })
      })
      response.options.forEach(options => {
        product_options.forEach(product => {
          if(product.model == options) {
            product_options_ordered.push(product)
          }
        })
      })
      response.options = product_options_ordered
    })
    .then(() => product.get_list_by_models(response.solar_options))
    .then(products => {
      response.solar_options = []

      products.forEach(product => {

        response.solar_options.push({
          id: product.id,
          photo: product.photo,
          path: product.path,
          title: product.title,
          short_description: product.short_description,
          model: product.model,
          similar_model: product.similar_model
        })
      })

      res.send(response)

    })
    .catch(error => {
      console.log('HelpMeDecide ERROR', error)
      res.status(500)
      res.send(error)
    })
})

module.exports = router
