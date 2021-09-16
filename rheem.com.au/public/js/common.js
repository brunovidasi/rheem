/* common utilities ********************************************************* */
// window.location = 'http://www.rheem.com.au';

var _ = {
  delay: function (t) {
    return function () {
      return new Promise(function (resolve) {
        setTimeout(function() {
          resolve()
        }, t);
      });
    }
  },

  animate: {
    fadeIn: function (selector) {
      return function () {
        $(selector).addClass('fadeIn').removeClass('invisible');

        return Promise.resolve();
      }
    }
  },

  set_select_options: function ($select, groups, options) {
    $('.dropdown-menu-select a', $select).off();
    $container = $('.dropdown-menu-select', $select).empty();

    $container.append($('<a/>').addClass('dropdown-item').attr('rel', 0).text("Please select"));

    if(groups === null) {
      for(id in options) {
        $container.append($('<a/>').addClass('dropdown-item').attr('rel', id).text(options[id]));
      }
    }
    else {
      groups.forEach(function(label, i) {
        $container.append($('<a/>').addClass('dropdown-item optgroup').text(label));

        for(id in options[i]) {
          $container.append($('<a/>').addClass('dropdown-item').attr('rel', id).text(options[i][id]));
        }
      })
    }
  }
}

window.setInterval(event, 5000);

function event() {
 // $("#home_offers .carousel-control-next").trigger("click");
}

$('.carousel').carousel({
  interval: 5000
})

/* checkbox ***************************************************************** */

$(document).ready(function() {

  var pathname = window.location.pathname;

  if (pathname != "/products/residential/help-me-decide") {
    $('input').iCheck({
      checkboxClass: 'icheckbox_minimal-red'
    });
  } else {
    $('.box_product_compare input').iCheck({
      checkboxClass: 'icheckbox_minimal-red'
    });
  }

});

/* TEST JET INTERACTIVE ***************************************************** */

$(document).on('click', '.number', function (event) {
  var number = $(this).html();
  $(".phone_link").attr('href', "tel:"+number);
})

/* select dropdown ********************************************************** */

$('.dropdown-menu-select').on('click', 'a', function (event) {
  if($(this).hasClass('optgroup')) {
    event.preventDefault();

    return false;
  }

  var name = $(this).html();
  var value = $(this).attr('rel');
  $(this).parent().parent().find(".dropdown_select").html(name);
  $(this).parent().parent().find(".dropdown_select").css("color", "#495057");
  $(this).parent().parent().parent().find('input[type="hidden"]').val(value);
  $(this).parent().parent().parent().find('input[type="hidden"]').trigger('change');
  $('.dropdown-menu-select a').removeAttr("selected");
  $(this).attr("selected", "selected");
  $(this).parent().parent().find('.form-control').removeClass('is-invalid');
  $(this).parent().parent().parent().find(".invalid-feedback").hide();
})

/* search ******************************************************************* */

$('#search_input').on('keypress', function (e) {
   if(e.which === 13) {
    var query = $('#search_input').val();
    query = encodeURIComponent(query);
    window.location.replace("/help/search?q="+query);
   }
});

/* home hot water animation ************************************************* */

