<?php

use Twig\Environment;
use Twig\Error\LoaderError;
use Twig\Error\RuntimeError;
use Twig\Markup;
use Twig\Sandbox\SecurityError;
use Twig\Sandbox\SecurityNotAllowedTagError;
use Twig\Sandbox\SecurityNotAllowedFilterError;
use Twig\Sandbox\SecurityNotAllowedFunctionError;
use Twig\Source;
use Twig\Template;

/* themes/custom/rheem/templates/node--service-agents.html.twig */
class __TwigTemplate_ace40f99eded0826b0ff2b8bd9d6379dba1510f9b994d3a60a40a32fbf636f17 extends \Twig\Template
{
    public function __construct(Environment $env)
    {
        parent::__construct($env);

        $this->parent = false;

        $this->blocks = [
        ];
        $this->sandbox = $this->env->getExtension('\Twig\Extension\SandboxExtension');
        $tags = [];
        $filters = ["escape" => 3];
        $functions = [];

        try {
            $this->sandbox->checkSecurity(
                [],
                ['escape'],
                []
            );
        } catch (SecurityError $e) {
            $e->setSourceContext($this->getSourceContext());

            if ($e instanceof SecurityNotAllowedTagError && isset($tags[$e->getTagName()])) {
                $e->setTemplateLine($tags[$e->getTagName()]);
            } elseif ($e instanceof SecurityNotAllowedFilterError && isset($filters[$e->getFilterName()])) {
                $e->setTemplateLine($filters[$e->getFilterName()]);
            } elseif ($e instanceof SecurityNotAllowedFunctionError && isset($functions[$e->getFunctionName()])) {
                $e->setTemplateLine($functions[$e->getFunctionName()]);
            }

            throw $e;
        }

    }

    protected function doDisplay(array $context, array $blocks = [])
    {
        // line 1
        echo "<div class=\"row brochure_title_section service_agents_section\">
  <div class=\"col\">
    <h1 class=\"text-center\">";
        // line 3
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed($this->getAttribute(($context["node"] ?? null), "label", [])), "html", null, true);
        echo "</h1>
  </div>
</div>

<div id=\"\" class=\"row home_section\">
  <div class=\"col\">
    ";
        // line 9
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed($this->getAttribute(($context["content"] ?? null), "body", [])), "html", null, true);
        echo "
  </div>
</div>

<div class=\"service_agents_box\">

  <!--<ul class=\"nav nav-tabs\">

    <li class=\"active\">
      <a data-toggle=\"tab\" href=\"#search_docs\" class=\"active\">SEARCH DOCS</a>
    </li>
    <li>
      <a data-toggle=\"tab\" href=\"#view_by_section\">VIEW BY SECTION</a>
    </li>

  </ul>-->

  <div class=\"tab-content\">

    <div id=\"search_docs\" class=\"tab-pane fade in active show\">

      <div class=\"col-sm-12 col-md-12 search_by_name\">

        <i class=\"ri ri-search search_icon\"></i>

        <div id=\"adminHallway\">
          <div id=\"searchApp\" class='search-container'>
             <div class=\"inbenta-search-loader\">
                <svg class=\"inbenta-search-loader__load\" viewbox=\"0 0 150 150\" x=\"0px\" y=\"0px\">
                <circle class=\"inbenta-search-loader__load__inner\" cx=\"75\" cy=\"75\" r=\"60\"></circle>
                </svg>
            </div>
            <div id=\"searchBox\"></div>
            <div id=\"results\"></div>
            <div class=\"popcat-container\"></div>
\t       </div>


          </div>


        <!-- <div class=\"search-box\">
        \t\t<div id=\"hallway\"></div>
            <i class=\"ri ri-search search_icon\"></i>

        \t  <div id=\"km_results\"></div>
              <div id=\"stats\"></div>
              <div id=\"noResults\"></div>
              <div id=\"fsearch_results\"></div>
              <div id=\"pagination\"></div>
              <div id=\"loader\"></div>
        </div> -->
      </div>

    </div>

    <div id=\"view_by_section\" class=\"tab-pane fade\">

      <div class=\"col-sm-12 col-md-12 search_by_name\">
        <p>Product Category</p>
        <input class=\"form-control\" placeholder=\"Search service agent documents\" type=\"text\">
        <i class=\"ri ri-search\"></i>
      </div>

    </div>
  </div>

</div>

