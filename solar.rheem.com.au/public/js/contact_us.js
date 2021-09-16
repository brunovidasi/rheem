var rheem = rheem || {};

$(".contact_form_banner").hide();

rheem.ContactUs = function () {
  this.forms_definitions = null;

  /*
   * change active fields (enabled and visible) based on the purpose of enquiry option
   */
  this.activate_form = function (option) {
    var forms_definition = this.forms_definitions[option];

    $('form .form-group.variable').each(function () {
      var field = $(this).data('field');

      if(forms_definition !== undefined) {
        if(forms_definition.active_fields.indexOf(field) >= 0) {

          $(this).show();
          $(this).find('input').removeAttr('disabled');
          $(this).find('select').removeAttr('disabled');
          $(this).find('textarea').removeAttr('disabled');
        }
        else {
          $(this).hide();
          $(this).find('input').attr('disabled', 'disabled');
          $(this).find('select').attr('disabled', 'disabled');
          $(this).find('textarea').attr('disabled', 'disabled');
        }
      }



      if(option == "find_a_plumber") {
        $(".contact_form_banner").fadeIn('slow');
        $("#contact-main-title").hide();
      } else {
        $(".contact_form_banner").fadeOut('slow');
        $("#contact-main-title").show();
      }

    });

    $('form > .variable_container').show();
  }

  /*
   * Attach event handlers for different fields on the form
   */
  this.attach_event_handlers = function () {
    /*
     * call the form activation function with the purpose of enquiry option
     */
    var $purpose = $('.purpose .dropdown-menu-select a');
    // $purpose.click((function (e) {
    //   var option = $(e.target).attr("rel");
    //   this.activate_form(option);
    // }).bind(this));

    /*
     * Add another spare parts on the Spare Parts form
     */
    var clone_count = 1;
    var $spare_parts_fields = $('form div[data-field="spare_parts"]').eq(1);
    var $spare_parts_button = $("#spare_parts_button");

    $spare_parts_button.on('click', function () {
      if(clone_count++ > 1) {
        $spare_parts_button.parent().hide();
      }

      var $new_spare_parts_fields = $spare_parts_fields.clone();
      $('*', $new_spare_parts_fields).val('');

      $new_spare_parts_fields.insertBefore($spare_parts_button.parent());
    });

    /*
     * Hidding the time_preference when select email
     */
    var $contact_preference = $('form div[data-field="contact_preference"] .dropdown-menu-select a');
    $contact_preference.on('click', function (e) {
      var selected = $(e.target).attr("rel"),
        $time_preference = $('form div[data-field="time_preference"]')
      if(selected === "email") {
        $time_preference.hide();
        $('input', $time_preference).prop('disabled', true);
      } else {
        $('input', $time_preference).prop('disabled', false);
        $time_preference.show();
      }
    });
  }

  this.init = function () {
    /*
     * check that the variable contact_us_forms_definitions is defined
     * otherwise hide the form and throw an error
     */
    if(!window['contact_us_forms_definitions']) {
      $('form').hide();
      throw new Error('Form definitions not found on contact us page');
    }

    /*
     * check that contact_us_forms_definitions is valid json
     * otherwise hide the form and throw an error
     */
    try {
      this.forms_definitions = JSON.parse(contact_us_forms_definitions)
    }
    catch(err) {
      $('form').hide();
      throw err;
    }

    this.attach_event_handlers();
  }

  this.init();
}

new rheem.ContactUs();

if(form_success === 'true'){
  console.log('HERE TRUE');
  $('.success_section').show();
  $('.form_section').hide();
  $('.steps').hide();
}

function enable_button () {
  $('#form_submit_button').removeAttr('disabled');
}

function get_url_parameters(parameter) {
    var url = decodeURIComponent(window.location.search.substring(1)),
        url_variables = url.split('&'),
        parameter_name;

    for (var i = 0; i < url_variables.length; i++) {
        parameter_name = url_variables[i].split('=');

        if (parameter_name[0] === parameter) {
            return parameter_name[1] === undefined ? true : parameter_name[1];
        }
    }
}

// This code gets the purpose from the url and pre select it.
// var purpose_get = get_url_parameters('purpose') || 'find_a_plumber';
var purpose_get = get_url_parameters('purpose');
if(purpose_get) {
  $('.purpose .dropdown-menu-select a[rel="'+purpose_get+'"]').trigger( "click" );
}

