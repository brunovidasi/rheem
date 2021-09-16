/* mobile navigation ******************************************************** */

var menu = {
  mobile: {
    $opener: $('#main_nav_toggler'),
    $back: $('#mobile_nav_container .back'),
    $active_title: $('#mobile_nav_container .active_title'),
    $container: $('#mobile_nav_container'),
    $submenu_opener: $('nav.mobile_main li a .submenu_toggler'),
    $closer: $('.rheem_close')
  },

  desktop: {
    $container: $('#desktop_navigation'),
    $links: $('#desktop_navigation > nav > a.menu_link'),
    $sub_menus: $('#desktop_navigation > .dropdown_menu'),
    $sub_menu_link: $('#desktop_navigation > .dropdown_menu .dropdown_item a')
  }
};

(function (menu) {
  var root_queue = []

  // menu.$opener.click(function() {
  //   $('body').css('overflow', 'hidden');
  //   $(window).scrollTop(0);
  //   menu.$container.css('background-color', 'rgba(0, 0, 0, 0)')
  //   menu.$container.show('slide', {direction: 'bottom'}, 1000)
  //   // $('.phone_close').show().delay(500);
  //   // menu.$container.delay(500).css('background-color', 'transparent')
  //   // $('.navbar-toggler').addClass('rheem_close');
  //   $('.rheem_open').hide();
  //   $('.rheem_close').show();
  //
  // });
  //
  // menu.$closer.click(function() {
  //   $('body').css('overflow', 'auto');
  //   // menu.$closer.hide();
  //   // menu.$container.css('background-color', 'transparent')
  //   menu.$container.hide('slide', {direction: 'bottom'}, 1000)
  //   // $('.navbar-toggler').removeClass('rheem_close');
  //   $('.rheem_open').show();
  //   $('.rheem_close').hide();
  // });


  // menu.$submenu_opener.click(function (e) {
  //   var root = $(this).parent(); // the <a> that has the submenu toggler
  //
  //   menu.$back.removeClass('d-none');
  //   menu.$active_title.removeClass('d-none');
  //   menu.$active_title.html(root.text());
  //
  //   $('.mobile_top_links').hide('slide', {direction: 'top'}, 500);
  //   $('.social').hide('slide', {direction: 'left'}, 500);
  //
  //   root.parent().siblings().hide('slide', {direction: 'left'}, 500);
  //   root.hide('slide', {direction: 'left'}, 500);
  //   root.siblings('ul').delay(500).show('slide', {direction: 'right'}, 500);
  //
  //   $('.mobile_top_links').delay(500).show('slide', {direction: 'right'}, 500);
  //   $('.social').delay(500).show('slide', {direction: 'right'}, 500);
  //   root_queue.push(root);
  //
  //   e.stopPropagation();
  //   return false;
  // });
  //
  // menu.$back.click(function () {
  //   var root = null;
  //   if(root = root_queue.pop()) {
  //     var parent_root = root.parent().parent().siblings('a');
  //     menu.$active_title.html(parent_root.text());
  //
  //     $('.mobile_top_links').hide('slide', {direction: 'right'}, 500);
  //     $('.social').hide('slide', {direction: 'right'}, 500);
  //
  //     root.siblings('ul').hide('slide', {direction: 'right'}, 500);
  //     root.delay(500).show('slide', {direction: 'left'}, 500);
  //     root.parent().siblings().delay(500).show('slide', {direction: 'left'}, 500);
  //
  //     $('.mobile_top_links').delay(500).show('slide', {direction: 'left'}, 500);
  //     $('.social').delay(500).show('slide', {direction: 'left'}, 500);
  //
  //     if(root_queue.length <= 0) {
  //       menu.$back.addClass('d-none');
  //       menu.$active_title.addClass('d-none');
  //     }
  //   }
  // });
}(menu.mobile));

/* desktop navigation ******************************************************* */

