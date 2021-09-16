'use strict'

const nodemailer = require('nodemailer')
const get_json_data = (name) => {
  let path = __dirname + `/../../../data/${name}.json`

  return JSON.parse(fs.readFileSync(path))
}

class FormMailer {
  constructor(fields, files) {
    this.target_email = null
    this.purpose = 'Contact Form'
    this.subject = `Website Enquiry: ${this.purpose}`
    this.fields = fields
    this.files = files

    this.send = this.send.bind(this)

    this.set_mailer()
  }

  set_mailer() {
    delete this.fields['g-recaptcha-response']

    let from = typeof this.fields['email'] === 'undefined' ? false : this.fields['email'],
      body = '', attachments = [];

    for(var name in this.fields) {
      if(name === "purpose") {
        this.subject = `Website Enquiry: ${this.fields[name]}`
        continue
      }

      body += `${name}: ${this.fields[name]} \n`
    }

    this.mail_options = {
        from: from || process.env.MAILER_FROM,
        to: process.env.MAILER_FROM,
        subject: 'Website Enquiry',
        text: body //, html: ''
    }

    if(this.files !== null) {
      for (var i = 0; i < this.files.length; i++) {
        let attachments_object = {
                filename: this.files[i].originalname,
                path: this.files[i].path
            }
        attachments.push(attachments_object)
      }
      this.mail_options.attachments = attachments
    }


    this.transporter = nodemailer.createTransport({
      host: process.env.MAILER_HOST,
      port: 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.MAILER_USER,
        pass: process.env.MAILER_PASSWORD
      }
    })
  }

  set_target_email(email) {
    if(process.env.ENVIRONMENT === 'dev') {
      this.target_email = email
    }
    else if(process.env.ENVIRONMENT === 'uat') {
      this.target_email = 'it@thehallway.com.au'
    }
    else {
      this.target_email = email
    }

    console.log("set email", this.target_email);
  }

  set_purpose(purpose) {
    this.purpose = purpose
  }

  set_subject(subject) {
    this.subject = subject
  }

  send() {
    console.log('FormMailer sending...')

    this.mail_options.to = this.target_email
    this.mail_options.subject = this.subject

    console.log("send", this.mail_options.to);

    return new Promise((resolve, reject) => {
      this.transporter.sendMail(this.mail_options, (error, info) => {
        if(error) {
          reject(error)
        }

        console.log('FormMailer mail sent to', this.mail_options.to, info)

        resolve(info)
      })


    })
  }
}

module.exports = FormMailer
