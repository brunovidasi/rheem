'use strict'

const request = require('request')

const categories = {
  "89": "Solar",
  "88": "Heat Pump"
}

const sub_category_list = [
  'Stellar Stainless Steel',
  'Rheem 491/492 Series Electric', 'Rheem 191/192 Series Electric',
  'RheemPlus', 'Rheem Compact', 'Rheem Stellar', 'Rheem 5 Star', 'Rheem 4 Star', 'Rheem Indoor', 'RheemPlus',
  '12L to 27L models', 'Metro Series', 'Pronto Series', 'Accessories',
  'Rheem Premier Hiline Roof System (Frost Protected)',
  'Rheem Hiline Roof System (Non Frost)',
  'Collectors',
  'Rheem Premier Loline Split Solar System (Frost Protected)',
  'Rheem Loline Split Solar System (Limited Frost Protection)',
  'MPi Series', 'HDi Series', 'Heavy Duty Electric',
  'Commercial Electric Heating Unit', 'Loline Direct Solar',
  'Premier Hiline', 'HS Series',
  'Commercial Raypak', 'Commercial Commpak', 'Commercial Storage Heaters',
  'On- Tap Azure', 'On- Tap Aqua', 'Lazer Eco', 'Lazer Office', 'Lazer Commercial',
  'Gas Pool Heating', 'Pool Heat Pumps', 'Pool Dehumidifiers', 'Pool Chillers', 'Pool Accessories', 'MPi Series', 'HDi Series'
]

class STCCalculator {
  constructor(data_url) {
    this.data_url = data_url
    this.tree = {}

    this.load = this.load.bind(this)
  }

  load() {
    return new Promise((resolve, reject) => {
      request(this.data_url, (error, response, body) => {
        if(error) {
          reject(error)
        }

        let csv_rows = body.split(/\n/)

        console.log('csv_rows');
        console.log(csv_rows);

        for(let i = 1; i < csv_rows.length; ++i) {
          csv_rows[i] = csv_rows[i].replace(/\n/g, '').replace(/\r/g, '')
          let row_array  = csv_rows[i].split(',')

          console.log('row_array')
          console.log(row_array)

          if(row_array.length < 9) {
            continue
          }

          let category = row_array[2], subcategory = row_array[3]

          if(!this.tree[category]) {
            this.tree[category] = {}
          }
          if(!this.tree[category][subcategory]) {
            this.tree[category][subcategory] = []
          }

          this.tree[category][subcategory].push({
            model_number: row_array[1],
            model_name: row_array[4],
            zones: [row_array[5], row_array[6], row_array[7], row_array[8], row_array[9]]
          })

          resolve(true)
        }
      })
    })
  }

  get_categories() {
    return categories
  }

  get_sub_category_list() {
    return sub_category_list
  }

  get_tree() {
    return this.tree;
  }
}

module.exports = STCCalculator
