'use strict'

const shuffle_array = array => array.sort(() => Math.random() - 0.5)
const express = require('express')
const fs = require('fs')
const router = express.Router()
const ContentfulCms = require('../lib/ContentfulCms')
const RCCalculator = require('../lib/RCCalculator')
const Product = require('../model/Product')
const QuestionAnswer = require('../model/QuestionAnswer')

const get_json_data = (name) => {
  let path = __dirname + `/../../../data/${name}.json`

  return JSON.parse(fs.readFileSync(path))
}
let product = new Product()

let load_product_list = (req, res, next) => {
  if(req.sub_categories === null) {
    return next()
  }

  let params = req.params,
    category = product.get_category(params.market, params.category),
    market = product.get_market(params.market),
    dal = req.app.locals.dal,
    sub_category_filtered = "";

    if(typeof req.query.range !== 'undefined'){
      sub_category_filtered = req.query.range;
    }

  dal.get_all({ drupal: ['engineers_facility_managers', 'product_videos'] })
    .then(data => {
      data = data.drupal

      if(typeof req.sub_category_filtered !== 'undefined'){
        let sub_category_filtered = req.sub_category_filtered.range;
      }

      res.locals.specific_data = data.engineers_facility_managers.pop()
      res.locals.specific_data.product_videos = []

      data.product_videos.forEach(video => {

        var v_categories = video.video_product_category + ""
        v_categories = v_categories.split(',');

        v_categories.forEach(v_category => {



          var category_title = category.title.replace(/ /g, "-").toLowerCase()

          console.log('CATEGORY', category_title);
          console.log('V CATEGORY', v_categories);

          var p_category_title = category_title;
          if(p_category_title == 'gas-storage') {
            p_category_title = 'gas';
          }

          if(v_category.toLowerCase() == p_category_title) {
            res.locals.specific_data.product_videos.push(video)
          }
        })

      })
    })
    .then(() => product.get_list(req.sub_categories, params, req.query))

    .then(products => {
      let filter_data = [],
        range_filter = {
          label: 'Range',
          field: 'range',
          options: [],
          postfix: ''
        }

        products.forEach(function(product){
          console.log('all - ', product.title)
        })

      req.sub_categories.forEach(sub_category => {
        if(typeof sub_category.title !== 'undefined')
          range_filter.options.push({ label: sub_category.title, value: sub_category.id })
      })

      if(range_filter.options.length > 1)
        filter_data.push(range_filter)



      products.sort(function(a, b) {
        return a.maximum_capacity - b.maximum_capacity;
      });

      if(category.id == "7sAAagKs9i04geqcamMsu") { // Gas Storage
        products.sort(function(a, b) {
          return a.model - b.model;
        });
      } else if(category.id == "1K5bbC27ssyCuGWiuS8qO") { // Solar
        products.sort(function(a, b) {
          if(a.path.indexOf('/solar/collectors/') > -1)
            return 1;
          return a.maximum_capacity - b.maximum_capacity;
        });
      } else if(category.id == "5HKgE91P3yi22qY0Csmym2") { // Gas Continuous Flow
        products.sort(function(a, b) {
          if(a.path.indexOf('continuous-flow-accessories') > -1)
            return 1;
          return a.maximum_capacity - b.maximum_capacity;
        });
      } else if(category.id == "13dMmKEcJEYCc0IGwc8EoU") { // Pool Heating
        products.sort(function(a, b) {

          if(a.path.indexOf('/pool-accessories/') > -1) {
            return -1;
          }

          let nameA = a.title.toUpperCase();
          let nameB = b.title.toUpperCase();
          if (nameA < nameB) {
            return 1;
          }
          if (nameA > nameB) {
            return -1;
          }
        });
        products.reverse();
      } else if(category.id == "6txqj4wCUEyIWkkK4EKqgU") { // Commercial Gas
        if(sub_category_filtered == '6z4U7GnYas84QAC2wG2MEu'){
          console.log("sub_category_filtered - ", sub_category_filtered);
          products.sort(function(a, b) {
            let nameA = a.title.toUpperCase();
            let nameB = b.title.toUpperCase();
            if (nameA < nameB) {
              return 1;
            }
            if (nameA > nameB) {
              return -1;
            }
          });
          products.reverse();
        }

      }

      products.forEach(function(product){
        console.log('sort - ', product.title)
      })

      console.log("CATEGORY ID: ",category.id);

      res.locals.specific_data_2 = {
        title: `${category.title} - ${market.title} - Products`,
        breadcrumbs_title: category.title,
        sub_category: null,
        category: category,
        market: market,
        products: products,
        header: category,
        filter_data: filter_data.concat(product.get_filter_data())
      }

      res.locals.specific_data = Object.assign(res.locals.specific_data, res.locals.specific_data_2);

      if(params.sub_category) {
        res.locals.specific_data.sub_category = product.get_sub_category(params.market, params.category, params.sub_category)
        res.locals.specific_data.title = res.locals.specific_data.sub_category.title + ' - ' + res.locals.specific_data.title
        res.locals.specific_data.breadcrumbs_title = res.locals.specific_data.sub_category.title
        res.locals.specific_data.header = res.locals.specific_data.sub_category
      }

      req.view_name = 'products_list'

      next()
    })
    .catch(next)
}

