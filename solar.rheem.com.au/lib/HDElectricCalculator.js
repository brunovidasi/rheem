'use strict'

const fs = require('fs')
const request = require('request')
const states_file = __dirname + '/../../../data/rccalculator_states.json'

const get_json_data = (name) => {
  let path = __dirname + `/../../../data/${name}.json`

  return JSON.parse(fs.readFileSync(path))
}

class HDElectricCalculator {

  constructor(params) {

    // json files
    this.models = get_json_data('hde_calculator');

    // params
    this.model = params.model;
    this.units = params.units;
    this.input = params.input;
    this.temperature_rise = params.temperature_rise;

    this.load = this.load.bind(this);
  }

  load() {
    return new Promise((resolve, reject) => {
      console.log('HDElectricCalculator::load')
      resolve()
    })
  }

  calculator(params) {

    console.log("HEAVY DUTY ELECTRIC CALCULATOR");

    // STEP 1 - Calculate Delivery
    console.log("// STEP 1 - this.units:", this.units);

    let delivery = this.models[this.model]["delivery"];
    console.log("// STEP 1 - delivery:", delivery);

    delivery = this.get_delivery(delivery, this.units);
    console.log("// STEP 1 - delivery:", delivery);

    // STEP 2 - Calculate Hourly Thermal Input
    console.log("// STEP 2 - this.input:", this.input);

    let input_size = this.models[this.model][this.input];
    console.log("// STEP 2 - input_size:", input_size);

    let hourly_thermal_input = this.get_hourly_thermal_input(input_size, this.units);
    console.log("// STEP 2 - hourly_thermal_input:", hourly_thermal_input);

    // STEP 3 - Calculate Max Hourly Recovery
    console.log("// STEP 3 - this.temperature_rise:", this.temperature_rise);

    let max_hourly_recovery = this.get_max_hourly_recovery(hourly_thermal_input, this.temperature_rise);
    console.log("// STEP 3 - max_hourly_recovery:", max_hourly_recovery);

    // STEP 4 - Calculate First Hour Delivery
    let first_hour_delivery = this.get_first_hour_recovery(delivery, max_hourly_recovery);
    console.log("// STEP 4 - first_hour_delivery:", first_hour_delivery);

    max_hourly_recovery = max_hourly_recovery.toFixed();
    first_hour_delivery = first_hour_delivery.toFixed();

    return {
      "delivery": delivery,
      "input_size": input_size,
      "hourly_thermal_input": hourly_thermal_input,
      "max_hourly_recovery": max_hourly_recovery,
      "first_hour_delivery": first_hour_delivery
    };
  }

  // Step 1 - Delivery = delivery X No Units
  get_delivery(delivery, unit) {
    return delivery * unit;
  }

  // Step 2 - Hourly Thermal Input = input (per element size) X No Units
  get_hourly_thermal_input(input_size, unit) {
    return input_size * unit;
  }

  // Step 3 - rounded to the nearest whole number
  get_max_hourly_recovery(hourly_thermal_input, temp_rise) {
    return (hourly_thermal_input * 3.6) / (0.004186 * temp_rise);
  }

  // Step 4 - delivery + max_hourly_recovery
  get_first_hour_recovery(delivery, max_hourly_recovery) {
    return delivery + max_hourly_recovery;
  }

}

module.exports = HDElectricCalculator
