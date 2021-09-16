'use strict'

const fs = require('fs')
const request = require('request')
const multer  = require('multer')

class WhereToBuy {
  constructor() {
    this.get_locations = this.get_locations.bind(this)
    // this.load_location_csv = this.load_location_csv.bind(this)
    this.get_locations_coordinates = this.get_locations_coordinates.bind(this)
    // this.get_distance = this.get_distance.bind(this)
  }

  get_locations(req, res, next) {
    let dal = req.app.locals.dal

    dal.get_all({ drupal: ['rs_where_to_buy'] })
      .then(data => data.drupal.rs_where_to_buy.pop())
      .then(data => this.load_location_csv(data.rs_location_csv.url))
      .then(location_map => res.send(location_map))
      .catch(next)
  }

  load_location_csv(csv_file_url) {
    let locations = []

    return new Promise((resolve, reject) => {
      request(csv_file_url, function (error, response, body) {
        let csv_rows = body.split(/\n/)

        for(var i = 1; i < csv_rows.length; ++i) {
          let location = {},
            row_array  = csv_rows[i].split('	') //tsv instead of csv

            location.state = row_array[0]
            location.dealer = row_array[1]
            location.address = row_array[2]
            location.suburb = row_array[3]
            location.postcode = row_array[4]
            location.phone = row_array[7]
            location.email = row_array[8]
            location.contact = row_array[9]
            location.latitude = row_array[10]
            location.longitude = row_array[11]
            location.active = row_array[12]

            location.emails = row_array[8].split(';')

            locations.push(location)
        }

        resolve(locations)
      })
    })
  }

  load_location_csv_coordinates(csv_file_url, latitude, longitude) {
    let locations = [],
    bounds = this.get_bounding_box(latitude, longitude, 1000); // 10

    // console.log("BOUNDS:", bounds);

    return new Promise((resolve, reject) => {
      request(csv_file_url, function (error, response, body) {
        let csv_rows = body.split(/\n/)

        for(var i = 1; i < csv_rows.length; ++i) {
          let location = {},
            row_array  = csv_rows[i].split('	')

          location.latitude = row_array[10]
          location.longitude = row_array[11]

          if(
            (location.latitude >= bounds.lat_min && location.latitude <= bounds.lat_max) &&
            (location.longitude >= bounds.lon_min && location.longitude <= bounds.lon_max)
          ) {

            location.state = row_array[0]
            location.dealer = row_array[1]
            location.address = row_array[2]
            location.suburb = row_array[3]
            location.postcode = row_array[4]
            location.phone = row_array[7]
            location.email = row_array[8]
            location.contact = row_array[9]
            location.latitude = row_array[10]
            location.longitude = row_array[11]
            location.active = row_array[12]

            location.emails = row_array[8].split(';')

            // CALCULATING DISTANCE
            var radlat1 = Math.PI * latitude/180
            var radlat2 = Math.PI * location.latitude/180
            var theta = longitude-location.longitude
            var radtheta = Math.PI * theta/180
            var dist = Math.sin(radlat1) * Math.sin(radlat2) + Math.cos(radlat1) * Math.cos(radlat2) * Math.cos(radtheta);

            if (dist > 1) {
                dist = 1;
            }

            dist = Math.acos(dist)
            dist = dist * 180/Math.PI
            dist = dist * 60 * 1.1515

            location.distance = dist * 1.609344 // UNIT == "K"

            // console.log('location.distance', location.distance);

            if(parseFloat(location.latitude) !== 0 && parseFloat(location.longitude) !== 0) {
              // if(parseFloat(location.active) === 1) {
                locations.push(location)
              // }
            }
          }
        }

        locations.sort(function(a, b) {
          return parseFloat(a.distance) - parseFloat(b.distance);
        });

        let locations_sliced = locations.slice(0, 5);

        resolve(locations_sliced)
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

  get_distance(lat1, lon1, lat2, lon2, unit) {

      var radlat1 = Math.PI * lat1/180
      var radlat2 = Math.PI * lat2/180
      var theta = lon1-lon2
      var radtheta = Math.PI * theta/180
      var dist = Math.sin(radlat1) * Math.sin(radlat2) + Math.cos(radlat1) * Math.cos(radlat2) * Math.cos(radtheta);

      if (dist > 1) {
          dist = 1;
      }

      dist = Math.acos(dist)
      dist = dist * 180/Math.PI
      dist = dist * 60 * 1.1515

      if (unit=="K") { dist = dist * 1.609344 }
      if (unit=="N") { dist = dist * 0.8684 }

      return dist
  }

  get_locations_coordinates(req, res, next) {
    let dal = req.app.locals.dal,
      latitude = req.params.latitude,
      longitude = req.params.longitude

      console.log(req.params);

    dal.get_all({ drupal: ['rs_where_to_buy'] })
      .then(data => data.drupal.rs_where_to_buy.pop())
      .then(data => this.load_location_csv_coordinates(data.rs_location_csv.url, latitude, longitude))
      .then(location_map => res.send(location_map))
      .catch(next)
  }

}

module.exports = WhereToBuy
