'use strict'

// https://stackoverflow.com/a/24513573

const express = require('express')
const router = express.Router()
const multer  = require('multer')
const upload = multer({ dest: '/tmp/rheem' })
const ContactUs = require('../model/ContactUs')

let model = new ContactUs()

router.get('/', model.get_index_quote)

// router.post('/', upload.array('spare_part_file', 3), model.post_index, model.get_index)

router.post('/', upload.array('spare_part_file', 3), model.create_service_request_odata, model.get_index_quote)


module.exports = router
