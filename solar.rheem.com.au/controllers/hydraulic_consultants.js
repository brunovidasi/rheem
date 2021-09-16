'use strict'

const express = require('express')
const router = express.Router()

router.get('/', (req, res, next) => {
  let log = req.app.locals.log, dal = req.app.locals.dal

  dal.get_all({ drupal: ['hydraulic_consultants'] })
    .then(data => {
      data = data.drupal

      res.locals.specific_data = data.hydraulic_consultants.pop()

      next()
    })
    .catch(next)
})

module.exports = router
