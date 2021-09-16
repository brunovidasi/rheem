'use strict'

const fs = require('fs')
const request = require('request')
const multer  = require('multer')
const soap = require('soap')
const http = require('http')
const FormMailer = require('../lib/FormMailer')
const max_file_size = 2097152; // 2MB

const get_json_data = (name) => {
  let path = __dirname + `/../../../data/${name}.json`

  return JSON.parse(fs.readFileSync(path))
}

class ContactUs {
  constructor() {
    this.post_index = this.post_index.bind(this)
  }

  /*
   * getting the specific data for the contact page
   * the home is made up of:
   *  - the different form variations (read from a json file)
   *  - the contact page proper fields (drupal)
   */
  get_index(req, res, next) {
    let log = req.app.locals.log, dal = req.app.locals.dal

    let contact_forms = get_json_data('aq_contact_forms')
    // delete contact_forms['plumbers_handbook'] // plumbers handbook form not needed
    for(let i in contact_forms) {
      delete contact_forms[i].target_email // email not needed in front end
      delete contact_forms[i].mapping // mapping not needed in front end
    }

    let states = get_json_data('states')
    let contact_preference = get_json_data('contact_preference')
    let time_preference = get_json_data('time_preference')
    let type_water = get_json_data('type_water')
    let type_of_water = get_json_data('aq_type_of_water')
    let age_water = get_json_data('age_water')

    dal.get_all({ drupal: ['aq_contact_us'] })
      .then(data => {
        data = data.drupal

        res.locals.js.push('contact_us')

        res.locals.specific_data = data.aq_contact_us.pop()
        res.locals.specific_data.forms = contact_forms
        res.locals.specific_data.states = states
        res.locals.specific_data.contact_preference = contact_preference
        res.locals.specific_data.time_preference = time_preference
        res.locals.specific_data.type_water = type_water
        res.locals.specific_data.type_of_water = type_of_water
        res.locals.specific_data.age_water = age_water

        res.locals.specific_data.recaptcha_site_key = process.env.RECAPTCHA_SITE_KEY

        res.locals.post_data = res.locals.post_data || {}
        res.locals.specific_data._p = key => res.locals.post_data[key] || ''

        // res.locals.specific_data.contact_form = res.locals.specific_data;

        next()
      })
      .catch(next)
  }

  get_index_quote(req, res, next) {
    let log = req.app.locals.log, dal = req.app.locals.dal

    let contact_forms = get_json_data('contact_forms')
    delete contact_forms['plumbers_handbook'] // plumbers handbook form not needed
    for(let i in contact_forms) {
      delete contact_forms[i].target_email // email not needed in front end
      delete contact_forms[i].mapping // mapping not needed in front end
    }

    let states = get_json_data('states')
    let contact_preference = get_json_data('contact_preference')
    let time_preference = get_json_data('time_preference')
    let type_water = get_json_data('type_water')
    let type_of_water = get_json_data('type_of_water')
    let age_water = get_json_data('age_water')

    dal.get_all({ drupal: ['rs_contact_us', 'rs_request_a_quote'] })
      .then(data => {
        data = data.drupal

        res.locals.js.push('contact_us')

        res.locals.specific_data = data.rs_contact_us.pop()
        res.locals.specific_data.quote = data.rs_request_a_quote.pop()
        res.locals.specific_data.forms = contact_forms
        res.locals.specific_data.states = states
        res.locals.specific_data.contact_preference = contact_preference
        res.locals.specific_data.time_preference = time_preference
        res.locals.specific_data.type_water = type_water
        res.locals.specific_data.type_of_water = type_of_water
        res.locals.specific_data.age_water = age_water
        res.locals.specific_data.title = res.locals.specific_data.quote.title

        res.locals.specific_data.recaptcha_site_key = process.env.RECAPTCHA_SITE_KEY

        res.locals.post_data = res.locals.post_data || {}
        res.locals.specific_data._p = key => res.locals.post_data[key] || ''

        // res.locals.specific_data.contact_form = res.locals.specific_data;

        next()
      })
      .catch(next)
  }

