var map, bounds, location_result;

(function () {
  var $address_input = $('.map_box input[name="address"]'),
  $filter_input = $('.map_box input[name="filter_stockists"]'),
  $search_button = $('.map_box button'),
    markers = [];

  var add_marker = function (latitude, longitude, title, street, suburb, postcode, phone, type, productTypes, state, email, number, emails) {

    $('.map_box').removeClass('d-none');
    $('.all_stockists').hide();


    var iconBase = '/images/',
      typeIcon = (type == 'home') ? 'home' : 'rheem',
      icons = {
        rheem: { icon: iconBase + 'MapPin.png' },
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

      number++;

      var result_item = '<div class="stockist_item state_'+ state +'">';
      // result_item += '<h3>' + number + '. ' + title +'</h3>';
      result_item += '<h3>' + title +'</h3>';
      result_item += '<p>' + street + ', ' + suburb + ' ' + state + ' ' + postcode + '</p>';
      result_item += '<p><a href="tel:'+ phone +'">'+ phone +'</a></p>';
      // emails.forEach(function(f_email) {
      //   result_item += '<p><a href="mailto:'+ f_email +'">'+ f_email +'</a></p>';
      // })
    //result_item += '<p><a href="tel:'+ phone +'" class="btn btn-primary">Call now</a></p>';
      result_item += '</div>';

      $('.box_map .results').append(result_item);
    }

    bounds.extend(marker.position);

    marker.addListener('click', function () { infoWindow.open(map, marker); });

    return marker;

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

    var locations_url = "/where-to-buy/locations",
    number_results = 0;

    if (typeof location_result.location != 'undefined') {
      locations_url = "/where-to-buy/coordinates/" + location_result.location.lat + "/" + location_result.location.lng;
      $(".box_map h2").html('Your nearest stockists');
    }

    console.log('vim aqui');


    markers.forEach(function(marker){ marker.setMap(null) });
    markers.length = 0;

    bounds = new google.maps.LatLngBounds();

    var choices = [];

    $.getJSON(locations_url, function (locations) {
      $('.box_map .results').html(" ");
      if(locations) {
        locations.forEach(function(location){
            var map_marker = add_marker(location.latitude, location.longitude, location.dealer, location.address, location.suburb, location.postcode, location.phone, "stockist", "", location.state, location.email, number_results, location.emails)
            bounds.extend(map_marker.position);
            number_results++;
        })
      }

      if (typeof location_result.location != 'undefined') {
        add_marker(location_result.location.lat, location_result.location.lng, 'YOU: ' + location_result.address, "", "", "", "", "home", "", location.state, location.email, 0, location.emails);
      }
      $('.number_results').html(number_results);

      // google.maps.event.addListenerOnce(map, 'bounds_changed', function(event) {
      //   if (this.getZoom() > 5) {
      //     this.setZoom(14);
      //   }
      // });

      // bounds = new google.maps.LatLngBounds();

      map.fitBounds(bounds);
      // map.setCenter(bounds.getCenter());
      // map.setZoom(20);

      if (typeof location_result.location != 'undefined') {
        map.setCenter(new google.maps.LatLng(location_result.location.lat, location_result.location.lng));
      } else {
        map.setCenter(bounds.getCenter());
        // map.setZoom(20);
      }
    });
  }

  function get_locations_data(data) {

    location_result = data[0];

    console.log('location_result', location_result);

    var locations_url = "/where-to-buy/locations",
    number_results = 0;

    if (typeof location_result.location != 'undefined') {
      locations_url = "/where-to-buy/coordinates/" + location_result.location.lat + "/" + location_result.location.lng;
      $(".box_map h2").html('Your nearest stockists');
    }

    console.log('markers', markers)

    // markers = undefined;
    // markers = []

    markers.forEach(function(marker){ marker.setMap(null) });
    markers.length = 0;

    console.log('markers_delete', markers)

    bounds = new google.maps.LatLngBounds();

    var choices = [];

    $.getJSON(locations_url, function (locations) {
      $('.box_map .results').html(" ");
      if(locations) {
        locations.forEach(function(location){
            var map_marker = add_marker(location.latitude, location.longitude, location.dealer, location.address, location.suburb, location.postcode, location.phone, "stockist", "", location.state, location.email, number_results, location.emails)
            bounds.extend(map_marker.position);
            number_results++;
        })
      }

      if (typeof location_result.location != 'undefined') {
        add_marker(location_result.location.lat, location_result.location.lng, 'YOU: ' + location_result.address, "", "", "", "", "home", "", location.state, location.email, 0, location.emails);
      }
      $('.number_results').html(number_results);

      // google.maps.event.addListenerOnce(map, 'bounds_changed', function(event) {
      //   if (this.getZoom() > 5) {
      //     this.setZoom(14);
      //   }
      // });

      // bounds = new google.maps.LatLngBounds();

      map.fitBounds(bounds);
      // map.setCenter(bounds.getCenter());
      // map.setZoom(20);

      if (typeof location_result.location != 'undefined') {
        map.setCenter(new google.maps.LatLng(location_result.location.lat, location_result.location.lng));
      } else {
        map.setCenter(bounds.getCenter());
        // map.setZoom(20);
      }
    });
  }


  params={};location.search.replace(/[?&]+([^=&]+)=([^&]*)/gi,function(s,k,v){params[k]=v})

  console.log('params', params);

  if(typeof params['q'] !== 'undefined') {

    $('input[name="address"]').val(decodeURIComponent(params['q']));

    var param_q = params['q'];

    $.ajax({

        url : '/where-to-buy/addresses/' + param_q,
        type : 'GET',
        dataType:'json',
        success : function(data) {


            data_json = JSON.stringify(data);
            console.log('Data json '+ data_json);

            get_locations_data(data);

        },
        error : function(request,error)
        {
            console.log("Request: "+JSON.stringify(request));
        }
    });


  }




  var autocomplete_options = {
    url: function(phrase) {
      return '/where-to-buy/addresses/' + phrase;
    },

    getValue: "address",

    requestDelay: 400,

    list: {
      onKeyEnterEvent: get_locations,
      onClickEvent: get_locations
    }
  };
  $address_input.easyAutocomplete(autocomplete_options);

  $('.hidden_button').on('click', function () {
    get_locations();
  });

}());

