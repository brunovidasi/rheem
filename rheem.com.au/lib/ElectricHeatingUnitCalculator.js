'use strict'

const fs = require('fs')
const request = require('request')
const states_file = __dirname + '/../../../data/rccalculator_states.json'

const get_json_data = (name) => {
  let path = __dirname + `/../../../data/${name}.json`

  return JSON.parse(fs.readFileSync(path))
}

class ElectricHeatingUnitCalculator {

  constructor(params) {

    // json files
    this.model = get_json_data('ehc_calculator_model');
    this.storage_volume = get_json_data('ehc_calculator_storage_volume');

    // params
    this.tank_size = params.tank_size;
    this.element_location = params.element_location;
    this.tank_location = params.tank_location;
    this.input_kW = params.input_kW;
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

    console.log("ELECTRIC HEATING UNIT CALCULATOR");

    // STEP 1 - Calculate Recovery
    console.log("// STEP 1 - this.input_kW:", this.input_kW);
    console.log("// STEP 1 - this.temperature_rise:", this.temperature_rise);

    let recovery = this.get_recovery(this.input_kW, this.temperature_rise);

    console.log("// STEP 1 - recovery:", recovery);

    // STEP 2 - Calculate 1st hour delivery
    let storage_volume = this.storage_volume[this.tank_size][this.element_location]
    console.log("// STEP 2 - storage_volume:", storage_volume);

    let first_hour_delivery = this.get_first_hour_delivery(recovery, storage_volume);
    console.log("// STEP 2 - first_hour_delivery:", first_hour_delivery);

    // STEP 3 - Calculate time to heat
    let time_to_heat = this.get_time_to_heat(recovery, storage_volume);
    console.log("// STEP 3 - time_to_heat:", time_to_heat);

    // STEP 4 - Calculate model
    let model = this.model[this.input_kW][this.tank_location];
    console.log("// STEP 4 - model:", model);

    recovery = recovery.toFixed();
    first_hour_delivery = first_hour_delivery.toFixed();
    time_to_heat = time_to_heat.toFixed(2);

    time_to_heat = this.convert_time(time_to_heat);

    // STEP 5 - No results to show
    let no_results = false;

    console.log("// STEP 5 - this.input_kW", this.input_kW);
    console.log("// STEP 5 - this.tank_size", this.tank_size);

    if(this.input_kW >= 100 && this.tank_size <= 2000) {
      console.log("NO RESULTS TO SHOW 1");
      no_results = true;
    }

    if(this.input_kW >= 150 && this.tank_size <= 4000) {
      console.log("NO RESULTS TO SHOW 2");
      no_results = true;
    }

    return {
      "storage_volume": storage_volume,
      "recovery": recovery,
      "first_hour_delivery": first_hour_delivery,
      "time_to_heat": time_to_heat,
      "model": model,
      "no_results": no_results
    };
  }

  // Step 1 - Recovery = (kW x 3.6) / (0.004186 x Temperature rise)
  get_recovery(kW, temp_rise) {
    return (kW * 3.6) / (0.004186 * temp_rise);
  }

  // Step 2 - 1st Hour Delivery = Recovery + Top or Bottom Flange capacity
  get_first_hour_delivery(recovery, storage_volume) {
    return recovery + storage_volume;
  }

  // Step 3 - Time to heat = Top or Bottom Flange capacity / Recovery
  get_time_to_heat(recovery, storage_volume) {
    return storage_volume / recovery;
  }

  convert_time(time_to_heat) {
    let time = time_to_heat.split('.');
    let minutes = "0." + time[1];

    minutes = minutes * 60;
    minutes = minutes + "";
    minutes = minutes.split('.');
    return time[0] + "hr " + minutes[0] + "mins";
  }

}

module.exports = ElectricHeatingUnitCalculator
