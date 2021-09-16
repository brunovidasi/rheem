'use strict'

const fs = require('fs')
const Captcha = require('../lib/Captcha')
const FormMailer = require('../lib/FormMailer')

class ForPlumbers {
  constructor() {
  }

  get_video_data(req, res, next) {
    let log = req.app.locals.log,
      dal = req.app.locals.dal,
      video_data = {}

    dal.get_all({ drupal: ['gas_relighting_videos'] })
      .then(data => {
        data = data.drupal.gas_relighting_videos

        data.forEach((item, index) => {
          video_data[`${item.slug}-${item.id}`] = {
            id: item.id,
            label: item.title,
            body: item.body
          }
        })

        res.locals.specific_data = {
          title: `Gas Relighting Videos - ${data[0].title}`,
          header_title: 'Gas Relighting',
          breadcrumbs_title: data[0].title,
          video_data: video_data,
          first_category_slug: `${data[0].slug}-${data[0].id}`,
          category_title: data[0].title,
          body: data[0].body
        }

        res.locals.js.push('gas_relighting_videos')

        req.view_name = 'gas_relighting_videos'

        next()
      })
      .catch(next)
  }

  get_handbook(req, res, next) {
    let log = req.app.locals.log,
      dal = req.app.locals.dal,
      states = JSON.parse(fs.readFileSync(__dirname + '/../../../data/states.json'))

    dal.get_all({ drupal: ['for_plumbers_handbook', 'contact_us'] })
      .then(data => {
        data = data.drupal

        res.locals.js.push('for_plumbers')

        res.locals.specific_data = data.for_plumbers_handbook.pop()
        res.locals.specific_data.contact_us = data.contact_us.pop()
        res.locals.specific_data.states = states
        res.locals.specific_data.quantity = {"1": "1", "2": "2", "3": "3", "4": "4", "5": "5"}
        res.locals.specific_data.recaptcha_site_key = process.env.RECAPTCHA_SITE_KEY

        next()
      })
      .catch(next)
  }

  post_handbook(req, res, next) {
    delete req.body['agree']

    let g_recaptcha_response = req.body['g-recaptcha-response'],
      form_mailer = new FormMailer(req.body, null),
      captcha = new Captcha(g_recaptcha_response),
      email = process.env.PLUMBERS_HANDBOOK_EMAIL,
      purpose = process.env.PLUMBERS_HANDBOOK_PURPOSE

      form_mailer.set_target_email(email)
      form_mailer.set_purpose(purpose)

    captcha.validate()
      .then(form_mailer.send)
      .then(() => {
        res.locals.common.form_success = 'true'

        next()
      })
      .catch(err => {
        console.log('contact_us post error', err)

        res.locals.common.form_success = 'false'

        // passing the post data to the get request
        delete req.body['g-recaptcha-response']
        res.locals.post_data = req.body

        next()
      })
  }
}

module.exports = ForPlumbers
