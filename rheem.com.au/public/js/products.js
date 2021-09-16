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

       $('html, body').hide();
       $('html, body').fadeIn().animate({
            scrollTop: $("#result_number").offset().top - 150
        }, 800)

    window.location.href='#show-result-screen';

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

    $checkboxes.each(function () {
      if(values.indexOf($(this).val()) >= 0) {
        $(this).click();
      }
    });
  });

  var path = window.location.pathname;
  if(path.indexOf("/products/residential/solar") == 0 || path.indexOf("/products/commercial/commercial-solar") == 0){
    $("#heading-3").parent().remove();
  }

  //Calculator Adding here
//After Tarrif field show another item
$('.running_cost_cal_tariffdrb .dropdown-menu-select').on('click', 'a', function (){

  if ($(this).attr('rel') == 1) {
           $(".running_cost_only_gas").show();
     }else if ($(this).attr('rel') == 0) {
             $(".running_cost_only_gas").hide();
      }
});

  $filter_checkboxes.on("ifChecked ifUnchecked", function () {
    var $selected = $('.filter_section input:checked'),
      filters = {}, new_location = window.location.pathname, query_parts = [];

    $selected.each(function () {
      var name = $(this).attr('name');

      if(!filters[name]) {
        filters[name] = [];
      }

      filters[name].push($(this).val());
    })

    for(var name in filters) {
      query_parts.push(name + '=' + filters[name].join(','));
    }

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
