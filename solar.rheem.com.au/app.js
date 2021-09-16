'use strict'

require('dotenv').config()

const compression = require('compression');
const express = require('express');
const path = require('path');
const favicon = require('serve-favicon');
const logger = require('morgan');
const bodyParser = require('body-parser');
const util = require('util')
const Dal = require('./lib/Dal')
const Menu = require('./model/Menu')
const useragent = require('express-useragent')
const session = require('express-session')
const RedisStore = require('connect-redis')(session)
const redirects = require('../../data/redirects.json')
const url_redirect = require('../../data/url_redirect.json')

var app = express()

// compress responses
app.use(compression())

// log function
app.locals.log = (message, level) => {
  console.log(util.inspect(message))
}

// data access layer
app.locals.dal = new Dal()

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// uncomment after placing your favicon in /public
//app.use(favicon(path.join(__dirname, 'public', 'favicon.ico')));
app.use(function (req, res, next) {

    // Website you wish to allow to connect
    res.setHeader('Access-Control-Allow-Origin', '*');

    // Request methods you wish to allow
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');

    // Request headers you wish to allow
    res.setHeader('Access-Control-Allow-Headers', 'X-Requested-With,content-type');

    // Set to true if you need the website to include cookies in the requests sent
    // to the API (e.g. in case you use sessions)
    res.setHeader('Access-Control-Allow-Credentials', true);

    // Pass to next layer of middleware
    next();
});
app.use(logger('dev'));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(useragent.express())
app.set('trust proxy', 1)
app.use(session({
  store: new RedisStore(), secret: 'water heater',
  resave: true, saveUninitialized: false
}))

// catch all for redirects
app.get('*', (req, res, next) => {
  let values = process.env
  values.path = req.path

  for(let pattern in redirects) {
    let regex = new RegExp(pattern, 'gi'),
      matches = req.path.match(regex)

    if(matches !== null && matches.length > 0) {
      let status_code = redirects[pattern][0],
        new_url = redirects[pattern][1],
        variables = new_url.match(/\{[^\{\}]+\}/gi)

      variables.forEach(variable => {
        new_url = new_url.replace(variable, values[variable.replace(/[\{\}]*/gi, '')])
      })

      return res.redirect(status_code, new_url)
    }
  }

  let current_url = req.originalUrl.toLowerCase();
  for(let pattern in url_redirect) {
    let redirect_from = pattern.toLowerCase();
    if(current_url == redirect_from) {
      var redirect_to = url_redirect[pattern];
      var redirect_to = redirect_to.replace("{admin}", process.env.FILES_ENDPOINT);
      console.log("REDIRECTED TO " + redirect_to);
      return res.redirect(redirect_to);
    }
  }

  next()
})

// executed before every request
app.use(require('./controllers/common_before'))

// custom controllers
app.use('/', require('./controllers/home'))

app.use('/contact-us', require('./controllers/contact_us'))
app.use('/request-a-quote', require('./controllers/request_a_quote'))
// app.use('/about', require('./controllers/about'))

// app.use('/buy-and-install', require('./controllers/buy_and_install'))
app.use('/where-to-buy', require('./controllers/where_to_buy'))
// app.use('/discover-solar', require('./controllers/discover_solar'))
// app.use('/engineers-facility-managers', require('./controllers/engineers_facility_managers'))
// app.use('/for-plumbers', require('./controllers/for_plumbers'))
// app.use('/lp-hot-water', require('./controllers/lp_hot_water'))

app.use('/offers-and-incentives', require('./controllers/offers_and_incentives'))
app.use('/news', require('./controllers/news'))
// app.use('/help', require('./controllers/help'))

// app.use('/hydraulic-consultants', require('./controllers/hydraulic_consultants'))

app.use('/help-me-decide', require('./controllers/help_me_decide'))
app.use('/products', require('./controllers/products.js'))
app.use('/search', require('./controllers/search.js'))

// app.use('/solar-specialists', require('./controllers/solar_specialists'))
// app.use('/cashback', require('./controllers/cashback'))
// app.use('/redemption', require('./controllers/redemption'))

// executed after every request
app.use(require('./controllers/common_after'))

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  var err = new Error('Not Found');
  err.status = 404;
  next(err);
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message
  res.locals.error = req.app.get('env') === 'development' ? err : {}
  err.status = err.status || 500
  err.status_description = err.status === 404 ? 'Not Found' : 'Server Error'

  let display_errors = process.env.ENVIRONMENT === 'dev',
    menu_key = 'solar'

  res.locals.common.menus.solar = res.locals.common.menus[menu_key]

  // console.log('res.locals.common.menus.solar', res.locals.common.menus);

  let is_grouped = false
  for(let i = 0; i < res.locals.common.menus.solar.length; i++) {
    let item = res.locals.common.menus.solar[i]

    if(item.children) {
      is_grouped = Array.isArray(item.children) && Array.isArray(item.children[0])

      break
    }
  }

  if(!is_grouped) {
    /*
     * building desktop submenu items in groups of 3
     * and adding the slug
     */
    let menu = new Menu(null)
    res.locals.common.menus.solar = menu.build_submenu_item_groups(res.locals.common.menus.solar)
  }

  // render the error page
  res.status(err.status);
  res.render('error', { _common: res.locals.common, display_errors: display_errors });
});

module.exports = app;
