function sticky_relocate() {
    var window_top = $(window).scrollTop();
    var window_width = $(window).width();
    var div_top = $('.table_compare_0').offset().top;
    var width = $('.compare_table_0').width();
    var height = $('.compare_table_0').height();
    var minus = 140;

    var table_2 = $(".compare_table_2").length;

    if(table_2) {
      minus = 145;
    }

    if(window_width <= 767) {
      minus = 0;
    }

    if (window_top > (div_top - minus) && window_top < height) {
        $('.sticky_text').addClass('stick');
        $('.sticky_image').addClass('stick');
        $('.sticky-anchor-image').height($('.sticky_image').outerHeight());
        $('.sticky-anchor-text').height($('.sticky_text').outerHeight());

        /////////////////////////////////
        // var bg_tx_height = $('.table_compare_0 .sticky_text').outerHeight();
        // var bg_im_height = $('.table_compare_0 .sticky_image').outerHeight();
        //
        // var bg_height = bg_tx_height + bg_im_height;
        // console.log(bg_height);
        //
        // $('.table_compare_names .sticky-anchor-image').height(bg_height);
        $('.table_compare_names .sticky-anchor-image').css("background", "white");
        $('.table_compare_names .sticky-anchor-text').css("background", "white");

        /////////////////////////////////

        $('.stick').css('width', width);

        $('.sticky_text').css('padding', '0 20px');

        if(table_2) {
          $(".compare_table_1 .stick").css("min-width", "122px");
          $('.sticky_text').css('padding', '0 10px');
        }

        $('.sticky_text').css('border-bottom', '1px solid rgba(0, 0, 0, 0.25)');

        // $(".compare_table_names .product_title").height("77.8438px");
    } else {
        $('.sticky_text').removeClass('stick');
        $('.sticky_text').removeAttr('style');
        $('.sticky_image').removeClass('stick');
        $('.sticky_image').removeAttr('style');
        $('.sticky-anchor-text').height(0);
        $('.sticky-anchor-image').height(0);

        $(".compare_table_names .product_title").height($(".compare_table_0 .product_title").height());
    }

}

$(function() {
    $(window).scroll(sticky_relocate);
    sticky_relocate();
});

var maxHeight = 0;
$(".sticky_text").each(function() {
  maxHeight = $(this).outerHeight() > maxHeight ? $(this).outerHeight() : maxHeight;
}).height(maxHeight);
$(".compare_tables .model_number").each(function() {
  maxHeight = $(this).outerHeight() > maxHeight ? $(this).outerHeight() : maxHeight;
}).height(maxHeight);
$(".compare_tables .product_title").each(function() {
  maxHeight = $(this).outerHeight() > maxHeight ? $(this).outerHeight() : maxHeight;
}).height(maxHeight);
$(".compare_tables .range").each(function() {
  maxHeight = $(this).outerHeight() > maxHeight ? $(this).outerHeight() : maxHeight;
}).height(maxHeight);
$(".compare_tables .special_features").each(function() {
  maxHeight = $(this).outerHeight() > maxHeight ? $(this).outerHeight() : maxHeight;
}).height(maxHeight);
$(".compare_tables .features").each(function() {
  maxHeight = $(this).outerHeight() > maxHeight ? $(this).outerHeight() : maxHeight;
}).height(maxHeight);
$(".compare_tables .warranty").each(function() {
  maxHeight = $(this).outerHeight() > maxHeight ? $(this).outerHeight() : maxHeight;
}).height(maxHeight);
