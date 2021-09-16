var map, bounds, location_result;

(function () {
  var $address_input = $('.map input[name="address"]'),
  $filter_input = $('.map input[name="filter_stockists"]'),
    markers = [];

  var add_marker = function (latitude, longitude, title, street, suburb, postcode, phone, type, productTypes) {
    var iconBase = '/images/',
      typeIcon = (type == 'home') ? 'home' : 'rheem',
      icons = {
        rheem: { icon: iconBase + 'map_pointer.png' },
        home: { icon: iconBase + 'map_home.png' }
      };

    var marker = new google.maps.Marker({
        position: new google.maps.LatLng(latitude, longitude),
        title: title,
        icon: icons[typeIcon].icon,
        map: map,
    });

    markers.push(marker);

    if(type == 'stockist') {
      var directions_link = 'https://www.google.com/maps/dir/?api=1&origin={origin}&destination={destination}';
      directions_link = directions_link.replace('{origin}', location_result.address);
      directions_link = directions_link.replace('{destination}', latitude + ',' + longitude);

      var content = '<div class="map_info"><h2>Stockist Detail</h2>';
      content += '<p>' + title + '</p>';
      content += '<p><img src="/images/map-small.svg">' + street + ', ' + suburb + '</p>';
      content += '<p><img src="/images/phone-small.svg">' + phone + '</p>';
      content += "<a target='_blank' href='" + directions_link + "'>GET DIRECTIONS ></a></div>";

      var infoWindow = new google.maps.InfoWindow({ content: content });
    }

    bounds.extend(marker.position);

    marker.addListener('click', function () { infoWindow.open(map, marker); });
  }

  function objectValues(obj) {
    var res = [];
    for (var i in obj) {
        if (obj.hasOwnProperty(i)) {
            res.push(obj[i]);
        }
    }
    return res;
  }

  var get_locations = function () {
    location_result = $address_input.getSelectedItemData();

    var locations_url_old = "/buy-and-install/locations/" + location_result.components.postal_code,
      locations_url = "/buy-and-install/coordinates/" + location_result.location.lat + "/" + location_result.location.lng,
      number_results = 0;

    markers.forEach(function(marker){ marker.setMap(null) });
    markers.length = 0;

    bounds = new google.maps.LatLngBounds();

    var choices = [];
    var product_types = document.getElementsByName('filter_stockists');
    for (var i = 0 ; i < product_types.length; i++){
      if (product_types[i].checked) {
        choices.push(product_types[i].value);
      }
    }

    var product_type = JSON.parse(product_types_json), // defined in the how_to_buy view file
      product_type_array = objectValues(product_type),
      filter_stockists = [];

    product_type_array.forEach(function (type, index) {
      index_string = index.toString();

      if (choices.indexOf(index_string) > -1) {
        filter_stockists = filter_stockists.concat(type);
      }
    });

    $.getJSON(locations_url, function (locations) {
      if(locations) {
        locations.forEach(function(location){
          if(filter_stockists.length > 0) {
            if(filter_stockists.indexOf(location.productTypes) > -1) {
              add_marker(location.latitude, location.longitude, location.name, location.street, location.suburb, location.postcode, location.phone, "stockist", location.productTypes)
              number_results++;
            }
          } else {
            add_marker(location.latitude, location.longitude, location.name, location.street, location.suburb, location.postcode, location.phone, "stockist", location.productTypes)
            number_results++;
          }
        })
      }

      add_marker(location_result.location.lat, location_result.location.lng, 'YOU: ' + location_result.address, "", "", "", "", "home", "");

      $('.number_results').html(number_results);

      google.maps.event.addListenerOnce(map, 'bounds_changed', function(event) {
        if (this.getZoom() > 5) {
          this.setZoom(14);
        }
      });

      map.fitBounds(bounds);
      map.setCenter(bounds.getCenter());
    });
  }

  var autocomplete_options = {
    url: function(phrase) {
      return '/buy-and-install/addresses/' + phrase;
    },

    getValue: "address",

    list: {
      onKeyEnterEvent: get_locations,
      onClickEvent: get_locations
    }
  };
  $address_input.easyAutocomplete(autocomplete_options);
}());

function init_map() {
  var config = JSON.parse(how_to_buy_map_config); // defined in the how_to_buy view file

  map = new google.maps.Map(document.getElementById('map'), {
    center: { lat: parseFloat(config.default_lat), lng: parseFloat(config.default_lng) },
    zoom: parseInt(config.default_zoom)
  });
}

function get_my_location() {

  infoWindow = new google.maps.InfoWindow;

  // Try HTML5 geolocation.
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(function(position) {
      var pos = {
        lat: position.coords.latitude,
        lng: position.coords.longitude
      };

      infoWindow.setPosition(pos);
      infoWindow.setContent('Location found.');
      infoWindow.open(map);
      map.setCenter(pos);
    }, function() {
      handleLocationError(true, infoWindow, map.getCenter());
    });
  } else {
    // Browser doesn't support Geolocation
    handleLocationError(false, infoWindow, map.getCenter());
  }
}

function handleLocationError(browserHasGeolocation, infoWindow, pos) {
  infoWindow.setPosition(pos);
  infoWindow.setContent(browserHasGeolocation ?
                        'Error: The Geolocation service failed.' :
                        'Error: Your browser doesn\'t support geolocation.');
  infoWindow.open(map);
}

$('input[name="filter_stockists"]').on('ifChecked ifUnchecked', function () {
  $('.easy-autocomplete-container li[class="selected"] .eac-item').trigger( "click" );
})

$('.check_all').on('click', function() {
   var checked = $('.check_all').prop('checked');

   if(checked) {
     $('input[name="filter_stockists"]').prop('checked', true);
   } else {
     $('input[name="filter_stockists"]').prop('checked', false);
   }

   $('.easy-autocomplete-container li[class="selected"] .eac-item').trigger( "click" );
})

$('.check_all').trigger( "click" );