  /*
   * Call to Google's Recaptcha verification
   */
  validate_captcha(g_recaptcha_response) {
    console.log('ContactUs::validate_captcha')
    let recaptcha_url = 'https://www.google.com/recaptcha/api/siteverify'

    return new Promise((resolve, reject) => {
      // resolve();

      let options = {
        url: recaptcha_url,
        form: {
          secret: process.env.RECAPTCHA_SECRET,
          response: g_recaptcha_response
        }
      };

      request.post(options, (err, recaptcha_response, body) => {
        body = JSON.parse(body)

        if(err || !body.success) {
          console.log('ContactUs::validate_captcha', 'INVALID')
          reject('Invalid captcha')
        }

        console.log('ContactUs::validate_captcha', 'VALID')
        resolve()
      })
    })
  }

  /*
   * Validate size of the files
   */
  validate_files(files) {
    console.log('ContactUs::validate_files')

    return new Promise((resolve, reject) => {

      for (var i = 0; i < files.length; i++) {
        if(files[i].size > max_file_size) {
          console.log('ContactUs::validate_files', 'INVALID')
          reject('Invalid files')
        }
      }
      console.log('ContactUs::validate_files', 'VALID')
      resolve()
    })
  }

  /*
   * Load the Rheem Solar Specialist (RSS) csv file
   * and prepare the map from postcode to email
   */
  load_postcode_map(csv_file_url) {
    console.log('ContactUs::load_postcode_map')
    let postcode_map = {}

    return new Promise((resolve, reject) => {
      request(csv_file_url, function (error, response, body) {
        let csv_rows = body.split(/\r/)

        for(var i = 1; i < csv_rows.length; ++i) {
          let row_array  = csv_rows[i].split(',')
          let postcode_csv = row_array[0]
          let email = row_array[2]
          let postcode = postcode_csv.match(/\d/g);

          if(postcode == null) {
            console.log("POSTCODE NULL");
            continue;
          } else {
            postcode = postcode.join("");
          }

          if(postcode.length === 3)
            postcode = "0"+postcode;

          postcode_map[postcode] = email
        }

        console.log('ContactUs::load_postcode_map', 'resolving')
        console.log('postcode_map', postcode_map)
        resolve(postcode_map)
      })
    })
  }

  /*
   * SOAP request to Operation Maintain As Bundle
   * https://help.sap.com/doc/8ed4581a228646178e4f8cc38b0cf951/1711/en-US/PSM_ISI_R_II_A1SCRM_SRP_SR_MBO.html
   *
   * https://help.sap.com/doc/d0f9ba822c08405da7d88174b304df84/CLOUD/en-US/index.html#/topic/ServiceRequest
   */
  create_service_request(first_name, last_name, email, postcode, phone, problem, type_of_water, age_water) {
    let filepath = __dirname + '/../../../data/service.wsdl'

    let ticketType = "SRRQ",
      subject = "Hot Water Problem",
      dataOriginalTypeCode = 4,
      customer = 1035435,
      priority = 3,
      typeCode = 10004,
      description = "Customer has logged a request for service using the Online form for Hot Water Service",
      args = {_xml: `
        <n0:ServiceRequestBundleMaintainRequest2_sync xmlns:n0="http://sap.com/xi/SAPGlobal20/Global" xmlns:a1k="http://sap.com/xi/AP/CustomerExtension/BYD/A1KN7">
          <ServiceRequest actionCode="01">
            <ProcessingTypeCode>${ticketType}</ProcessingTypeCode>
            <Name>${subject}</Name>
            <DataOriginTypeCode>${dataOriginalTypeCode}</DataOriginTypeCode>
            <BuyerParty><BusinessPartnerInternalID>${customer}</BusinessPartnerInternalID></BuyerParty>
            <ServiceTerms><ServicePriorityCode>${priority}</ServicePriorityCode></ServiceTerms>
            <Text actionCode="01">
              <TypeCode>${typeCode}</TypeCode>
              <Content>${description}</Content>
            </Text>
            <a1k:Problem>101</a1k:Problem>
    <a1k:Z_WaterHeaterType>${type_of_water}</a1k:Z_WaterHeaterType>
    <a1k:Z_WaterHeaterAge>${age_water}</a1k:Z_WaterHeaterAge>
    <a1k:Z_WCustomerFirstName>${first_name}</a1k:Z_WCustomerFirstName>
    <a1k:Z_WCustomerSurname>${last_name}</a1k:Z_WCustomerSurname>
    <a1k:Z_WCustomerEmail>${email}</a1k:Z_WCustomerEmail>
    <a1k:RTQ_Postcode>${postcode}</a1k:RTQ_Postcode>
    <a1k:Z_WCustomerPhone>${phone}</a1k:Z_WCustomerPhone>
          </ServiceRequest>
        </n0:ServiceRequestBundleMaintainRequest2_sync>
      `}

      console.log("sort out my hot water - creating a ticket");

    return new Promise((resolve, reject) => {
      soap.createClient(filepath, function(err, client) {
        client.setSecurity(new soap.BasicAuthSecurity(process.env.ENQ1_USER, process.env.ENQ1_PASSWORD))
        client.MaintainBundle(args, (err, result) => {
          if(err) {
            reject(err)
          }
          else {
            resolve(result)
          }
        })
      })
    })
  }

