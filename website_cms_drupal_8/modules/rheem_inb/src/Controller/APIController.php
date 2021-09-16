<?php
/**
 * @file
 * Contains \Drupal\rheem_inb\Controller\APIController.
 */

namespace Drupal\rheem_inb\Controller;

use Drupal\Core\Controller\ControllerBase;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

/**
 * Controller routines for rheem_inb routes.
 */
class APIController extends ControllerBase {

  /**
   * Callback for `rheem_inb/is_online` API method.
   */
  public function is_online( Request $request ) {

    $response['data'] = 'API is accessible: '.$GLOBALS['base_url'].'/rheem-inb/is-online';

    return new JsonResponse( $response );
	}
	
	/**
   * Callback for `rheem_inb/get_rheem_profile_areas_of_svc` API method.
   */
  public function get_rheem_profile_areas_of_svc( Request $request ) {
    	$retval = array();

		$retval['uid'] = "10";
		$retval['field_areas_of_services'] = "Gas, Commercial Gas, Domestic Gas, Electric, Room Heating, Solar, Technicians, Temperature Control, Boiling Water - Chillers, Pricing";
		//$retval['field_areas_of_services'] = "Gas, Commercial Gas, Domestic Gas, Electric";

    	return new JsonResponse($retval);
	}
	
	public function get_rheem_profile_areas_of_svc_two( Request $request ) {
    	$retval = json_decode(
			$this->callAPI('GET', $GLOBALS['base_url'].'/userinfo?_format=json',
				false),
			true
		);

    	return new JsonResponse($retval);
  }

	/**
   * Callback for `rheem_inb/get_areas_of_svcs` API method.
   */
  public function get_areas_of_svcs( Request $request ) {		
    $categories = json_decode(
			$this->callAPI('GET', 'https://api-gca01.inbenta.io/prod/km/v1/categories',
				false,
				urldecode( (string)$_POST['header-auth'] ),
				(string) $_POST['inbenta-key']
			),
			true
		);
		
    $retval = array();
    foreach ($categories['results'] as $cat) {
			foreach ($_POST['categoryDescs'] as $catPost) {
				if (strcmp(strtolower(trim($cat['name'])), strtolower(trim($catPost))) == 0) {
					$catArray = array();
					$catArray['Id'] = $cat['id'];
					$catArray['name'] = $cat['name'];

					array_push($retval, $catArray);
				}
			}
    }
		return new JsonResponse($retval);
	}
	

	/**
   * Callback for `rheem_inb/get_document_types` API method.
   */
  public function get_document_types( Request $request ) {		
    $categories = json_decode(
			$this->callAPI('GET', 'https://api-gca01.inbenta.io/prod/km/v1/categories',
				false,
				urldecode( (string)$_POST['header-auth'] ),
				(string) $_POST['inbenta-key']
			),
			true
		);
		
    $retval = array();
    foreach ($categories['results'] as $cat) {
			if(strpos(strtolower($cat['name']), 'sub') !== false){
				$docArray = array();
				$docArray['id'] = $cat['id'];
				$docArray['name'] = $cat['name'];
				$docArray['numContents'] = $cat['numContents'];

				array_push($retval, $docArray);
			}
		}
		
		return new JsonResponse($retval);
  }

  /**
   * Callback for `rheem_inb/post.json` API method.
   */
  public function get_auth( Request $request ) {
    $domainKey = "eyJ0eXBlIjoiSldUIiwiYWxnIjoiUlMyNTYifQ.eyJwcm9qZWN0IjoicmhlZW1fa21fZW4iLCJkb21haW5fa2V5X2lkIjoiQldoYmpnTTZLaXlhOU1NUzNsU2pVdzo6In0.J5uBwEK4adS5lbgTIul_t8uXAHGygrTgoi_YNss1cdKCS8cNek0Q4yiHQ2mUyI0t0bZZ0Nym_vflSqNWogeFPw";
		$secret = "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJwcm9qZWN0IjoicmhlZW1fa21fZW4ifQ.lYlEY99OgNVOJvxvJNo4HNdIcbaw9KhMYo0FogvcMSqwHTbchfG5lHVTJQyzj73qB39oXTKF8rcXkP49ZVrSfw";
		$data = "{\"secret\" : \"".$secret."\"}";

    // This condition checks the `Content-type` and makes sure to 
    // decode JSON string from the request body into array.
    // if ( 0 === strpos( $request->headers->get( 'Content-Type' ), 'application/json' ) ) {
    //   $data = json_decode( $request->getContent(), TRUE );
    //   $request->request->replace( is_array( $data ) ? $data : [] );
    // }

    return new JsonResponse( 
      json_decode($this->callApiParamInbKey('POST', 
          'https://api.inbenta.io/v1/auth', 
          $data
        )
      )
    );
  }


