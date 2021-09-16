'use strict'

const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');
const multer  = require('multer');
const Hogan = require('hogan.js');
const fs = require('fs');
const request = require('request');
const path = require('path');
const mysql = require('mysql');


var template = fs.readFileSync('./views/emailTemplates/cashbackemail.ejs','utf-8');
var compiledtemplate = Hogan.compile(template);

const get_json_data = (name) => {
  let path = __dirname + `/../../../data/${name}.json`

  return JSON.parse(fs.readFileSync(path))
}

// Setting up the folder to save files
let filesavepath = __dirname + `/../form-uploads/`

// Multer file storage settings
const storage = multer.diskStorage({
    destination: function(req, file, cb){
        cb(null, filesavepath );
    },
    filename: function(req, file, cb){
        cb(null, Date.now() + file.originalname);
    }
})

// adding storage destination
const upload = multer({storage: storage});

router.get('/', (req, res, next) => {
  res.redirect('/');
});


router.get('/thank_you/', (req, res, next) => {
  res.redirect('/');
});

// Create Thank you page router

router.get('/thank_you/:form_id', (req, res, next) => {

  let log = req.app.locals.log, dal = req.app.locals.dal
let cashback_form_id = parseInt(req.params.form_id.split('-').pop());

  dal.get_all({ drupal: ['promotion_forms','contact_us'] })
    .then(data => {
      data = data.drupal

      let cashback_form_details = data.promotion_forms;

      cashback_form_details.forEach((item, index) => {
        if(item.id === cashback_form_id) {
            dal = cashback_form_details[index];
        }
      });

      res.locals.specific_data = {
        title: dal.title + '',
        dal: dal
      }

       req.view_name = 'cashback_thank_you'

      res.locals.specific_data.contact_us = data.contact_us.pop()
      res.locals.specific_data.recaptcha_site_key = process.env.RECAPTCHA_SITE_KEY

      next()
    })
    .catch(next)
});


// Getting drupal contents to display on the page
router.get('/:cashback_form_items', (req, res, next) => {

  res.locals.js.push('jquery.easy-autocomplete.min')
  res.locals.js.push('cashback')

 let log = req.app.locals.log, article = req.app.locals.dal
  let states = get_json_data('states')
  let cashback_form_id = parseInt(req.params.cashback_form_items.split('-').pop())

  article.get_all({ drupal: ['promotion_forms'] })
    .then(data => {
      data = data.drupal

      let cashback_form_details = data.promotion_forms;

      cashback_form_details.forEach((item, index) => {
        if(item.id === cashback_form_id) {
            article = cashback_form_details[index];
        }
      });

      res.locals.specific_data = {
        title: article.title + '',
        article: article
      }

       req.view_name = article.form_type

        res.locals.specific_data.states = states
        res.locals.specific_data.recaptcha_site_key = process.env.RECAPTCHA_SITE_KEY


       //console.log(res.locals.specific_data.name_of_business);
      next()
    })
    .catch(next)
});

router.post('/:cashback_form_items',upload.single('copyofinvoice'),function (req, res, next) {

     var getforminput = req.body;
    let cashback_form_id = parseInt(req.params.cashback_form_items.split('-').pop());

        console.log(req.body);
        console.log(req.file);

       // create reusable transporter object using the default SMTP transport
    var transporter = nodemailer.createTransport({
      host: process.env.MAILER_HOST,
      port: 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.MAILER_USER,
        pass: process.env.MAILER_PASSWORD
      }
    })

    // setup e-mail data with unicode symbols
    var mailOptions = {
        from: '"Rheem website" <'+ process.env.MAILER_FROM +'>', // sender address
        to: [process.env.MAILER_RECEIVER],// list of receivers
        subject: 'Cashback Form', // Subject line
        text: 'User Enquiry', // plaintext body
        attachments: [
           {
            path: filesavepath + req.file.filename
           }
        ],
        html: compiledtemplate.render({
            Name: getforminput.title +' '+ getforminput.first_name +' '+getforminput.last_name,
            Address: getforminput.address,
            Suburb: getforminput.suburb,
            Postcode: getforminput.postcode,
            State: getforminput.state,
            Email: getforminput.email,
            Phone: getforminput.phone,
            NameOfInstaller: getforminput.nameofinstaller,
            CopyOfInvoice: req.file.filename,
            InvoiceNumber: getforminput.invoicenumber,
            InvoiceDate: getforminput.invoicedate,
            WaterHeaterInfo: getforminput.water_heater_info,
            ModelType: getforminput.model_type,
            SerialNumber: getforminput.serialnumber,
            SameASinstallationAddress: getforminput.installation_address_checked,
            InstallationAddress: getforminput.installation_address + ' '+ getforminput.installation_suburb + ' ' + getforminput.installation_state + '- ' + getforminput.installation_postcode,
            BankName: getforminput.bankname,
            AccountName: getforminput.accname,
            BSBNumber: getforminput.bsbnumber,
            AccNumber:getforminput.accnumber,
            FormId: cashback_form_id
         })
    };


    // send mail with defined transport object
    transporter.sendMail(mailOptions, function(error, info){
        if(error){
            return console.log(error);
        }else{

            console.log('Message sent: ' + info.response);
        }

    });



// MYSQL connection
    var con = mysql.createConnection({
       host: process.env.RECORD_DB_HOST,
       user: process.env.RECORD_DB_USER,
       password: process.env.RECORD_DB_PASS,
       database: process.env.RECORD_DB
    });

         con.connect(function(err) {
      if (err) throw err;
      console.log("Connected!");
       var sql = "INSERT INTO cashback (formName, title, first_name, last_name, email, phone, address, suburb, postcode, state, name_of_installer, invoice_number, invoice_date, water_heater_model, model_type, serial_number, installation_address_same_as_mailing_address, installation_address, installation_suburb, installation_postcode, installation_state, invoice_copy_link, bank_name, account_name, bsb_number, bank_account_number) VALUES ('" + cashback_form_id + "', '" + getforminput.title + "', '" + getforminput.first_name + "', '" + getforminput.last_name + "', '" + getforminput.email + "', '" + getforminput.phone + "', '" + getforminput.address + "', '" + getforminput.suburb + "', '" + getforminput.postcode + "', '" + getforminput.state + "', '" + getforminput.nameofinstaller + "', '" + getforminput.invoicenumber + "', '" + getforminput.invoicedate + "', '" + getforminput.water_heater_info + "', '" + getforminput.model_type + "', '" + getforminput.serialnumber + "', '" + getforminput.installation_address_checked + "', '" + getforminput.installation_address + "', '" + getforminput.installation_suburb + "', '" + getforminput.installation_postcode + "', '" + getforminput.installation_state + "', '" + req.file.path + "', '" + getforminput.bankname + "', '" + getforminput.accname + "', '" + getforminput.bsbnumber + "', '" + getforminput.accnumber + "')";

       con.query(sql, function (err, result) {
         if (err) throw err;
         console.log("Record inserteded");
       });
     });

     res.redirect('/cashback/thank_you/'+ cashback_form_id);

});



module.exports = router
