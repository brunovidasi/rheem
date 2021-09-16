'use strict'

const request = require('request')

class DrupalCms {
  constructor() {
    this.get = this.get.bind(this)
    this.get_parsed_data = this.get_parsed_data.bind(this)
  }

  // assumes json array
  // TODO check if it is array
  get_parsed_data(json) {
    let source_data = JSON.parse(json)
    let data = []

    // console.log('PARSED DATA OF PARAGRAPH', source_data);

    source_data.forEach(item => {
      let parsed_item

      if(typeof item.nid !== 'undefined') {
        parsed_item = { id: item.nid[0].value, title: item.title[0].value }
        data.push(parsed_item)
      } else {
        parsed_item = { id: item.id[0].value, title: item.parent_field_name[0].value }
        data.push(parsed_item)
      }

      for(let field_name in item) {

        if(!item[field_name].length) {
          continue
        }

        let new_field_name = field_name.replace('field_', '')
        let item_data = item[field_name][0]
        parsed_item[new_field_name] = null

        // file data
        if('target_type' in item_data && item_data.target_type === 'file') {
          parsed_item[new_field_name] = item_data
        }

        // text data
        if(item[field_name].length === 1 && 'value' in item[field_name][0]) {
          parsed_item[new_field_name] = item_data.value

          if(field_name == "body") {
            if(typeof item_data.summary !== 'undefined') {
              parsed_item["summary"] = item_data.summary
            }
          }
        }
        else if(item[field_name].length > 1) { // array data
          parsed_item[new_field_name] = []
          item[field_name].forEach(item => {
            if('value' in item) {
              parsed_item[new_field_name].push(item.value)
            }
          })
        }

        if(field_name == 'path') {
          parsed_item.alias = item.path[0].alias
        }
      }
      //
      // console.log('parsed_item', parsed_item);


      if(parsed_item.title) {
        let new_slug = parsed_item.title.toLowerCase().replace('-', '+')
        parsed_item.slug = new_slug.replace(/[\/\s]/g, '-')
      }

      // if(parsed_item.alias) {
      //   console.log('parsed_item alias ', parsed_item.alias.substring(1));
      //   parsed_item.slug = parsed_item.alias.substring(1)
      // }

      console.log('parsed_item slug ', parsed_item.slug);


    })

    return data
  }

  get(key) {
   // Adding format url to support new Drupal 8.5
      let format = "?_format=json";
   let cms_url = `${process.env.CMS_ENDPOINT}/${key}${format}`

    console.log('DrupalCms::get', key, cms_url)

    return new Promise((resolve, reject) => {
      request(cms_url, (error, response, body) => {
        if(error) {
          return reject(error)
        }

        if(response.statusCode !== 200) {
          error = {
            status: response.statusCode,
            message: response.statusMessage + ' | ' + cms_url
          }

          return reject(error)
        }

        let data = this.get_parsed_data(response.body)

        return resolve(data)
      })
    })
  }
}

module.exports = DrupalCms
