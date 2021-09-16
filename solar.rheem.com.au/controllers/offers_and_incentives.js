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

  dal.get_all({ drupal: ['rs_offers_and_incentives_t1', 'rs_offers_and_incentives'] })
  .then(data => {
    data = data.drupal

    res.locals.specific_data = data.rs_offers_and_incentives_t1.pop()
    res.locals.specific_data.offers = data.rs_offers_and_incentives

    console.log(res.locals.specific_data);

    req.view_name = 'offers_and_incentives'

    next();
  })
  .catch(next)
})

router.get('/:offer', (req, res, next) => {
  let log = req.app.locals.log, dal = req.app.locals.dal,
  key = `rs_offers_and_incentives/${req.params.offer}`
  key = key.replace(/-/g, " ")
  key = key.replace("+", "-")
  
  let contact_preference = get_json_data('contact_preference')

  console.log('key', key);

  dal.get_all({ drupal: [key] })
  .then(data => {
    data = data.drupal

    res.locals.specific_data = data[key].pop()

    res.locals.specific_data.recaptcha_site_key = process.env.RECAPTCHA_SITE_KEY

    res.locals.specific_data.contact_preference = contact_preference

    res.locals.post_data = res.locals.post_data || {}
    res.locals.specific_data._p = key => res.locals.post_data[key] || ''

    req.view_name = 'offers_and_incentives_offer'

    next()
  })
  .catch(next)
})


module.exports = router
