'use strict'

const express = require('express')
const router = express.Router()
const request = require('request')
const fs = require('fs')
const PostcodeZone = require('../lib/PostcodeZone')
const STCCalculator = require('../lib/STCCalculator')
const postcode_zone_file = __dirname + '/../../../data/air_source_heat_pumps_postcode_zone.json'

const get_json_data = (name) => {
  let path = __dirname + `/../../../data/${name}.json`

  return JSON.parse(fs.readFileSync(path))
}

router.get('/', (req, res, next) => {
  let log = req.app.locals.log, dal = req.app.locals.dal

  let states = get_json_data('states')

  dal.get_all({ drupal: ['offers_and_incentives', 'offer', 'veecs'] })
  .then(data => {
    data = data.drupal

    res.locals.js.push('offers_and_incentives')

    res.locals.specific_data = data.offers_and_incentives.pop()
    res.locals.specific_data.offers = data.offer
    res.locals.specific_data.veecs = data.veecs
    res.locals.specific_data.states = states

    console.log(res.locals.specific_data.offers);

    req.view_name = 'offers_and_incentives'

    next();
  })
  .catch(next)
})

router.get('/:offer', (req, res, next) => {
  let log = req.app.locals.log, dal = req.app.locals.dal,
  key = `offer/${req.params.offer}`
  key = key.replace(/-/g, " ")

  dal.get_all({ drupal: [key] })
  .then(data => {
    data = data.drupal

    res.locals.specific_data = data[key].pop()

    req.view_name = 'offers_and_incentives_offer'

    next()
  })
  .catch(next)
})

router.get('/veecs', (req, res, next) => {
  let log = req.app.locals.log, dal = req.app.locals.dal

  dal.get_all({ drupal: ['veecs'] })
  .then(data => {
    data = data.drupal

    res.locals.specific_data = data.veecs.pop()

    req.view_name = 'offers_and_incentives_veecs'

    next()
  })
  .catch(next)
})

router.get('/stcs', (req, res, next) => {
  let log = req.app.locals.log, dal = req.app.locals.dal

  dal.get_all({ drupal: ['stcs'] })
  .then(data => {
    data = data.drupal

    res.locals.js.push('stcs')

    res.locals.specific_data = data.stcs.pop()

    let calculator = new STCCalculator(res.locals.specific_data.stcs.url)
    calculator.load().then(() => {
      res.locals.specific_data.calculator = {
        categories: calculator.get_categories(),
        sub_category_list: calculator.get_sub_category_list(),
        data: calculator.get_tree(),
        stc_value: parseFloat(res.locals.specific_data.stc_value)
      }

      console.log('CALCULATOR', res.locals.specific_data.calculator);

      req.view_name = 'stcs'

      next()
    })
  })
  .catch(next)
})

router.get('/stcs/postcode/:postcode/:hot_water_heater_type', (req, res, next) => {

  let pc_zone_file = postcode_zone_file

  if(req.params.hot_water_heater_type == "88") { // Heat Pump
    pc_zone_file = __dirname + '/../../../data/air_source_heat_pumps_postcode_zone.json'
  } else if(req.params.hot_water_heater_type == "89") { // Solar
    pc_zone_file = __dirname + '/../../../data/solar_water_heater_postcode_zone.json'
  }

  let pz = new PostcodeZone(pc_zone_file)

  res.send({ zone: pz.get_zone(req.params.postcode) })
})

module.exports = router