  post_index(req, res, next) {
    let purpose = req.body['purpose'],
      g_recaptcha_response = req.body['g-recaptcha-response'],
      flow = null

    if(purpose === 'find_a_plumber') { // form to soap webservice
      flow = this.validate_captcha(g_recaptcha_response)
        .then(() => this.create_service_request(
          req.body['first_name'] || '', req.body['last_name'] || '',
          req.body['email'] || '', req.body['postcode'] || '', req.body['phone'] || '',
          req.body['problem'] || '', req.body['type_of_water'] || '', req.body['age_water'] || ''
        ))
    }
    else { // form to e-mail

      let form_mailer = new FormMailer(req.body, req.files),
        match_postcode = Promise.resolve(),
        contact_forms = get_json_data('contact_forms')

      flow = this.validate_captcha(g_recaptcha_response)
      .then(() => {


      /* if the forms is of ENQ3, the postcode is matched to an e-mail */
      if(purpose === 'solar_enquiry_quote_request') {
        let csv_file_url = res.locals.common.rss.url,
        email = "",
        email_cc = process.env.MAILER_RECEIVER,
        postcode = req.body.postcode

        if(postcode.length === 3)
          postcode = "0"+postcode;

        match_postcode = this.load_postcode_map(csv_file_url).then(postcode_map => {

          console.log("postcode", postcode);
          console.log("postcode_map[postcode]", postcode_map[postcode]);
          console.log("email_cc", email_cc);

          if(postcode_map[postcode])
            email = postcode_map[postcode] + ", " + email_cc
          else
            email = process.env.EMAIL_SERVICE

          form_mailer.set_target_email(email)
          form_mailer.set_subject("Solar enquiry / Solar quote request")

          return Promise.resolve()
        })
        .then(() => this.validate_files(req.files))
        .then(match_postcode)
        .then(form_mailer.send)
      }
      else {
        let form = contact_forms[purpose]

        form_mailer.set_target_email(form.target_email)
        form_mailer.set_purpose(form.label)

        flow
        .then(() => this.validate_files(req.files))
        .then(match_postcode)
        .then(form_mailer.send)
      }

    })

    }

    flow
      .then(() => {

        res.locals.common.form_success = 'true'

        next()
      })
      .catch(err => {
        console.log('contact_us post error', err)

        res.locals.common.notifications.push({
          type: 'danger', message: 'Sorry, you have failed to prove you are not a robot. Please try again. ['+err+']'
        })

        res.locals.common.form_success = 'false'

        // passing the post data to the get request
        delete req.body['g-recaptcha-response']
        res.locals.post_data = req.body

        next()
      })
  }
}

module.exports = ContactUs
