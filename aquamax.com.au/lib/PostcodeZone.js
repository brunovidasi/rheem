'use strict'

const fs = require('fs')

class PostcodeZone {
  constructor(postcode_zone_file) {
    this.data = JSON.parse(fs.readFileSync(postcode_zone_file))
  }

  get_zone(postcode) {
    let zone = 0
    let ranges = this.data.ranges

    for(let i = 0; i < ranges.length; i++) {
      let from = parseInt(ranges[i].from)
      let to = parseInt(ranges[i].to)

      if(postcode >= from && postcode <= to) {
        zone = parseInt(ranges[i].zone)
        break;
      }
    }

    return zone
  }
}

module.exports = PostcodeZone
