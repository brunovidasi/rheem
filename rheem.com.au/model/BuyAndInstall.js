'use strict'

const fs = require('fs')
const request = require('request')
const multer  = require('multer')

class BuyAndInstall {
  constructor() {
    this.get_locations = this.get_locations.bind(this)
    this.get_locations_coordinates = this.get_locations_coordinates.bind(this)
  }

  get_index(req, res, next) {
    let log = req.app.locals.log,
      dal = req.app.locals.dal,
      product_types_json = JSON.parse(fs.readFileSync(__dirname + '/../../../data/product_type.json'))

    dal.get_all({ drupal: ['buy_and_install'] })
      .then(data => {
        data = data.drupal

        res.locals.js.push('jquery.easy-autocomplete.min')
        res.locals.js.push('buy_and_install')
        res.locals.js.push('https://maps.googleapis.com/maps/api/js?key=AIzaSyDazTkuh-4ZZ0LwCBMXLjoTP0ASxkfL9zY&callback=init_map')

        res.locals.specific_data = data.buy_and_install.pop()
        res.locals.specific_data.product_types_json = product_types_json
        res.locals.specific_data.map_config = {
          default_lat: process.env.HOW_TO_BUY_MAP_DEFAULT_LAT,
          default_lng: process.env.HOW_TO_BUY_MAP_DEFAULT_LNG,
          default_zoom: process.env.HOW_TO_BUY_MAP_DEFAULT_ZOOM
        }

        next()
      })
      .catch(next)
  }

  load_location_csv_coordinates(csv_file_url, latitude, longitude) {
    let locations = [],
    bounds = this.get_bounding_box(latitude, longitude, 10);

    console.log("BOUNDS:", bounds);

    return new Promise((resolve, reject) => {
      request(csv_file_url, function (error, response, body) {
        let csv_rows = body.split(/\n/)

        for(var i = 0; i < csv_rows.length; ++i) {
          let location = {},
            row_array  = csv_rows[i].split(',')

          location.latitude = row_array[12]
          location.longitude = row_array[13]

          if(
            (location.latitude >= bounds.lat_min && location.latitude <= bounds.lat_max) &&
            (location.longitude >= bounds.lon_min && location.longitude <= bounds.lon_max)
          ) {

            location.active = row_array[5]
            location.postal_code = row_array[8]
            location.locationTypeID = row_array[0]
            location.locationNumber = row_array[1]
            location.name = row_array[2]
            location.street = row_array[6]
            location.state = row_array[7]
            location.phone = row_array[9]
            location.suburb = row_array[15]
            location.productTypes = row_array[18]

            if(parseFloat(location.latitude) !== 0 && parseFloat(location.longitude) !== 0) {
              if(parseFloat(location.active) === 1) {
                locations.push(location)
              }
            }
          }
        }

        resolve(locations)
      })
    })
  }

  load_location_csv(csv_file_url, postal_code, load_all = false) {
    let locations = []

    return new Promise((resolve, reject) => {
      request(csv_file_url, function (error, response, body) {
        let csv_rows = body.split(/\n/)

        for(var i = 0; i < csv_rows.length; ++i) {
          let location = {},
            row_array  = csv_rows[i].split(',')

          location.postal_code = row_array[8]

          let postcode_range_1 = parseInt(postal_code) - 10;
          let postcode_range_2 = parseInt(postal_code) + 10;

          console.log("location.postal_code", postal_code);
          console.log("postcode_range_1", postcode_range_1);
          console.log("postcode_range_2", postcode_range_2);

          if(
            (location.postal_code >= postcode_range_1 && location.postal_code <= postcode_range_2)
          ) {

            location.locationTypeID = row_array[0]
            location.locationNumber = row_array[1]
            location.name = row_array[2]
            location.street = row_array[6]
            location.state = row_array[7]
            location.phone = row_array[9]
            location.suburb = row_array[15]
            location.latitude = row_array[12]
            location.longitude = row_array[13]
            location.productTypes = row_array[18]

            if(parseFloat(location.latitude) !== 0 && parseFloat(location.longitude) !== 0) {
              locations.push(location)
            }
          }
        }

        resolve(locations)
      })
    })
  }

  get_bounding_box(lat, lng, distance) {
    //  let lat_change = 10/111.2;
    //  let lon_change = Math.abs(Math.cos(lat*(Math.PI/180)));

    // 1 degree = ~ 111 km
    let v1 = 1, v2 = 111;
    let v3 = "", v4 = distance;

    v3 = (v1 * v4) / v2;

    let lat_change = v3;
    let lon_change = v3;

    console.log("lat_change", lat_change);
    console.log("lon_change", lon_change);

    let bounds = {
        lat_min : parseFloat(lat) - parseFloat(lat_change),
        lon_min : parseFloat(lng) - parseFloat(lon_change),
        lat_max : parseFloat(lat) + parseFloat(lat_change),
        lon_max : parseFloat(lng) + parseFloat(lon_change)
    };

    return bounds;
  }

  get_locations(req, res, next) {
    let dal = req.app.locals.dal,
      postal_code = req.params.postal_code

    dal.get_all({ drupal: ['buy_and_install'] })
      .then(data => data.drupal.buy_and_install.pop())
      .then(data => this.load_location_csv(data.location_csv.url, postal_code))
      .then(location_map => res.send(location_map))
      .catch(next)
  }

  get_locations_coordinates(req, res, next) {
    let dal = req.app.locals.dal,
      latitude = req.params.latitude,
      longitude = req.params.longitude

      console.log(req.params);

    dal.get_all({ drupal: ['buy_and_install'] })
      .then(data => data.drupal.buy_and_install.pop())
      .then(data => this.load_location_csv_coordinates(data.location_csv.url, latitude, longitude))
      .then(location_map => res.send(location_map))
      .catch(next)
  }
}

module.exports = BuyAndInstall
