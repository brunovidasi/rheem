'use strict'

const express = require('express')
const router = express.Router()

router.use((req, res, next) => {
  let log = req.app.locals.log, dal = req.app.locals.dal

  dal.get_all({ drupal: ['discover_solar'] })
  .then(data => {
    data = data.drupal

    res.locals.specific_data = data.discover_solar.pop()

    next()
  })
  .catch(next)
})

router.get('/why-solar', (req, res, next) => {
  res.locals.specific_data.title = 'Why Solar - Discover Solar'
  res.locals.specific_data.breadcrumbs_title = 'Why Solar'

  req.view_name = 'discover_solar'

  next()
})

router.get('/', (req, res, next) => {
  res.locals.specific_data['discover_solar_detail'] = null

  next()
})

module.exports = router
