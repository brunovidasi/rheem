var category_items_arr = [];
category_items_arr[0] = 'See All';

$('.case_studies_item').each(function() {
  var category_item = $(this).attr('rel');

  category_item_array = category_item.split(",");
  for (var i = 0; i < category_item_array.length; i++) {
    category_items_arr.push(category_item_array[i]);
  }
});

var category_items = category_items_arr.filter(function(elem, index, self) {
      return index === self.indexOf(elem);
});

var case_studies_filter_html = "";

for (var i = 0; i < category_items.length; i++) {
  case_studies_filter_html += '<a class="dropdown-item" rel="'+category_items[i]+'">'+category_items[i]+'</a>';
}

$('.case_studies_filter .dropdown-menu').append(case_studies_filter_html);

$('input[name="filter"]').on('change', function(){
  var filter = $(this).val();

  $('.case_studies_item').each(function(){
    var category_item = $(this).attr('rel');

    $(this).hide();

    category_item_array = category_item.split(",");
    for (var i = 0; i < category_item_array.length; i++) {
      if(category_item_array[i] == filter) {
        $(this).show();
      }
    }

    if(filter == "See All") {
      $(this).show();
    }
  });
});