$(document).ready(function () {

  $("a[href^='http']").prop("target","_blank");
  $("a[href^='http://admin.rheem']").prop("target", "");
  $(".search_description a[href^='http://admin.rheem']").prop("target", "_blank");
  $(".inbenta-search-box a[href^='http']").removeAttr("target");

  var delay = _.delay;
  var fadeIn = _.animate.fadeIn;

  $('#hot_water a.toggle_action').click(function () {
    var $button = $(this);
    var state = $button.hasClass('ri-plus-white') ? 'ri-plus-white' : 'ri-minus-white';

    if(state === 'ri-plus-white') {
      $('#hot_water h2').removeClass('text-md-center').addClass('text-center');
      $('#hot_water h2').css('font-size', '');
      $('#hot_water').removeClass('collapsed');

      Promise.resolve().then(delay(500)).then(function() {
        $button.removeClass('ri-plus-white').addClass('ri-minus-white');
      })
    }

    if(state === 'ri-minus-white') {
      $('#hot_water h2').addClass('text-md-center').removeClass('text-center');
      $('#hot_water h2').css('font-size', '1.25em');
      $('#hot_water').addClass('collapsed');

      Promise.resolve().then(delay(500)).then(function() {
        $button.removeClass('ri-minus-white').addClass('ri-plus-white');
      })
    }
  });

  Promise.resolve().then(delay(1000))
    .then(fadeIn('.hot_water_title')).then(delay(1000))
    .then(fadeIn('.hot_water_subtitle')).then(delay(1000))
    .then(fadeIn('.hot_water_button')).then(delay(3000))
    .then(function () {
      $('#hot_water').addClass('collapsed');
      $('#hot_water .animated').removeClass('fadeIn').addClass('fadeOut');
    }).then(delay(1000))
    .then(function () {
      $('#hot_water .animated').addClass('col-md-4');
      $('#hot_water h2').addClass('text-md-center').removeClass('text-center');
      $('#hot_water h2').css('font-size', '1.25em');
      $('#hot_water h2').css('line-height', '50px');
      $('#hot_water .toggle_action').removeClass('d-none');
      $('#hot_water .animated').removeClass('fadeOut');
    });

    if(flow === "commercial"){
      $(".menu-residential").addClass('d-none');
      $(".menu-commercial").removeClass('d-none');
      $("#nav-commercial").addClass('active');
      $("#nav-residential").removeClass('active');
    }

    var nav_page = window.location.pathname;

    if(nav_page.startsWith("/commercial") || nav_page.startsWith("/products/commercial") || nav_page.startsWith("/engineers-facility-managers")){
      $(".menu-residential").addClass('d-none');
      $(".menu-commercial").removeClass('d-none');
      $("#nav-commercial").addClass('active');
      $("#nav-residential").removeClass('active');
      $(".block-residential").addClass('d-none');
      $(".block-commercial").removeClass('d-none');
    }
});

/* help ********************************************************************* */

$('.faq_page .clear_all').on('click', function() {
  $('.faq_filter_all input[type="checkbox"]').prop('checked', false);
  $('.faq_filter_all .icheckbox_minimal-red').removeClass('checked');
  $('.faq_filter_item input[type="checkbox"]').prop('checked', false);
  $('.faq_filter_item .icheckbox_minimal-red').removeClass('checked');
  $('.group_name_show').hide();
  $('.card_show').hide();
})

$('.faq_filter_all input[type="checkbox"]').on('ifChecked ifUnchecked', function() {

  var checked = $(this).prop('checked');

  if(checked) {
    $('.faq_filter_item input[type="checkbox"]').prop('checked', true);
    $('.faq_filter_item .icheckbox_minimal-red').addClass('checked');
    $('.group_name_show').show();
    $('.card_show').show();
    var filter_number = $('#filter_number').attr('rel');
  } else {
    $('.faq_filter_item input[type="checkbox"]').prop('checked', false);
    $('.faq_filter_item .icheckbox_minimal-red').removeClass('checked');
    $('.group_name_show').hide();
    $('.card_show').hide();
    var filter_number = 0;
  }

  $('#filter_number').html(filter_number);

})

$('.faq_filter_item input[type="checkbox"]').on('ifChecked ifUnchecked', function() {

  $('.faq_filter_all input[type="checkbox"]').prop('checked', false);
  $('.faq_filter_all .icheckbox_minimal-red').removeClass('checked');

  var show = $(this).prop('checked');
  var value = $(this).val();
  var filter_number = $('#filter_number').html();

  if(show) {
    $('h2[rel="'+value+'"]').show();
    $('div[rel="'+value+'"]').show();
    filter_number++;
  } else {
    $('h2[rel="'+value+'"]').hide();
    $('div[rel="'+value+'"]').hide();
    filter_number--;
  }

  $('#filter_number').html(filter_number);

})

/* height blocks ************************************************************ */

$('.height_fix').each(function() {
  var text_height = $(this).find('.text_height').height();
  var div_height = $(this).find('.text_height').parent().height();

  if(text_height > div_height) {
    text_height = text_height + 40;
    $('.height_fix').css('height', text_height+"px");
  }
})

