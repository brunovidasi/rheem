// EHC CALCULATOR
$('.ehc_calculator .calculator_result').hide();
$('.ehc_calculator .validation').hide();

$('.ehc_calculator .estimate').on("click", function () {

  $('.ehc_calculator .calculator_result').hide();
  $('.ehc_calculator .validation').hide();
  $('.ehc_calculator .calculator_result_text').html("");

  var tank_size = $('.ehc_calculator input[name="tank_size"]').val();
  var element_location = $('.ehc_calculator input[name="element_location"]').val();
  var input_kW = $('.ehc_calculator input[name="input_kW"]').val();
  var tank_location = $('.ehc_calculator input[name="tank_location"]').val();
  var temperature_rise = $('.ehc_calculator input[name="temperature_rise"]').val();

  if (tank_size == "" || element_location == "" || input_kW == "" || tank_location == "" || temperature_rise == "" || (temperature_rise < 20 || temperature_rise > 85)) {
    $('.ehc_calculator .validation').show();
    return false;
  }

  var params = {
    tank_size: tank_size,
    element_location: element_location,
    input_kW: input_kW,
    tank_location: tank_location,
    temperature_rise: temperature_rise
  };

  $.post("/help/electric-heating-unit-calculator", params).done(function (response) {

    $('.ehc_calculator .model_number').html(response.model);
    $('.ehc_calculator .storage_volume').html(response.storage_volume);
    $('.ehc_calculator .first_hour_delivery').html(response.first_hour_delivery + " L");
    $('.ehc_calculator .time_to_heat').html(response.time_to_heat + "");
    $('.ehc_calculator .recovery').html(response.recovery + " L/hr");

    if(response.no_results){
      $('.ehc_calculator .calculator_result_text').html("The selected element input rating is not available for the selected tank size <br />");
    } else {
      $('.ehc_calculator .calculator_result').show();
      $('.ehc_calculator .calculator_result_text').html("");
    }



   })
})

$('.ehc_calculator input[name=tank_size]').on("change", function () {

  var tank_size = $(this).val();

  var input = $(".ehc_calculator .input_kW").val();

  $(".ehc_calculator .input_kW .dropdown-item").each(function(index) {
    $(this).show();

    input_kW = $(this).text()

    if(input_kW >= 100 && tank_size <= 2000) {
      $(this).hide();
    }

    if(input_kW >= 150 && tank_size <= 4000) {
      $(this).hide();
    }

  });

});


// HDE CALCULATOR
$('.hde_calculator .calculator_result').hide();
$('.hde_calculator .validation').hide();

$('.hde_calculator .estimate').on("click", function () {

  $('.hde_calculator .calculator_result').hide();
  $('.hde_calculator .validation').hide();

  var units = $('.hde_calculator input[name="units"]').val();
  var model = $('.hde_calculator input[name="model"]').val();
  var input = $('.hde_calculator input[name="input"]').val();
  var temperature_rise = $('.hde_calculator input[name="temperature_rise"]').val();

  if (units == "" || model == "" || input == "" ||  temperature_rise == "" || (temperature_rise < 20 || temperature_rise > 85)) {
    $('.hde_calculator .validation').show();
    return false;
  }

  var params = {
    units: units,
    model: model,
    input: input,
    temperature_rise: temperature_rise
  };

  $.post("/help/heavy-duty-electric-calculator", params).done(function (response) {

    $('.hde_calculator .delivery').html(response.delivery + " L");
    $('.hde_calculator .recovery').html(response.max_hourly_recovery + " L/hr");
    $('.hde_calculator .first_hour_delivery').html(response.first_hour_delivery + " L");

    $('.hde_calculator .calculator_result').show();

  })
})

// HDG CALCULATOR
$('.hdg_calculator .calculator_result').hide();
$('.hdg_calculator .validation').hide();

$('.hdg_calculator .estimate').on("click", function () {

  $('.hdg_calculator .calculator_result').hide();
  $('.hdg_calculator .validation').hide();

  var units = $('.hdg_calculator input[name="units"]').val();
  var gas_type = $('.hdg_calculator input[name="gas_type"]').val();
  var model = $('.hdg_calculator input[name="model"]').val();
  var temperature_rise = $('.hdg_calculator input[name="temperature_rise"]').val();

  if (units == "" || gas_type == "" || model == "" ||  temperature_rise == "" || (temperature_rise < 20 || temperature_rise > 85)) {
    $('.hdg_calculator .validation').show();
    return false;
  }

  var params = {
    units: units,
    gas_type: gas_type,
    model: model,
    temperature_rise: temperature_rise
  };

  $.post("/help/heavy-duty-gas-calculator", params).done(function (response) {

    $('.hdg_calculator .storage_capacity').html(response.storage_capacity + " L");
    $('.hdg_calculator .hourly_thermal_input').html(response.hourly_thermal_input + " MJ");
    $('.hdg_calculator .max_hourly_recovery').html(response.max_hourly_recovery + " L");
    $('.hdg_calculator .first_hour_delivery').html(response.first_hour_delivery + " L");

    $('.hdg_calculator .calculator_result').show();

  })
})

