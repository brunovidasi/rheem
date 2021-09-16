'use strict'

const express = require('express')
const router = express.Router()
const Menu = require('../model/Menu')

router.use((req, res, next) => {
  let log = req.app.locals.log, dal = req.app.locals.dal

  req.slug = req.path.substring(1).trim() || 'home'
  req.view_name = req.slug.replace(/[\/-]/g, '_')
  log(`loading: ${req.slug}`)

  /*
   * loading common data: common fields, menus
   */
  dal.get_all({ drupal: ['common', 'menus', 'blocks'] })
    .then(data => {
      data = data.drupal

      res.locals.common = data.common.pop()

      res.locals.common.tel_phone = res.locals.common.phone.replace(/ /gi, '')
      res.locals.common.menus = data.menus.drupal

      res.locals.common.blocks = data.blocks.pop()
      res.locals.common.blocks.b3_tel_phone = res.locals.common.blocks.b3_phone.replace(/ /gi, '')
      res.locals.common.blocks.b11_tel_phone = res.locals.common.blocks.b11_phone.replace(/ /gi, '')
      res.locals.common.blocks.b18_tel_phone = res.locals.common.blocks.b18_phone.replace(/ /gi, '')

      res.locals.common.notifications = []
      res.locals.common.flow = req.session.flow
      res.locals.common.useragent = req.useragent
      res.locals.common.admin_url = process.env.FILES_ENDPOINT
      res.locals.common.tag_manager = process.env.TAG_MANAGER_ID

      console.log('process.env.TAG_MANAGER_ID', process.env.TAG_MANAGER_ID);
      console.log('res.locals.common.tag_manager', res.locals.common.tag_manager)

      /*
       * Building menus
       */
      let menu = new Menu(res.locals.common.menus)
      res.locals.common.menus.mobile = menu.get_mobile()

      /*
       * initialising page specific data
       */
      res.locals.js = []
      res.locals.specific_data = null

      /*
       * continuing on the next controller, which could be a specific controller
       * or the the final common_after controller
       */
      next()
    })
    .catch(next)
})

module.exports = router
