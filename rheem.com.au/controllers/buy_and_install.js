'use strict'

const express = require('express')
const router = express.Router()
const Geocoder = require('../lib/Geocoder')
const BuyAndInstall = require('../model/BuyAndInstall')

let geocoder = new Geocoder()
let model = new BuyAndInstall()

router.get('/addresses/:query', (req, res, next) => {
  let query = req.params.query

  geocoder.get_results(req.params.query)
    .then(results => res.send(results))
    .catch(next)
})

router.get('/locations/:postal_code', model.get_locations)

router.get('/coordinates/:latitude/:longitude', model.get_locations_coordinates)

router.get('/', model.get_index)

module.exports = router
