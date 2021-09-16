'use strict'

const fs = require('fs')
const redis = require('redis')
const ContentfulCms = require('../lib/ContentfulCms')
const Product = require('../model/Product')

let product_model = new Product()


class Search {

  constructor(dal) {
    this.dal = dal
    this.cache = redis.createClient()
    this.contentful = new ContentfulCms()
    this.tree = {}
  }

  get_products(q, categories) {
    let results = [], ids = {},
    url_params = {
      categories: categories
    },
      by_search = product_model.get_search_filtered([{ field: 'title', operator: 'match', value: q }], url_params)


    return Promise.all([by_search]).then(results => {
      let products = []

      if(results[0].length > 0) {
        products = products.concat(results[0])
      }

      return products
    })
  }

  get_pages(q) {

  }

}

module.exports = Search
