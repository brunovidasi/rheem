'use strict'

const fs = require('fs')
const request = require('request')
const states_file = __dirname + '/../../../data/rccalculator_states.json'

const get_json_data = (name) => {
  let path = __dirname + `/../../../data/${name}.json`

  return JSON.parse(fs.readFileSync(path))
}

class RCCalculator {

  constructor(params) {

    // json files
    this.states = get_json_data('rccalculator_states');
    this.water_heater_type = get_json_data('running_cost_calculator');

    // params
    this.state = params.state;
    this.tariff = params.tariff;
    this.only_water_heater = params.only_water_heater;
    this.energy_rating = params.energy_rating;
    this.model = params.model;

    // params from RCC PAGE
    this.hot_water_heater = params.hot_water_heater;
    this.category = params.category;

    this.load = this.load.bind(this);
  }

  load() {
    return new Promise((resolve, reject) => {
      console.log('RCCalculator::load')
      resolve()
    })
  }

  calculator(params) {

    console.log("RUNNING COST CALCULATOR");

    let category = 0,
        only_water_heater = this.only_water_heater,
        slug = "";

    if (params.category == undefined) {
      console.log("// Starting from the RCC page");

      category = this.category;
      slug = this.hot_water_heater;

      if (slug.toLowerCase().indexOf("solar") >= 0) {
        category = "solar";
      }

    } else {
      console.log("// Starting from the PRODUCT page");
      category = params.category;

      if( this.energy_rating == ""
          || this.energy_rating == undefined
          || (  category == "heat-pumps"
                || category == "electric"
                || category == "solar"
            )
        ) {
        slug = category;
      } else {
        let energy_rating = Math.round(this.energy_rating);
        slug = category + "_" + energy_rating;
      }

      if (category == "solar") {
        let solar_boost = get_json_data('rccalculator_solar_products')
        solar_boost = solar_boost[this.model]

        if (solar_boost["fuel"] == "gas_electric") {

          if(this.tariff == "gas" || this.tariff == "lpg") {
            solar_boost["fuel"] = "gas";
          } else {
            solar_boost["fuel"] = "electric";
          }

        }
        slug = category + "-" + solar_boost["type"] + "-" + solar_boost["fuel"]
      }
    }

    if (category == undefined) {
      category = slug;
    }

    console.log(slug);



    let image = this.water_heater_type[slug]["image"];

    console.log("// STEP 0 - this.model:", this.model);
    console.log("// STEP 0 - slug:", slug);
    console.log("// STEP 0 - category:", category);
    console.log("// STEP 0 - image:", image);
    console.log("// STEP 0 - this.state:", this.state);
    console.log("// STEP 0 - this.tariff:", this.tariff);

    // STEP 1
    let temp_rise = this.states[this.state]["temp_rise"];
    let daily_energy = this.get_daily_energy(temp_rise);

    console.log("// STEP 1 - temp_rise:", temp_rise);
    console.log("// STEP 1 - daily_energy:", daily_energy);

    // STEP 2
    let efficiency = this.water_heater_type[slug]["efficiency"];
    let heat_loss = this.water_heater_type[slug]["heat_loss_per_day_mj"];
    let start_up_loss = this.water_heater_type[slug]["start_up_losses"];

    console.log("// STEP 2 - heat_loss (before):", heat_loss);

    heat_loss = this.get_heat_loss(heat_loss, this.tariff, temp_rise);

    let energy_used = this.get_energy_used(daily_energy, efficiency, heat_loss, start_up_loss);

    console.log("// STEP 2 - efficiency:", efficiency);
    console.log("// STEP 2 - heat_loss (after):", heat_loss);
    console.log("// STEP 2 - start_up_loss:", start_up_loss);
    console.log("// STEP 2 - energy_used:", energy_used);

    // STEP 3
    let fuel_type = this.water_heater_type[slug]["fuel_type"];
    let ave_solar_boost = 1;
    let c_kWh = 0;

    if(fuel_type == "electric") {
      ave_solar_boost = this.states[this.state]["ave_solar_contr_elec_boost"];
    } else if(fuel_type == "gas") {
      ave_solar_boost = this.states[this.state]["ave_solar_contr_gas_boost"];
    }

    let solar_saving = 0;

    if (category == "solar") {
      solar_saving = this.get_solar_saving(energy_used, ave_solar_boost);
    }

    console.log("// STEP 3 - fuel_type:", fuel_type);
    console.log("// STEP 3 - ave_solar_boost:", ave_solar_boost);
    console.log("// STEP 3 - solar_saving:", solar_saving);

    // STEP 4
    let energy_per_day = this.get_total_energy_per_day(energy_used, solar_saving);

    console.log("// STEP 4 - energy_per_day:", energy_per_day);

    // STEP 5
    let metric = "c/MJ";
    var metric_shown = "MJ";

    if(this.tariff == "domestic") {
      c_kWh = (this.states[this.state]["domestic"]) / 3.6;
      metric = "c/kWh";
      metric_shown = "kWh";
      only_water_heater = "no";
    } else if(this.tariff == "op1") {
      c_kWh = (this.states[this.state]["OP1"]) / 3.6;
      metric = "c/kWh";
      metric_shown = "kWh";
      only_water_heater = "no";
    } else if(this.tariff == "op2") {
      c_kWh = (this.states[this.state]["OP2"]) / 3.6;
      metric = "c/kWh";
      metric_shown = "kWh";
      only_water_heater = "no";
    } else if(this.tariff == "gas") {
      c_kWh = (this.states[this.state]["nat_gas"]) * 1;
      metric = "c/MJ";
      metric_shown = "MJ";
    } else if(this.tariff == "lpg") {
      c_kWh = (this.states[this.state]["LPG"]) / 25.3;
      metric = "$/L";
      metric_shown = "$/L";
      only_water_heater = "no";
    }

    let daily_supply_charge = this.states[this.state]["ng_daily_supply_charge"];
    let annual_running_cost = this.get_annual_running_cost(energy_per_day, solar_saving, c_kWh, daily_supply_charge, only_water_heater);

    console.log("// STEP 5 - c_kWh:", c_kWh);
    console.log("// STEP 5 - metric:", metric);
    console.log("// STEP 5 - daily_supply_charge:", daily_supply_charge);
    console.log("// STEP 5 - annual_running_cost:", annual_running_cost);

    // STEP 6
    let annual_green_house = this.get_annual_green_house_gas_emissions(fuel_type, energy_per_day);

    console.log("// STEP 6 - annual_green_house:", annual_green_house);

    // STEP 7 - getting values per year
    let annual_energy_used = energy_per_day * 365;

    // STEP 8 - TOTAL COST
    let total_cost = annual_running_cost;

    if(metric == "c/kWh"){
      annual_energy_used = annual_energy_used / 3.6;
      c_kWh = c_kWh * 3.6;
    }

    total_cost = total_cost.toFixed(2);
    c_kWh = c_kWh.toFixed(2);
    annual_energy_used = annual_energy_used.toFixed(2);
    annual_green_house = annual_green_house.toFixed(2);

    return {
      "image": image,
      "temp_rise": temp_rise,
      "daily_energy": daily_energy,
      "efficiency": efficiency,
      "heat_loss": heat_loss,
      "start_up_loss": start_up_loss,
      "energy_used": energy_used,
      "fuel_type": fuel_type,
      "ave_solar_boost": ave_solar_boost,
      "solar_saving": solar_saving,
      "energy_per_day": energy_per_day,
      "c_kWh": c_kWh,
      "metric": metric,
      "metric_shown": metric_shown,
      "daily_supply_charge": daily_supply_charge,
      "annual_running_cost": annual_running_cost,
      "annual_green_house": annual_green_house,
      "annual_energy_used": annual_energy_used,
      "total_cost": total_cost
    };
  }

