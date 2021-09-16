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

var img_height = $('.half_section .image img').height();
// console.log('img_height', img_height);
if(img_height > 0) {
  $('.half_section').css('min-height', img_height);
}

setTimeout( function(){
  var img_height = $('.half_section .image img').height();
  // console.log('img_height', img_height);
  if(img_height > 0) {
    $('.half_section').css('min-height', img_height);
  }
}  , 500 );

$( window ).resize(function() {
  var img_height = $('.half_section .image img').height();
  if(img_height > 0) {
    $('.half_section').css('min-height', img_height);
  }
});

var img_height = $('.product_t1_section .description').height() + 50;
if(img_height > 380) {
  $('.product_t1_section').css('min-height', img_height);
}

setTimeout( function(){
  var img_height = $('.product_t1_section .description').height() + 50;
  if(img_height > 380) {
    $('.product_t1_section').css('min-height', img_height);
  }
}  , 500 );

$( window ).resize(function() {

  var img_height = $('.product_t1_section .description').height() + 50;
  if(img_height > 380) {
    $('.product_t1_section').css('min-height', img_height);
  }

});

$(document).ready(function () {

  $("a[href^='http']").prop("target","_blank");
  $("a[href^='http://admin.rheem']").prop("target", "");
  $(".search_description a[href^='http://admin.rheem']").prop("target", "_blank");
  $(".inbenta-search-box a[href^='http']").removeAttr("target");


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

$("#home_banner .carousel-item").each(function(){
  var ho_href = $(this).find('.non_style').attr('href');
  $(this).attr('href', ho_href);
})

// $("#home_banner .carousel-item").on("click", function(){
//   window.location.href = $(this).attr('href');
// })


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

$(document).ready(function(){

  $('#product_accordion .btn-link').on('click', function() {

    $('#product_accordion .btn-link').find('img').attr('src', '/images/plus.svg');

    var expanded = $(this).attr('aria-expanded');

    if(expanded == 'false') {
      $(this).find('img').attr('src', '/images/minus.svg');
    } else {
      $(this).find('img').attr('src', '/images/plus.svg');
    }

  });

});

/* DATE TIMESTAMP ************************************************************** */

$('.date-timestamp').each(function() {

  // console.log('date', $(this).html());

  var date_timestamp = $(this).html().replace(/(<([^>]+)>)/ig,"");;

  // console.log('date_timestamp', date_timestamp);
  // console.log('date_timestamp formatted',getDateFormat(date_timestamp));

  $(this).html(getDateFormat(date_timestamp));

})

function getDateFormat(date) {

  // using timestamp
//   var milliseconds = date * 1000;
//   console.log('date', date);
//   console.log('milliseconds', milliseconds);
//   var d = new Date(milliseconds),
//           month = '' + (d.getMonth() + 1),
//           day = '' + d.getDate(),
//           year = d.getFullYear(),
//           monthNames = ["January", "February", "March", "April", "May", "June",
//   "July", "August", "September", "October", "November", "December"
// ];

//using date (Drupal changed)
// console.log('date', date);
var d = new Date(date),
        month = '' + (d.getMonth() + 1),
        day = '' + d.getDate(),
        year = d.getFullYear(),
        monthNames = ["January", "February", "March", "April", "May", "June",
"July", "August", "September", "October", "November", "December"
];

console.log('date', d);

  month = monthNames[d.getMonth()];

  // if (month.length < 2)
  //     month = '0' + month;
  if (day.length < 2)
      day = '0' + day;
  var date = new Date();
  date.toLocaleDateString();

  return [day, month, year].join(' ');
}

/* GENERIC PAGE ************************************************************* */

$(document).ready(function(){

  $('.generic_page ul').each(function() {
    var html_li = "";
    $(this).find('li').each(function() {
      html_li = $(this).html();
      $(this).html('<div>'+ html_li +'</div>');
    })
  });

  $('.generic_page ol').each(function() {
    var html_li = "";
    $(this).find('li').each(function() {
      html_li = $(this).html();
      $(this).html('<div>'+ html_li +'</div>');
    })
  });

  $('.generic_page table').each(function() {
    $(this).removeAttr('border');
    $(this).removeAttr('cellpading');
    $(this).removeAttr('cellspacing');

    var style = $(this).attr('style');
    $(this).removeAttr('style');

    $(this).wrap("<div class='generic_table' style='"+style+"'></div>");
  });

  $('.generic_page .btn-primary').each(function() {
    $(this).addClass('btn');
  });

  $('.generic_page .pdf-link').each(function() {
    $(this).prepend('<img src="/images/pdf-link.svg" />');
  });
  $('.generic_page .xls-link').each(function() {
    $(this).prepend('<img src="/images/xls-link.svg" />');
  });
  $('.generic_page .jpg-link').each(function() {
    $(this).prepend('<img src="/images/jpg-link.svg" />');
  });
  $('.generic_page .download-link').each(function() {
    $(this).prepend('<img src="/images/download-link.svg" />');
  });

});

/* ACCORDION **************************************************************** */

var accordion_index = 1;

$('.ckeditor-accordion').each(function() {

  $(this).hide();
  var accordion_tab_index = 1;
  var accordion_html = '<div class="gp-accordion" id="gp-accordion-'+accordion_index+'">';

  $(this).find('dt').each(function() {
    var accordion_title = $(this).html();
    var accordion_content = $(this).next().html();

    accordion_html += '<div class="card">';
    accordion_html += '<div class="card-header" id="heading-'+accordion_tab_index+'">';
    accordion_html += '<h5 class="mb-0">';
    accordion_html += '<button class="btn btn-link" data-toggle="collapse" data-target="#collapse-'+accordion_tab_index+'" aria-expanded="false" aria-controls="collapse-'+accordion_tab_index+'" rel="#gp-accordion-'+accordion_index+'">';
    accordion_html += accordion_title;
    accordion_html += '<img src="/images/plus.svg"></button></h5></div>';
    accordion_html += '<div id="collapse-'+accordion_tab_index+'" class="collapse" aria-labelledby="heading-'+accordion_tab_index+'" data-parent="#gp-accordion-'+accordion_index+'"><div class="card-body">';
    accordion_html += accordion_content;
    accordion_html += '</div></div></div>';
    accordion_tab_index++;
  });
  accordion_html += '</div>';

  $(this).after(accordion_html);
  $(this).remove();
  accordion_index++;

});

$(document).ready(function(){
  $('.gp-accordion .btn-link').on('click', function() {
    var accordion_id = $(this).attr('rel');
    $(accordion_id+' .btn-link').find('img').attr('src', '/images/plus.svg');

    var expanded = $(this).attr('aria-expanded');
    if(expanded == 'false') {
      $(this).find('img').attr('src', '/images/minus.svg');
    } else {
      $(this).find('img').attr('src', '/images/plus.svg');
    }
  });
});

/* SMALL TEXTS GP *********************************************************** */

$('.html_generic .small-text').each(function() {
  var small_text_tag = $(this).parent().prop("tagName");
  if(small_text_tag == "LI") {
    $(this).parent().addClass('small-text');
  }
});

/* Website LOADER *********************************************************** */

$(window).on('load', function(){
  $('#loading-mask').fadeOut();
});

/* LOAD MORE **************************************************************** */

(function ($) {
	'use strict';

	$.fn.loadMoreResults = function (options) {

		var defaults = {
			tag: {
				name: 'div',
				'class': 'load-item'
			},
			displayedItems: 6,
			showItems: 6,
			button: {
				'class': 'btn-load-more',
				text: 'Load More'
			}
		};

		var opts = $.extend(true, {}, defaults, options);

		var alphaNumRE = /^[A-Za-z][-_A-Za-z0-9]+$/;
		var numRE = /^[0-9]+$/;

		$.each(opts, function validateOptions(key, val) {
			if (key === 'tag') {
				formatCheck(key, val, 'name', 'string');
				formatCheck(key, val, 'class', 'string');
			}
			if (key === 'displayedItems') {
				formatCheck(key, val, null, 'number');
			}
			if (key === 'showItems') {
				formatCheck(key, val, null, 'number');
			}
			if (key === 'button') {
				formatCheck(key, val, 'class', 'string');
			}
		});

		function formatCheck(key, val, prop, typ) {
			if (prop !== null && typeof prop !== 'object') {
				if (typeof val[prop] !== typ || String(val[prop]).match(typ == 'string' ? alphaNumRE : numRE) === null) {
					opts[key][prop] = defaults[key][prop];
				}
			} else {
				if (typeof val !== typ || String(val).match(typ == 'string' ? alphaNumRE : numRE) === null) {
					opts[key] = defaults[key];
				}
			}
		};

		return this.each(function (index, element) {
			var $list = $(element),
					lc = $list.find(' > ' + opts.tag.name + '.' + opts.tag.class).length,
					dc = parseInt(opts.displayedItems),
					sc = parseInt(opts.showItems);

          // console.log("lc", lc);
          // console.log("dc", dc);
          // console.log("sc", sc);

			$list.find(' > ' + opts.tag.name + '.' + opts.tag.class + ':lt(' + dc + ')').css("display", "block");
			$list.find(' > ' + opts.tag.name + '.' + opts.tag.class + ':gt(' + (dc - 1) + ')').css("display", "none");

      if(lc > sc) {
  			$list.parent().append('<div class="btn-loader text-center"><button class="btn-view btn btn-primary ' + opts.button.class + '">' + opts.button.text + '</button></div>');

        $list.parent().on("click", ".btn-view", function (e) {
  				e.preventDefault();
  				dc = (dc + sc <= lc) ? dc + sc : lc;

  				$list.find(' > ' + opts.tag.name + '.' + opts.tag.class + ':lt(' + dc + ')').fadeIn();
  				if (dc == lc) {
  					$(this).hide();
  				}
  			});
      }
		});

	};

	$.fn.loadMoreResultsSearch = function (options) {

		var defaults = {
			tag: {
				name: 'div',
				'class': 'search_item'
			},
			displayedItems: 10,
			showItems: 10,
			button: {
				'class': 'btn-load-more',
				text: 'Load More'
			}
		};

		var opts = $.extend(true, {}, defaults, options);

		var alphaNumRE = /^[A-Za-z][-_A-Za-z0-9]+$/;
		var numRE = /^[0-9]+$/;

		$.each(opts, function validateOptions(key, val) {
			if (key === 'tag') {
				formatCheck(key, val, 'name', 'string');
				formatCheck(key, val, 'class', 'string');
			}
			if (key === 'displayedItems') {
				formatCheck(key, val, null, 'number');
			}
			if (key === 'showItems') {
				formatCheck(key, val, null, 'number');
			}
			if (key === 'button') {
				formatCheck(key, val, 'class', 'string');
			}
		});

		function formatCheck(key, val, prop, typ) {
			if (prop !== null && typeof prop !== 'object') {
				if (typeof val[prop] !== typ || String(val[prop]).match(typ == 'string' ? alphaNumRE : numRE) === null) {
					opts[key][prop] = defaults[key][prop];
				}
			} else {
				if (typeof val !== typ || String(val).match(typ == 'string' ? alphaNumRE : numRE) === null) {
					opts[key] = defaults[key];
				}
			}
		};

		return this.each(function (index, element) {
			var $list = $(element),
					lc = $list.find(' > ' + opts.tag.name + '.' + opts.tag.class).length,
					dc = parseInt(opts.displayedItems),
					sc = parseInt(opts.showItems);

          // console.log("lc", lc);
          // console.log("dc", dc);
          // console.log("sc", sc);

			$list.find(' > ' + opts.tag.name + '.' + opts.tag.class + ':lt(' + dc + ')').css("display", "block");
			$list.find(' > ' + opts.tag.name + '.' + opts.tag.class + ':gt(' + (dc - 1) + ')').css("display", "none");

      if(lc > sc) {
  			$list.parent().append('<div class="btn-loader text-center"><button class="btn-view btn btn-primary ' + opts.button.class + '">' + opts.button.text + '</button></div>');

        $list.parent().on("click", ".btn-view", function (e) {
  				e.preventDefault();
  				dc = (dc + sc <= lc) ? dc + sc : lc;

  				$list.find(' > ' + opts.tag.name + '.' + opts.tag.class + ':lt(' + dc + ')').fadeIn();
  				if (dc == lc) {
  					$(this).hide();
  				}
  			});
      }
		});

	};
})(jQuery);

$(document).ready(function() {
  $('.offers_section').loadMoreResults();
  $('#nav-products').loadMoreResultsSearch();
  $('#nav-pages').loadMoreResultsSearch();
});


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