router.use((req, res, next) => {
  res.locals.js.push('jquery.easy-autocomplete.min')
  res.locals.js.push('products')

  product.load_market_tree().then(next)
})

router.get('/residential/gas', (req, res, next) => {
  res.redirect('/products/residential/gas-storage');
});

router.get('/guides/:by/:id', (req, res, next) => {
  let params = req.params,
    sub_categories = [],
    search = null

  if(params.by === 'by-category' || params.by === 'by-subcategory') {
    if(params.by === 'by-category') {
      var residential = product.get_category('residential', null, params.id),
        commercial = product.get_category('commercial', null, params.id)

      sub_categories = residential ? residential.sub_categories : commercial.sub_categories
    }

    if(params.by === 'by-subcategory') {
      sub_categories.push({ id: params.id })
    }

    search = product.get_list(sub_categories)
  }
  else if(params.by === 'by-search') {
    search = product.search(params.id)
  }

  search
    .then(products => {
      let guides = []

      products.forEach(product => {
        let file_size = parseInt(product.guide.file.details.size) / 1000000,
          file_postfix = 'MB'

        if(file_size < 1) {
          file_size *= 1000
          file_postfix = 'KB'
        }

        let result = {
          id: product.id,
          title: product.guide.title,
          url: product.guide.file.url,
          content_type: product.guide.file.contentType.replace('application/', ''),
          size: file_size.toFixed(2) + file_postfix
        }

        guides.push(result)

        if(typeof product.guide2 !== 'undefined') {

          file_size = parseInt(product.guide2.file.details.size) / 1000000,
            file_postfix = 'MB'

          if(file_size < 1) {
            file_size *= 1000
            file_postfix = 'KB'
          }

          let result2 = {
            id: product.id,
            title: product.guide2.title,
            url: product.guide2.file.url,
            content_type: product.guide2.file.contentType.replace('application/', ''),
            size: file_size.toFixed(2) + file_postfix
          }

          guides.push(result2)

        }


      })

      res.send(guides)
    })
    .catch(next)
})