  // Step 1 - calculate the daily energy contained in the water for the given location
  get_daily_energy(temp_rise) {
    /*
      Ed = L/day * 0.004186 * Dt
      where:
      Ed = daily energy (MJ)
      L/day = 200
      Dt = Temp rise for state based on state
    */
    return 200 * 0.004186 * temp_rise;
  }

  // Step 2 - Calculate the energy used for each water heater to meet the given load
  get_energy_used(daily_energy, efficiency, heat_loss, start_up_loss) {
    /*
    Ewh = (Ed/Eff) + HL + SL
    where:
    Ewh = Energy per water heater (MJ)
    Eff = efficincy of water heater/100
    HL = Heat Loss per day of water heater
    SL = start up losses of water heater
    */
    return (daily_energy / efficiency) + heat_loss + start_up_loss;
  }

  get_heat_loss(heat_loss, tariff, temp_rise) {

    if(tariff == "gas") {
      heat_loss = (heat_loss * temp_rise) / 45;
    } else {
      heat_loss = (heat_loss * temp_rise) / 55;
    }

    return heat_loss;
  }

  // Step 3 - calculate the solar saving for each water heater
  get_solar_saving(daily_energy, ave_solar_boost) {
    /*
    Note: only applicable if the current or desired water heater is a solar water heater
    Ss = Ewh * SCave
    where:
    SCave = Average Solar Contribution for state based on post code and the fuel source/100 (%)
    */
    return daily_energy * ave_solar_boost;
  }

