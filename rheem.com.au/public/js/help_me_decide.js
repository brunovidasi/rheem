/* help me decide ********************************************************** */

$("#help_me_decide_main_section").show();
$(".help_me_decide_section").show();
$(".household_section").hide();
$(".bathroom_section").hide();
$(".bathroom_spa_section").hide();
$(".long_shower_section").hide();
$(".laundry_section").hide();
$(".location_section").hide();
$(".energy_type_section").hide();
$(".progress_bar_section").hide();
$(".results_section").hide();
$(".invalid_postcode").hide();

// $('#get_started_button').on('click', function () {
  $("#help_me_decide_main_section").show();
  $("#help_me_decide_section").hide();
  $(".progress_bar_section").show();
  $(".household_section").show();
  $(".progress_bar_section .progress-bar").removeClass('active');
  $(".progress_bar_section .pg-1 .progress-bar").addClass('active');
  $(".result_image").addClass('d-none');
  $(".result_text").addClass('d-none');
// });

$('#get_started_button').on('click', function () {
  $("#help_me_decide_main_section").show();
  $("#help_me_decide_section").hide();
  $(".progress_bar_section").show();
  $(".household_section").show();
  $(".progress_bar_section .progress-bar").removeClass('active');
  $(".progress_bar_section .pg-1 .progress-bar").addClass('active');
  $(".result_image").addClass('d-none');
  $(".result_text").addClass('d-none');
});

// var started = get_url_parameter('started');
//
// if(started == 1) {
//   $("#help_me_decide_main_section").show();
//   $("#help_me_decide_section").hide();
//   $(".progress_bar_section").show();
//   $(".household_section").show();
//   $(".progress_bar_section .progress-bar").removeClass('active');
//   $(".progress_bar_section .pg-1 .progress-bar").addClass('active');
//   $(".result_image").addClass('d-none');
//   $(".result_text").addClass('d-none');
// }

$('.location_section button.button_next').on('click', function(){
  var length = $('.postcode_number input').val().length;

  if (length !== 4) {
    $(this).attr("rel", "false");
  } else {
    $(this).attr("rel", "true");
  }
});

$('.button_next').on('click', function () {
  var rel = $(this).attr('rel');
  $(".invalid_postcode").hide();

  if(rel !== "false"){
    var current_div = $(this).parent().parent().parent();
    var next_div = $(this).parent().parent().parent().next();
    $(current_div).hide();
    $(next_div).show();
    var pg = $(this).parent().parent().parent().attr('rel');
    pg++;
    $(".progress_bar_section .pg-"+ pg +" .progress-bar").addClass('active');
  } else {
    $(".invalid_postcode").show();
  }

});

$('.button_back').on('click', function () {
  var current_div = $(this).parent().parent().parent();
  var prev_div = $(this).parent().parent().parent().prev();
  $(current_div).hide();
  $(prev_div).show();
  var pg = $(this).parent().parent().parent().attr('rel');
  $(".progress_bar_section .pg-"+ pg +" .progress-bar").removeClass('active');
});

$('.button_again').on('click', function () {
  $(".results_section").hide();
  $("#help_me_decide_main_section").show();
  $("#help_me_decide_section").show();

  $("#help_me_decide_main_section").show();
  $("#help_me_decide_section").hide();
  $(".progress_bar_section").show();
  $(".household_section").show();
  $(".progress_bar_section .progress-bar").removeClass('active');
  $(".progress_bar_section .pg-1 .progress-bar").addClass('active');
  $(".result_image").addClass('d-none');
  $(".result_text").addClass('d-none');
});

$('input[type="checkbox"]').on('change', function () {
  var text = $(this).parent().find('.checkbox-text').html();
  if(text == "YES") {
    $(this).parent().find('.checkbox-text').html("NO");
    $(this).val(0);
  } else {
    $(this).parent().find('.checkbox-text').html("YES");
    $(this).val(1);
  }
});

$('.household_section .plus-button').on('click', function () {
  var count = $('input[name="household"]').val();
  count++;
  count = (count >= 5) ? 5 : count;
  $('input[name="household"]').val(count);
});

$('.household_section .minus-button').on('click', function () {
  var count = $('input[name="household"]').val();
  count--;
  count = (count <= 1) ? 1 : count;
  $('input[name="household"]').val(count);
});

$('.bathroom_section .plus-button').on('click', function () {
  var count = $('input[name="number_of_bathrooms"]').val();
  count++;
  count = (count >= 5) ? 5 : count;
  $('input[name="number_of_bathrooms"]').val(count);
});

$('.bathroom_section .minus-button').on('click', function () {
  var count = $('input[name="number_of_bathrooms"]').val();
  count--;
  count = (count <= 1) ? 1 : count;
  $('input[name="number_of_bathrooms"]').val(count);
});