/* collapse events ********************************************************** */

$('.collapse').on('hide.bs.collapse', function (event) {
  event.stopPropagation();

  var toggle_icon = $(this).parent().find('.card-header i').first();
  toggle_icon.removeClass("ri-minus-red").addClass("ri-plus-red");
})

$('.collapse').on('show.bs.collapse', function (event) {
  event.stopPropagation();

  var toggle_icon = $(this).parent().find('.card-header i').first();
  toggle_icon.removeClass("ri-plus-red").addClass("ri-minus-red");
})

/* Media Releases *********************************************************** */

var $media_releases_dropdown = $('.page_media_releases .year_filter .dropdown-menu');
$('a', $media_releases_dropdown).each(function () {
  $(this).attr('href', '/about/media-releases?year=' + $(this).text());
});

/* YOUTUBE STOP VIDEO ******************************************************* */

$('.close').click(function(){
  $('.youtube_video iframe').attr('src', function( i, val ){return val;});
  // document.getElementById($(this).attr('rel')).pause();
});

$('.video_box_modal').on('shown.bs.modal', function () {

  // var modal_id = $(this).attr('id'),
  //     modal_video_code = $(this).attr('data-video');
  // var embed_code = '<iframe width="560" height="315" data-src="https://www.youtube.com/embed/'+ modal_video_code +'" class="lozad" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>'
  //
  // $(this).find('.youtube_video').html(embed_code);
  // document.getElementById($(this).attr('rel')).play();

});

$('.video_box_modal').on('hidden.bs.modal', function () {
  $('.youtube_video iframe').attr('src', function( i, val ){return val;});
  // document.getElementById($(this).attr('rel')).pause();
});

/* Home Carousel Mobile ***************************************************** */

$("#home_offers .carousel-item").each(function(){
  var ho_href = $(this).find('.non_style').attr('href');
  $(this).attr('href', ho_href);
})

$("#home_offers .carousel-item").on("click", function(){
  window.location.href = $(this).attr('href');
})


/* Troubleshooting Search *************************************************** */

$(".troubleshooting_search input").keyup(function() {
  var s_title = "", s_body = "";
  var query = $(this).val().toLowerCase();

  $(".troubleshooting_accordion .card").each(function() {
    s_title = $(this).find("a").html().toLowerCase();
    s_body = $(this).find(".card-body").html().toLowerCase();

    if(s_title.indexOf(query) > -1 || s_body.indexOf(query) > -1) {
      $(this).show();
    } else {
      $(this).hide();
    }
  })

});

/* Responsive Images ******************************************************** */

$(".responsive_src").each(function(index) {
  var width = $(window).width();
  var image_data = "";

  if(width < 761){
    image_data = $(this).attr("data-mobile-src");
  } else {
    image_data = $(this).attr("data-desktop-src");
  }

  $(this).attr('style', image_data);

})

$(".bg_image_product_video").each(function(index) {
  var width = $(window).width();
  var image_data = "";

  if(width < 761){
    image_data = $(this).attr("data-mobile-src");
  } else {
    image_data = $(this).attr("data-desktop-src");
  }

  $(this).attr('src', image_data);

})

/* Common Phone ************************************************************* */
/*
$(document).ready(function() {

  var pathname = window.location.pathname;

  if(pathname.indexOf("/lp-hot-water") > -1) {
    $(".lp_hot_water_number").attr('style', 'display:block;');
    $(".main_number").attr('style', 'display:none !important;');
  } else {
    $(".lp_hot_water_number").attr('style', 'display:none !important;');
    $(".main_number").attr('style', 'display:block;');
  }

});
*/
/* Polyfill IE ************************************************************** */

if (!String.prototype.startsWith) {
  String.prototype.startsWith = function(searchString, position) {
    position = position || 0;
    return this.indexOf(searchString, position) === position;
  };
}

if (!String.prototype.includes) {
    String.prototype.includes = function(search, start) {
      if (typeof start !== 'number') {
        start = 0;
      }

      if (start + search.length > this.length) {
        return false;
      } else {
        return this.indexOf(search, start) !== -1;
      }
    };
  }