  // Step 4 - calculate total energy per day for each water heater
  get_total_energy_per_day(daily_energy, solar_saving) {
    /*
    Et = Ewh - Ss
    where:
    Et = total energy per day (MJ)
    */
    return daily_energy - solar_saving;
  }

  // Step 5 - calculate annual running cost including gst, rounded to the nearest whole dollar
  get_annual_running_cost(energy_per_day, solar_saving, c_kWh, daily_supply_charge, only_water_heater) {
    /*
    Rc = 365 * (Et * $ / 100) + ($a/100) * 1.1
    where:
    $ = the equivalent c/MJ for the fuel type, for state based on post code
    $a = the daily access charge for natural gas for the state, if applicable
    Units of Measure and conversion:
    Electricity = c/kWh		divide by 3.6
    Natural Gas  = c/MJ		multiply by 1
    LPG = $/L		divide by 25.3
    */
    let rc = 0;

    if(only_water_heater == "yes") {
      rc = 365 * ((energy_per_day * c_kWh / 100) + (daily_supply_charge / 100)) * 1.1;
    } else {
      rc = 365 * (energy_per_day * c_kWh / 100) * 1.1;
    }

    return rc;
  }

  // Step 6 - Calculate the annual green house gas emissions, to two decimal places
  get_annual_green_house_gas_emissions(fuel_type, energy_per_day) {
    /*
    Gh nat gas and LPG= Et/1000*365*CO2/1000
    Gh electricity= Et/3.6*365*CO2/1000
    where:
    Gh = greenhouse gas emissions in tonnes CO2-e based on the state
    CO2 = kgCO2/GJ for Nat Gas and LPG and kgCO2/kWh for electricity
    Et = total energy per day in MJ
    */
    let gh = 0;
    let co2 = 0;

    if(fuel_type == "gas") {

      co2 = this.states[this.state]["nat_gas_kgCO2_eGJ"];
      gh = energy_per_day / 1000 * 365 * co2 / 1000;

    } else if(fuel_type == "electric") {

      co2 = this.states[this.state]["electricity_kgCO2_ekWh"];
      gh = energy_per_day / 3.6 * 365 * co2 / 1000;

    } else if(fuel_type == "lpg") {

      co2 = this.states[this.state]["LPG_kgCO2_eGJ"];
      gh = energy_per_day / 1000 * 365 * co2 / 1000;
    }

    return gh;
  }

}

module.exports = RCCalculator
