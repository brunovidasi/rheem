'use strict'

const shuffle_array = array => array.sort(() => Math.random() - 0.5)
const express = require('express')
const fs = require('fs')
const router = express.Router()
const Product = require('../model/Product')
const QuestionAnswer = require('../model/QuestionAnswer')

const RCCalculator = require('../lib/RCCalculator')
const ElectricHeatingUnitCalculator = require('../lib/ElectricHeatingUnitCalculator')
const HDElectricCalculator = require('../lib/HDElectricCalculator')
const HDGasCalculator = require('../lib/HDGasCalculator')
const RaypakGasCalculator = require('../lib/RaypakGasCalculator')
const HeatPumpCalculator = require('../lib/HeatPumpCalculator')
const CommpakGasCalculator = require('../lib/CommpakGasCalculator')
const TankpakGasCalculator = require('../lib/TankpakGasCalculator')

const get_json_data = (name) => {
  let path = __dirname + `/../../../data/${name}.json`

  return JSON.parse(fs.readFileSync(path))
}

router.get('/', (req, res, next) => {
  let log = req.app.locals.log, dal = req.app.locals.dal,
  qa = new QuestionAnswer(req.app.locals.dal),
  product = new Product()

  dal.get_all({ drupal: ['help', 'home'] })
    .then(data => {
      data = data.drupal

      res.locals.specific_data = data.help.pop()
      res.locals.specific_data.home = data.home.pop()

      res.locals.specific_data.hot_water = {
        title: res.locals.specific_data.home.rm4_title,
        subtitle: res.locals.specific_data.home.rm4_subtitle,
        button_url: res.locals.specific_data.home.rm4_button_url,
        button_text: res.locals.specific_data.home.rm4_button_text
      }
    })
    .then(() => qa.load()) // load troubleshooting questions
    .then(() => product.load_market_tree()) // load product market tree
    .then(() => {
      res.locals.specific_data.troubleshooting = shuffle_array(qa.get_group('Troubleshooting')).slice(0, 5)
      res.locals.specific_data.simple_product_tree = product.get_simple_product_tree()

      res.locals.js.push('guides')

      next()
    })
    .catch(next)
})

router.get('/running-cost-calculator', (req, res, next) => {
  let log = req.app.locals.log, dal = req.app.locals.dal,
  water_heater_type_data = get_json_data('water_heater_tarrif'),
  states = get_json_data('rccalculator_states'),
  water_heater_items = get_json_data('running_cost_calculator'),
  tariff_items = get_json_data('rccalculator_tariff')

  dal.get_all({ drupal: ['running_cost_calculator'] })
    .then(data => {
      data = data.drupal

      res.locals.specific_data = data.running_cost_calculator.pop()
      res.locals.specific_data.states = states
      res.locals.specific_data.water_heater_type_data = water_heater_type_data
      res.locals.specific_data.tariff_items = tariff_items
      res.locals.specific_data.water_heater_items = water_heater_items

      res.locals.js.push('rccalculator')

      next()
    })
    .catch(next)
})

