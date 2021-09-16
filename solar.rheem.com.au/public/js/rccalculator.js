// PRODUCT DETAIL PAGE
$('.rcc_results').hide();
$('.rcc_calculator .validation').hide();
$('.select_to_calculate_cost .select_only_water_heater').hide();

$('.select_to_calculate_cost input[name="tariff"]').on('change', function () {
  $('.select_to_calculate_cost .select_only_water_heater').hide();
  if ($('.select_to_calculate_cost input[name="tariff"]').val() == "gas") {
    $('.select_to_calculate_cost .select_only_water_heater').show();
  }
})

$('.select_to_calculate_cost .find').on('click', function () {

  $('.rcc_calculator .validation').hide();

  var params = {
    state: $('input[name="state"]').val(),
    tariff: $('input[name="tariff"]').val(),
    only_water_heater: $('input[name="only_water_heater"]').val(),
    energy_rating: $('input[name="energy_rating"]').val(),
    model: $('input[name="model"]').val()
  };

  if (params.state == "" || params.tariff == "" || (params.tariff == "gas" && params.only_water_heater == "")) {
    $('.select_to_calculate_cost .validation').show();
    return false;
  }

  // getting the capacity and product options from the HelpMeDecideTool
  $.post($(location).attr('href'), params).done(function (response) {

    var title = $(".product_box .title h2").html();
    var image = $(".product_box .picture img").attr('src');

    var result_box = '<div class="result_box row"><div class="result_image col-3 d-none d-md-block">';
    result_box += '<img src="'+ image +'" /></div>';
    result_box += '<div class="result_text col-12 col-md-9">';
    result_box += '<p class="result_hot_water_heater">'+ title +'</p>';
    result_box += '<p class="result_tariff">'+ $('#dropdown_tariff').html() +'</p>';
    result_box += '<div class="result_annual_cost"><p>Average running cost:</p>';
    result_box += '<p class="result_annual_running_cost"> $'+ response.total_cost +'</p>';
    result_box += '<p>per year incl GST, based on '+ response.c_kWh +' '+ response.metric +' tariff</p>';
    result_box += '<p>Estimated energy used per year '+ response.annual_energy_used +' ('+ response.metric_shown +')</p>';
    result_box += '<p>Estimated Tonnes CO2-e per Year '+ response.annual_green_house +'</p>';
    result_box += '</div></div><div class="result_bg"></div></div>';

    $('.rcc_results').html(result_box);
    $('.rcc_results').show();

  })
});

// RUNNING COST CALCULATOR PAGE

$('.rcc_calculator .select_tariff_gas').hide();
$('.rcc_calculator .select_tariff_electric').hide();
$('.rcc_calculator .select_only_water_heater').hide();
$('.rcc_calculator .validation').hide();
$('.rcc_calculator .add_more').hide();

$('.rcc_calculator input').on("change", function () {
  $('.rcc_calculator .validation').hide();
  $('.rcc_calculator .estimate').removeAttr('disabled');
})

$('.rcc_calculator input[name="hot_water_heater"]').on("change", function () {

  var heater_type = $(this).val().split('_');
  var category = heater_type[0];
  var energy_rating = heater_type[1];

  $('.rcc_calculator input[name="category"]').val(category);
  $('.rcc_calculator input[name="energy_rating"]').val(energy_rating);

  $('.rcc_calculator .select_tariff_electric .dropdown-menu a[rel="op1"]').css("display", "block");

  if (category.toLowerCase().indexOf("gas") >= 0) {
    $('.rcc_calculator .select_tariff_gas').show();
    $('.rcc_calculator .select_tariff_electric').hide();
  } else if (category.toLowerCase().indexOf("heat-pumps") >= 0) {
    $('.rcc_calculator .select_tariff_gas').hide();
    $('.rcc_calculator .select_tariff_electric').show();

    $('.rcc_calculator .select_tariff_electric .dropdown-menu a[rel="op1"]').css("display", "none");

  } else {
    $('.rcc_calculator .select_tariff_gas').hide();
    $('.rcc_calculator .select_tariff_electric').show();
  }

})

$('.rcc_calculator .tariff_input').on("change", function () {

  var tariff = $(this).val();
  $('.rcc_calculator input[name="tariff"]').val(tariff);
  $('.rcc_calculator input[name="tariff"]').trigger("change");

})

$('.rcc_calculator input[name="tariff"]').on("change", function () {

  if ($(this).val() == "gas") {
    $('.rcc_calculator .select_only_water_heater').show();
  } else {
    $('.rcc_calculator .select_only_water_heater').hide();
  }

})

