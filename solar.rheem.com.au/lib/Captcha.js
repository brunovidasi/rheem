'use strict'

const request = require('request')

class Captcha {
  constructor(captcha_response) {
    this.captcha_response = captcha_response

    this.validate = this.validate.bind(this)
  }

  /*
   * Call to Google's Recaptcha verification
   */
  validate() {
    console.log('Captcha validating...')

    let recaptcha_url = 'https://www.google.com/recaptcha/api/siteverify'

    return new Promise((resolve, reject) => {
      let options = {
        url: recaptcha_url,
        form: {
          secret: process.env.RECAPTCHA_SECRET,
          response: this.captcha_response
        }
      };

      request.post(options, (err, recaptcha_response, body) => {
        body = JSON.parse(body)

        if(err || !body.success) {
          console.log('Captcha INVALID')
          reject('Invalid captcha')
        }

        console.log('Captcha VALID')
        resolve()
      })
    })
  }
}

module.exports = Captcha
