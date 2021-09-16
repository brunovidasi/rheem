'use strict'

const fs = require('fs')
const request = require('request')

const get_json_data = (name) => {
  let path = __dirname + `/../../../data/${name}.json`

  return JSON.parse(fs.readFileSync(path))
}

class RaypakGasCalculator {

  constructor(params) {

    // json files
    this.models = get_json_data('raypak_calculator');

    // params
    this.model = params.model;
    this.gas_type = params.gas_type;
    this.units = params.units;
    this.temperature_rise = params.temperature_rise;

    this.load = this.load.bind(this);
  }

  load() {
    return new Promise((resolve, reject) => {
      console.log('RaypakGasCalculator::load')
      resolve()
    })
  }

  calculator(params) {

    console.log("RAYPAK GAS CALCULATOR");

    // STEP 1 - Calculate Hourly Thermal Input
    console.log("// STEP 1 - this.model:", this.model);
    console.log("// STEP 1 - this.gas_type:", this.gas_type);

    let input = this.models[this.model]["hourly_thermal_input"][this.gas_type];
    console.log("// STEP 1 - input:", input);

    let hourly_thermal_input = this.get_hourly_thermal_input(input, this.units);
    console.log("// STEP 1 - hourly_thermal_input:", hourly_thermal_input);

    // STEP 2 - Calculate output
    let output = this.models[this.model]["output"][this.gas_type];
    output = this.get_output(output, this.units);

    console.log("// STEP 2 - output:", output);

    // STEP 3 - Calculate Max Hourly Recovery
    console.log("// STEP 3 - this.temperature_rise:", this.temperature_rise);

    let efficiency = this.models[this.model]["efficiency"][this.gas_type];
    console.log("// STEP 3 - efficiency:", efficiency);

    let max_hourly_recovery = this.get_max_hourly_recovery(hourly_thermal_input, efficiency, this.temperature_rise);
    console.log("// STEP 3 - max_hourly_recovery:", max_hourly_recovery);

    max_hourly_recovery = max_hourly_recovery.toFixed();

    return {
      "hourly_thermal_input": hourly_thermal_input,
      "output": output,
      "max_hourly_recovery": max_hourly_recovery
    };
  }

  // Step 1 - Hourly Thermal Input = input (per element size) X No Units
  get_hourly_thermal_input(input_size, unit) {
    return input_size * unit;
  }

  // Step 2 - output = output (per element size) X No Units
  get_output(output, unit) {
    return output * unit;
  }

  // Step 3 - rounded to the nearest whole number
  get_max_hourly_recovery(hourly_thermal_input, efficiency, temp_rise) {
    return (hourly_thermal_input * efficiency) / (0.004186 * temp_rise);
  }

}

module.exports = RaypakGasCalculator
