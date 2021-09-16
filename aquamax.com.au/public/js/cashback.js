(function () {
  var $input = $('input[name="model_type_select"]');

  var go_to_product = function() {
    var result = $input.getSelectedItemData();

    //window.location = result.path
    $('input[name="model_type_select"]').val(result.title);
    $('input[name="model_type"]').val(result.model);
  };

  var options = {
    url: function(phrase) {
      return '/products/search?q=' + phrase
    },

    getValue: "title",

    list: {
      onKeyEnterEvent: go_to_product,
      onClickEvent: go_to_product
    }
  };

  $input.easyAutocomplete(options);
}());

$('#form_cashback_submit_button').on('click', function () {

  // FORM VALIDATION

  var valid_form = true;

  $("#cashback_form input").each(function() {

      var disabled = $(this).attr('disabled');
      if(disabled == "disabled"){
        return;
      }

      $(this).removeClass('is-invalid');
      $(this).parent().find(".invalid-feedback").html("");

      var data_validation = $(this).attr('data-validation').split(" ");
      var value = $.trim($(this).val());

      for(var i = 0; i < data_validation.length; i++) {

        if(data_validation[i] == 'required' && value == "") {
          $(this).addClass('is-invalid');
          $(this).parent().find('.form-control').addClass('is-invalid');
          $(this).parent().find(".invalid-feedback").html($(this).attr('placeholder') + " is required.");
          $(this).parent().find(".invalid-feedback").show();
          valid_form = false;
        }

        if(data_validation[i] == 'email') {
          var re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
          if(!re.test(value)) {
            $(this).addClass('is-invalid');
            $(this).parent().find(".invalid-feedback").html("* Please provide a valid email.");
            valid_form = false;
          }
        }

        if(data_validation[i] == 'phone') {
           var re = /^[ 0-9_.+-]*$/
           if(!re.test(value)) {
             $(this).addClass('is-invalid');
             $(this).parent().find(".invalid-feedback").html("* Please provide a valid phone number.");
             valid_form = false;
           }
        }

        if(data_validation[i] == 'bsb') {
           var re = /^[ 0-9_.+-]*$/
           if(value.length !== 6) {
             $(this).addClass('is-invalid');
             $(this).parent().find(".invalid-feedback").html("* Please provide a valid BSB number.");
             valid_form = false;
           }
           if(!re.test(value)) {
             $(this).addClass('is-invalid');
             $(this).parent().find(".invalid-feedback").html("* Please provide a valid BSB number.");
             valid_form = false;
           }
        }

        if(data_validation[i] == 'postcode') {
           var re = /^[ 0-9_.+-]*$/
           if(!re.test(value)) {
             $(this).addClass('is-invalid');
             $(this).parent().find(".invalid-feedback").html("* Please provide a valid postcode number.");
             valid_form = false;
           }
           if(value.length !== 4) {
             $(this).addClass('is-invalid');
             $(this).parent().find(".invalid-feedback").html("* Please provide a valid postcode number.");
             valid_form = false;
           }
        }

        if(data_validation[i] == 'number') {
           var re = /^[ 0-9_.+-]*$/
           if(!re.test(value)) {
             $(this).addClass('is-invalid');
             $(this).parent().find(".invalid-feedback").html("* Please provide a valid number.");
             valid_form = false;
           }
        }

        if(data_validation[i] == 'file') {

          var copyofinvoice = $('input[name="copyofinvoice"]').val();

          var extension = value.substr(value.length - 3);

           if(extension != "png" && extension != "jpg" && extension != "pdf") {
             $(this).addClass('is-invalid');
             $(this).parent().find(".invalid-feedback").html("* Please provide a valid file (png, jpg or pdf).");
             valid_form = false;
           }
        }

      }
  })

  if(valid_form) {
    $("#cashback_form").submit();
  }
})

// Toggle additional items for redemption form
$('.additional-hide p').click(function(){
    $('.hidden-addtional').slideToggle();
    $("i", this).toggleClass("ri-minus-red ri-plus-red");
});


