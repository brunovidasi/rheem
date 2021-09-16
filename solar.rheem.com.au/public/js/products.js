(function () {
  var $input = $('.products_search input');

  var go_to_product = function() {
    var result = $input.getSelectedItemData();

    window.location = result.path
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

if($(window).width() < 576) {
  $('.collapse_button').trigger("click");
}

/* products filters */
(function () {
  var has_query = window.location.search.trim().slice(1) !== '',
    $filter_checkboxes = $('.filter_section input'),
    selected_options = [];

  if(has_query) {
    selected_options = window.location.search.slice(1).split('&');

    console.log('selected_options', selected_options);

       $('html, body').hide();
       $('html, body').fadeIn().animate({
            scrollTop: $("#products").offset().top - 180
        }, 800)

    window.location.href='#products';

  }

  $('a.clear_filters').click(function (event) {
    event.preventDefault();

    window.location = window.location.pathname;
  })

  selected_options.forEach(function(options) {
    var parts = options.split('='),
      name = parts[0],
      values = decodeURI(parts[1]).split(','),
      $checkboxes = $('.filter_section input[name="' + name + '"]');

      console.log('values', values);
      // console.log($checkboxes);

      var values = values.filter(function(elem, index, self) {
        return index === self.indexOf(elem);
      });

      // console.log('values', values);


    $checkboxes.each(function () {
      if(values.indexOf($(this).val()) >= 0) {
        $(this).click();
      }
    });
  });

  var path = window.location.pathname;
  // if(path.indexOf("/products/residential/solar") == 0 || path.indexOf("/products/commercial/commercial-solar") == 0){
  //   $("#heading-3").parent().remove();
  // }

  //Calculator Adding here
//After Tarrif field show another item
// $('.running_cost_cal_tariffdrb .dropdown-menu-select').on('click', 'a', function (){
//
//   if ($(this).attr('rel') == 1) {
//            $(".running_cost_only_gas").show();
//      }else if ($(this).attr('rel') == 0) {
//              $(".running_cost_only_gas").hide();
//       }
// });

  $filter_checkboxes.on("ifChecked ifUnchecked", function (e) {

    var $selected = $('.filter_section input:checked'),
      filters = {}, new_location = window.location.pathname, query_parts = [];

    filters = {};

    $selected.each(function () {
      var name = $(this).attr('name');

      if(!filters[name]) {
        filters[name] = [];
        // unset(filters[name]);
      }

      filters[name].push($(this).val());

    })

    for(var name in filters) {

      var values_filter = filters[name].filter(function(elem, index, self) {
        return index === self.indexOf(elem);
      });

      if(e.target.checked == false) {
        values_filter = jQuery.grep(values_filter, function(value) {
          return value != e.target.defaultValue;
        });

      } else {
        // console.log('checked true');
      }
      if(values_filter != '') {
        query_parts.push(name + '=' + values_filter.join(','));
      }

    }

    console.log(query_parts);

    window.location = '?' + query_parts.join('&');
  });

}());

setTimeout(function() {
   $('.animate-in-up').addClass('animated');
   $('.animate-in-up').addClass('fade-in-up');
}, 100);


$('.search_input').bind("enterKey",function(e){
   console.log('pressed enter');

   var query = $(this).val();

   if(query.length == 6) {
     var url = '/products/search?q=' + query;

     $.getJSON(url, function(result){
      $.each(result, function(i, field){
        console.log(field.path);
        window.location = field.path;
      });
    });
   }


});

$('.search_input').keyup(function(e){
    if(e.keyCode == 13){
        $(this).trigger("enterKey");
    }
});

$('.refine_mob_button').on('click', function() {

  if($('#accordion_mobile').hasClass('show')) {
    $(this).addClass("arrow-down");
    $(this).removeClass("arrow-up");
  } else {
    $(this).addClass("arrow-up");
    $(this).removeClass("arrow-down");
  }

  $('#accordion_mobile').collapse('toggle');
});

var value_height = 21;
$('#product_accordion .feature_box .value').each(function() {
  var this_value_height = $(this).find('span').height();
  if(this_value_height > value_height) {
    value_height = this_value_height
  }
  var value_height_padding = value_height + 6;
  $('#product_accordion .feature_box .value').height(value_height_padding);
});

var value_icon_height = 30;
$('.box_product .product-icon').each(function() {
  var this_value_icon_height = $(this).height();
  if(this_value_icon_height > value_icon_height) {
    value_icon_height = this_value_icon_height
  }

  $('.box_product .product-icon').height(value_icon_height);
});

$('.product_t1_section').each(function() {

  if($(window).width() >= 764) {
    var pt1_desc_height = $(this).find('.description').outerHeight();
    $(this).height(pt1_desc_height);
  }

});

$( window ).resize(function() {
  var value_height = 21;
  $('#product_accordion .feature_box .value').each(function() {
    var this_value_height = $(this).find('span').height();
    if(this_value_height > value_height) {
      value_height = this_value_height
    }
    var value_height_padding = value_height + 6;
    $('#product_accordion .feature_box .value').height(value_height_padding);
  });

  $('.product_t1_section').each(function() {
    if($(window).width() >= 764) {
      var pt1_desc_height = $(this).find('.description').outerHeight();
      $(this).height(pt1_desc_height);
    }
  });
  var value_icon_height = 30;
  $('.box_product .product-icon').each(function() {
    var this_value_icon_height = $(this).height();
    if(this_value_icon_height > value_icon_height) {
      value_icon_height = this_value_icon_height
    }

    $('.box_product .product-icon').height(value_icon_height);
  });
});
