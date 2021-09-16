var categoryListAoS = {
    "General Move down  Move  Edit  Delete":"1",
    "Pricing":"2",
    "News & Information":"3",
    "Boiling Water / Chillers":"4",
    "Electric":"5",
    "Photovoltaic (PV)":"6",
    "Solar":"7",
    "Commercial Gas":"8",
    "Heat Pump":"9",
    "Raypak":"10",
    "Technicians":"11",
    "Domestic Gas":"12",
    "Instantaneous":"13",
    "Room Heating":"14"
};

var categoryIds = "";

var auth = {
    key: '56U0bt/vOUHvaPkg7gNAdjDQY+lxAmpegreQX8D4kWg=',
    domain: 'eyJ0eXBlIjoiSldUIiwiYWxnIjoiUlMyNTYifQ.eyJwcm9qZWN0IjoicmhlZW1fa21fZW4iLCJkb21haW5fa2V5X2lkIjoiQldoYmpnTTZLaXlhOU1NUzNsU2pVdzo6In0.J5uBwEK4adS5lbgTIul_t8uXAHGygrTgoi_YNss1cdKCS8cNek0Q4yiHQ2mUyI0t0bZZ0Nym_vflSqNWogeFPw'
};


var config = {
    "userType": 0,
    "environment": "development",
    "labels": {
        "SEARCH_BOX_PLACEHOLDER": "Type your search terms here",
        "RESULTS_TEXT": "FAQ search results for",
        "RESULTS_BACK_BUTTON": "Back",
        "RESULTS_NOT_FOUND_TITLE": "No results found",
        "RESULTS_NOT_FOUND_TEXT": "We're sorry, but we couldn't find any answer for your query",
        "POPULAR_TITLE": "Popular",
        "PUSHPOPULAR_TITLE": "Popular Content",
        "RATINGS_INTRODUCTION": "Was this answer helpful?",
        "RATINGS_COMMENT_INTRODUCTION": "Why this content is not correct?",
        "RATINGS_SUBMIT_COMMENT_BUTTON": "Submit",
        "RATINGS_GRETTINGS_TEXT": "Thanks for your comment!",
        "RATINGS_COMMENT_PLACEHOLDER": ""
    }
};

function httpGetAsync(theUrl, callback){
    var xmlHttp = new XMLHttpRequest();
    xmlHttp.onreadystatechange = function() { 
        if (xmlHttp.readyState == 4 && xmlHttp.status == 200)
            callback(xmlHttp.responseText);
    }
    xmlHttp.open("GET", theUrl, true); // true for asynchronous 
    xmlHttp.send(null);
}

function getCategoryIdsQS(){
  var qs = window.location.search.substr(1);
  qs = qs.split('&');
  var query = "";
  for (let i = 0; i < qs.length; i++) {
      var tmp = qs[i].split('=');
      if (tmp.length == 2) query = tmp[1];
  }
  return query || 999
}

function getCategoryIdsRheem(response){
  if(response){
    var b = (JSON.parse(response)[0]).field_areas_of_services.split(', ');
    var c = [];
    console.log('AoS: '+b)
    for (var i = 0; i < b.length; i++) {
        console.log(b[i]+' id = '+categoryListAoS[b[i]])
        c.push(parseInt(categoryListAoS[b[i]]));
    }
    return c.join(',');
  }
    return 999
}

function initSDK(){
  if (document.querySelector('.filteredCategories')) document.querySelector('.filteredCategories').innerHTML = categoryIds;


  var options = {
      "searchBox": {
          "autofocus": true
      },
      "results": {
          "categoryId": categoryIds
      },
      "pushpopular": {
        "categoryId": String(categoryIds).split(',')[0] || 999,
      }
  }

  console.log('pushpopular Category = '+options.pushpopular.categoryId)

  var sdk = InbentaKmSDK.createFromDomainKey(auth.domain, auth.key, config);
  var searchBox = sdk.component('searchBox', '#inbenta-search');
  var results = sdk.component('results', '#inbenta-results', options.results);
  var pushpopular = sdk.component('pushpopular', '#inbenta-pushpopular', options.pushpopular);
  
  results.linkToSearchBox(searchBox)
}

if (window.location.href.indexOf("service-agents")>-1){
    httpGetAsync('http://admin.rheem.thehallway.co/userinfo?_format=json', function(response){
      categoryIds = getCategoryIdsRheem(response);
      initSDK();
    });
}else{
    categoryIds = getCategoryIdsQS();
    initSDK();            
}