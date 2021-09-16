/* Gas Relighting *********************************************************** */

var last_path_part = window.location.href.split('/').pop(),
  $gas_relighting_dropdown = $('.select_video .dropdown-menu');

// default selected option
if(last_path_part === 'gas-relighting-videos') {
  var $first = $('a', $gas_relighting_dropdown).first()

  last_path_part = $first.attr('rel')
  $first.click()
}
else {
  $('a', $gas_relighting_dropdown).each(function () {
    if($(this).attr('rel') === last_path_part) {
      $(this).click()
    }
  });
}

$('a', $gas_relighting_dropdown).click(function () {
  var rel = $(this).attr('rel'),
    new_location = '/for-plumbers/gas-relighting-videos/' + rel

  if(rel !== last_path_part) {
    window.location = new_location
  }
})