";
        // line 78
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed($this->getAttribute(($context["content"] ?? null), "field_service_agent_block", [])), "html", null, true);
        echo "

<div class=\"enquiry_form\">

  <div class=\"enquiry_form_header\">
    <h2>Request Assistance</h2>
  </div>

  ";
        // line 86
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed($this->getAttribute(($context["content"] ?? null), "field_service_agent_form", [])), "html", null, true);
        echo "
</div>



<!-- Element where the SDK will be displayed -->

<!-- SDK script
<script src='https://sdk.inbenta.io/km/1/inbenta-km-sdk.js'></script>-->

<script type=\"text/javascript\">
\t\t/* using the mock data to retrieve the Areas of Service now (pls check jsonStr) - since
\t\t\tI was getting CORS error since rheem service is hosted on
\t\t\tHTTP while other codes are served from HTTPS:
\t\t\tMixed Content: The page at 'https://.../rheem-search.html' was
\t\t\tloaded over HTTPS, but requested an insecure XMLHttpRequest endpoint
\t\t\t'";
        // line 102
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed(($context["admin_url"] ?? null)), "html", null, true);
        echo "/userinfo?_format=json'. This request
\t\t\thas been blocked; the content must be served over HTTPS.
\t\t\t*/


\t\t/*new Vue({
\t\t\tel: \"#searchApp\",
\t\t\tdata: {
\t\t\t\tclientInbentaKey: '',
\t\t\t\tclientAuthToken: '',
\t\t\t\tinbentaClient: '',
\t\t\t\tdomainKey: \"eyJ0eXBlIjoiSldUIiwiYWxnIjoiUlMyNTYifQ.eyJwcm9qZWN0IjoicmhlZW1fa21fZW4iLCJkb21haW5fa2V5X2lkIjoiQldoYmpnTTZLaXlhOU1NUzNsU2pVdzo6In0.J5uBwEK4adS5lbgTIul_t8uXAHGygrTgoi_YNss1cdKCS8cNek0Q4yiHQ2mUyI0t0bZZ0Nym_vflSqNWogeFPw\",
\t\t\t\tinbentaOrAPIKey: \"56U0bt/vOUHvaPkg7gNAdjDQY+lxAmpegreQX8D4kWg=\",
\t\t\t\tareasOfSvcsIDsArr: [],
\t\t\t\tareasOfSvcsArr: []
\t\t\t},
\t\t\tmethods: {
\t\t\t\tgetAreasOfService: function (jsonStr) {
\t\t\t\t\t//TODO: below should be replace with an Ajax call to
\t\t\t\t\t//";
        // line 121
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed(($context["admin_url"] ?? null)), "html", null, true);
        echo "/userinfo?_format=json
\t\t\t\t\t//to retrieve the Areas of Service. I was getting a CORS error as
\t\t\t\t\t//I specified above so I create this file in the mean time.

\t\t\t\t\tvar dfd = new \$.Deferred();

\t\t\t\t\ttry {
\t\t\t\t\t\t\$.ajax({
\t\t\t\t\t\t\ttype: 'POST',
\t\t\t\t\t\t\turl: 'get-areas-of-svc.php'
\t\t\t\t\t\t}).then(function (jsonStr) {

\t\t\t\t\t\t\tvar retval = [];
\t\t\t\t\t\t\tif (jsonStr) {
\t\t\t\t\t\t\t\tif (jsonStr.field_areas_of_services.length > 0) {

\t\t\t\t\t\t\t\t\tjsonStr.field_areas_of_services.split(\",\").forEach(function (val, index) {
\t\t\t\t\t\t\t\t\t\tconsole.log(val.trim());
\t\t\t\t\t\t\t\t\t\tretval.push(val.trim());
\t\t\t\t\t\t\t\t\t});
\t\t\t\t\t\t\t\t}
\t\t\t\t\t\t\t}

\t\t\t\t\t\t\tdfd.resolve(retval);
\t\t\t\t\t\t});

\t\t\t\t\t} catch (err) {
\t\t\t\t\t\tdfd.resolve('Error encountered: ' + err);
\t\t\t\t\t}

\t\t\t\t\treturn dfd.promise();

\t\t\t\t}, //End of getAreasOfService
\t\t\t\tgetAuthToken: function () {
\t\t\t\t\tvar dfd = new \$.Deferred();

\t\t\t\t\ttry {
\t\t\t\t\t\t\$.ajax({
\t\t\t\t\t\t\ttype: 'POST',
\t\t\t\t\t\t\turl: 'inb-services.php',
\t\t\t\t\t\t\tdata: {
\t\t\t\t\t\t\t\t'get-auth': '1',
\t\t\t\t\t\t\t},
\t\t\t\t\t\t}).then(function (data) {
\t\t\t\t\t\t\tdfd.resolve(data);
\t\t\t\t\t\t});

\t\t\t\t\t} catch (err) {
\t\t\t\t\t\tdfd.resolve('Error encountered: ' + err);
\t\t\t\t\t}

\t\t\t\t\treturn dfd.promise();
\t\t\t\t}, //end of getAuthToken
\t\t\t\tinit: function () {
\t\t\t\t\tvar dfd = new \$.Deferred();

\t\t\t\t\t//this.areasOfSvcsArr = this.getAreasOfService(this.jsonStr);
\t\t\t\t\tvar vueThis = this;

\t\t\t\t\tthis.getAreasOfService(this.jsonStr).then(function (areasOfSvcsArr) {
\t\t\t\t\t\t\$.ajax({
\t\t\t\t\t\t\ttype: 'POST',
\t\t\t\t\t\t\turl: 'inb-services.php',
\t\t\t\t\t\t\tdata: {
\t\t\t\t\t\t\t\t'get-categories': 1,
\t\t\t\t\t\t\t\t'categoryDescs': areasOfSvcsArr,
\t\t\t\t\t\t\t\t'inbenta-key': vueThis.clientInbentaKey,
\t\t\t\t\t\t\t\t'header-auth': vueThis.clientAuthToken,
\t\t\t\t\t\t\t},
\t\t\t\t\t\t}).then(function (data) {
\t\t\t\t\t\t\tvar Ids = [];
\t\t\t\t\t\t\tdata.map(function (el) {
\t\t\t\t\t\t\t\tIds.push(el.Id);
\t\t\t\t\t\t\t});

\t\t\t\t\t\t\tvueThis.areasOfSvcsArr = data;
\t\t\t\t\t\t\tvueThis.areasOfSvcsIDsArr = Ids;

\t\t\t\t\t\t\tdfd.resolve();

\t\t\t\t\t\t}).fail(function (err) {
\t\t\t\t\t\t\tconsole.log('error encountered: ' + err);
\t\t\t\t\t\t});
\t\t\t\t\t});

\t\t\t\t\treturn dfd.promise();
\t\t\t\t}, //enf of init


\t\t\t}, //end of methods
\t\t\t//LC Hooks
\t\t\tmounted() {

\t\t\t\tthis.inbentaClient = InbentaKmClient.createFromDomainKey(this.domainKey, this.inbentaOrAPIKey);
\t\t\t\tvar vueThis = this;

\t\t\t\tthis.getAuthToken().then(function (data) {
\t\t\t\t\tvar token = JSON.parse(data);

\t\t\t\t\tvueThis.clientInbentaKey = vueThis.inbentaClient.inbentaKey;
\t\t\t\t\tvueThis.clientAuthToken = \"Bearer \" + token.accessToken;

\t\t\t\t\tvar initApp = vueThis.init();

\t\t\t\t\tinitApp.then(function () {
\t\t\t\t\t\tvar searchOptions = {
\t\t\t\t\t\t\tcategoryId: vueThis.areasOfSvcsIDsArr.join(\",\"),
\t\t\t\t\t\t\tshowBackButton: true,
\t\t\t\t\t\t\tlength: 5
\t\t\t\t\t\t};

\t\t\t\t\t\tvar sdk = InbentaKmSDK.createFromDomainKey(vueThis.domainKey, vueThis.inbentaOrAPIKey);

\t\t\t\t\t\tvar searchBox = sdk.component('searchBox', '#searchBox');
\t\t\t\t\t\tvar results = sdk.component('results', '#results', searchOptions);

\t\t\t\t\t\tresults.linkToSearchBox(searchBox);

\t\t\t\t\t\tvar popular = null;

\t\t\t\t\t\t//Generate the Populars
\t\t\t\t\t\tvueThis.areasOfSvcsIDsArr.forEach(function (val, i) {
\t\t\t\t\t\t\tvar searchOptions = {
\t\t\t\t\t\t\t\tcategoryId: val,
\t\t\t\t\t\t\t\tlength: 5
\t\t\t\t\t\t\t};

\t\t\t\t\t\t\t//Add div containers
\t\t\t\t\t\t\t\$('.popcat-container').append('<div id=\"popular' + val + '\"></div>');

\t\t\t\t\t\t\tvar popular = sdk.component('popular', '#popular' + val, searchOptions);
\t\t\t\t\t\t});
\t\t\t\t\t\t//End Generate the Populars


\t\t\t\t\t\t//Generate the Categories
\t\t\t\t\t\tvueThis.areasOfSvcsIDsArr.forEach(function (val, i) {
\t\t\t\t\t\t\tvar searchOptions = {
\t\t\t\t\t\t\t\tcategoryId: val,
\t\t\t\t\t\t\t\tlength: 5
\t\t\t\t\t\t\t};

\t\t\t\t\t\t\t//Add div containers
\t\t\t\t\t\t\t\$('.popcat-container').append('<div id=\"category' + val + '\"></div>');

\t\t\t\t\t\t\tvar category = sdk.component('categories', '#category' + val, searchOptions);

\t\t\t\t\t\t\tcategory.untilReady.then(function (res) {
\t\t\t\t\t\t\t\t\$('.inbenta-km__categories').find('.container__category-name__button-wrapper').hide();
\t\t\t\t\t\t\t\t\$('.inbenta-km__popular:gt(0)').find('.inbenta-km-title').hide();
\t\t\t\t\t\t\t});
\t\t\t\t\t\t});
\t\t\t\t\t\t//End Generate the Categories


\t\t\t\t\t\t//when user clicks the search button or hits enter, hide the populars and categories
\t\t\t\t\t\tresults.\$on('changed', function (res) {
\t\t\t\t\t\t\t\$('.popcat-container').hide();
\t\t\t\t\t\t});

\t\t\t\t\t\tresults.\$on('back', function (res) {
\t\t\t\t\t\t\tlocation.reload();
\t\t\t\t\t\t});
\t\t\t\t\t});

\t\t\t\t});


\t\t\t}, //end of mounted

\t\t}); *///end of Vue
\t</script>

