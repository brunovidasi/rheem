/* help me decide ********************************************************** */

$(document).ready(function () {

  var swiper = new Swiper('.swiper-container', {
    slidesPerView: 5,
    centeredSlides: true,
    allowTouchMove: false,
    spaceBetween: 0,
    navigation: {
      nextEl: '.hmd-swiper-button-next',
      prevEl: '.hmd-swiper-button-prev',
    },
    breakpoints: {
      // when window width is >= 320px
      10: {
        slidesPerView: 1
      },
      // when window width is >= 480px
      650: {
        slidesPerView: 3
      },
      // when window width is >= 640px
      1000: {
        slidesPerView: 5
      }
    }
  });

  $('.swiper_type_product_2').hide();

  $('.hmd-swiper-button-next, .hmd-swiper-button-prev').on('click', function() {
    var hmd_value = $(this).parent().find('.swiper-slide-active').html();
    $(this).parent().find('input').val(hmd_value);

    if(hmd_value == "Roof mounted solar" || hmd_value == "Ground mounted solar") {
      $('.swiper_type_product_2').show();
    }
    if(hmd_value == "Heat Pumps" || hmd_value == "Solar ready tanks" || hmd_value == "All products") {
      $('.swiper_type_product_2').hide();
    }

    hmd_submit();
  });

  // Choosing which value to appear first
  // $('.swiper_household .hmd-swiper-button-next').trigger('click');
  // $('.swiper_household .hmd-swiper-button-next').trigger('click');
  // $('.swiper_household .hmd-swiper-button-next').trigger('click');
  // $('.swiper_bathroom .hmd-swiper-button-next').trigger('click');
  // $('.swiper_laundry .hmd-swiper-button-next').trigger('click');
  // $('.swiper_laundry .hmd-swiper-button-next').trigger('click');
  // $('.swiper_type_product .hmd-swiper-button-next').trigger('click');
  // $('.swiper_type_product .hmd-swiper-button-next').trigger('click');
  // $('.swiper_box_product .hmd-swiper-button-next').trigger('click');

  $('.hmd-swiper-button-next').each(function() {
    var hmd_value = $(this).parent().find('.swiper-slide-active').html();
    $(this).parent().find('input').val(hmd_value);

    hmd_submit();
  });

  // Choose 1st 2st and 3rd products

  $('.product_boxes_loading').hide();
  $('.product_boxes_message').hide();

  var box_products = [];

  index = 1;
  $('.all_products_boxes .box_product').each(function() {

    var model = $(this).attr('rel');

    $(this).removeClass('product-hide');
    $(this).addClass('show-first-place');

    if(index < 4) {
      // $(this).removeClass('product-hide');
      // $(this).addClass('show-first-place');
    }

    var box_html = $('<div>').append($(this).clone()).html();

    if(index == 1) {
      // $(this).addClass('show-first-place');
      // $('.product_boxes').append(box_html);
      // $('.swiper_box_product .box_1').append(box_html);
    }

    if(index == 2) {
      // $('.product_boxes').append(box_html);
      // $('.swiper_box_product .box_2').append(box_html);
    }

    if(index == 3) {
      // $('.product_boxes').append(box_html);
      // $('.swiper_box_product .box_3').append(box_html);
    }

    index++;
    console.log("index", index);
  });

  // Swiper

  var box_width = $('.swiper_container .swiper-slide').width();
  var box_height = $('.calculator_container').height();

  $('.box_container').width(box_width);
  $('.box_container').height(box_height - 4);
  $('.swiper_data').width(box_width);
  $('.box_product').width(box_width + 4);
  $('.product_boxes .swiper_item').width(box_width + 4);

  $( window ).resize(function() {
    var box_width = $('.swiper_container .swiper-slide').width();
    var box_height = $('.calculator_container').height();

    $('.box_container').width(box_width);
    $('.box_container').height(box_height - 4);
    $('.swiper_data').width(box_width);
    $('.box_product').width(box_width + 4);
    $('.product_boxes .swiper_item').width(box_width + 4);
  });

  $(window).trigger('resize');

  setInterval(function(){
    $(window).trigger('resize');
  }, 100);


  $('.calculator_container').hide();

  var get_postcode = function () {
    var postcode = $('.postcode input[name="address"]').getSelectedItemData().components.postal_code;
    $('.postcode input[name="postcode"]').val(postcode);

    $('.calculator_container').show();
  }

  var autocomplete_options = {
    url: function(phrase) {
      return '/where-to-buy/addresses/' + phrase;
    },

    getValue: "address",

    list: {
      onKeyEnterEvent: get_postcode,
      onClickEvent: get_postcode
    }
  };

  $('.postcode input[name="address"]').easyAutocomplete(autocomplete_options);






});



