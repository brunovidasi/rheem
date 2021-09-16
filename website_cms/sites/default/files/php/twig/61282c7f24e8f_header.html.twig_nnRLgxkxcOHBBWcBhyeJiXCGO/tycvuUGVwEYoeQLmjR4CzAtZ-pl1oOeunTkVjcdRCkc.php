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

/* themes/custom/rheem/includes/header.html.twig */
class __TwigTemplate_96448fe1e16b411f5bdd19dc74c4477dd401f2ef786c1c4eee432bb076865826 extends \Twig\Template
{
    public function __construct(Environment $env)
    {
        parent::__construct($env);

        $this->parent = false;

        $this->blocks = [
        ];
        $this->sandbox = $this->env->getExtension('\Twig\Extension\SandboxExtension');
        $tags = ["if" => 12];
        $filters = ["escape" => 8];
        $functions = [];

        try {
            $this->sandbox->checkSecurity(
                ['if'],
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
        echo "<div class=\"header\">

  <!-- top links -->
  <div class=\"row d-none d-sm-block top_links\">
    <div class=\"col\">
      <nav class=\"nav\">
        <a class=\"nav-link\" target=\"_blank\" href=\"https://rheem.com.au/rheem/engineers-facility-managers\">Engineers & Facility Managers</a>
        <a class=\"nav-link\" href=\"";
        // line 8
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed(($context["base_path"] ?? null)), "html", null, true);
        echo "service-agents\">Service Agents</a>
        <a class=\"nav-link\" href=\"";
        // line 9
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed(($context["base_path"] ?? null)), "html", null, true);
        echo "solar-specialist\">Solar Specialists</a>
        <a class=\"nav-link\" target=\"_blank\" href=\"https://rheem.com.au/rheem/about/contact-us\">Contact Us</a>

        ";
        // line 12
        if (($context["logged_in"] ?? null)) {
            // line 13
            echo "          <a class=\"nav-link decoration-none\" href=\"#\">|</a>
          <a class=\"nav-link\" href=\"";
            // line 14
            echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed(($context["base_path"] ?? null)), "html", null, true);
            echo "user/";
            echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed($this->getAttribute(($context["user"] ?? null), "id", [])), "html", null, true);
            echo "/edit\">";
            echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed($this->getAttribute(($context["user"] ?? null), "displayname", [])), "html", null, true);
            echo "</a>
          <a class=\"nav-link\" href=\"";
            // line 15
            echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed(($context["base_path"] ?? null)), "html", null, true);
            echo "user/logout\">Logout</a>
        ";
        }
        // line 17
        echo "      </nav>
    </div>
  </div>

  <!-- phone and brand -->
  <div id=\"phone_brand\" class=\"row\">
    <div id=\"phone\" class=\"col\">
      <a href=\"tel:1300 556 036\">
        <span class=\"icon\"><img src=\"";
        // line 25
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed(($context["base_url"] ?? null)), "html", null, true);
        echo "/images/phone.svg\" width=\"40\" height=\"40\"></span>
        <span class=\"d-none d-sm-inline number\">1300 556 036</span>
      </a>
    </div>

    <div id=\"brand_text\" class=\"col-7\">
      <div class=\"text\">install a</div>
      <a href=\"https://rheem.com.au/rheem/\" target=\"_blank\" class=\"brand\"><span class=\"sr-only\">Rheem</span></a>
    </div>
  </div>

  <hr class=\"row\">

  <!-- ///////////////////////////////////////////////////////////////// -->

</div>
";
    }

    public function getTemplateName()
    {
        return "themes/custom/rheem/includes/header.html.twig";
    }

    public function isTraitable()
    {
        return false;
    }

    public function getDebugInfo()
    {
        return array (  102 => 25,  92 => 17,  87 => 15,  79 => 14,  76 => 13,  74 => 12,  68 => 9,  64 => 8,  55 => 1,);
    }

    /** @deprecated since 1.27 (to be removed in 2.0). Use getSourceContext() instead */
    public function getSource()
    {
        @trigger_error('The '.__METHOD__.' method is deprecated since version 1.27 and will be removed in 2.0. Use getSourceContext() instead.', E_USER_DEPRECATED);

        return $this->getSourceContext()->getCode();
    }

    public function getSourceContext()
    {
        return new Source("", "themes/custom/rheem/includes/header.html.twig", "/var/www/rheem-prod-admin.thehallway.co/html/themes/custom/rheem/includes/header.html.twig");
    }
}
