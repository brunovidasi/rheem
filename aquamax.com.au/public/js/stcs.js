var rheem = rheem || {}, stc_calculator = null;

$('.stcs_calculator_box_no_postcode').hide();

rheem.STCCalculator = function ($type_container, $sub_category_container, $product_container) {
  this.stc_value = 0;
  this.zone = 0;
  this.rate = 0;
  this.$agree = $('input[name="agree"]');

  this.set_select_options = function ($select, options) {
    $('.dropdown-menu-select a', $select).off();
    $container = $('.dropdown-menu-select', $select).empty();

    for(id in options) {
      $container.append($('<a/>').addClass('dropdown-item').attr('rel', id).text(options[id]));
    }
  }

  this.set_zone = function (zone) {
    this.zone = zone;
  }

  this.display_calculation = function () {

    if(this.$agree.prop('checked') && this.rate > 0) {
      var $calculator_box = $('.stcs_calculator_box');

      $('.stcs_calculator_box_no_postcode').hide();

      $('h3', $calculator_box).text('$' + parseFloat(this.stc_value * this.rate).toFixed(2));
      $('span.rate', $calculator_box).text(this.rate);
      $('span.stc_value', $calculator_box).text('$' + parseFloat(this.stc_value).toFixed(2));

      $calculator_box.show();
    } else if(this.$agree.prop('checked')) {
      $('.stcs_calculator_box').hide();
      $('.stcs_calculator_box_no_postcode').show();
    }
  }

  this.init = function () {
    var self = this;

    var config = JSON.parse(stc_calculator_config), // defined in the stcs view file
      selected_type_id = 0,
      selected_sub_category_id = 0,
      sub_categories = {};

    self.stc_value = parseFloat(config.stc_value);
    _.set_select_options($type_container, null, config.categories);

    // build sub_categories
    for(type_id in config.data) {
      for(sub_category_id in config.data[type_id]) {
        if(!sub_categories[type_id]) {
          sub_categories[type_id] = {};
        }

        sub_categories[type_id][sub_category_id] = config.sub_category_list[sub_category_id - 1];
      }
    }

    // on type selection, show the sub categories
    $('.dropdown-menu-select', $type_container).on('click', 'a', function () {
      selected_type_id = $(this).attr('rel');

      _.set_select_options($sub_category_container, null, sub_categories[selected_type_id]);
      $sub_category_container.show();
    });

    // on sub category selection, show the products
    $('.dropdown-menu-select', $sub_category_container).on('click', 'a', function () {
      selected_sub_category_id = $(this).attr('rel');
      products = config.data[selected_type_id][selected_sub_category_id];
      options = {};

      products.forEach(function (product, index) {
        options[index] = product.model_number + ' - ' + product.model_name
      });

      _.set_select_options($product_container, null, options);
      $product_container.show();
    });

    // on product selection, process the calculation
    $('.dropdown-menu-select', $product_container).on('click', 'a', function () {
      var index = parseInt($(this).attr('rel')),
        product = config.data[selected_type_id][selected_sub_category_id][index];

      // showing STCS checkbox
      if(self.zone > 0) {
        self.rate = product.zones[self.zone - 1];
        self.display_calculation();
      }
    });

    $(self.$agree).on("ifChecked ifUnchecked", self.display_calculation);
  }

  this.display_calculation = this.display_calculation.bind(this);

  this.init();
}

if($(window).width() > 576) {
  $('#heading-1 a[data-toggle="collapse"]').trigger('click');
}

stc_calculator = new rheem.STCCalculator($('.hot_water_heater_type'), $('.hot_water_heater_sub_category'), $('.hot_water_heater_product'));

$('input[name="postcode"]').on('change', function () {
  var postcode = $(this).val();
  var hot_water_heater_type = $('input[name="hot_water_heater_type"]').val();

  $.getJSON('/help/offers-and-incentives/stcs/postcode/' + postcode + '/' + hot_water_heater_type, function (response) {
    stc_calculator.set_zone(response.zone);
    stc_calculator.display_calculation();
  });
});

$('input[name="hot_water_heater_type"]').on('change', function () {
  var postcode = $('input[name="postcode"]').val();
  var hot_water_heater_type = $(this).val();

  $.getJSON('/help/offers-and-incentives/stcs/postcode/' + postcode + '/' + hot_water_heater_type, function (response) {
    stc_calculator.set_zone(response.zone);
    stc_calculator.display_calculation();
  });
});