/* help me decide ********************************************************** */

var hmd_submit = function () {
  // $('.button_submit').trigger('click');
  console.log('submit trigger');
  $('.product_boxes_loading').show();
  $('.product_boxes').html("");

  var params = {
    household: $('input[name="people"]').val(),
    number_of_bathrooms: $('input[name="bathroom"]').val(),
    type_product: $('input[name="type_product"]').val(),
    type_product_2: $('input[name="type_product_2"]').val(),
    laundry: $('input[name="laundry"]').val(),
    postcode: $('input[name="postcode"]').val()
  };

  console.log('params', params);

  //getting the capacity and product options from the HelpMeDecideTool
  $.post($(location).attr('href'), params).done(function (response) {

    console.log('response', response);
    $('.product_boxes').html("");
    $('.product_boxes_loading').hide();
    $('.product_boxes_message').hide();

    // $(window).trigger('resize');

    var products_count = 0;

    var no_product_html =$('.all_products_boxes').find("[rel='no_product']").prop('outerHTML');

    if(response.consider_1_model) {

      products_count++;

      var product_2_html = $('.all_products_boxes').find("[rel='" + response.consider_1_model + "']").prop('outerHTML');

      if(product_2_html) {
        console.log('product_2_html', product_2_html);
        $('.product_boxes').append(product_2_html);
      } else {
        $('.product_boxes').append(no_product_html);
      }
    } else {
      $('.product_boxes').append(no_product_html);
    }

    if(response.model) {

      products_count++;

      var product_1_html = $('.all_products_boxes').find("[rel='" + response.model + "']").prop('outerHTML');

      if(product_1_html) {
        console.log('product_1_html', product_1_html);
        $('.product_boxes').append(product_1_html);
      } else {
        $('.product_boxes').append(no_product_html);
      }
    } else {
      $('.product_boxes').append(no_product_html);
    }

    if(response.consider_2_model) {

      products_count++;

      var product_3_html = $('.all_products_boxes').find("[rel='" + response.consider_2_model + "']").prop('outerHTML');

      if(product_3_html) {
        console.log('product_3_html', product_3_html);
        $('.product_boxes').append(product_3_html);
      } else {
        $('.product_boxes').append(no_product_html);
      }
    } else {
      $('.product_boxes').append(no_product_html);
    }

    if(products_count == 0) {
      $('.product_boxes_message').show();
    }

    // if(typeof response.options[0] !== undefined) {
    //   hmd_show_product($(".we_recommend_section"), response.options[0]);
    // }
    //
    // $(".more_capacity_product_section").hide();
    //
    // if(typeof response.options[0] !== undefined) {
    //   if(typeof response.options[1] !== undefined && response.options[1] !== null) {
    //     if(response.options[1] == undefined) {
    //       //hmd_show_product($(".more_capacity_product_section"), response.options[0], 1);
    //     } else {
    //       hmd_show_product($(".more_capacity_product_section"), response.options[1]);
    //     }
    //   }
    //
    // }
    //
    // $(".solar_product_section").hide();
    // if(typeof response.solar_options[0] !== undefined && response.solar_options[0] !== null) {
    //   hmd_show_product($(".solar_product_section"), response.solar_options[0]);
    // }
  })
}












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
