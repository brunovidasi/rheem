'use strict'

const request = require('request')
const api_url = 'https://maps.googleapis.com/maps/api/geocode/json?address='
const api_key = process.env.GEOCODE_API_KEY

class Geocoder {
  constructor() {
  }

  get_results(address) {
    address = encodeURI(address.replace(/Australia/gi, ''))

    if(address.length == 4 && address.match(/^[0-9]+$/) != null)
      address = "postcode " + address;

    let request_url = `${api_url}${address},Australia&key=${api_key}`

    console.log("request_url", request_url)

    return new Promise((resolve, reject) => {
      request(request_url, (error, response, body) => {
        if(error) {
          reject(error)
        }

        let parsed_response = {}, results = []
        try {
          parsed_response = JSON.parse(body)
          parsed_response.results.forEach(result => {
            let components = {}

            result.address_components.forEach(component => {
              components[component.types[0]] = component.short_name
            })

            results.push({
              address: result.formatted_address,
              components: components,
              location: result.geometry.location
            })
          })

          resolve(results)
        }
        catch(parse_error) {
          reject(parse_error)
        }
      })
    })
  }
}

module.exports = Geocoder
