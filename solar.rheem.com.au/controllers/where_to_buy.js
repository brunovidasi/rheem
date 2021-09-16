'use strict'

const express = require('express')
const router = express.Router()
const Geocoder = require('../lib/Geocoder')
const WhereToBuy = require('../model/WhereToBuy')

let geocoder = new Geocoder()
let model = new WhereToBuy()

router.get('/', (req, res, next) => {
  let log = req.app.locals.log,
    dal = req.app.locals.dal

  dal.get_all({ drupal: ['rs_where_to_buy'] })
    .then(data => {
      data = data.drupal

      res.locals.js.push('jquery.easy-autocomplete.min')
      res.locals.js.push('where_to_buy')
      res.locals.js.push('https://maps.googleapis.com/maps/api/js?key=AIzaSyDazTkuh-4ZZ0LwCBMXLjoTP0ASxkfL9zY&callback=init_map')

      res.locals.specific_data = data.rs_where_to_buy.pop()

      res.locals.specific_data.map_config = {
        default_lat: process.env.HOW_TO_BUY_MAP_DEFAULT_LAT,
        default_lng: process.env.HOW_TO_BUY_MAP_DEFAULT_LNG,
        default_zoom: process.env.HOW_TO_BUY_MAP_DEFAULT_ZOOM
      }

      // console.log(res.locals.specific_data.rs_location_csv.url);
      //
      // res.locals.specific_data.all_locations = this.get_locations(res.locals.specific_data.rs_location_csv.url);

    })
    .then(() => model.load_location_csv(res.locals.specific_data.rs_location_csv.url))
    .then(data => {

      res.locals.specific_data.all_stockists = data;

      req.view_name = 'where_to_buy'

      next()
    })
    .catch(next)
})

router.get('/addresses/:query', (req, res, next) => {
  let query = req.params.query

  geocoder.get_results(req.params.query)
    .then(results => res.send(results))
    .catch(next)
})

router.get('/locations/:postal_code', model.get_locations)

router.get('/coordinates/:latitude/:longitude', model.get_locations_coordinates)

module.exports = router
