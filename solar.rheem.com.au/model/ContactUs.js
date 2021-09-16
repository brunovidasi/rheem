'use strict'

const fs = require('fs')
const request = require('request')
const multer  = require('multer')
const soap = require('soap')
const http = require('http')
const https = require('https')
const FormMailer = require('../lib/FormMailer')
const max_file_size = 2097152; // 2MB
const xml2js = require('xml2js');

const get_json_data = (name) => {
  let path = __dirname + `/../../../data/${name}.json`

  return JSON.parse(fs.readFileSync(path))
}

class ContactUs {
  constructor() {
    this.post_index = this.post_index.bind(this)
    this.create_service_request_test = this.create_service_request_test.bind(this)
    this.create_service_request_odata = this.create_service_request_odata.bind(this)
    this.create_https_request = this.create_https_request.bind(this)
    this.validate_captcha = this.validate_captcha.bind(this)
  }

  /*
   * getting the specific data for the contact page
   * the home is made up of:
   *  - the different form variations (read from a json file)
   *  - the contact page proper fields (drupal)
   */
  get_index(req, res, next) {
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

    dal.get_all({ drupal: ['rs_contact_us'] })
      .then(data => {
        data = data.drupal

        res.locals.js.push('contact_us')

        res.locals.specific_data = data.rs_contact_us.pop()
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

        console.log("FORM SUCCESS", res.locals.common.form_success);

        // res.locals.common.form_success = true;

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

  create_https_request(options, postData) {
    return new Promise(function(resolve, reject) {
      var req = https.request(options, function(res) {

        console.log("- HTTPS REQUEST -------------------------");
        console.log("options: ", options);
        console.log("postData: ", postData);
        console.log(`statusCode: ${res.statusCode}`);

          var body = '';
          res.on('data', function (chunk) {
            //  console.log("TEST ODATA: ", "body chunk");
              body += chunk;
          });

          res.on('end', function () {
              // console.log("body:", body);
              resolve(body);
          });
      });

      req.on('error', function(e) {
          console.log('ERROR: ' + e.message);
      });

      req.write(postData);
      req.end();
    });
  }

  create_service_request_test(req, res, next) {

    // Service URL

    let serviceHost = 'my307623.crm.ondemand.com';
    let servicePath = '/sap/c4c/odata/v1/c4codataapi/ServiceRequestCollection';

    let newTicket = {

        Z_WCustomerFirstName_KUT: "Bruno",
        Z_WCustomerSurname_KUT: "Silva",
        Z_WCustomerEmail_KUT: "bruno.silva@thehallway.com.au",
        RTQ_Postcode_KUT: "2009",
        Z_WCustomerPhone_KUT: "0400000000",
        Z_PreferredContactMethod_KUT: "101", // 101 email / 111 phone

        ProcessingTypeCode: "SRRQ",
        SalesOrganisationID: "WHS1",
        SalesUnitPartyID: "WHS1",
        BuyerPartyID: "1232670",
        Z_Source: "4",
        DataOriginTypeCode: "4",
        ServicePriorityCode: "3",

        Name: "RSS| " + "Bruno" + " " + "Silva" + " - Quote Request",

    };

    let postData = JSON.stringify(newTicket);

    let options = {
        hostname: serviceHost,
        path: servicePath + '',
        port: 443,
        family: 4,
        method: 'POST',
        headers: {
            'OData-Version': '4.0',
            'OData-MaxVersion': '4.0',
            'Content-Type': 'application/json',
            'Content-Length': postData.length,
            'Authorization': `Basic ${Buffer.from('_RSSWEBSITE:Rh33m@22').toString('base64')}`
        }
    };

    let newDescription = {
      Text: "This is a sample description."
    }

    let postDataDescription = JSON.stringify(newDescription);

    var optionsDescription = {};

    console.log("TEST ODATA: ", "Start");
    console.log("-----------------------------------");
    console.log("newTicket: ", newTicket);
    console.log("options: ", options);

    // HTTP REQUEST - PHASE 1

    this.create_https_request(options, postData).then(function(body) {
        console.log("CHAIN 1 - BODY ----------");

        var objectID = body.substring(
            body.indexOf("<d:ObjectID>") + 12,
            body.lastIndexOf("</d:ObjectID>")
        );

        console.log("objectID:", objectID);
        console.log("postDataDescription:", postDataDescription);

        optionsDescription = {
            hostname: serviceHost,
            path: "/sap/c4c/odata/v1/c4codataapi/ServiceRequestCollection('"+ objectID + "')/ServiceRequestTextCollection",
            port: 443,
            family: 4,
            method: 'POST',
            headers: {
                'OData-Version': '4.0',
                'OData-MaxVersion': '4.0',
                'Content-Type': 'application/json',
                'Content-Length': postDataDescription.length,
                'Authorization': `Basic ${Buffer.from('_RSSWEBSITE:Rh33m@22').toString('base64')}`
            }
        };

        console.log("optionsDescription:", optionsDescription);
    })
    .then(() => this.create_https_request(optionsDescription, postDataDescription))
    .then(function(body) {
        console.log("CHAIN 2 ----------------");
        // and so on

        next();
    }).catch(next);

    console.log("-----------------------------------");

  }

  create_service_request_odata(req, res, next) {

    console.log('req BODY', req.body);

    let g_recaptcha_response = req.body['g-recaptcha-response'],
        first_name = req.body['first_name'],
        last_name = req.body['last_name'],
        postcode = req.body['postcode'],
        email = req.body['email'],
        phone = req.body['phone'],
        way_contact = req.body['way_contact'],
        message = req.body['comments'];

    // Service URL

    let serviceHost = 'my307623.crm.ondemand.com';
    let servicePath = '/sap/c4c/odata/v1/c4codataapi/ServiceRequestCollection';

    let newTicket = {

        Z_WCustomerFirstName_KUT: first_name,
        Z_WCustomerSurname_KUT: last_name,
        Z_WCustomerEmail_KUT: email,
        RTQ_Postcode_KUT: postcode,
        Z_WCustomerPhone_KUT: phone,
        Z_PreferredContactMethod_KUT: way_contact,

        ProcessingTypeCode: "SRRQ",
        SalesOrganisationID: "WHS1",
        SalesUnitPartyID: "WHS1",
        BuyerPartyID: "1232670",
        Z_Source: "4",
        DataOriginTypeCode: "4",
        ServicePriorityCode: "3",

        Name: "RSS| " + first_name + " " + last_name + " - Quote Request",

    };

    let postData = JSON.stringify(newTicket);

    let options = {
        hostname: serviceHost,
        path: servicePath + '',
        port: 443,
        family: 4,
        method: 'POST',
        headers: {
            'OData-Version': '4.0',
            'OData-MaxVersion': '4.0',
            'Content-Type': 'application/json',
            'Content-Length': postData.length,
            'Authorization': `Basic ${Buffer.from('_RSSWEBSITE:Rh33m@22').toString('base64')}`
        }
    };

    let newDescription = {
      Text: message
    }

    let postDataDescription = JSON.stringify(newDescription);

    var optionsDescription = {};

    console.log("TEST ODATA: ", "Start");
    console.log("-----------------------------------");
    console.log("newTicket: ", newTicket);
    console.log("options: ", options);

    // HTTP REQUEST - PHASE 1

    this.validate_captcha(g_recaptcha_response)
    .then(() => this.create_https_request(options, postData))
    .then(function(body) {
        console.log("CHAIN 1 - BODY ----------");

        var objectID = body.substring(
            body.indexOf("<d:ObjectID>") + 12,
            body.lastIndexOf("</d:ObjectID>")
        );

        console.log("objectID:", objectID);
        console.log("postDataDescription:", postDataDescription);

        optionsDescription = {
            hostname: serviceHost,
            path: "/sap/c4c/odata/v1/c4codataapi/ServiceRequestCollection('"+ objectID + "')/ServiceRequestTextCollection",
            port: 443,
            family: 4,
            method: 'POST',
            headers: {
                'OData-Version': '4.0',
                'OData-MaxVersion': '4.0',
                'Content-Type': 'application/json',
                'Content-Length': postDataDescription.length,
                'Authorization': `Basic ${Buffer.from('_RSSWEBSITE:Rh33m@22').toString('base64')}`
            }
        };

        console.log("optionsDescription:", optionsDescription);
    })
    .then(() => this.create_https_request(optionsDescription, postDataDescription))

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

    // .then(function(body) {
    //     console.log("CHAIN 2 ----------------");
    //     // and so on
    //
    //     next();
    // }).catch(next);

    console.log("-----------------------------------");

  }

  create_service_request_odata_old(first_name, last_name, postcode, email, phone, way_contact, time_contact, message) {

    // https request
    var serviceHost = 'my307623.crm.ondemand.com';
    var servicePath = '/sap/c4c/odata/v1/c4codataapi/ServiceRequestCollection';
    var error = false;

    // 101 email / 111 phone
    // validation

    var newRequest = {

      Name: "RSS| " + first_name + " " + last_name + " - Quote Request", // Property 'Subject' not found

      Z_WCustomerFirstName_KUT: first_name,
      Z_WCustomerSurname_KUT: last_name,
      Z_WCustomerEmail_KUT: email,
      RTQ_Postcode_KUT: postcode,
      Z_WCustomerPhone_KUT: phone,
      Z_PreferredContactMethod_KUT: email,
      ServiceRequestTextCollection: message, // Property content for 'ServiceRequestTextCollection' is invalid

      // Mandatory fields
      ProcessingTypeCode: "SRRQ",
      SalesOrganisationID: "WHS1",
      SalesUnitPartyID: "WHS1",
      BuyerPartyID: "1232670", // Property 'BusinessPartnerInternalID' not found 1022142
      Z_Source: "4", //RheemWebsite
      DataOriginTypeCode: "4",
      ServicePriorityCode: "3",

    };

    var postData = JSON.stringify(newRequest);

    var options = {

        hostname: serviceHost,
        path: servicePath + '',
        port: 443,
        family: 4,
        method: 'POST',

        headers: {
            'OData-Version': '4.0',
            'OData-MaxVersion': '4.0',
            'Content-Type': 'application/json',
            'Content-Length': postData.length,
            'Authorization': `Basic ${Buffer.from('_RSSWEBSITE:Rh33m@22').toString('base64')}` // username and password
        }

    };

    console.log("TEST ODATA: ", "Start");
    console.log("postData: ", postData);
    console.log("options: ", options);

    var req = https.request(options, function(res) {
      console.log(`statusCode: ${res.statusCode}`); // 200 is ok.
        var body = '';
        res.on('data', function (chunk) {
           console.log("TEST ODATA: ", "body chunk");
            body += chunk;
        });
        res.on('end', function () {
            console.log("TEST ODATA: ", "body");
            console.log("body:", body);
        });
    });

    req.on('error', function(e) {
        console.log('ERROR: ' + e.message);
        error = true;
    });

    req.write(postData);
    req.end();

    // return new Promise((resolve, reject) => {
    //   soap.createClient(filepath, function(err, client) {
    //     client.setSecurity(new soap.BasicAuthSecurity(process.env.ENQ1_USER, process.env.ENQ1_PASSWORD))
    //     client.MaintainBundle(args, (err, result) => {
    //       if(err) {
    //         reject(err)
    //       }
    //       else {
    //         resolve(result)
    //       }
    //     })
    //   })
    // })

    if(error) {
      return 0;
    } else {
      return 1;
    }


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
