if(form_success === 'true'){
  $('.contact_us_form_section_success').show();
  $('.contact_us_form_section').hide();
}

var lp_location = get_url_parameters("Location");
if(lp_location) {
  $(".lp_suburb").html("in " + lp_location);
} else {
  $(".lp_suburb").html("in your area");
}

function enable_button () {
  $('#form_submit_button').removeAttr('disabled');
  $('#user_security').val($('#email').val());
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
        }

          if(data_validation[i] == 'postcode'){
       var re = /^\d{4}$/
       if(!re.test(value)){
         $(this).addClass('is-invalid');
         $(this).parent().find(".invalid-feedback").html("* Please provide a valid postcode.");
         valid_form = false;
       }
    }


        //if(data_validation[i] == 'year'){
          // var re = /^\d{4}$/
          // if(!re.test(value)){
           //  $(this).addClass('is-invalid');
            // $(this).parent().find(".invalid-feedback").html("* //Please provide a valid year.");
             //valid_form = false;
          // }
        //}
      }
  })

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
    }

    if(data_validation[i] == 'year'){
       var re = /^\d{4}$/
       if(!re.test(value)){
         $(this).addClass('is-invalid');
         $(this).parent().find(".invalid-feedback").html("* Please provide a valid year.");
         valid_form = false;
       }
    }
  }
})