$('#form_redemption_submit_button').on('click', function () {

  // FORM VALIDATION

  var valid_form = true;

  $("#redemption_form input").each(function() {

      var disabled = $(this).attr('disabled');
      if(disabled == "disabled") {
        return;
      }

      $(this).removeClass('is-invalid');
      $(this).parent().find(".invalid-feedback").html("");

      var data_validation = $(this).attr('data-validation').split(" ");
      var value = $.trim($(this).val());

      for(var i = 0; i < data_validation.length; i++) {

        if(data_validation[i] == 'required' && value == "") {
          $(this).addClass('is-invalid');
          $(this).parent().find('.form-control').addClass('is-invalid');
          $(this).parent().find(".invalid-feedback").html($(this).attr('placeholder') + " is required.");
          $(this).parent().find(".invalid-feedback").show();
          valid_form = false;
        }

        if(data_validation[i] == 'email') {
          var re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
          if(!re.test(value)) {
            $(this).addClass('is-invalid');
            $(this).parent().find(".invalid-feedback").html("* Please provide a valid email.");
            valid_form = false;
          }
        }

        if(data_validation[i] == 'phone') {
           var re = /^[ 0-9_.+-]*$/
           if(!re.test(value)) {
             $(this).addClass('is-invalid');
             $(this).parent().find(".invalid-feedback").html("* Please provide a valid phone number.");
             valid_form = false;
           }
        }

        if(data_validation[i] == 'bsb') {
           var re = /^[ 0-9_.+-]*$/
           if(value.length !== 6) {
             $(this).addClass('is-invalid');
             $(this).parent().find(".invalid-feedback").html("* Please provide a valid BSB number.");
             valid_form = false;
           }
           if(!re.test(value)) {
             $(this).addClass('is-invalid');
             $(this).parent().find(".invalid-feedback").html("* Please provide a valid BSB number.");
             valid_form = false;
           }
        }

        if(data_validation[i] == 'postcode') {
           var re = /^[ 0-9_.+-]*$/
           if(!re.test(value)) {
             $(this).addClass('is-invalid');
             $(this).parent().find(".invalid-feedback").html("* Please provide a valid postcode number.");
             valid_form = false;
           }
           if(value.length !== 4) {
             $(this).addClass('is-invalid');
             $(this).parent().find(".invalid-feedback").html("* Please provide a valid postcode number.");
             valid_form = false;
           }
        }

        if(data_validation[i] == 'number') {
           var re = /^[ 0-9_.+-]*$/
           if(!re.test(value)) {
             $(this).addClass('is-invalid');
             $(this).parent().find(".invalid-feedback").html("* Please provide a valid number.");
             valid_form = false;
           }
        }

        if(data_validation[i] == 'file') {

          var copyofinvoice = $('input[name="copyofinvoice"]').val();

          var extension = value.substr(value.length - 3);

           if(extension != "png" && extension != "jpg" && extension != "pdf") {
             $(this).addClass('is-invalid');
             $(this).parent().find(".invalid-feedback").html("* Please provide a valid file (png, jpg or pdf).");
             valid_form = false;
           }
        }

      }
  })

  if(valid_form) {
    $("#redemption_form").submit();
  }
})

$(".instalation_address").show();

$('input[name="installation_address_checked"]').on("ifChecked", function () {
  $(".instalation_address").hide('medium');
});

$('input[name="installation_address_checked"]').on("ifUnchecked", function () {
  $(".instalation_address").show('medium');
});

function enable_button () {
  $('#form_cashback_submit_button').removeAttr('disabled');
  $('#form_redemption_submit_button').removeAttr('disabled');
}

$('.datepicker').datepicker({
  autoSize: true,
  changeYear: true,
  dateFormat: "dd/mm/yy"
});

var dp_width = $(".datepicker").parent().width();

$(".ui-datepicker").css("width", dp_width);

var autocomplete_options = {
  url: function(phrase) {
    return '/buy-and-install/addresses/' + phrase;
  },

  getValue: "address",

  list: {

		onSelectItemEvent: function() {
			var components = $('.address_input').getSelectedItemData().components;

			$('.address_input').val(components.street_number + " " + components.route).trigger("change");
			$('input[name="suburb"]').val(components.locality).trigger("change");
			$('input[name="postcode"]').val(components.postal_code).trigger("change");
			$('input[name="state"]').val(components.administrative_area_level_1).trigger("change");
			$('#dropdown_state').html(components.administrative_area_level_1).trigger("change");
		}
	}
};

$('.address_input').easyAutocomplete(autocomplete_options);

var autocomplete_options = {
  url: function(phrase) {
    return '/buy-and-install/addresses/' + phrase;
  },

  getValue: "address",

  list: {

		onSelectItemEvent: function() {
			var components = $('.installation_address_input').getSelectedItemData().components;

			$('.installation_address_input').val(components.street_number + " " + components.route).trigger("change");
			$('input[name="installation_suburb"]').val(components.locality).trigger("change");
			$('input[name="installation_postcode"]').val(components.postal_code).trigger("change");
			$('input[name="installation_state"]').val(components.administrative_area_level_1).trigger("change");
			$('#dropdown_installation_state').html(components.administrative_area_level_1).trigger("change");
		}
	}
};

$('.installation_address_input').easyAutocomplete(autocomplete_options);