// force postcode to be only numeric and 4 in length before continuing
// $('.postcode_number input').keydown(function (e) {
//   var character = parseInt(e.key);
//   var length = $(this).val().length;
//
//   if(e.keyCode !== 8 && (length >= 4 || isNaN(character))) {
//     return false;
//   }
// });
// $('.postcode_number input').keyup(function (e) {
//   var length = $(this).val().length;
//   var $next_button = $('.location_section button.button_next')
//
//   $next_button.prop('disabled', !(length >= 4));
// });

// $('.postcode_number input').on('keydown input touchstart', function (e) {
//   var character = parseInt(e.key);
//   var length = $(this).val().length;
//
//   if(e.keyCode !== 8 && (length >= 4 || isNaN(character))) {
//     return false;
//   }
// });
//
// $('.postcode_number input').on('keyup input touchend', function (e) {
//   var length = $(this).val().length;
//   var character = parseInt(e.key);
//
//   if(length >= 4){
//     $('.location_section button.button_next').removeAttr('disabled');
//   } else {
//     $('.location_section button.button_next').attr('disabled', 'disabled');
//   }
// })
//
// $('.postcode_number input').on('click', function () {
//   var length = $(this).val().length;
//
//   if(length == 0 || length == 4) {
//     $('.location_section button.button_next').removeAttr('disabled');
//   } else {
//     $('.location_section button.button_next').attr('disabled', 'disabled');
//   }
// })

$(".radio-box").on('click', function () {
  $(".radio-box").removeClass("radio-active");
  $(this).addClass("radio-active");
  $(".radio-box input").prop("checked", false);
  $(this).find('input').prop("checked", true);
});

/* ************************************************************************** */

var hmd_show_product = function ($container) {

  var data = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
  var similar_model = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0;

  var $box = $('.box_product', $container),
  show_container = true;

  $('img', $box).attr('src', '');
  $container.hide();

  if(data !== undefined && data !== null) {

    $('img', $box).attr('src', data.photo.file.url);
    $('.card-title > a', $box).attr('href', data.path).text(data.title);
    $('.card-title > a', $box);
    $('.short_description', $box).html(data.short_description);
    $('.box_product_compare input', $box).val(data.id);

    if(similar_model == 0) {
      $('.model_no', $box).text(data.model);
    } else {
      if(data.similar_model == null) {
        show_container = false;
      } else {
        $('.model_no', $box).text(data.similar_model);
      }
    }

    $($box).attr('id', data.id);

    if(show_container) {
      $container.show();
    }

  }
};

$('.button_submit').on('click', function () {
  var params = {
    household: $('input[name="household"]').val(),
    number_of_bathrooms: $('input[name="number_of_bathrooms"]').val(),
    spa: $('input[name="spa"]').val(),
    long_shower: $('input[name="long_shower"]').val(),
    laundry: $('input[name="laundry"]').val(),
    postcode: $('input[name="postcode"]').val(),
    energy_type: $('input[name="energy_type"]:checked').val()
  };

  // getting the capacity and product options from the HelpMeDecideTool
  $.post($(location).attr('href'), params).done(function (response) {
    $(".results_section").show();
    $(".energy_type_section").hide();
    $(".progress_bar_section").hide();
    $(".solar_product_section").hide();
    $(".result_" + response.capacity + "_description").removeClass('d-none');
    $(".result_" + response.capacity + "_image").removeClass('d-none');

    if(typeof response.options[0] !== undefined) {
      hmd_show_product($(".we_recommend_section"), response.options[0]);
    }

    $(".more_capacity_product_section").hide();

    if(typeof response.options[0] !== undefined) {
      if(typeof response.options[1] !== undefined && response.options[1] !== null) {
        if(response.options[1] == undefined) {
          //hmd_show_product($(".more_capacity_product_section"), response.options[0], 1);
        } else {
          hmd_show_product($(".more_capacity_product_section"), response.options[1]);
        }
      }

    }

    $(".solar_product_section").hide();
    if(typeof response.solar_options[0] !== undefined && response.solar_options[0] !== null) {
      hmd_show_product($(".solar_product_section"), response.solar_options[0]);
    }
  })
});

function get_url_parameter(sParam) {
    var sPageURL = decodeURIComponent(window.location.search.substring(1)),
        sURLVariables = sPageURL.split('&'),
        sParameterName,
        i;

    for (i = 0; i < sURLVariables.length; i++) {
        sParameterName = sURLVariables[i].split('=');

        if (sParameterName[0] === sParam) {
            return sParameterName[1] === undefined ? true : sParameterName[1];
        }
    }
};