router.get('/:market/:category/:sub_category/:product', (req, res, next) => {

  let params = req.params, dal = req.app.locals.dal,
    water_heater_type_data = get_json_data('water_heater_tarrif'),
    states = get_json_data('rccalculator_states'),
    product_id = params.product.split('-').pop(),
    qa = new QuestionAnswer(req.app.locals.dal),
    tariff_items = get_json_data('rccalculator_tariff')

  product.get_one(product_id, params)
    .then(product => res.locals.specific_data = product)
    .then(() => qa.load()) // load troubleshooting questions
    .then(() => {
      res.locals.specific_data.troubleshooting = shuffle_array(qa.get_group('Troubleshooting')).slice(0, 5)
    })
    .then(() => { // load related products
      let sub_category = res.locals.specific_data.sub_category

      return product.get_list([sub_category], params)
    })
    .then(related_products => {

      var related_products_final = []

      related_products.forEach(related_product => {

      if(related_product.model != res.locals.specific_data.model) {
        related_products_final.push(related_product)
      }

      })

      res.locals.specific_data.related = shuffle_array(related_products_final).slice(0, 2)

    })
    .then(() => { // load related accessories
      if(Array.isArray(res.locals.specific_data.accessories_model))
        return product.get_list_by_models(res.locals.specific_data.accessories_model);
      return false;
    })
    .then(accessories => {
      res.locals.specific_data.accessories = accessories;
    })
    .then(data => dal.get_all({ drupal: ['running_cost_calculator'] })
    .then(data => {
      data = data.drupal

      res.locals.specific_data.rcc = data.running_cost_calculator.pop()
    }))
    .then(() => { // commercial performance calculators

      if(req.params.market == "commercial") {

        let sub_category_id = res.locals.specific_data.sub_category.id;
        let model = res.locals.specific_data.model;
        res.locals.specific_data.calculator = {};
        res.locals.specific_data.calculator.model = res.locals.specific_data.model;

        if(sub_category_id == "6z4U7GnYas84QAC2wG2MEu") { // Raypak

          var propane_models = ['B0992', 'B1412', 'B1922', 'B0200', 'B0280', 'B0350', 'B0430', 'B0658'];

          if(propane_models.includes(res.locals.specific_data.model)) {
            res.locals.specific_data.calculator.gas_type = { "natural": "Natural", "propane": "Propane" };
            res.locals.specific_data.calculator.gas_type_exist = true;
          } else {
            res.locals.specific_data.calculator.gas_type = { "natural": "Natural" };
            res.locals.specific_data.calculator.gas_type_exist = false;
          }

          res.locals.specific_data.calculator.units = { "1": "1", "2": "2", "3": "3", "4": "4", "5": "5", "6": "6", "7": "7", "8": "8" };

          res.locals.specific_data.calculator.temperature_rise = { "30": "30", "35": "35", "40": "40", "45": "45", "50": "50", "55": "55", "60": "60", "65": "65", "70": "70", "75": "75", "80": "80", "85": "85" };

        } else if(sub_category_id == "1JxosSjZQAKQgwSAigcCyk") { // Heavy Duty Electric

          res.locals.specific_data.calculator.units = { "1": "1", "2": "2", "3": "3", "4": "4", "5": "5", "6": "6", "7": "7", "8": "8" };
          res.locals.specific_data.calculator.temperature_rise = { "35": "35", "40": "40", "45": "45", "50": "50", "55": "55", "60": "60", "65": "65", "70": "70" };

          if(model == '613050') {
            res.locals.specific_data.calculator.input = { "3.6": "3.6", "4.8": "4.8"};
          } else {
            res.locals.specific_data.calculator.input = { "3.6": "3.6", "4.8": "4.8", "6.0": "6.0"};
          }

        } else if(sub_category_id == "3D97NdDx3WysqC8824AAqU") { // Heavy Duty Gas

          res.locals.specific_data.calculator.units = { "1": "1", "2": "2", "3": "3", "4": "4", "5": "5", "6": "6", "7": "7", "8": "8" };
          res.locals.specific_data.calculator.gas_type = { "natural": "Natural and SNG", "propane": "Propane", "butane": "Butane" };
          res.locals.specific_data.calculator.temperature_rise = { "35": "35", "40": "40", "45": "45", "50": "50", "55": "55", "60": "60", "65": "65", "70": "70" };

        } else if(sub_category_id == "RY9VYrwmOsU8YMWa0S6Q8") { // Electric Unit Heating

          let tank_size = get_json_data('ehc_calculator_storage_volume');
          let input_kW = get_json_data('ehc_calculator_model');

          res.locals.specific_data.calculator.tank_size = tank_size;
          res.locals.specific_data.calculator.input_kW = input_kW;
          res.locals.specific_data.calculator.element_location = { "top": "Top Flange", "bottom": "Bottom Flange"};
          res.locals.specific_data.calculator.tank_location = { "indoor": "Indoor", "outdoor": "Outdoor"};
          res.locals.specific_data.calculator.temperature_rise = { "20": "20", "25": "25", "30": "30", "35": "35", "40": "40", "45": "45", "50": "50", "55": "55", "60": "60", "65": "65", "70": "70", "75": "75", "80": "80", "85": "85" };

        } else if(sub_category_id == "22OwngQHSoImEIqgcEgqmm") { // Heat Pump

          res.locals.specific_data.calculator.units = { "1": "1", "2": "2", "3": "3", "4": "4", "5": "5", "6": "6" };
          res.locals.specific_data.calculator.temperature = { "0": "0", "5": "5", "10": "10", "15": "15", "20": "20", "25": "25", "30": "30", "35": "35", "40": "40" };
          res.locals.specific_data.calculator.temperature_rise = { "20": "20", "25": "25", "30": "30", "35": "35", "40": "40", "45": "45", "50": "50", "55": "55" };
          res.locals.specific_data.calculator.ambient_temperature = "Ambient Temperature";

        } else if (sub_category_id == "11ptokPA7aRBHY1YoTul6J") { // Heat Pump - Air  to water

          res.locals.specific_data.calculator.units = { "1": "1", "2": "2", "3": "3", "4": "4" };
          res.locals.specific_data.calculator.temperature = { "0": "0", "5": "5", "10": "10", "15": "15", "20": "20", "25": "25", "30": "30", "35": "35", "40": "40" };
          res.locals.specific_data.calculator.temperature_rise = { "20": "20", "25": "25", "30": "30", "35": "35", "40": "40", "45": "45", "50": "50", "55": "55" };
          res.locals.specific_data.calculator.ambient_temperature = "Ambient Temperature";

        } else if (sub_category_id == "6E2OKNo3hKGV73PZJwB9d1") { // Heat Pump - Water to water

          res.locals.specific_data.calculator.units = { "1": "1", "2": "2", "3": "3", "4": "4" };
          res.locals.specific_data.calculator.temperature = { "12": "12", "15": "15", "20": "20", "25": "25", "30": "30", "35": "35" };
          res.locals.specific_data.calculator.temperature_rise = { "20": "20", "25": "25", "30": "30", "35": "35", "40": "40", "45": "45", "50": "50", "55": "55" };
          res.locals.specific_data.calculator.ambient_temperature = "Evaporator Entering Temperature";

        } else if(sub_category_id == "1LlEchnBk8kgse6cOCUI4q") { // Commpak

          res.locals.specific_data.calculator.temperature_rise = { "20": "20", "25": "25", "30": "30", "35": "35", "40": "40", "45": "45", "50": "50", "55": "55", "60": "60", "65": "65", "70": "70", "75": "75" };

        } else if (sub_category_id == "65UK3m0dtSuu6SOsMiEQOu") { // Tankpak

          res.locals.specific_data.calculator.units = { "1": "1", "2": "2", "3": "3", "4": "4", "5": "5", "6": "6", "7": "7", "8": "8", "9": "9", "10": "10", "12": "12", "14": "14", "16": "16", "18": "18" };
          res.locals.specific_data.calculator.temperature_rise = { "35": "35", "40": "40", "45": "45", "50": "50", "55": "55", "60": "60", "65": "65", "70": "70" };
        }

      }

    })
    .then(() => {

      let market = product.get_market(req.params.market)
      market.slug = req.params.market

      res.locals.specific_data.market = market
      res.locals.specific_data.states = states
      res.locals.specific_data.water_heater_type_data = water_heater_type_data
      res.locals.specific_data.category = req.params.category

      // if solar, we need a fuel_type coming from the contentful
      if (req.params.category == "gas" || req.params.category == "electric") {
        res.locals.specific_data.tariff_items = tariff_items[req.params.category]
      } else if (req.params.category == "gas-continuous-flow") {
        res.locals.specific_data.tariff_items = tariff_items["gas"]
      } else if (req.params.category == "heat-pumps") {
        res.locals.specific_data.tariff_items = tariff_items["electric"]
      } else if (req.params.category == "solar") {

        let solar_boost = get_json_data('rccalculator_solar_products')
        solar_boost = solar_boost[res.locals.specific_data.model]

        if(typeof solar_boost !== 'undefined') {
          if(solar_boost["fuel"] == "gas") {
            res.locals.specific_data.tariff_items = tariff_items["gas"]
          } else if (solar_boost["fuel"] == "electric") {
            res.locals.specific_data.tariff_items = tariff_items["electric"]
          } else {
            res.locals.specific_data.tariff_items = tariff_items["gas_electric"]
          }
        } else {
          res.locals.specific_data.tariff_items = tariff_items["gas_electric"]
        }

      } else {
        res.locals.specific_data.tariff_items = tariff_items["gas_electric"]
      }

      if (res.locals.specific_data.frost_protected === undefined)
        res.locals.specific_data.frost_protected = "No";

      if (res.locals.specific_data.powerSupply === undefined)
        res.locals.specific_data.powerSupply = "0";

      if (res.locals.specific_data.efficiency === undefined)
        res.locals.specific_data.efficiency = "0";

      if (res.locals.specific_data.energy_rating === undefined)
        res.locals.specific_data.energy_rating = "n/a";

      if (res.locals.specific_data.number_of_people === undefined)
        res.locals.specific_data.number_of_people = "0";

      if (res.locals.specific_data.number_people === undefined)
        res.locals.specific_data.number_people = "0";

      if (res.locals.specific_data.maximum_capacity_alphanumeric === undefined)
        res.locals.specific_data.maximum_capacity_alphanumeric = "";

      // if (typeof res.locals.specific_data.diagram === undefined)
      //   res.locals.specific_data.diagram = "undefined";
      //
      // if (typeof res.locals.specific_data.specification_document === undefined)
      //   res.locals.specific_data.specification_document = "specification_document";

      res.locals.js.push('rccalculator')
      res.locals.js.push('calculators')

      req.view_name = 'products_detail'

      console.log(res.locals.specific_data);

      next()
    })

    .catch(next)
})

