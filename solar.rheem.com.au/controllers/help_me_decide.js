'use strict'

const express = require('express')
const router = express.Router()
const HelpMeDecideTool = require('../lib/HelpMeDecideTool')
const Product = require('../model/Product')

let product = new Product()

router.get('/', (req, res, next) => {
  let log = req.app.locals.log, dal = req.app.locals.dal

  dal.get_all({ drupal: ['rs_help_me_decide'] })
    .then(data => {
      data = data.drupal

      res.locals.js.push('jquery.easy-autocomplete.min')
      res.locals.js.push('swiper-bundle')
      res.locals.js.push('help_me_decide')

      res.locals.specific_data = data.rs_help_me_decide.pop()

    })
    .then(() => product.get_solar_categories())
    .then(categories => {

        categories.sort(function(a, b) {
          return parseFloat(a.order) - parseFloat(b.order);
        });

        res.locals.specific_data.categories = categories

    })
    .then(() => product.get_solar_all(res.locals.specific_data.categories))
    .then(products => {
      let filter_data = []

      res.locals.specific_data_2 = {
        products: products,
        product_slot: product.get_product_slot_images()
      }

      res.locals.specific_data = Object.assign(res.locals.specific_data, res.locals.specific_data_2);

      next()
    })
    .catch(next)
})

router.post('/', (req, res, next) => {
  console.log('POST help_me_decide', req.body)

  let dal = req.app.locals.dal

  let response = {},
    files_data = {},
    products = {},
    hmd = new HelpMeDecideTool(req.body),
    product_options = [],
    product_options_ordered = [],
    array_loline_electric = [],
    array_loline_gas = [],
    array_hiline_electric = [],
    array_hiline_gas = [],
    array_ready_electric = [],
    array_heat_pump = [],
    postcode = req.body.postcode,
    type_product = req.body.type_product,
    recommended_model = "",
    consider_1_model = "",
    consider_2_model = "";



    dal.get_all({ drupal: ['rs_help_me_decide'] })
    .then(data => data.drupal.rs_help_me_decide.pop())
    .then(data => {
      array_loline_electric = hmd.load_location_csv(postcode, data.rs_loline_electric.url)
      array_loline_gas = hmd.load_location_csv(postcode, data.rs_loline_gas.url)
      array_hiline_electric = hmd.load_location_csv(postcode, data.rs_hiline_electric.url)
      array_hiline_gas = hmd.load_location_csv(postcode, data.rs_hiline_gas.url)
      array_ready_electric = hmd.load_location_csv(postcode, data.rs_ready_electric.url)
      array_heat_pump = hmd.load_location_csv(postcode, data.rs_heat_pump.url)

      console.log('array_loline_electric', array_loline_electric);
    })
    .then(() => hmd.load())
    .then(() => hmd.get_all_results(array_loline_electric, array_loline_gas, array_hiline_electric, array_hiline_gas, array_ready_electric, array_heat_pump))
    .then(products2 => hmd.get_result(products2))
    .then(products => {
      console.log('PRODUCTS CONTROL', products)
      recommended_model = products['recommended'].split('/')[0];
      consider_1_model = products['consider_1'].split('/')[0];
      consider_2_model = products['consider_2'].split('/')[0];

      console.log('recommended_model:', recommended_model);
      console.log('consider_1_model:', consider_1_model);
      console.log('consider_2_model:', consider_2_model);

      response = {};
      response.model = recommended_model;
      response.consider_1_model = consider_1_model;
      response.consider_2_model = consider_2_model;

      res.send(response)
    })


    // .then(() => response = hmd.get_decision())
    // .then(() => product.load_market_tree())
    // .then(() => product.get_list_by_models(response.options))
    // .then(products => {
    //   products.forEach(product => {
    //     product_options.push({
    //       id: product.id,
    //       photo: product.photo,
    //       path: product.path,
    //       title: product.title,
    //       short_description: product.short_description,
    //       model: product.model,
    //       similar_model: product.similar_model
    //     })
    //   })
    //   response.options.forEach(options => {
    //     product_options.forEach(product => {
    //       if(product.model == options) {
    //         product_options_ordered.push(product)
    //       }
    //     })
    //   })
    //   response.options = product_options_ordered
    // })
    // .then(() => product.get_list_by_models(response.solar_options))
    // .then(products => {
    //   response.solar_options = []
    //
    //   products.forEach(product => {
    //
    //     response.solar_options.push({
    //       id: product.id,
    //       photo: product.photo,
    //       path: product.path,
    //       title: product.title,
    //       short_description: product.short_description,
    //       model: product.model,
    //       similar_model: product.similar_model
    //     })
    //   })
    //
    //   res.send(response)
    //
    // })
    .catch(error => {
      console.log('HelpMeDecide ERROR', error)
      res.status(500)
      res.send(error)
    })
})



module.exports = router
