'use strict'

// some comments are references to the diagram https://thehallway.atlassian.net/browse/RHEEM-60

const fs = require('fs')
const request = require('request')
const PostcodeZone = require('./PostcodeZone')

const postcode_zone_file = __dirname + '/../../../data/solar_water_heater_postcode_zone.json'

const shuffle_array = array => array.sort(() => Math.random() - 0.5)
const get_json_data = (name) => {
  let path = __dirname + `/../../../data/${name}.json`

  return JSON.parse(fs.readFileSync(path))
}

class HelpMeDecideTool {

  constructor(params) {
    this.postcode_zone = new PostcodeZone(postcode_zone_file)
    this.postcode_exclusion = get_json_data('help_me_decide_postcode_exclusion')
    this.products = get_json_data('help_me_decide_products')

    this.number_of_people = this.get_number_of_people(
      params.long_shower === 'true', params.number_of_bathrooms,
      params.spa === 'true', params.laundry === 'true', params.household
    )
    console.log('HelpMeDecideTool.number_of_people', this.number_of_people)

    this.number_of_bathrooms = parseInt(params.number_of_bathrooms)
    this.postcode = params.postcode
    this.state = ''

    this.energy_type = params.energy_type
    this.capacity = this.get_capacity(this.number_of_people, params.spa === 'true')

    this.load = this.load.bind(this)
  }

  load() {
    return new Promise((resolve, reject) => {
      console.log('HelpMeDecideTool::load')
      resolve()
    })
  }

  /*
   * Get products for the corresponding energy type and zone
   */
  get_products(energy_type, zone) {
    console.log('HelpMeDecideTool::get_options.energy_type', energy_type)
    console.log('HelpMeDecideTool::get_options.zone', zone)

    let people_from = 0, people_to = 0
    if(this.number_of_people % 2 == 0) {
      people_from = this.number_of_people - 1
      people_to = this.number_of_people
    }
    else {
      people_from = this.number_of_people
      people_to = this.number_of_people + 1
    }

    if(energy_type == "solar_electric" || energy_type == "solar_gas") {
      if(this.number_of_people > 6) {
        people_from = 5;
        people_to = 6;
      }
    } else {
      if(this.number_of_people > 8) {
        people_from = 7;
        people_to = 8;
      }
    }

    let products = this.products[energy_type][`people_${people_from}_${people_to}`][`zone_${zone}`]

    return products
  }

  get_decision() {
    let number_of_people = this.number_of_people // N
    let number_of_bathrooms = this.number_of_bathrooms // B
    let zone = this.postcode_zone.get_zone(this.postcode) // Z

    let non_solar_options = []
    let solar_options = []

    if(this.energy_type === '') { // i don't know
      console.log('HelpMeDecideTool::get_decision.energy_type', 'i don\'t know')

      let electric_options = this.get_products('electric', zone) // RE
      let gas_options = this.get_products('gas', zone) // RG

      // (11) select random results from RE and RG, one from options 1, one from options 2
      let options1 = shuffle_array([electric_options[0], gas_options[0]])
      let options2 = shuffle_array([electric_options[1], gas_options[1]])
      non_solar_options = [options1[0], options2[0]]

      // (20) get top result at random from solar options
      let solar_gas = this.get_products('solar_gas', zone)
      let solar_electric = this.get_products('solar_electric', zone)
      solar_options = shuffle_array([solar_gas[0], solar_electric[0]])
      solar_options.pop()
    }
    else { // electric, gas or solar
      let energy_options = this.get_products(this.energy_type, zone)

      console.log('HelpMeDecideTool::get_decision', 'this.energy_type', this.energy_type)
      console.log('HelpMeDecideTool::get_decision.energy_options', energy_options)

      switch(this.energy_type) {
        case 'electric':
          if(number_of_people <= 4 && this.is_postcode_excluded(this.postcode)) {
            console.log('HelpMeDecideTool::is_postcode_excluded', 'yes');
            non_solar_options = [energy_options[1], energy_options[2]]
          }
          else {
            console.log('HelpMeDecideTool::is_postcode_excluded', 'no');
            non_solar_options = [energy_options[0], energy_options[1]]
          }

          solar_options = this.get_products('solar_electric', zone)
          solar_options.pop()

          console.log('HelpMeDecideTool::get_decision.solar_options', solar_options)

          break;
        case 'gas':
          if(
            ((number_of_people === 3 || number_of_people === 4) && number_of_bathrooms > 2)
            ||
            (number_of_people >= 5 && number_of_bathrooms > 3)
          ) {
            non_solar_options = [energy_options[1], energy_options[2]]
          }
          else {
            non_solar_options = [energy_options[0], energy_options[1]]
          }

          solar_options = this.get_products('solar_gas', zone)
          solar_options.pop()

          console.log('HelpMeDecideTool::get_decision.solar_options', solar_options)

          break;
        case 'solar_gas':
        case 'solar_electric':
          non_solar_options = energy_options
          break;
      }
    }

    console.log('HelpMeDecideTool::get_decision.capacity', this.capacity)
    console.log('HelpMeDecideTool::get_decision.non_solar_options', non_solar_options)
    console.log('HelpMeDecideTool::get_decision.solar_options', solar_options)

    return {
      capacity: this.capacity,
      options: non_solar_options,
      solar_options: solar_options
    }
  }

  /*
   * number of people calculation
   */
  get_number_of_people(long_shower, number_of_bathrooms, spa, laundry, household) {
    console.log('HelpMeDecideTool::get_number_of_people')
    console.log('HelpMeDecideTool::get_number_of_people', 'long_shower', long_shower)
    console.log('HelpMeDecideTool::get_number_of_people', 'number_of_bathrooms', number_of_bathrooms)
    console.log('HelpMeDecideTool::get_number_of_people', 'spa', spa)
    console.log('HelpMeDecideTool::get_number_of_people', 'laundry', laundry)
    console.log('HelpMeDecideTool::get_number_of_people', 'household', household)

    long_shower = long_shower ? 1 : 0
    spa = spa ? 1 : 0
    laundry = laundry ? 2 : 0

    return long_shower + parseInt(number_of_bathrooms) + spa + laundry + parseInt(household)
  }

  /*
   * low, mid and high water capacity
   */
  get_capacity(number_of_people, spa) {
    let capacities = ['low', 'mid', 'high']
    let capacity_index = 0

    if(number_of_people > 0 && number_of_people <= 2) {
      capacity_index = spa ? 1 : 0
    }

    if(number_of_people >= 3 && number_of_people <= 4) {
      capacity_index = spa ? 2 : 1
    }

    if(number_of_people >= 5) {
      capacity_index = 2
    }

    return capacities[capacity_index]
  }

  /*
   * Check if a postcode is on the exclusion list
   */
  is_postcode_excluded(postcode) {
    console.log('HelpMeDecideTool::is_postcode_excluded', 'postcode', postcode)
    // let first_char = postcode.substring(0, 1)
    // if(first_char === '0') {
    //   postcode = postcode.substring(1)
    // }
    postcode = parseInt(postcode)

    let exclusion_list = this.postcode_exclusion["postcodes"]

    let is_excluded = postcode => {
      for(let i = 0; i < exclusion_list.length; i++) {
        if(exclusion_list[i] == postcode) {
          return true
        }
      }

      return false
    }

    // return this.state === 'nt' || is_excluded(postcode)
    return is_excluded(postcode)
  }
}

module.exports = HelpMeDecideTool