function init_map() {
  var config = JSON.parse(how_to_buy_map_config); // defined in the how_to_buy view file

  map = new google.maps.Map(document.getElementById('map'), {
    center: { lat: parseFloat(config.default_lat), lng: parseFloat(config.default_lng) },
    zoom: parseInt(config.default_zoom)
  });

  if(typeof params['q'] !== 'undefined') {

  }else {
    $('.hidden_button').trigger('click');
  }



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

// $('input[name="filter_stockists"]').on('ifChecked ifUnchecked', function () {
//   $('.easy-autocomplete-container li[class="selected"] .eac-item').trigger( "click" );
// })

/////////////////////////

function showPosition (position) {
    location.latitude = position.coords.latitude;
    location.longitude = position.coords.longitude;

    // latitudeAndLongitude.innerHTML="Latitude: " + position.coords.latitude +
    // "<br>Longitude: " + position.coords.longitude;

    var geocoder = new google.maps.Geocoder();
    var latLng = new google.maps.LatLng(location.latitude, location.longitude);

 if (geocoder) {
    geocoder.geocode({ 'latLng': latLng}, function (results, status) {
       if (status == google.maps.GeocoderStatus.OK) {
         console.log(results[0].formatted_address);
        //  $('#address').html('Address:'+results[0].formatted_address);
         $('.search_box input').val(results[0].formatted_address);

         e = $.Event('keyup');
          e.keyCode= 64; // enter
          $('.map_box input[name="address"]').trigger(e);

         e = $.Event('keyup');
          e.keyCode= 13; // enter
          $('.map_box input[name="address"]').trigger(e);

          setTimeout(function(){
            $('.easy-autocomplete-container ul li:first-child .eac-item').trigger('click');
            $('.easy-autocomplete-container ul').hide();
          }, 2000);



       }
       else {
        // $('#address').html('Geocoding failed: '+status);
        console.log("Geocoding failed: " + status);
       }
    }); //geocoder.geocode()
  }
}



  $('.use_current_location').on('click', function () {

    var latitudeAndLongitude = $('.use_current_location'),
    location={
        latitude:'',
        longitude:''
    };

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(showPosition);
    }

  });

  $('.all_stockists .dropdown-item').on("click", function() {

    var rel = $(this).attr('rel');

    $('#nav-'+rel+'-tab').trigger('click');


  });

  $('#nav-nsw-dp').trigger('click');

  $('.hide_map').on("click", function(){

    if($('.map').hasClass('show')) {
      $(this).find('p').html('SHOW MAP');
    } else {
      $(this).find('p').html('HIDE MAP');
    }

    $('.map').collapse('toggle');

  });



  $('#search_button').on("click", function(){

    var value = $(this).parent().find('input').val();

    if(value != "" && value != 'value') {
      window.location.replace("/where-to-buy?q="+value+'#box_map');
    }

  });
