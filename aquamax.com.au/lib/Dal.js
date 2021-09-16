'use strict'

const redis = require("redis")
const DrupalCms = require('./DrupalCms')
const ContentfulCms = require('./ContentfulCms')
const request = require('request')
const data_source_list = ['drupal', 'contentful']

class Dal {
  constructor() {
    this.data_sources = {
      'drupal': new DrupalCms(),
      'contentful': new ContentfulCms()
    }

    this.cache = redis.createClient()
    this.default_data_source = 'drupal'

    this.get = this.get.bind(this)

    this.load_common_data()
  }

  load_common_data() {
    this.get('common')
  }

  // @TODO refactor with a proper call and a config file
  // move it to the DrupalCms class
  get_menus() {
    let drupal_menus = ['mobile', 'desktop', 'solar', 'rheem-commercial-desktop', 'footer', 'rheem-solar-footer', 'rheem-aquamax-desktop', 'rheem-aquamax-footer']
    let promises = []

    let get_menu = function (menu_name) {
      let cms_menu_url = `${process.env.CMS_ENDPOINT}/entity/menu/${menu_name}/tree?_format=json`

      return new Promise((resolve, reject) => {
        request(cms_menu_url, (error, response, body) => {
          if(response.statusCode === 404 || !response.body) {
            error = {
              status: 404,
              message: `The cms url was not found: ${cms_url}`
            }

            if(response.message) {
              error.message = response.message
            }
          }

          if(error) {
            console.log('get_menus ERROR', error)
            return reject(error)
          }

          resolve(JSON.parse(response.body))
        })
      })
    }

    drupal_menus.forEach(menu_name => {
      promises.push(get_menu(menu_name))
    })

    return Promise.all(promises).then(values => {
      let menu_data = {
        drupal: {}
      }

      drupal_menus.forEach((menu_name, index) => {
        menu_data.drupal[menu_name] = values[index]
      })

      // specific code for drupal menus
      let build_drupal_menu_item = item => {
        let path = item.link.url

        // remove the domain and protocol and just work with the path
        if(path.match(/http[s]*/) && path.indexOf('//www.rheem.com.au') !== -1) {
          path = '/' + item.link.url.replace(/\/\//, '/').split('/').slice(2).join('/')
        }

        let menu_item = {
          label: item.link.title, entity_id: item.link.meta_data.entity_id,
          path: path, description: item.link.description || '',
          children: []
        }

        if(item.has_children) {
          item.subtree.forEach(sub_item => {
            menu_item.children.push(build_drupal_menu_item(sub_item))
          })
        }

        return menu_item
      }

      for(var menu_name in menu_data.drupal) {
        let menu = menu_data.drupal[menu_name]
        let parsed_menu = []

        menu.forEach(item => {
          parsed_menu.push(build_drupal_menu_item(item))
        })

        menu_data.drupal[menu_name] = parsed_menu
      }

      return menu_data
    })
  }

  get(key, source) {
    // @TODO refactor with a proper call and a config file
    if(key === 'menus') {
      return this.get_menus()
    }

    source = source || this.default_data_source
    let data_source = this.data_sources[source]
    let cache_key = `${source}.${key}`

    return new Promise((resolve, reject) => {
      this.cache.get(cache_key, (err, value) => {
        if(err) {
          return reject(err)
        }

        // HERE I DISABLED CACHE. UNCOMMENT TO ENABLE IT AGAIN
        // if(value) {
        //   console.log('CACHE', cache_key)
        //   return resolve(JSON.parse(value))
        // }

        data_source.get(key)
          .then(data => {
            console.log('SOURCE', cache_key)
            this.cache.set(cache_key, JSON.stringify(data))
            return resolve(data)
          })
          .catch(reject)
      })
    })
  }

  /**
   * map: an object with keys as sources, values as array of cms keys
   * for example: { drupal: ['common', 'index', 'widgets'], contentful: ['products'] }
   */
  get_all(map) {
    let promises = []
    let data = {}
    for(let source in map) {
      data[source] = {}
      map[source].forEach(key => {
        data[source][key] = {}
        promises.push(this.get(key, source))
      })
    }

    return Promise.all(promises).then(values => {
      for(let source in map) {
        map[source].forEach((key, index) => {
          data[source][key] = values[index]
        })
      }

      return data
    })
  }
}

module.exports = Dal
