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

const get_json_data = (name) => {
  let path = __dirname + `/../../../data/${name}.json`

  return JSON.parse(fs.readFileSync(path))
}

//Seetting up email template
var template = fs.readFileSync('./views/emailTemplates/lphotwater.ejs','utf-8');
var compiledtemplate = Hogan.compile(template);

router.get('/', (req, res, next) => {

  res.locals.js.push('lp_hot_water')

  let log = req.app.locals.log, dal = req.app.locals.dal

  let type_water = get_json_data('type_of_water')

  dal.get_all({ drupal: ['lp_hot_water'] })
  .then(data => {
    data = data.drupal

    res.locals.specific_data = data.lp_hot_water.pop()
    res.locals.specific_data.type_water = type_water
    res.locals.common.form_success = 'false'
    res.locals.specific_data.recaptcha_site_key = process.env.RECAPTCHA_SITE_KEY

    req.view_name = 'lp_hot_water'

    next()
  })
  .catch(next)
});

router.post('/',function (req, res, next) {

  res.locals.js.push('lp_hot_water')

  let log = req.app.locals.log, dal = req.app.locals.dal

  let type_water = get_json_data('type_of_water')

  dal.get_all({ drupal: ['lp_hot_water'] })
  .then(data => {

    var getforminput = req.body;
    console.log(getforminput);

    if(getforminput.email != getforminput.user_security) {
      reject('Invalid captcha')
    }

      var agreeValue = getforminput.agree;

     if(agreeValue === 'true') {
        agreeValue = "TRUE"
     }else{
         agreeValue = "FALSE"
     }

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
        from: '"Rheem" <noreply@rheem.com.au>', // sender address
        to: ['rheemaustralia@rheem.com.au', 'rheem.service@rheem.com.au', getforminput.email],// list of receivers
        subject: 'We\'ve received your hot water service request', // Subject line
        text: 'User Enquiry', // plaintext body

        html: compiledtemplate.render({
            Name: getforminput.first_name +' '+getforminput.last_name,
            Email: getforminput.email,
            Phone: getforminput.phone,
            Postcode: getforminput.postcode,
            type_water:getforminput.type_water,
            serial_number:getforminput.serial_number,
            year_of_manufacture:getforminput.year_of_manufacture,
            comments:getforminput.comments,
            agree:agreeValue,
            formname:'LP hot water form'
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
       var sql = "INSERT INTO iphotwater (first_name, last_name, email, phone, postcode, serial_number, water_heater_model, year_of_manufacture, comments, agree) VALUES ('" + getforminput.first_name + "', '" + getforminput.last_name + "', '" + getforminput.email + "', '" + getforminput.phone + "', '" + getforminput.postcode + "','" + getforminput.serial_number + "', '" + getforminput.type_water + "', '" + getforminput.year_of_manufacture + "', '" + getforminput.comments + "', '" + agreeValue + "')";

       con.query(sql, function (err, result) {
         if (err) throw err;
         console.log("Record inserteded");
       });
     });

       data = data.drupal



       res.locals.specific_data = data.lp_hot_water.pop()
       res.locals.specific_data.type_water = type_water
       res.locals.common.form_success = 'true'

       req.view_name = 'lp_hot_water'

       next()
     })
     .catch(next)




});

module.exports = router
