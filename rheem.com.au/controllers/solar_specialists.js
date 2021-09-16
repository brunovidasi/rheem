'use strict'

const express = require('express')
const router = express.Router()

router.get('/brochures', (req, res, next) => {
  let log = req.app.locals.log, dal = req.app.locals.dal

  dal.get_all({ drupal: ['solar_specialist_brochures', 'brochure/solar specialists'] })
    .then(data => {
      data = data.drupal

      res.locals.specific_data = data.solar_specialist_brochures.pop()
      res.locals.specific_data.brochures = data['brochure/solar specialists']

      next()
    })
    .catch(next)
})

module.exports = router
