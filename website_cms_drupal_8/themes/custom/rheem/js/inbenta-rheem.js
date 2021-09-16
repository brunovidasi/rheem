jQuery().ready(function () {
	var rootUrl = './';
	var docTypeListG;
	var pageLoadResultsArr = [];
	var returnSize = 50;

	function getAreasOfService() {
		var dfd = new jQuery.Deferred();
		var typeStr = 'GET';

		try {
			jQuery.ajax({
				type: typeStr,
				url: rootUrl + 'userinfo?_format=json',
				cache: true,
			}).then(function (jsonStr) {
				var retval = [];
				if (jsonStr && jsonStr[0]) {
					jsonStr = jsonStr[0];
					if (jsonStr.field_areas_of_services.length > 0) {
						jsonStr.field_areas_of_services.split(",").forEach(function (val) {
							retval.push(val.trim());
						});
					}
				}
				dfd.resolve(retval);
			}).fail(function (err) {
				console.log('getAreasOfService error.')
				dfd.fail(err);
			});
		} catch (err) {
			dfd.resolve('Error encountered: ' + err);
		}
		return dfd.promise();
	}

	function getAreasOfServiceModule() {
		var dfd = new jQuery.Deferred();
		var rheemGetAreasOfSvcAPI = 'userinfo?_format=json';//rootUrl + 'rheem-inb/get-rheem-profile-areas-of-svc-two';
		var typeStr = 'POST';

		try {
			jQuery.ajax({
				type: typeStr,
				url: rheemGetAreasOfSvcAPI,
				cache: true,
			}).then(function (jsonStr) {
				var retval = [];
				if (jsonStr.field_areas_of_services.length > 0) {
					jsonStr.field_areas_of_services.split(",").forEach(function (val) {
						retval.push(val.trim());
					});
				}
				dfd.resolve(retval);
			}).fail(function (err) {
				console.log('getAreasOfServiceModule error.')
				dfd.fail(err);
			});
		} catch (err) {
			dfd.resolve('Error encountered: ' + err);
		}
		return dfd.promise();
	}

	function getAuthToken() {
		var dfd = new jQuery.Deferred();
		try {
			jQuery.ajax({
				type: 'POST',
				url: rootUrl + 'rheem-inb/get-auth',
				data: {
					'get-auth': '1',
				},
				cache: true,
			}).then(function (data) {
				dfd.resolve(data);
			}).fail(function (err) {
				console.log('getAuthToken error.')
				dfd.fail(err);
			});
		} catch (err) {
			dfd.resolve('Error encountered: ' + err);
		}
		return dfd.promise();
	}

	function getAllDocTypes(clientInbentaKey, clientAuthToken) {
		var dfd = new jQuery.Deferred();
		jQuery.ajax({
			type: 'POST',
			url: rootUrl + 'rheem-inb/get-document-types',
			data: {
				'inbenta-key': clientInbentaKey,
				'header-auth': clientAuthToken,
			},
			cache: true,
		}).then(function (data) {
			dfd.resolve(data);
		}).fail(function (err) {
			console.log('getDocTypes error.');
			dfd.fail(err);
		});
		return dfd.promise();
	}

	function getDocType(docId, docTypeList) {
		var search = _.filter(docTypeList, function (obj) {
			return obj.id == docId;
		});

		if (search && search[0]) {
			return search[0].name.replace("Sub:", "");
		}
		return '';
	}

	function init(clientInbentaKey, clientAuthToken) {
		var dfd = new jQuery.Deferred();

		var getAreasofSvc = getAreasOfService();

		getAreasofSvc.then(function (areasOfSvcsArr) {
			//Get doc types
			getAllDocTypes(clientInbentaKey, clientAuthToken).then(function (docTypeList) {
				docTypeListG = docTypeList;
				jQuery.ajax({
					type: 'POST',
					url: rootUrl + 'rheem-inb/get-areas-of-svcs',
					data: {
						'get-categories': 1,
						'categoryDescs': areasOfSvcsArr,
						'inbenta-key': clientInbentaKey,
						'header-auth': clientAuthToken,
					},
					cache: true,
				}).then(function (data) {
					var Ids = [];
					var retval = {};
					data.map(function (el) {
						Ids.push(el.Id);
					});

					retval.areasOfSvcsArr = data;
					retval.areasOfSvcsIDsArr = Ids;
					retval.docTypeList = docTypeList;

					dfd.resolve(retval);

				}).fail(function (err) {
					console.log('init error.');
					dfd.fail(err);
				});
			});//end of getAllDocTypes
		});//end of getAreasOfService
		return dfd.promise();
	}

	function genHomePage(content) {
		var docElement = '<div class="home-page-content">';
		for (var key in content) {
			if (content.hasOwnProperty(key)) {
				var elemId = key.replace(" ", "").toLowerCase();

				docElement += '<div class="res-item" id="' + elemId + '">';
				docElement += '<h3 class="itm-title">' + key + '</h3>';
				docElement += '<div class="documents-list">';

				content[key].forEach(function (objVal, ind) {
					var aTag = objVal.attributes.ANSWER_TEXT;
					var docLink = jQuery(aTag).html(objVal.title)[0];

					docElement += '<p class="document">' + docLink.outerHTML + '</p>';

					if (content[key].length === (ind + 1)) {
						docElement += '</div>';
						if (content[key].length > 2) {
							docElement += '<div class="load-more btn btn-primary">Load More</div>';
						}
						docElement += '</div>';
					}
				});//end of forEach
			}//end of if
		} //end of for
		docElement += '</div>';
		jQuery(docElement).insertAfter('.inbenta-km__search');
		displayLoadMore('.home-page-content');
	}//end of genHomePage

	function displayLoadMore(containerClassNm){
		var loadMoreArr = [];
		var initialDisplayCount = 2;
		var loadMoreCount = 5;

		jQuery(containerClassNm).find('.res-item').each(function () {
			jQuery(this).find('.document:lt(' + initialDisplayCount + ')').css('display', 'block');
		});

		jQuery('.load-more').on('click', function () {
			var curElemId = jQuery(this).parent().attr('id');
			var docNum = jQuery(this).parent().find('p.document').length;

			if(loadMoreArr[curElemId] === undefined){
				loadMoreArr[curElemId] = initialDisplayCount;
			}

			loadMoreArr[curElemId] = (loadMoreArr[curElemId] + loadMoreCount <= docNum) ? loadMoreArr[curElemId] + loadMoreCount : docNum;
			console.log(containerClassNm + '  docNum[' + curElemId + ']: ' + loadMoreArr[curElemId] + '/' + docNum);

			jQuery(this).parent().find('p.document:lt(' + loadMoreArr[curElemId] + ')').fadeIn();

			if (docNum === loadMoreArr[curElemId]) {
				jQuery(this).hide();
			}
		});
	}//end of displayLoadMore

	function generateGroupedUniqueDocTypes(arrObj){
		var retval = [];
		for(var key in arrObj){
			if(arrObj.hasOwnProperty(key)){
				if( typeof _.uniqBy == 'function')
{
	retval[key] = _.uniqBy(arrObj[key], function(item, key){
	return item.id;
});
}

		  }
		}
		return retval;
	}

	function displayResults(docTypeListGrouped, searchResultsObj, docTypeListG){
		var docElement = '';
		var uniqDocTypes = [];

		docElement = '<div class="search-results">';
		for (var key in docTypeListGrouped) {
			if (docTypeListGrouped.hasOwnProperty(key)) {
				var elemId = key.replace(" ", "").toLowerCase();
				docElement += '<div class="res-item" id="' + elemId + '">';
				docElement += '  <h3 class="itm-title">' + key + '</h3>';
				docElement += '  <div class="documents-list">';

				docTypeListGrouped[key].forEach(function (objVal, i) {
					docName = objVal.docName;
					docLink = jQuery(objVal.docLink).html(docName)[0];

					docElement += '<p class="document">' + docLink.outerHTML + '</p>';

					if (docTypeListGrouped[key].length === (i + 1)) {
						docElement += '</div>';
						if (docTypeListGrouped[key].length > 2) {
							docElement += '<div class="load-more btn btn-primary">Load More</div>';
						}
						docElement += '</div>'; //closing div for res-item
					}
				}); //end of foreach
			}
		} //end of for

		_.filter(searchResultsObj, function (obj) {
			if(jQuery.inArray(obj.docType, uniqDocTypes) === -1){
				uniqDocTypes.push(obj.docType);
			}
		});

		var noResultsDocType = [];
		for (var key in docTypeListG) {
			if (docTypeListG.hasOwnProperty(key)) {
				var subCatNm = docTypeListG[key].name.replace('Sub:', '');

				if(jQuery.inArray(subCatNm, uniqDocTypes) === -1){
					noResultsDocType.push(subCatNm);
				}
			}
		}

		noResultsDocType.forEach(function(val){
			docElement += '<div class="res-item">';
			docElement += '  <h3 class="itm-title">' + val + '</h3>';
			docElement += '  <div class="no-results">No results found</div>';
			docElement += '</div>';
		});//end of display no-results

		docElement += '</div>'; //closing for search-results

		//return docElement;
		jQuery(docElement).insertAfter('.inbenta-km__search');
		jQuery('.inbenta-km__results__button').hide();

		displayLoadMore('.search-results');
	}//end of displayResults

	var clientAuthToken = '';
	var inbentaClient = '';
	var domainKey = "eyJ0eXBlIjoiSldUIiwiYWxnIjoiUlMyNTYifQ.eyJwcm9qZWN0IjoicmhlZW1fa21fZW4iLCJkb21haW5fa2V5X2lkIjoiQldoYmpnTTZLaXlhOU1NUzNsU2pVdzo6In0.J5uBwEK4adS5lbgTIul_t8uXAHGygrTgoi_YNss1cdKCS8cNek0Q4yiHQ2mUyI0t0bZZ0Nym_vflSqNWogeFPw";
	var inbentaOrAPIKey = "56U0bt/vOUHvaPkg7gNAdjDQY+lxAmpegreQX8D4kWg=";

	var inbentaClient = InbentaKmClient.createFromDomainKey(domainKey, inbentaOrAPIKey);

	var getAuthToken = getAuthToken();

	getAuthToken.then(function (data) {
		var token = JSON.parse(JSON.stringify(data));

		var clientInbentaKey = inbentaClient.inbentaKey;
		clientAuthToken = "Bearer " + token.accessToken;

		var initApp = init(clientInbentaKey, clientAuthToken);
		initApp.then(function (initAppRetval) {

			var searchResultsObj = {};
			var catPromises = [];
			var promiseResolvedCounter = 0;

			var searchOptions = {
				categoryId: initAppRetval.areasOfSvcsIDsArr.join(","),
				showBackButton: false,
				length: returnSize
			};

			var sdk = InbentaKmSDK.createFromDomainKey(domainKey, inbentaOrAPIKey);
			var searchBox = sdk.component('searchBox', '#searchBox');
			searchBox.labels.SEARCH_BOX_PLACEHOLDER = 'Search for a document or asset';

			var results = sdk.component('results', '#results', searchOptions);
			results.linkToSearchBox(searchBox);

			//generate Categories
			initAppRetval.areasOfSvcsIDsArr.forEach(function (val) {
				var catOptions = {
					categoryId: val,
					length: returnSize,
				};

				jQuery('.popcat-container').append('<div id="category' + val + '"></div>');
				var category = sdk.component('categories', '#category' + val, catOptions);

				category.untilReady.then(function () {
					jQuery('.inbenta-km__categories').find('.container__category-name__button-wrapper').hide();
					//can be removed jQuery('.inbenta-km__popular:gt(0)').find('.inbenta-km-title').hide();

					var docTypeListGrouped = _.groupBy(pageLoadResultsArr, function (doc) {
						return doc.docType;
					});

					promiseResolvedCounter++;

					//Hide categories with no items
					jQuery('.container__category-name').each(function () {
						if (!jQuery(this).next().is('.container__category-contents')) {
							jQuery(this).hide();
						}
					});
					if (promiseResolvedCounter === initAppRetval.areasOfSvcsIDsArr.length) {
						jQuery.when(catPromises.join(",")).done(function () {
							jQuery('.inbenta-search-loader').fadeOut();
							jQuery('.loader-container').fadeOut();

							var docTypeListGroupedAndUnique = generateGroupedUniqueDocTypes(docTypeListGrouped);

							genHomePage(docTypeListGroupedAndUnique);
						});
					}
				});//end of untilReady

				category.setContentsDataInterceptor(
					function (contents) {
						var newPromise = jQuery.Deferred();
						catPromises.push(newPromise);

						for (var i = 0; i < contents.length; i++) {
							var docType = '';
							contents[i].categories.forEach(function (val) {
								var docType1 = getDocType(val, initAppRetval.docTypeList);
								if (docType1 != '') {
									docType = docType1;
								}
							});
							pageLoadResultsArr.push(contents[i]);
							contents[i].docType = docType;
						}
						return Promise.resolve(contents);
					}
				);//end of setContentsDataInterceptor
			});
			//End of generate Categories

			//when user clicks the search button or hits enter, hide the populars and categories
			results.$on('changed', function () {
				jQuery('.popcat-container').hide();
				jQuery('.search-results').empty();
				jQuery('.home-page-content').hide();
				var docTypeListGrouped = _.groupBy(searchResultsObj, function (doc) {
					return doc.docType;
				});
				displayResults(docTypeListGrouped, searchResultsObj, docTypeListG);
			});

			results.$on('back', function () {
				location.reload();
			});

			results.setContentsDataInterceptor(
				function (contents) {
					//reset
					searchResultsObj = {};
					for (var i = 0; i < contents.length; i++) {
						searchResultsObj[i] = {
							docName: '',
							docType: ''
						};
						var docType = '';
						//get doctype
						contents[i].categories.forEach(function (val) {
							var docType1 = getDocType(val, docTypeListG);
							if (docType1 != '') {
								docType = docType1;
							}
						});
						searchResultsObj[i] = {
							docType: docType,
							docName: contents[i]['title'],
							docLink: contents[i].attributes.ANSWER_TEXT
						};
					}
					return Promise.resolve(contents);
				}
			);//end of setContentsDataInterceptor
		});
	});
});
