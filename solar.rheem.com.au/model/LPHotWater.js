'use strict'

const fs = require('fs')
const request = require('request')
const multer  = require('multer')
const soap = require('soap')
const FormMailer = require('../lib/FormMailer')
const max_file_size = 2097152; // 2MB

const get_json_data = (name) => {
  let path = __dirname + `/../../../data/${name}.json`

  return JSON.parse(fs.readFileSync(path))
}

class LPHotWater {

  constructor() {
    this.post_index = this.post_index.bind(this)
  }

  get_index(req, res, next) {
    let log = req.app.locals.log, dal = req.app.locals.dal

    let states = get_json_data('states')

    dal.get_all({ drupal: ['lp_hot_water'] })
    .then(data => {
      data = data.drupal

      res.locals.js.push('lp_hot_water')
      res.locals.specific_data = data.lp_hot_water.pop()

      res.locals.post_data = res.locals.post_data || {}
      res.locals.specific_data._p = key => res.locals.post_data[key] || ''
      res.locals.specific_data.recaptcha_site_key = process.env.RECAPTCHA_SITE_KEY

      req.view_name = 'lp_hot_water'

      next()
    })
    .catch(next)
  }

  validate_captcha(g_recaptcha_response) {
    console.log('LPHotWater::validate_captcha')
    let recaptcha_url = 'https://www.google.com/recaptcha/api/siteverify'

    return new Promise((resolve, reject) => {
      let options = {
        url: recaptcha_url,
        form: {
          secret: process.env.RECAPTCHA_SECRET,
          response: g_recaptcha_response
        }
      };

      request.post(options, (err, recaptcha_response, body) => {
        body = JSON.parse(body)

        if(err || !body.success) {
          console.log('LPHotWater::validate_captcha', 'INVALID')
          reject('Invalid captcha')
        }

        console.log('LPHotWater::validate_captcha', 'VALID')
        resolve()
      })
    })
  }

  post_index(req, res, next) {
    let g_recaptcha_response = req.body['g-recaptcha-response'],
      flow = null

      let form_mailer = new FormMailer(req.body, req.files),
        contact_forms = get_json_data('contact_forms')

        form_mailer.set_target_email("TARGET EMAIL")
        form_mailer.set_purpose("PURPOSE")

      flow = this.validate_captcha(g_recaptcha_response)
        .then(form_mailer.send)

    flow
      .then(() => {

        res.locals.common.form_success = 'true'

        next()
      })
      .catch(err => {
        console.log('contact_us post error', err)

        res.locals.common.notifications.push({
          type: 'danger', message: 'there was an error...'
        })

        res.locals.common.form_success = 'false'

        // passing the post data to the get request
        delete req.body['g-recaptcha-response']
        res.locals.post_data = req.body

        next()
      })
  }
}

module.exports = LPHotWater