router.post('/:market/:category/:sub_category/:product', (req, res, next) => {

  let response = {},
    params = req.params,
    rcc = new RCCalculator(req.body)

    console.log(params)

  rcc.load()
    .then(() => {
      response = rcc.calculator(params)
      res.send(response)
    })

    .catch(error => {
      console.log('HelpMeDecide ERROR', error)
      res.status(500)
      res.send(error)
    })
})

router.get('/:market/:category/:sub_category', (req, res, next) => {
  let params = req.params

  req.sub_categories = [product.get_sub_category(
    params.market, params.category, params.sub_category
  )]

  next()
}, load_product_list)

router.get('/compare/:product_ids', (req, res, next) => {
  let product_ids = req.params.product_ids.split(',')

  product.get_list_by_ids(product_ids).then(products => {
    res.locals.specific_data = {
      title: 'Compare Products',
      products: products
    }

    console.log(res.locals.specific_data);

    res.locals.js.push('products_compare')

    req.view_name = 'products_compare'

    next()
  })
})

router.get('/:market/:category', (req, res, next) => {
  let params = req.params,
    category = {}

  if(params.market === 'residential') {
    req.session.flow = 'residential'
  } else if (params.market === 'commercial') {
    req.session.flow = 'commercial'
  }

  if(params.market === 'compare' || (params.market === 'residential' && params.category === 'help-me-decide')) {
    req.sub_categories = null

    return next()
  }

  category = product.get_category(params.market, params.category)
  req.sub_categories = category.sub_categories

  if(
    category.sub_categories.length === 1 &&
    params.category === category.sub_categories[0].slug
  ) {
    category.sub_categories = []
  }

  // req.query - I GOT THE RANGE HERE
  req.sub_category_filtered = req.query

  console.log('RANGE', req.sub_category_filtered)

  next()
}, load_product_list)

router.get('/search', (req, res, next) => {
  let query = req.query.q

  product.search(query)
    .then(results => res.send(results))
    .catch(next)
})

router.get('/:market', (req, res, next) => {
  let params = req.params,
    market = product.get_market(params.market)

    if(params.market === 'residential') {
      req.session.flow = 'residential'
    } else if (params.market === 'commercial'){
      req.session.flow = 'commercial'
    }

  if(typeof market === 'undefined') {
    return next()
  }

  res.locals.specific_data = {
    title: `Products - ${market.title}`,
    market: market
  }

  next()
})

router.get('/', (req, res, next) => {
  let log = req.app.locals.log, dal = req.app.locals.dal

  res.locals.specific_data = {
    title: 'Products'
  }

  next()
})

module.exports = router
