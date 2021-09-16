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

/* themes/custom/rheem/includes/footer.html.twig */
class __TwigTemplate_3f2dd03d5faa26bd11231b815af36de58152c71e69fa58d7fb57d0a7461185e3 extends \Twig\Template
{
    public function __construct(Environment $env)
    {
        parent::__construct($env);

        $this->parent = false;

        $this->blocks = [
        ];
        $this->sandbox = $this->env->getExtension('\Twig\Extension\SandboxExtension');
        $tags = [];
        $filters = [];
        $functions = [];

        try {
            $this->sandbox->checkSecurity(
                [],
                [],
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
        echo "<div id=\"footer\" class=\"clearfix\">
  <div class=\"banner_brand row\">
    <div class=\"col footer_banner\">
      comes on steady, hot and strong
    </div>
    <div class=\"col footer_brand\"></div>
  </div>

  <div id=\"footer-menu\" class=\"d-none d-sm-block\">

    <nav class=\"row navbar navbar-expand-lg navbar-light bg-light\">
      <div class=\"collapse navbar-collapse\" id=\"navbarNavAltMarkup\">
        <div class=\"navbar-nav\">
          <a class=\"nav-item nav-link active\" id=\"nav-residential\" href=\"https://rheem.com.au/rheem/\">RESIDENTIAL <span class=\"sr-only\">(current)</span></a>
          <a class=\"nav-item nav-link\" id=\"nav-commercial\" href=\"https://rheem.com.au/rheem/commercial\">COMMERCIAL</a>
        </div>
      </div>
    </nav>

    <div class=\"row\" id=\"footer-menu-residential\">

      <ul class=\"list-group col-2 menu-residential\">
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/products/residential\">PRODUCTS</a></li>

        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/products/Residential/Gas-Storage/c/gas-storage\">Gas Storage</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/products/Residential/Gas-Continuous-Flow/c/gas-continuous-flow\">Gas Continuous Flow</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/products/Residential/Electric/c/electric\">Electric</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/products/Residential/Solar/c/solar\">Solar</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/products/Residential/Heat-Pumps/c/heat-pumps\">Heat Pumps</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/products/Residential/Pool-Heating/c/pool-heating\">Pool Heating</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/store-finder\">Buy And Install</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/products/residential/help-me-decide\">Help Me Decide</a></li>
      </ul>

      <ul class=\"list-group col-2 menu-residential\">
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/discover-solar\">DISCOVER SOLAR</a></li>

        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/help/offers-and-incentives\">Offers and Incentives</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/about/contact-us?purpose=Solar_Enquiry_Solar_Quote_Request\">Request a Quote</a></li>
      </ul>

      <ul class=\"list-group col-2 menu-commercial d-none\">
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/products/commercial\">PRODUCTS</a></li>

        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/products/Commercial/Commercial-Gas/c/commercial-gas\">Gas</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/products/Commercial/Commercial-Electric/c/commercial-electric\">Electric</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/products/Commercial/Commercial-Solar/c/commercial-solar\">Solar</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/products/Commercial/Commercial-Heat-Pumps/c/commercial-heat-pumps\">Heat Pumps</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/products/Commercial/Commercial-Storage-Tanks/c/commercial-storage-tanks\">Storage Tanks</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/products/Commercial/Commercial-Pump-Sets/c/commercial-pump-sets\">Pump Sets</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/products/Commercial/Commercial-Warm-Water/c/commercial-warm-water\">Warm Water</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/products/Commercial/Commercial-Filtered-Water-Taps/c/commercial-filtered-water-taps\">Filtered Water Taps</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/products/Commercial/Commercial-Lazer-Boiling-Water/c/commercial-lazer-boiling-water\">Lazer Boiling Water</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/products/Commercial/Commercial-Heat-Exchanger/c/commercial-heat-exchanger\">Heat Exchangers</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/products/Commercial/Commercial-Pool-Heating/c/commercial-pool-heating\">Pool Heating</a></li>
      </ul>

      <ul class=\"list-group col-2 menu-commercial d-none\">
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/engineers-facility-managers\">ENGINEERS &amp; FACILITY MANAGERS</a></li>

        <li class=\"list-group-item\"><a href=\"https://apps.rheem.com.au/sizing/default.asp\" target=\"_blank\">Sizing Guide</a></li>
        <li class=\"list-group-item\"><a href=\"https://apps.rheem.com.au/sizing/?action=login\" target=\"_blank\">Revit® Files</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/engineers-facility-managers/case-studies\">Case Studies</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/c/commercial-pool-heating\">Commercial Pool Heating</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheemthermal.com.au/\" target=\"_blank\">Niche-market innovations</a></li>

      </ul>

      <ul class=\"list-group col-2\">
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/for-plumbers\">FOR PLUMBERS</a></li>

        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/for-plumbers#guides\">Installation Guides</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/for-plumbers/handbook\">Plumbers' Handbook</a></li>
        <li class=\"list-group-item\"><a href=\"https://www.rheemrewards.com.au/\" target=\"_blank\">Rheem Rewards</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/order-spareparts\">Spare Parts</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.mindatlas.com/login/index.php\" target=\"_blank\">Plumber Training</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/for-plumbers/gas-relighting-videos\">Gas Relighting Videos</a></li>
      </ul>

      <ul class=\"list-group col-2\">
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/about\">ABOUT RHEEM</a></li>

        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/about/company-profile\">Company Profile</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/about/sustainability\">Sustainability</a></li>
        <li class=\"list-group-item\"><a href=\"https://www.rheem.com.au/rheem/about/responsible-sourcing-policy\">Responsible Sourcing Policy</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/about/accreditation\">Product Accreditation</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/about/careers\" target=\"_blank\">Careers</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/about/media-releases\">Media Releases</a></li>
        <li class=\"list-group-item\"><a href=\"https://www.rheem.com.au/rheem/about/rheem-terms-and-conditions\">Terms and Conditions</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/about/contact-us\">Contact Us</a></li>
      </ul>

      <ul class=\"list-group col-2\">
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/help\">HELP</a></li>

        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/help/troubleshooting\">Troubleshooting</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/help#guides\">Owner's Guides</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/help/running-cost-calculator\">Running Cost Estimator</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/help/offers-and-incentivess\">Offers and Incentives</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/help/brochures\">Brochures</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/help/warranties\">Warranties</a></li>
        <li class=\"list-group-item\"><a href=\"https://rheem.com.au/rheem/help/faq\">FAQs</a></li>
        <li class=\"list-group-item\"><a href=\"https://admin.rheem.com.au/sites/default/files/2018-01/Where_to_Find_Model_Number.pdf\">Where Is My Model Number?</a></li>
      </ul>

    </div>

  </div>

  <div class=\"float-sm-left menu_links_copyright\">
    <div class=\"float-sm-right menu_links\">
      <nav class=\"nav flex-column flex-sm-row\">

        <a class=\"nav-link\" href=\"https://rheem.com.au/rheem/privacy\" target=\"_blank\">Privacy</a>

        <a class=\"nav-link\" href=\"https://rheem.com.au/rheem/copyright\" target=\"_blank\">Copyright</a>

        <a class=\"nav-link\" href=\"https://rheem.com.au/rheem/disclaimer\" target=\"_blank\">Disclaimer</a>

        <a class=\"nav-link\" href=\"https://rheem.com.au/rheem/about/contact-us\" target=\"_blank\">Contact us</a>

        <div class=\"nav-link social\">
          <a href=\"https://www.facebook.com/rheemaustralia/\" target=\"_blank\">
            <i class=\"ri ri-facebook\" c=\"\" aria-hidden=\"true\"></i>
            <span class=\"sr-only\">Facebook</span>
          </a>
          <a href=\"https://au.linkedin.com/company/rheem_australia\" target=\"_blank\">
            <i class=\"ri ri-linkedin\" aria-hidden=\"true\"></i>
            <span class=\"sr-only\">Linkedin</span>
          </a>
        </div>
      </nav>
    </div>
    <div class=\"float-sm-right copyright\">
      <div class=\"col\">© Rheem Australia</div>
    </div>
  </div>
  </div>
";
    }

    public function getTemplateName()
    {
        return "themes/custom/rheem/includes/footer.html.twig";
    }

    public function getDebugInfo()
    {
        return array (  55 => 1,);
    }

    /** @deprecated since 1.27 (to be removed in 2.0). Use getSourceContext() instead */
    public function getSource()
    {
        @trigger_error('The '.__METHOD__.' method is deprecated since version 1.27 and will be removed in 2.0. Use getSourceContext() instead.', E_USER_DEPRECATED);

        return $this->getSourceContext()->getCode();
    }

    public function getSourceContext()
    {
        return new Source("", "themes/custom/rheem/includes/footer.html.twig", "/var/www/rheem-prod-admin.thehallway.co/html/themes/custom/rheem/includes/footer.html.twig");
    }
}