	public function callAPI($method, $url, $data, $headerAuth, $inbentaKey)
	{
			$curl = curl_init();
			switch ($method) {
				case "POST":
					curl_setopt($curl, CURLOPT_POST, 1);
					if ($data) {
							curl_setopt($curl, CURLOPT_POSTFIELDS, $data);
					}
					break;
				case "PUT":
					curl_setopt($curl, CURLOPT_CUSTOMREQUEST, "PUT");
					if ($data) {
							curl_setopt($curl, CURLOPT_POSTFIELDS, $data);
					}
					break;
				default:
					if ($data) {
							$url = sprintf("%s?%s", $url, http_build_query($data));
					}
			}
			// OPTIONS:
			curl_setopt($curl, CURLOPT_URL, $url);
			curl_setopt($curl, CURLOPT_AUTOREFERER, true);
			curl_setopt($curl, CURLOPT_USERAGENT,'Mozilla/5.0 (Windows NT 6.1; WOW64) AppleWebKit/537.17 (KHTML, like Gecko) Chrome/24.0.1312.52 Safari/537.17');
			curl_setopt($curl, CURLOPT_FOLLOWLOCATION, 1);
			curl_setopt($curl, CURLOPT_VERBOSE, 1);
			curl_setopt($curl, CURLOPT_SSL_VERIFYPEER, FALSE);
			curl_setopt($curl, CURLOPT_SSL_VERIFYHOST, FALSE);
			curl_setopt($curl, CURLOPT_HTTPHEADER, array(
				'accept: */*',
				'accept-encoding: gzip, deflate, br',
				'accept-language: en-GB,en-US;q=0.9,en;q=0.8',
				'authorization: '. $headerAuth,
				'content-type: application/json;charset=UTF-8',
				'x-inbenta-key: '. $inbentaKey,
				'x-requested-with: XMLHttpRequest',
			));

			curl_setopt($curl, CURLOPT_RETURNTRANSFER, 1);
			curl_setopt($curl, CURLOPT_HTTPAUTH, CURLAUTH_BASIC);
			// EXECUTE:
			$result = curl_exec($curl);
			if (!$result) {die("Connection Failure");}
			curl_close($curl);
			return $result;
	}

	public function callApiParamInbKey($method, $url, $data)
	{
		$curl = curl_init();
		switch ($method) {
				case "POST":
						curl_setopt($curl, CURLOPT_POST, 1);
						if ($data) {
										curl_setopt($curl, CURLOPT_POSTFIELDS, $data);
						}

						break;
				case "PUT":
						curl_setopt($curl, CURLOPT_CUSTOMREQUEST, "PUT");
						if ($data) {
										curl_setopt($curl, CURLOPT_POSTFIELDS, $data);
						}

						break;
				default:
						if ($data) {
										$url = sprintf("%s?%s", $url, http_build_query($data));
						}
		}
		// OPTIONS:
		curl_setopt($curl, CURLOPT_URL, $url);
		curl_setopt($curl, CURLOPT_HTTPHEADER, array(
				'accept: */*',
				'accept-encoding: gzip, deflate, br',
				'accept-language: en-GB,en-US;q=0.9,en;q=0.8',
				'content-type: application/json;charset=UTF-8',
				'x-inbenta-key: 56U0bt/vOUHvaPkg7gNAdjDQY+lxAmpegreQX8D4kWg=',//. $inbentaKey,
				'x-requested-with: XMLHttpRequest',
		));

		curl_setopt($curl, CURLOPT_RETURNTRANSFER, 1);
		curl_setopt($curl, CURLOPT_HTTPAUTH, CURLAUTH_BASIC);
		// EXECUTE:
		$result = curl_exec($curl);
		if (!$result) {die("Connection Failure");}
		curl_close($curl);
		return $result;

	}

}