// This code gets the value from the hidden input and fill the select dropdown
$('.select_dropdown_box input[type="hidden"]').each(function () {
  var value = $(this).val();
  if(value){
    $(this).parent().find('.dropdown-menu-select a[rel="'+value+'"]').trigger( "click" );
  }
})

$('#form_submit_button').on('click', function () {

  // FORM VALIDATION

  var valid_form = true;

  $("#contact_us_form input").each(function() {

      var disabled = $(this).attr('disabled');
      if(disabled == "disabled"){
        return;
      }

      var data_validation = $(this).attr('data-validation').split(" ");
      var value = $.trim($(this).val());

      for(var i = 0; i < data_validation.length; i++){

        if(data_validation[i] == 'required' && value === "") {
          $(this).addClass('is-invalid');
          $(this).parent().find('.form-control').addClass('is-invalid');
          $(this).parent().find(".invalid-feedback").html($(this).attr('placeholder') + " is required.");
          $(this).parent().find(".invalid-feedback").show();
          console.log('here 1 - ', this);
          valid_form = false;
        }

        if(data_validation[i] == 'email') {
          var re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
          if(!re.test(value)){
            $(this).addClass('is-invalid');
            $(this).parent().find(".invalid-feedback").html("* Please provide a valid email.");
            valid_form = false;
            console.log('here 2');
          }
        }

        if(data_validation[i] == 'phone') {
           var re = /^[ 0-9_.+-]*$/
           if(!re.test(value)){
             $(this).addClass('is-invalid');
             $(this).parent().find(".invalid-feedback").html("* Please provide a valid phone number.");
             console.log('here 3');
             valid_form = false;
           }
           if(value.length < 8 || value.length > 12) {
             $(this).addClass('is-invalid');
             $(this).parent().find(".invalid-feedback").html("* Please provide a valid phone number.");
             console.log('here 4');
             valid_form = false;
           }
        }

        if(data_validation[i] == 'postcode') {
           var re = /^[ 0-9]*$/
           if(!re.test(value)){
             $(this).addClass('is-invalid');
             $(this).parent().find(".invalid-feedback").html("* Please provide a valid postcode.");
             console.log('here 5');
             valid_form = false;
           }
           if(value.length != 4) {
             $(this).addClass('is-invalid');
             $(this).parent().find(".invalid-feedback").html("* Please provide a valid postcode.");
             console.log('here 6');
             valid_form = false;
           }
        }

      }
  })

  console.log('valid_form', valid_form);

  if(valid_form) {
    $("#contact_us_form").submit();
  }
})

$('#contact_us_form input').on('change', function () {

  var valid_form = true;

  var disabled = $(this).attr('disabled');
  if(disabled === "disabled"){
    return;
  }

  $(this).removeClass('is-invalid');

  var data_validation = $(this).attr('data-validation').split(" ");
  var value = $.trim($(this).val());

  for(var i = 0; i < data_validation.length; i++){

    if(data_validation[i] == 'required' && value == ""){
      $(this).addClass('is-invalid');
      $(this).parent().find('.form-control').addClass('is-invalid');
      $(this).parent().find(".invalid-feedback").html($(this).attr('placeholder') + " is required.");
      $(this).parent().find(".invalid-feedback").show();
      valid_form = false;
    }

    if(data_validation[i] == 'email'){
      var re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
      if(!re.test(value)){
        $(this).addClass('is-invalid');
        $(this).parent().find(".invalid-feedback").html("* Please provide a valid email.");
        valid_form = false;
      }
    }

    if(data_validation[i] == 'phone'){
       var re = /^[ 0-9_.+-]*$/
       if(!re.test(value)){
         $(this).addClass('is-invalid');
         $(this).parent().find(".invalid-feedback").html("* Please provide a valid phone number.");
         valid_form = false;
       }
       if(value.length < 8 || value.length > 12) {
         $(this).addClass('is-invalid');
         $(this).parent().find(".invalid-feedback").html("* Please provide a valid phone number.");
         valid_form = false;
       }
    }

    if(data_validation[i] == 'postcode') {
       var re = /^[ 0-9]*$/
       if(!re.test(value)){
         $(this).addClass('is-invalid');
         $(this).parent().find(".invalid-feedback").html("* Please provide a valid postcode.");
         valid_form = false;
       }
       if(value.length != 4) {
         $(this).addClass('is-invalid');
         $(this).parent().find(".invalid-feedback").html("* Please provide a valid postcode.");
         valid_form = false;
       }
    }
  }
})