$('.rcc_calculator .estimate').on("click", function () {

  $('.rcc_calculator .estimate').attr('disabled', 'disabled');

  $('.rcc_calculator .validation').hide();

  var state = $('.rcc_calculator input[name="state"]').val();
  var tariff = $('.rcc_calculator input[name="tariff"]').val();
  var hot_water_heater = $('.rcc_calculator input[name="hot_water_heater"]').val();
  var only_water_heater = $('.rcc_calculator input[name="only_water_heater"]').val();

  if (state == "" || tariff == "" || hot_water_heater == "" || (tariff == "gas" && only_water_heater == "")) {
    $('.rcc_calculator .validation').show();
    return false;
  }

  var category = $('.rcc_calculator input[name="category"]').val();

  var params = {
    state: state,
    tariff: tariff,
    hot_water_heater: hot_water_heater,
    only_water_heater: only_water_heater,
    energy_rating: $('input[name="energy_rating"]').val()
  };

  $.post($(location).attr('href'), params).done(function (response) {

    $('.rcc_calculator .running_cost_cal_statedrb').hide();
    $('.rcc_calculator .select_hot_water_heater').hide();
    $('.rcc_calculator .select_tariff_gas').hide();
    $('.rcc_calculator .select_tariff_electric').hide();
    $('.rcc_calculator .select_only_water_heater').hide();
    $('.rcc_calculator .estimate').hide();

    $('.rcc_calculator .add_more').show();

    var tariff_text = "";

    if (category.toLowerCase().indexOf("gas") >= 0) {
      tariff_text = $('#dropdown_tariff_gas').html();
    } else {
      tariff_text = $('#dropdown_tariff_electric').html();
    }

    var result_box = '<div class="result_box row"><div class="result_image col-3 d-none d-md-block">';
    result_box += '<img src="'+ response.image +'" /></div>';
    result_box += '<div class="result_text col-12 col-md-9">';
    result_box += '<p class="result_hot_water_heater">'+ $('#dropdown_water_heater_items').html() +'</p>';
    result_box += '<p class="result_tariff">'+ tariff_text +'</p>';
    result_box += '<div class="result_annual_cost"><p>Average running cost:</p>';
    result_box += '<p class="result_annual_running_cost"> $'+ response.total_cost +'</p>';
    result_box += '<p>per year incl GST, based on '+ response.c_kWh +' '+ response.metric +' tariff</p>';
    result_box += '<p>Estimated energy used per year '+ response.annual_energy_used +' ('+ response.metric_shown +')</p>';
    result_box += '<p>Estimated Tonnes CO2-e per Year '+ response.annual_green_house +'</p>';
    result_box += '</div></div> <div class="result_bg"></div></div>';

    $('.costs_results').append(result_box);
    $('.rcc_calculator .estimate').removeAttr('disabled');

  })
})

$('.rcc_calculator .add_more .add_more_button').on("click", function () {

  $('.rcc_calculator .running_cost_cal_statedrb').show();
  $('.rcc_calculator .select_hot_water_heater').show();
  $('.rcc_calculator .estimate').show();
  $('.rcc_calculator .add_more').hide();

  $('.rcc_calculator .select_tariff_gas #dropdown_tariff_gas').html("Please Select");
  $('.rcc_calculator .select_tariff_gas input[name="tariff_gas"]').val("");

  $('.rcc_calculator .select_tariff_electric #dropdown_tariff_electric').html("Please Select");
  $('.rcc_calculator .select_tariff_electric input[name="tariff_electric"]').val("");

  $('.rcc_calculator .select_only_water_heater #dropdown_only_water_heater').html("Please Select");
  $('.rcc_calculator .select_only_water_heater input[name="only_water_heater"]').val("");
  $('.rcc_calculator .select_only_water_heater').hide();

  var category = $('.rcc_calculator input[name="category"]').val();

  $('.rcc_calculator .select_tariff_electric .dropdown-menu a[rel="op1"]').css("display", "block");

  if (category.toLowerCase().indexOf("gas") >= 0) {
    $('.rcc_calculator .select_tariff_gas').show();
    $('.rcc_calculator .select_tariff_electric').hide();
  } else if (category.toLowerCase().indexOf("heat-pumps") >= 0) {
    $('.rcc_calculator .select_tariff_gas').hide();
    $('.rcc_calculator .select_tariff_electric').show();

    $('.rcc_calculator .select_tariff_electric .dropdown-menu a[rel="op1"]').css("display", "none");
  } else {
    $('.rcc_calculator .select_tariff_gas').hide();
    $('.rcc_calculator .select_tariff_electric').show();
  }

  if ($('.rcc_calculator input[name="tariff"]').val() == "gas") {
    $('.rcc_calculator .select_only_water_heater').show();
  } else {
    $('.rcc_calculator .select_only_water_heater').hide();
  }

})
