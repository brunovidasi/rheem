'use strict'

// https://stackoverflow.com/a/24513573

const express = require('express')
const router = express.Router()
const multer  = require('multer')
const upload = multer({ dest: '/tmp/rheem' })
const ContactUs = require('../model/ContactUs')

let model = new ContactUs()

router.get('/', model.get_index)

router.post('/', upload.array('spare_part_file', 3), model.post_index, model.get_index)

router.get('/corporate-addresses', (req, res, next) => {
  let log = req.app.locals.log, dal = req.app.locals.dal

  dal.get_all({ drupal: ['corporate_addresses', 'regional_offices'] })
    .then(data => {
      data = data.drupal

      res.locals.specific_data = data.corporate_addresses.pop()
      res.locals.specific_data.regional_offices = data.regional_offices

      next()
    })
    .catch(next)
})

module.exports = router
