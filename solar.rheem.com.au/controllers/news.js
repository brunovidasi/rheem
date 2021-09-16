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

  dal.get_all({ drupal: ['rs_news_t1', 'rs_news'] })
  .then(data => {
    data = data.drupal

    res.locals.specific_data = data.rs_news_t1.pop()
    res.locals.specific_data.news = data.rs_news

    console.log(res.locals.specific_data);

    req.view_name = 'news'

    next();
  })
  .catch(next)
})

router.get('/:news', (req, res, next) => {
  let log = req.app.locals.log, dal = req.app.locals.dal,
  key = `rs_news/${req.params.news}`
  key = key.replace(/-/g, " ")
  key = key.replace("+", "-")

  dal.get_all({ drupal: [key] })
  .then(data => {
    data = data.drupal

    res.locals.specific_data = data[key].pop()

    req.view_name = 'news_article'

    next()
  })
  .catch(next)
})


module.exports = router
