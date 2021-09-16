'use strict'

const express = require('express')
const router = express.Router()
const fs = require('fs')
const Breadcrumbs = require('../lib/Breadcrumbs')
const Menu = require('../model/Menu')
const Product = require('../model/Product')

router.use((req, res, next) => {
  let log = req.app.locals.log,
    dal = req.app.locals.dal,
    menu_key = 'solar',
    home_path = '/'

  res.locals.common.flow = req.session.flow

  // switch(req.session.flow) {
  //   case 'residential':
  //     menu_key = 'desktop'
  //     home_path = '/'
  //     break
  //   case 'commercial':
  //     menu_key = 'rheem-commercial-desktop'
  //     home_path = '/commercial'
  //     break
  // }
  res.locals.common.menus.solar = res.locals.common.menus[menu_key]
  res.locals.common.menus.solarfooter = res.locals.common.menus['rheem-solar-footer']

  res.locals.common.parent_slug = req.slug.split('/')[0]
  res.locals.common.home_path = home_path

  let url = require('url');
  let adr = req.url;
  let q = url.parse(adr, true);
  // console.log(q.host); //returns 'localhost:8080'
  // console.log(q.pathname); //returns '/default.htm'
  // console.log(q.search); //returns '?year=2017&month=february'

  res.locals.common.pathname = q.pathname

  /*
   * building desktop submenu items in groups of 3
   * and adding the slug
   */
  let menu = new Menu(null)
  res.locals.common.menus.solar = menu.build_submenu_item_groups(res.locals.common.menus.solar)

  /*
   * load the view data
   */
  let load_view_data = () => {
    let response = { view_name: req.view_name }

    if(res.locals.specific_data !== null) {
      return Promise.resolve(response)
    }

    // console.log('RESPONSE', response)

    let title_filter = req.slug.split('/').pop().replace(/\-/g, ' '),
      generic_page_key = `rs_generic_pages/${title_filter}`,
      product = new Product()

      // console.log('generic_page_key', generic_page_key)

    // check if page is a generic page, use Drupal's /generic_pages/<filter>
    return dal.get_all({ drupal: [generic_page_key] })
      .then(data => {
        // console.log('I AM HERE');
        // console.log(data.drupal[generic_page_key]);
        if(data.drupal[generic_page_key].length > 0) {
          response.view_name = 'generic_page'

          return Promise.resolve(data.drupal[generic_page_key].pop())
        }
        else {
          /*
           * if request is not a generic page and res.locals.specific_data is empty,
           * it means there was not a custom controller defined
           * so the data needs to be loaded in the default way: calling a drupal export view with req.view_name as its path
           */
           console.log('req.view_name', req.view_name);
          return dal.get_all({ drupal: [req.view_name] }).then(() => data.drupal[req.view_name].pop())
        }
      })
      .then(data => {
        res.locals.specific_data = data

      })
      .then(() => {

        res.locals.js.push('guides')

        return response
      })
  }

  /*
   * call load_view_data and build the view_data object
   * which is handed down to the layout
   */
  load_view_data()
    .then(response => {
      let view_data = res.locals.specific_data || {}
      view_data._view = response.view_name
      view_data._js = res.locals.js

      // common data
      view_data._common = res.locals.common
      view_data._common.useragent = req.useragent

      let breadcrumbs = new Breadcrumbs(req.path, view_data['breadcrumbs_title'] ? view_data['breadcrumbs_title'] : view_data.title)
      view_data._common.breadcrumbs = breadcrumbs.get_all()

      view_data._meta = {
        title: `${view_data.title} - ${view_data._common.title}`,
        description: view_data._common.meta_description
      }
      view_data._ = key => view_data[key] || key

      //log('rendering layout with')
      //log(view_data)

      res.render('layout', view_data)
    })
    .catch(next)
})

module.exports = router
