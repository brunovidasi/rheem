var rheem = rheem || {}, guides = null;

$('.results').hide();

rheem.Guides = function () {
  this.filter_level = '';
  this.filter_id = '';

  this.init = function () {
    var data = JSON.parse(simple_product_tree); // defined in the guides view file

    _.set_select_options($('.guide_product_category'), ['Residential', 'Commercial'], data)

    $('.guide_product_category .dropdown-menu a').click(this.select_filter);
    $('#guides button.find').click(this.search_guides);
  }

  this.select_filter = function (event) {
    var id = $(event.target).attr('rel'),
      label = $(event.target).text().trim();

    this.filter_id = id;
    this.filter_level = label.substring(0, 1) === '-' ? 'category' : 'subcategory';
  }

  this.search_guides = function () {
    var $list = $('#guides .results .list'),
      $searchbox = $('#guides .search_by_name input'),
      guides_url = '/products/guides/by-';

    if($searchbox.val().trim() !== '') {
      guides_url += 'search/' + $searchbox.val().trim();
    }
    else {
      guides_url += this.filter_level + '/' + this.filter_id;
    }

    $.getJSON(guides_url, function (files) {
      $list.empty();

      var files_url = [],
      files_length = 0;

      $('.results .number').html(0);

      files.forEach(function (file) {
        var $result = $('<div/>'),
        file_exist = false;

        if(files_url){
          files_url.forEach(function (file_url) {

            if(file.url == file_url) {
              file_exist = true;
            }

          });
        }

        files_url.push(file.url)

        if(file_exist == false) {
          files_length++;
          $('.results').show();
          $('.results .number').html(files_length);

          var link = '<i class="ri-mini ri-pdf"></i><a href="'+ file.url +'" class="pdf-item" target="_blank">'+ file.title +'</a>';

          $result.append(link);
          // $result.append($('<a/>').attr('href', file.url).text(file.title));
          // $result.append($('<span/>').text(file.content_type + ' [' + file.size + ']'));

          $list.append($result);
        }

      });
    });
  }

  this.select_filter = this.select_filter.bind(this);
  this.search_guides = this.search_guides.bind(this);

  this.init();
}

guides = new rheem.Guides();