router.post('/running-cost-calculator', (req, res, next) => {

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

router.post('/electric-heating-unit-calculator', (req, res, next) => {

  let response = {},
    params = req.params,
    ehc = new ElectricHeatingUnitCalculator(req.body)

    console.log(params)

  ehc.load()
    .then(() => {
      response = ehc.calculator(params)
      res.send(response)
    })

    .catch(error => {
      console.log('HelpMeDecide ERROR', error)
      res.status(500)
      res.send(error)
    })
})

router.post('/heavy-duty-electric-calculator', (req, res, next) => {

  let response = {},
    params = req.params,
    hde = new HDElectricCalculator(req.body)

    console.log(params)

  hde.load()
    .then(() => {
      response = hde.calculator(params)
      res.send(response)
    })

    .catch(error => {
      console.log('HelpMeDecide ERROR', error)
      res.status(500)
      res.send(error)
    })
})

router.post('/heavy-duty-gas-calculator', (req, res, next) => {

  let response = {},
    params = req.params,
    hdg = new HDGasCalculator(req.body)

    console.log(params)

  hdg.load()
    .then(() => {
      response = hdg.calculator(params)
      res.send(response)
    })

    .catch(error => {
      console.log('HelpMeDecide ERROR', error)
      res.status(500)
      res.send(error)
    })
})

router.post('/raypak-calculator', (req, res, next) => {

  let response = {},
    params = req.params,
    ray = new RaypakGasCalculator(req.body)

    console.log(params)

  ray.load()
    .then(() => {
      response = ray.calculator(params)
      res.send(response)
    })

    .catch(error => {
      console.log('HelpMeDecide ERROR', error)
      res.status(500)
      res.send(error)
    })
})

router.post('/heat-pump-calculator', (req, res, next) => {

  let response = {},
    params = req.params,
    hpc = new HeatPumpCalculator(req.body)

    console.log(params)

  hpc.load()
    .then(() => {
      response = hpc.calculator(params)
      res.send(response)
    })

    .catch(error => {
      console.log('HelpMeDecide ERROR', error)
      res.status(500)
      res.send(error)
    })
})

router.post('/commpak-calculator', (req, res, next) => {

  let response = {},
    params = req.params,
    com = new CommpakGasCalculator(req.body)

    console.log(params)

  com.load()
    .then(() => {
      response = com.calculator(params)
      res.send(response)
    })

    .catch(error => {
      console.log('HelpMeDecide ERROR', error)
      res.status(500)
      res.send(error)
    })
})

router.get('/tankpak-calculator', (req, res, next) => {
  let log = req.app.locals.log, dal = req.app.locals.dal

  dal.get_all({ drupal: ['running_cost_calculator'] })
    .then(data => {
      data = data.drupal

      res.locals.specific_data = data.running_cost_calculator.pop()

      res.locals.specific_data.units = { "1": "1", "2": "2", "3": "3", "4": "4", "5": "5", "6": "6", "7": "7", "8": "8", "9": "9", "10": "10", "12": "12", "14": "14", "16": "16", "18": "18" };
      res.locals.specific_data.temperature_rise = { "35": "35", "40": "40", "45": "45", "50": "50", "55": "55", "60": "60", "65": "65", "70": "70" };


      res.locals.js.push('rccalculator')
      res.locals.js.push('calculators')

      next()
    })
    .catch(next)
})

router.post('/tankpak-calculator', (req, res, next) => {

  let response = {},
    params = req.params,
    tan = new TankpakGasCalculator(req.body)

    console.log(params)

  tan.load()
    .then(() => {
      response = tan.calculator(params)
      res.send(response)
    })

    .catch(error => {
      console.log('HelpMeDecide ERROR', error)
      res.status(500)
      res.send(error)
    })
})

router.get('/faq', (req, res, next) => {
  let log = req.app.locals.log,
    qa = new QuestionAnswer(req.app.locals.dal)

  qa.load().then(() => {
    let faqs = qa.get_all()
    delete faqs['Troubleshooting']

    console.log(faqs)

    res.locals.specific_data = {
      title: 'FAQs',
      qa_groups: faqs,
      total: Object.keys(faqs).length
    }

    next()
  })
  .catch(next)
})

router.get('/troubleshooting', (req, res, next) => {
  let log = req.app.locals.log,
    qa = new QuestionAnswer(req.app.locals.dal)

    qa.load().then(() => {
      res.locals.specific_data = {
        title: 'Troubleshooting Guide',
        qas: qa.get_group('Troubleshooting')
      }

      next()
    })
    .catch(next)
})

router.get('/search', (req, res, next) => {
  let log = req.app.locals.log, dal = req.app.locals.dal

  dal.get_all({ drupal: ['help'] })
    .then(data => {
      data = data.drupal

      res.locals.specific_data = data.help.pop()
      res.locals.specific_data.title = 'Search'
      res.locals.specific_data.breadcrumbs_title = 'Search'

      res.locals.js.push('search')

      req.view_name = "search"
      next()
    })
    .catch(next)
})

router.get('/brochures', (req, res, next) => {
  let log = req.app.locals.log, dal = req.app.locals.dal

  dal.get_all({ drupal: ['brochures', 'brochure/help residential', 'brochure/help commercial'] })
    .then(data => {
      data = data.drupal

      res.locals.specific_data = data.brochures.pop()
      res.locals.specific_data.residential = data['brochure/help residential']
      res.locals.specific_data.commercial = data['brochure/help commercial']

      next()
    })
    .catch(next)
})

module.exports = router
