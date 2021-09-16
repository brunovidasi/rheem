'use strict'

const fs = require('fs')
const request = require('request')

const get_json_data = (name) => {
  let path = __dirname + `/../../../data/${name}.json`

  return JSON.parse(fs.readFileSync(path))
}

class TankpakGasCalculator {

  constructor(params) {

    // json files
    this.models = get_json_data('tankpak_calculator');

    // params
    // this.model = params.model;
    this.units = params.units;
    this.temperature_rise = params.temperature_rise;

    this.load = this.load.bind(this);
  }

  load() {
    return new Promise((resolve, reject) => {
      console.log('TankpakGasCalculator::load')
      resolve()
    })
  }

  calculator(params) {

    console.log("TANKPAK GAS CALCULATOR");

    // STEP 1 - Calculate Hourly Thermal Input
    console.log("// STEP 1 - this.units:", this.units);

    if(this.units < 10) {
      this.units = "0" + this.units
    }

    let hourly_thermal_input = this.models[this.units]["hourly_thermal_input"];
    console.log("// STEP 1 - hourly_thermal_input:", hourly_thermal_input);

    // STEP 2 - Calculate Recovery
    console.log("// STEP 2 - this.temperature_rise:", this.temperature_rise);

    let efficiency = this.models[this.units]["efficiency"];
    console.log("// STEP 2 - efficiency:", efficiency);

    let max_hourly_recovery = this.get_recovery(hourly_thermal_input, efficiency, this.temperature_rise);
    console.log("// STEP 2 - max_hourly_recovery:", max_hourly_recovery);

    // STEP 3 - First Hour Capacity

    let storage_capacity_610340 = this.models[this.units]["610340"]["storage_capacity"];
    let no_storage_610340 = this.models[this.units]["610340"]["no_of_storage"];
    let storage_capacity_610430 = this.models[this.units]["610430"]["storage_capacity"];
    let no_storage_610430 = this.models[this.units]["610430"]["no_of_storage"];

    let first_hour_capacity_610340 = this.get_first_hour_capacity(max_hourly_recovery, storage_capacity_610340, no_storage_610340);
    let first_hour_capacity_610430 = this.get_first_hour_capacity(max_hourly_recovery, storage_capacity_610430, no_storage_610430);

    max_hourly_recovery = max_hourly_recovery.toFixed();
    first_hour_capacity_610340 = first_hour_capacity_610340.toFixed();
    first_hour_capacity_610430 = first_hour_capacity_610430.toFixed();

    return {
      "hourly_thermal_input": hourly_thermal_input,
      "max_hourly_recovery": max_hourly_recovery,
      "first_hour_capacity_610340": first_hour_capacity_610340,
      "first_hour_capacity_610430": first_hour_capacity_610430
    };
  }

  // Step 2 - rounded to the nearest whole number
  get_recovery(hourly_thermal_input, efficiency, temp_rise) {
    return (hourly_thermal_input * efficiency) / (0.004186 * temp_rise);
  }

  // Step 2 - First hour capacity = Recovery + (storage capacity x no of storage)
  get_first_hour_capacity(recovery, storage_capacity, no_storage) {
    return recovery + (storage_capacity * no_storage);
  }


}

module.exports = TankpakGasCalculator
