'use strict'

const request = require('request')
const contentful = require('contentful')
const marked = require('marked')

class ContentfulCms {
  constructor() {
    this.cms = contentful.createClient({
      accessToken: process.env.CONTENTFUL_ACCESS_TOKEN,
      space: process.env.CONTENTFUL_ACCESS_SPACE
    })

    this.get_parsed_data = this.get_parsed_data.bind(this)

    this.get = this.get.bind(this)

  }

  get_metadata(content_type) {
    return this.cms.getContentType(content_type)
      .then(response => {
        let metadata = {}

        response.fields.forEach(field => {
          metadata[field.name] = field
        })

        return metadata
      })
  }

  get_parsed_data(item, metadata) {
    if(item.fields) {
      let parsed_fields = { id: item.sys ? item.sys.id : null }

      for(let name in item.fields) {
        let meta = metadata[name],
          value = item.fields[name]

        if(metadata[name] && meta.type === 'Text') {
          value = marked(value)
        }

        parsed_fields[name] = this.get_parsed_data(value, metadata)
      }

      if(parsed_fields.title) {
        parsed_fields.slug = parsed_fields.title.toLowerCase().replace(/[\/\s]/g, '-').replace(/--/g, '-')
      }

      return parsed_fields
    }

    if(Array.isArray(item)) {
      return item.map(sub_item => this.get_parsed_data(sub_item, metadata))
    }

    return item
  }

  get(key, filters) {
    let query = { content_type: key },
      metadata = {}

    if(filters) {
      for(let parameter in filters) {
        query[parameter] = filters[parameter]
      }
    }

    return this.get_metadata(key)
      .then(metadata_response => {
        metadata = metadata_response

        return this.cms.getEntries(query)
      })
      .then(response => {
        let parsed_items = []

        response.items.forEach(item => {
          parsed_items.push(this.get_parsed_data(item, metadata))
        })

        return parsed_items
      })
      .catch(err => {
        console.log(err)
        throw err
      })
  }
}

module.exports = ContentfulCms