// HEAT PUMP CALCULATOR
$('.hp_calculator .calculator_result').hide();
$('.hp_calculator .validation').hide();

$('.hp_calculator .estimate').on("click", function () {

  $('.hp_calculator .calculator_result').hide();
  $('.hp_calculator .validation').hide();

  var units = $('.hp_calculator input[name="units"]').val();
  var temperature = $('.hp_calculator input[name="temperature"]').val();
  var temperature_rise = $('.hp_calculator input[name="temperature_rise"]').val();
  var model_number = $('.hp_calculator input[name="model_number"]').val();

  if (units == "" || temperature == "" ||  temperature_rise == "" || (temperature_rise < 20 || temperature_rise > 55)) {
    $('.hp_calculator .validation').show();
    return false;
  }

  var params = {
    units: units,
    temperature: temperature,
    temperature_rise: temperature_rise,
    model_number: model_number
  };

  $.post('/help/heat-pump-calculator', params).done(function (response) {

    $('.hp_calculator .output').html(response.output + " kW");
    $('.hp_calculator .recovery').html(response.recovery + " L/hr");

    $('.hp_calculator .calculator_result').show();

  })
})

// RAYPAK CALCULATOR
$('.ray_calculator .calculator_result').hide();
$('.ray_calculator .validation').hide();

$('.ray_calculator .estimate').on("click", function () {

  $('.ray_calculator .calculator_result').hide();
  $('.ray_calculator .validation').hide();

  var units = $('.ray_calculator input[name="units"]').val();
  var gas_type = $('.ray_calculator input[name="gas_type"]').val();
  var model = $('.ray_calculator input[name="model"]').val();
  var temperature_rise = $('.ray_calculator input[name="temperature_rise"]').val();

  if (units == "" || gas_type == "" || model == "" ||  temperature_rise == "" || (temperature_rise < 20 || temperature_rise > 85)) {
    $('.ray_calculator .validation').show();
    return false;
  }

  var params = {
    units: units,
    gas_type: gas_type,
    model: model,
    temperature_rise: temperature_rise
  };

  $.post('/help/raypak-calculator', params).done(function (response) {

    $('.ray_calculator .hourly_thermal_input').html(response.hourly_thermal_input + " MJ");
    $('.ray_calculator .max_hourly_recovery').html(response.max_hourly_recovery + " L/hr");
    $('.ray_calculator .output').html(response.output + " kW");

    $('.ray_calculator .calculator_result').show();

  })
})

// COMMPAK CALCULATOR
$('.com_calculator .calculator_result').hide();
$('.com_calculator .validation').hide();

$('.com_calculator .estimate').on("click", function () {

  $('.com_calculator .calculator_result').hide();
  $('.com_calculator .validation').hide();

  var units = $('.com_calculator input[name="units"]').val();
  var gas_type = $('.com_calculator input[name="gas_type"]').val();
  var model = $('.com_calculator input[name="model"]').val();
  var temperature_rise = $('.com_calculator input[name="temperature_rise"]').val();

  if (temperature_rise == "" || (temperature_rise < 20 || temperature_rise > 75)) {
    $('.com_calculator .validation').show();
    return false;
  }

  var params = {
    model: model,
    temperature_rise: temperature_rise
  };

  $.post('/help/commpak-calculator', params).done(function (response) {

    $('.com_calculator .hourly_thermal_input').html(response.hourly_thermal_input + " MJ");
    $('.com_calculator .max_hourly_recovery').html(response.max_hourly_recovery + " L/hr");
    $('.com_calculator .flow_rate').html(response.flow_rate + " L/min");

    $('.com_calculator .calculator_result').show();

  })
})


// TANKPAK CALCULATOR
$('.tan_calculator .calculator_result').hide();
$('.tan_calculator .validation').hide();

$('.tan_calculator .estimate').on("click", function () {

  $('.tan_calculator .calculator_result').hide();
  $('.tan_calculator .validation').hide();

  var units = $('.tan_calculator input[name="units"]').val();
  var temperature_rise = $('.tan_calculator input[name="temperature_rise"]').val();

  if (temperature_rise == "" || (temperature_rise < 20 || temperature_rise > 75)) {
    $('.tan_calculator .validation').show();
    return false;
  }

  var params = {
    units: units,
    temperature_rise: temperature_rise
  };

  $.post('/help/tankpak-calculator', params).done(function (response) {

    $('.tan_calculator .hourly_thermal_input').html(response.hourly_thermal_input + " MJ");
    $('.tan_calculator .max_hourly_recovery').html(response.max_hourly_recovery + " L/hr");
    $('.tan_calculator .no_storage_610340').html(response.no_storage_610340);
    $('.tan_calculator .first_hour_capacity_610340').html(response.first_hour_capacity_610340 + " L");
    $('.tan_calculator .no_storage_610430').html(response.no_storage_610430);
    $('.tan_calculator .first_hour_capacity_610430').html(response.first_hour_capacity_610430 + " L");

    $('.tan_calculator .calculator_result').show();

  })
})
