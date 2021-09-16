'use strict'

const fs = require('fs')
const request = require('request')

const get_json_data = (name) => {
  let path = __dirname + `/../../../data/${name}.json`

  return JSON.parse(fs.readFileSync(path))
}

class CommpakGasCalculator {

  constructor(params) {

    // json files
    this.models = get_json_data('commpak_calculator');

    // params
    this.model = params.model;
    this.temperature_rise = params.temperature_rise;

    this.load = this.load.bind(this);
  }

  load() {
    return new Promise((resolve, reject) => {
      console.log('CommpakGasCalculator::load')
      resolve()
    })
  }

  calculator(params) {

    console.log("COMMPAK GAS CALCULATOR");

    let model = this.model;
    let units = model.substr(model.length - 2);

    // STEP 1 - Calculate Hourly Thermal Input
    console.log("// STEP 1 - this.units:", units);

    let hourly_thermal_input = this.models[units]["hourly_thermal_input"];
    console.log("// STEP 1 - hourly_thermal_input:", hourly_thermal_input);

    // STEP 2 - Calculate Max Hourly Recovery
    console.log("// STEP 2 - this.temperature_rise:", this.temperature_rise);

    let efficiency = this.models[units]["efficiency"];
    console.log("// STEP 2 - efficiency:", efficiency);

    let max_hourly_recovery = this.get_max_hourly_recovery(hourly_thermal_input, efficiency, this.temperature_rise);
    console.log("// STEP 2 - max_hourly_recovery:", max_hourly_recovery);

    // STEP 3 - Calculate Flow Rate
    let flow_rate = this.get_flow_rate(max_hourly_recovery);
    console.log("// STEP 3 - flow_rate:", flow_rate);

    max_hourly_recovery = max_hourly_recovery.toFixed();
    flow_rate = flow_rate.toFixed();

    return {
      "hourly_thermal_input": hourly_thermal_input,
      "max_hourly_recovery": max_hourly_recovery,
      "flow_rate": flow_rate
    };
  }

  // Step 2 - rounded to the nearest whole number
  get_max_hourly_recovery(hourly_thermal_input, efficiency, temp_rise) {
    return (hourly_thermal_input * efficiency) / (0.004186 * temp_rise);
  }

  // Step 3 - flow rate
  get_flow_rate(max_hourly_recovery) {
    return max_hourly_recovery / 60;
  }

}

module.exports = CommpakGasCalculator