(function (menu) {
  var submenu_is_active = false;

  menu.$links.mouseover(function () {
      var menu_toggle = $(this).data('menuToggle');
      menu.$sub_menus.hide().removeClass('d-none');

      $('#desktop_navigation').addClass('desktop_navigation_active');
      $('.active_page').addClass('no_border');
      $('.border_white').addClass('no_border');


        $('#page_container').addClass('opacity_page');

        var $active_submenu = $('div[data-menu="' + menu_toggle + '"]');
        submenu_is_active = true;

        $active_submenu.fadeIn("slow");

  });

  menu.$links.mouseout(function () {
    $('#desktop_navigation').removeClass('desktop_navigation_active');
    $('.active_page').removeClass('no_border');
    $('.border_white').removeClass('no_border');
    $('#page_container').removeClass('opacity_page');
  });

  menu.$sub_menus.mouseover(function () {
    submenu_is_active = true;

    $('#desktop_navigation').addClass('desktop_navigation_active');
    $('.active_page').addClass('no_border');
    $('.border_white').addClass('no_border');
    $('#page_container').addClass('opacity_page');

    var menu_toggle = $(this).data('menu');
    $('a[data-menu-toggle="' + menu_toggle + '"]').addClass('active');
  });

  menu.$sub_menus.mouseout(function () {
    $('#desktop_navigation').removeClass('desktop_navigation_active');
    $('.active_page').removeClass('no_border');
    $('.border_white').removeClass('no_border');
    $('#page_container').removeClass('opacity_page');
  });

  menu.$sub_menu_link.mouseover(function () {
    $(this).find('i').attr('class', 'ri ri-arrow-next');
    $(this).find('.arrow_next_icon').attr('src', '/images/arrow_next_red.svg');
    $(this).find('.ri-lock-black').attr('class', 'ri ri-lock-red');
    $(this).find('.lock_icon').attr('src', '/images/lock_icon_red.png');
  });

  menu.$sub_menu_link.mouseout(function () {
    $(this).find('i').attr('class', 'ri ri-arrow-back-black');
    $(this).find('.arrow_next_icon').attr('src', '/images/arrow_next.png');
    $(this).find('.ri-lock-red').attr('class', 'ri ri-lock-black');
    $(this).find('.lock_icon').attr('src', '/images/lock_icon.png');
  });

  menu.$container.mouseover(function () {
    // $('.active_page').addClass('no_border');
    // $('.border_white').addClass('no_border');
  });

  menu.$container.mouseout(function () {
    submenu_is_active = false;

    $('#desktop_navigation .main a').removeClass('active');
    // $('.active_page').removeClass('no_border');
    // $('.border_white').removeClass('no_border');

    setTimeout(function () {
      if(!submenu_is_active) {
        menu.$sub_menus.hide();
      }
    }, 100)
  });
}(menu.desktop));

$('#desktop_navigation > nav > a').mouseout(function () {
  var menu_toggle = $(this).data('menuToggle'),
  $menu = $('div[data-menu="' + menu_toggle + '"]');

  $menu.removeClass('d-none').show();
});

$(document).ready(function(){

  $('.mob-nav-plus').on('click', function() {

    var expanded = $(this).attr('aria-expanded');

    if(expanded == 'false') {
      $(this).find('img').attr('src', '/images/minus.svg');
    } else {
      $(this).find('img').attr('src', '/images/plus.svg');
    }

  });

  $('#main_nav_toggler').on('click', function() {
    $('body').css('overflow', 'hidden');
    $(window).scrollTop(0);
    $('#mobile_nav_container').css('background-color', 'rgba(0, 0, 0, 0)');
    $('#mobile_nav_container').show();
    $('.rheem_open').hide();
    $('.rheem_close').show();

  });

  $('.rheem_close').on('click', function() {
    $('body').css('overflow', 'auto');
    $('#mobile_nav_container').hide();
    $('.rheem_open').show();
    $('.rheem_close').hide();
  });

  $('#number_nav_toggler').on('click', function() {
    $('.rheem_close').trigger('click');
    $(window).scrollTop(0);
    $('#number_nav_container').collapse('toggle');
  });

});
