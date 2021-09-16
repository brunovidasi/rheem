var rheem = rheem || {};

rheem.CompareTool = function () {
  var $box = $('.box_product_compare'),
    $compare_link = $('<a />').attr('href', '/products/compare/').text('Compare');

  $compare_link.attr('class', 'btn btn-red btn-compare');

  this.product_id_map = {};
  this.product_ids = [];
  this.products = [];

  $box.hide();

  this.init = function () {
    if(!sessionStorage['compare_tool']) {
      sessionStorage['compare_tool'] = '[]';
    }

    sessionStorage['compare_tool'] = '[]';

    this.product_ids = JSON.parse(sessionStorage['compare_tool']);
  }

  this.save = function () {
    sessionStorage['compare_tool'] = JSON.stringify(this.product_ids);
    this.product_ids = JSON.parse(sessionStorage['compare_tool']);

    return Promise.resolve()
  }

  this.toggle = function (event) {
    var input = event.target,
      product_id = input.value;

    this.product_id_map[product_id] = input.checked;

    this.product_ids.length = 0;
    for(var product_id in this.product_id_map) {
      if(this.product_id_map[product_id]) {
        this.product_ids.push(product_id);
      }
    }

    this.save();
    this.show();
  }

  this.remove_from_tool = function (event) {
    event.preventDefault();

    var selected_product_id = $(event.target).parent().data().productId,
      self = this;

    this.product_ids.forEach(function (product_id, index) {
      if(selected_product_id === product_id) {
        self.product_ids.splice(index, 1);
        self.save().then(function () {
          if(self.product_ids.length <= 1) {
            self.product_ids = [];
            self.save().then(function () { window.location = '/products'; })
          }
          else {
            window.location = '/products/compare/' + self.product_ids.join(',');
          }
        })
      }
    });
  }

  this.show = function () {
    var number_of_items = this.product_ids.length;

    if(number_of_items <= 0) {
      return $('#compare_tool').hide();
    }

    if(number_of_items > 3) {
      $('#compare_tool').addClass('error').html('Select up to three to compare');
      $compare_link.addClass('disabled');
      $('#compare_tool').append($compare_link);
    }
    else {
      $('#compare_tool').removeClass('error').html(number_of_items + ' item(s) added. ');

      var product_divs = '<div class="compare_products">';

      for (var i = 0; i < number_of_items; i++) {

        var p_model = $('#'+this.product_ids[i]).find('.model_no').html();
        var p_image = $('#'+this.product_ids[i]).find('.image img').attr('src');

        var product_div = '<div class="compare_product compare_product_'+i+'" rel="'+ this.product_ids[i] +'" >';
        product_div += '<img src="'+ p_image +'" />';
        product_div += 'MODEL: '+ p_model;
        product_div += '<span class="compare_uncheck"><img src="/images/close.png" /></span></div>';

        product_divs += product_div;
      }

      product_divs += '</div>';

      $('#compare_tool').append(product_divs);

      if(number_of_items > 1) {
        $compare_link.attr('href', '/products/compare/' + this.product_ids.slice(0, 3).join(','));
        $compare_link.removeClass('disabled');
        $('.compare_products').css("margin-left", "115px");
        $('#compare_tool').append($compare_link);
      }
      else {
        $('#compare_tool').append('Add more to compare.');
        $compare_link.addClass('disabled');
        $('#compare_tool').append($compare_link);
      }
    }

    $('#compare_tool').show();
  }

  $(document).ready(function() {
    $(document).on("click", ".compare_uncheck", function(){
      var product_id = $(this).parent().attr("rel");
      $('#'+product_id+' .card-footer .box_product_compare .form-check-label .icheckbox_minimal-red').trigger("click");
    });
  });

  this.init = this.init.bind(this);
  this.save = this.save.bind(this);
  this.toggle = this.toggle.bind(this);
  this.remove_from_tool = this.remove_from_tool.bind(this);

  this.init();

  var pathname = window.location.pathname
  if(pathname.indexOf('/products/compare') === -1) {
    this.show();
    $box.show();

    $('input', $box).prop('checked', false);
    $('input', $box).on("ifChecked ifUnchecked", this.toggle);
  }
  else {
    var self = this;
    sessionStorage['compare_tool'] = '[]';
    self.product_ids = [];

    $('.compare_images .compare_image').each(function () {
      self.product_ids.push($(this).data().productId);
    });

    $('.compare_images .rheem_close').click(this.remove_from_tool);
  }
};

new rheem.CompareTool();
