if(typeof form_success !== 'undefined' && form_success === 'true') {
  $('.for_plumbers_form_section_success').show();
  $('.for_plumbers_form_section').hide();
  $(document).scrollTop( $("#success").offset().top );
}

$('#form_handbook_submit_button').on('click', function () {

  // FORM VALIDATION

  var valid_form = true;

  $("#handbook_form input").each(function() {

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

        if(data_validation[i] == 'agree'){

          var checked = $('input[name="agree"]').prop('checked');

           if(!checked){
             $(".check-agree").addClass('is-invalid');
             $(".check-agree").find(".invalid-feedback").html("* This item is required.");
             $(".check-agree").find(".invalid-feedback").show();
             valid_form = false;
           } else {
             $(".check-agree").find(".invalid-feedback").hide();
           }
        }
      }
  })

  if(valid_form){
    $("#handbook_form").submit();
  }
})

$('.check-agree input').on("ifChecked", function () {
 $(".check-agree").find(".invalid-feedback").hide();
});

$('.check-agree input').on("ifUnchecked", function () {
  $(".check-agree").addClass('is-invalid');
  $(".check-agree").find(".invalid-feedback").html("* This item is required.");
  $(".check-agree").find(".invalid-feedback").show();
});

$('#handbook_form input').on('change', function () {

  var valid_form = true;

  var disabled = $(this).attr('disabled');
  if(disabled == "disabled"){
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
  }
})
