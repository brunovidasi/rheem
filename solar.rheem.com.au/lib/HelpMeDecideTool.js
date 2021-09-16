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

    // NEW
    this.number_of_people = this.get_number_of_people(
      params.number_of_bathrooms, params.laundry, params.household
    )
    console.log('HelpMeDecideTool.number_of_people', this.number_of_people)

    this.type_product = params.type_product
    this.type_product_2 = params.type_product_2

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

  // NEW ---------------------------------------------------------------------------------------------------

  /*
   * NEW - number of people calculation
   */
  get_number_of_people(number_of_bathrooms, laundry, household) {

    household = parseInt(household);
    number_of_bathrooms = parseInt(number_of_bathrooms);

    if(laundry == "0" || laundry == "No")
      laundry = 0;
    else
      laundry = 1;

    if(number_of_bathrooms > 2)
      number_of_bathrooms = number_of_bathrooms * 1.5;

    console.log('HelpMeDecideTool::get_number_of_people')
    console.log('HelpMeDecideTool::get_number_of_people', 'number_of_bathrooms', number_of_bathrooms)
    console.log('HelpMeDecideTool::get_number_of_people', 'laundry', laundry)
    console.log('HelpMeDecideTool::get_number_of_people', 'household', household)

    // return  household + number_of_bathrooms + laundry;

    let total = household + number_of_bathrooms + laundry;

    if (total >= 6) {
      total = 6;
    }

    return Math.floor(total);
  }


  // NEW

  get_all_results(array_loline_electric, array_loline_gas, array_hiline_electric, array_hiline_gas, array_ready_electric, array_heat_pump){

    console.log('GET ALL RESULTS - Number of people: ', this.number_of_people);
    console.log('GET ALL RESULTS - Type Product: ', this.type_product);
    console.log('GET ALL RESULTS - Type Product 2: ', this.type_product_2);
    console.log('GET ALL RESULTS - postcode: ', this.postcode);
    // console.log('GET ALL RESULTS - array_ready_electric: ', array_ready_electric);

    let number_of_people = this.number_of_people,
    postcode = this.postcode,
    results = [];


    if(number_of_people > 6)
      number_of_people = 6;

    if(this.type_product == "Roof mounted solar") {

      if(this.type_product_2 == "Gas boost" || this.type_product_2 == "Gas") {
        results = array_hiline_gas;
      } else {
        results = array_hiline_electric;
      }

    } else if (this.type_product == "Ground mounted solar") {

      if(this.type_product_2 == "Gas boost" || this.type_product_2 == "Gas") {
        results = array_loline_gas;
      } else {
        results = array_loline_electric;
      }

    } else if (this.type_product == "Heat Pumps") {

      results = array_heat_pump;

    } else if (this.type_product == "Solar ready tanks") {

      results = array_ready_electric;

    } else { // All products
      results = array_hiline_electric;
    }

    console.log('PRODUCTS - ', results);

    return results;
  }

  get_result(results) {

    return results["postcode_" + this.postcode]["people_" + this.number_of_people]

  }

  // NEW

  load_location_csv(postcode, csv_file_url) {
    let locations = []

    return new Promise((resolve, reject) => {
      request(csv_file_url, function (error, response, body) {
        let csv_rows = body.split(/\n/)

        for(var i = 1; i < csv_rows.length; ++i) {

            let row_array  = csv_rows[i].split('	') //tsv instead of csv

            if(row_array[2] == postcode) {
              let location_array = [];

              console.log('row_array[0]', row_array[0]);

              location_array = []
              location_array["category"] = row_array[0];
              location_array["boost"] = row_array[1];
              location_array["postcode"] = row_array[2];
              location_array["zone"] = row_array[3];
              location_array["stainless_steel"] = row_array[4];
              location_array["people_1"] = [];
              location_array["people_1"]["recommended"] = row_array[5];
              location_array["people_1"]["consider_1"] = row_array[6];
              location_array["people_1"]["consider_2"] = row_array[7].replace(/\r?\n|\r/g, "");
              location_array["people_2"] = [];
              location_array["people_2"]["recommended"] = row_array[8];
              location_array["people_2"]["consider_1"] = row_array[9];
              location_array["people_2"]["consider_2"] = row_array[10].replace(/\r?\n|\r/g, "");
              location_array["people_3"] = [];
              location_array["people_3"]["recommended"] = row_array[11];
              location_array["people_3"]["consider_1"] = row_array[12];
              location_array["people_3"]["consider_2"] = row_array[13].replace(/\r?\n|\r/g, "");
              location_array["people_4"] = [];
              location_array["people_4"]["recommended"] = row_array[14];
              location_array["people_4"]["consider_1"] = row_array[15];
              location_array["people_4"]["consider_2"] = row_array[16].replace(/\r?\n|\r/g, "");
              location_array["people_5"] = [];
              location_array["people_5"]["recommended"] = row_array[17];
              location_array["people_5"]["consider_1"] = row_array[18];
              location_array["people_5"]["consider_2"] = row_array[19].replace(/\r?\n|\r/g, "");
              location_array["people_6"] = [];
              location_array["people_6"]["recommended"] = row_array[20];
              location_array["people_6"]["consider_1"] = row_array[21];
              location_array["people_6"]["consider_2"] = row_array[22].replace(/\r?\n|\r/g, "");

              locations["postcode_" + row_array[2]] = location_array;
            }
        }

        // console.log('locations', locations);
        // console.log('locations');

        resolve(locations)
        // return locations;

      })


    })
  }

}

module.exports = HelpMeDecideTool
