'use strict'

const fs = require('fs')
const request = require('request')

const get_json_data = (name) => {
  let path = __dirname + `/../../../data/${name}.json`

  return JSON.parse(fs.readFileSync(path))
}

class HeatPumpCalculator {

  constructor(params) {

    // params
    this.model_number = params.model_number.trim();
    this.units = params.units;
    this.temperature = params.temperature;
    this.temperature_rise = params.temperature_rise;

    this.load = this.load.bind(this);
  }

  load() {
    return new Promise((resolve, reject) => {
      console.log('HeatPumpCalculator::load')
      resolve()
    })
  }

  calculator(params) {

    // json files
    if(this.model_number === "952016H0" ||
       this.model_number === "95201600" ||
       this.model_number === "952016HS" ||
       this.model_number === "953016H0" ||
       this.model_number === "953016HS" ||
       this.model_number === "95301600"
    ) { // Air to Water - A2W 16kW
      this.calculators = get_json_data('heat_pump_calculator_A2W_16kW');
      console.log('heat_pump_calculator_A2W_16kW');
    } else if(this.model_number === "952035H0" ||
       this.model_number === "95203500" ||
       this.model_number === "952035HS" ||
       this.model_number === "953035HS" ||
       this.model_number === "953035H0" ||
       this.model_number === "95303500"
    ) { // Air to Water - A2W 35kW
      this.calculators = get_json_data('heat_pump_calculator_A2W_35kW');
      console.log('heat_pump_calculator_A2W_35kW');
    } else if(this.model_number === "95401500" ||
       this.model_number === "9540150S"
    ) { // Water to Water - W2W 15kW
      this.calculators = get_json_data('heat_pump_calculator_W2W_15kW');
      console.log('heat_pump_calculator_W2W_15kW');
    } else if(this.model_number === "9540350S" ||
       this.model_number === "95403500"
    ) { // Water to Water - W2W 35kW
      this.calculators = get_json_data('heat_pump_calculator_W2W_35kW');
      console.log('heat_pump_calculator_W2W_35kW');
    } else {
      this.calculators = get_json_data('heat_pump_calculator');
      console.log('heat_pump_calculator');
    }

    console.log('this.model_number', this.model_number);
    console.log('this.calculators', this.calculators);

    console.log("HEAT PUMP CALCULATOR");

    // STEP 1 - Calculate output
    let output = this.calculators[this.temperature]["output"];
    output = this.multiply(output, this.units);

    console.log("// STEP 1 - this.temperature:", this.temperature);
    console.log("// STEP 1 - this.units:", this.units);
    console.log("// STEP 1 - output:", output);

    // STEP 2 - Calculate Recovery
    let recovery = this.calculators[this.temperature][this.temperature_rise];
    recovery = this.multiply(recovery, this.units);

    console.log("// STEP 2 - this.temperature_rise:", this.temperature_rise);
    console.log("// STEP 2 - recovery:", recovery);

    return {
      "output": output,
      "recovery": recovery
    };
  }

  multiply(value, unit) {
    return value * unit;
  }

}

module.exports = HeatPumpCalculator