<!-- SDK initialization
<script type=\"text/javascript\">
var kmConfig = {\"userType\":0,\"environment\":\"production\",\"labels\":{\"SEARCH_BOX_PLACEHOLDER\":\"Type your search terms here\",\"RESULTS_TEXT\":\"FAQ search results for\",\"RESULTS_BACK_BUTTON\":\"Back\",\"RESULTS_NOT_FOUND_TITLE\":\"No results found\",\"RESULTS_NOT_FOUND_TEXT\":\"We're sorry, but we couldn't find any answer for your query\",\"RESULTS_TITLE\":\"Results\"}};
var options = {\"searchBox\":{\"autofocus\":true},\"results\":{\"showBackButton\":false}};

var sdk = InbentaKmSDK.createFromDomainKey('eyJ0eXBlIjoiSldUIiwiYWxnIjoiUlMyNTYifQ.eyJwcm9qZWN0IjoicmhlZW1fa21fZW4iLCJkb21haW5fa2V5X2lkIjoiQldoYmpnTTZLaXlhOU1NUzNsU2pVdzo6In0.J5uBwEK4adS5lbgTIul_t8uXAHGygrTgoi_YNss1cdKCS8cNek0Q4yiHQ2mUyI0t0bZZ0Nym_vflSqNWogeFPw','56U0bt/vOUHvaPkg7gNAdjDQY+lxAmpegreQX8D4kWg=',kmConfig);
sdk.build(\"#adminHallway\", \"default\", options);
</script>-->
";
    }

    public function getTemplateName()
    {
        return "themes/custom/rheem/templates/node--service-agents.html.twig";
    }

    public function isTraitable()
    {
        return false;
    }

    public function getDebugInfo()
    {
        return array (  192 => 121,  170 => 102,  151 => 86,  140 => 78,  68 => 9,  59 => 3,  55 => 1,);
    }

    /** @deprecated since 1.27 (to be removed in 2.0). Use getSourceContext() instead */
    public function getSource()
    {
        @trigger_error('The '.__METHOD__.' method is deprecated since version 1.27 and will be removed in 2.0. Use getSourceContext() instead.', E_USER_DEPRECATED);

        return $this->getSourceContext()->getCode();
    }

    public function getSourceContext()
    {
        return new Source("", "themes/custom/rheem/templates/node--service-agents.html.twig", "/var/www/rheem-prod-admin.thehallway.co/html/themes/custom/rheem/templates/node--service-agents.html.twig");
    }
}
