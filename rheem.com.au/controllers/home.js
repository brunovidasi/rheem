'use strict'

const express = require('express')
const router = express.Router()

router.get('/', (req, res, next) => {
  let log = req.app.locals.log, dal = req.app.locals.dal

  req.session.flow = 'residential'

  /*
   * getting the specific data for the home page
   * the home is made up of:
   *  - the home page proper fields
   *  - the home offers
   */
  dal.get_all({ drupal: ['home', 'home_offers', 'product_videos'] })
    .then(data => {
      data = data.drupal

      res.locals.specific_data = data.home.pop()

      /*
       * hot water animation data
       */
      res.locals.specific_data.hot_water = {
        title: res.locals.specific_data.rm4_title,
        subtitle: res.locals.specific_data.rm4_subtitle,
        button_url: res.locals.specific_data.rm4_button_url,
        button_text: res.locals.specific_data.rm4_button_text
      }

      res.locals.specific_data.offers = data.home_offers // home offers for carousel
      res.locals.specific_data.product_videos = data.product_videos // product_videos for carousel

      next()
    })
    .catch(next)
})

router.get('/commercial', (req, res, next) => {
  let log = req.app.locals.log, dal = req.app.locals.dal

  req.session.flow = 'commercial'

  dal.get_all({ drupal: ['home', 'commercial'] })
    .then(data => {
      data = data.drupal

      res.locals.specific_data = data.commercial.pop()

      res.locals.specific_data.home = data.home.pop()

      next()
    })
    .catch(next)
})

module.exports = router
