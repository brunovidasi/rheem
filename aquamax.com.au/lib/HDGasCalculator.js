'use strict'

const fs = require('fs')
const request = require('request')
const states_file = __dirname + '/../../../data/rccalculator_states.json'

const get_json_data = (name) => {
  let path = __dirname + `/../../../data/${name}.json`

  return JSON.parse(fs.readFileSync(path))
}

class HDGasCalculator {

  constructor(params) {

    // json files
    this.models = get_json_data('hdg_calculator');

    // params
    this.model = params.model;
    this.gas_type = params.gas_type;
    this.units = params.units;
    this.temperature_rise = params.temperature_rise;

    this.load = this.load.bind(this);
  }

  load() {
    return new Promise((resolve, reject) => {
      console.log('HDGasCalculator::load')
      resolve()
    })
  }

  calculator(params) {

    console.log("HEAVY DUTY GAS CALCULATOR");

    // STEP 1 - Calculate Storage Capacity
    console.log("// STEP 1 - this.units:", this.units);

    let storage_capacity = this.models[this.model]["storage_capacity"];
    console.log("// STEP 1 - storage_capacity:", storage_capacity);

    storage_capacity = this.get_storage_capacity(storage_capacity, this.units);
    console.log("// STEP 1 - storage_capacity:", storage_capacity);

    // STEP 2 - Calculate Hourly Thermal Input
    let input_size = this.models[this.model][this.gas_type];
    console.log("// STEP 2 - input_size:", input_size);

    let hourly_thermal_input = this.get_hourly_thermal_input(input_size, this.units);
    console.log("// STEP 2 - hourly_thermal_input:", hourly_thermal_input);

    // STEP 3 - Calculate Max Hourly Recovery
    console.log("// STEP 3 - this.temperature_rise:", this.temperature_rise);

    let efficiency = this.models[this.model]["efficiency"];
    console.log("// STEP 3 - efficiency:", efficiency);

    let max_hourly_recovery = this.get_max_hourly_recovery(hourly_thermal_input, efficiency, this.temperature_rise);
    console.log("// STEP 3 - max_hourly_recovery:", max_hourly_recovery);

    // STEP 4 - Calculate First Hour Delivery
    let delivery = this.models[this.model]["delivery"];
    console.log("// STEP 4 - delivery:", delivery);

    delivery = this.get_delivery(delivery, this.units);
    console.log("// STEP 4 - delivery:", delivery);

    let first_hour_delivery = this.get_first_hour_recovery(delivery, max_hourly_recovery);
    console.log("// STEP 4 - first_hour_delivery:", first_hour_delivery);

    max_hourly_recovery = max_hourly_recovery.toFixed();
    first_hour_delivery = first_hour_delivery.toFixed();

    if(max_hourly_recovery == 0) {
      first_hour_delivery = "NA";
    }

    return {
      "delivery": delivery,
      "input_size": input_size,
      "efficiency": efficiency,
      "storage_capacity": storage_capacity,
      "hourly_thermal_input": hourly_thermal_input,
      "max_hourly_recovery": max_hourly_recovery,
      "first_hour_delivery": first_hour_delivery
    };
  }

  // Step 1 - storage_capacity = storage_capacity X No Units
  get_storage_capacity(storage_capacity, unit) {
    return storage_capacity * unit;
  }

  // Step 2 - Hourly Thermal Input = input (per element size) X No Units
  get_hourly_thermal_input(input_size, unit) {
    return input_size * unit;
  }

  // Step 3 - rounded to the nearest whole number
  get_max_hourly_recovery(hourly_thermal_input, efficiency, temp_rise) {
    return (hourly_thermal_input * efficiency) / (0.004186 * temp_rise);
  }

  // STep 4 - get delivery
  get_delivery(delivery, unit) {
    return delivery * unit;
  }

  // Step 4 - delivery + max_hourly_recovery
  get_first_hour_recovery(delivery, max_hourly_recovery) {
    return delivery + max_hourly_recovery;
  }

}

module.exports = HDGasCalculator
