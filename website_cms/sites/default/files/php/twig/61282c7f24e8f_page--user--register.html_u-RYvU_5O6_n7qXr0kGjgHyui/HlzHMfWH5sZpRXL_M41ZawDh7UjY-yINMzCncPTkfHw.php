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

/* themes/custom/rheem/templates/page--user--register.html.twig */
class __TwigTemplate_1cc1b3c217ee981a60d237771e4e9b258c7ccc0c4618c666e8e1000d77dd33aa extends \Twig\Template
{
    public function __construct(Environment $env)
    {
        parent::__construct($env);

        $this->parent = false;

        $this->blocks = [
        ];
        $this->sandbox = $this->env->getExtension('\Twig\Extension\SandboxExtension');
        $tags = ["include" => 3];
        $filters = ["escape" => 9];
        $functions = [];

        try {
            $this->sandbox->checkSecurity(
                ['include'],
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
        echo "<div class=\"general-container container-fluid rheem-page\">

  ";
        // line 3
        $this->loadTemplate((($context["directory"] ?? null) . "/includes/header.html.twig"), "themes/custom/rheem/templates/page--user--register.html.twig", 3)->display($context);
        // line 4
        echo "
  <div id=\"breadcrumbs\" class=\"d-none d-sm-block\">
    <div class=\"row breadcrumb\">
      <div class=\"col\">
          <a href=\"/\" class=\"\">Home</a>
          <img src=\"";
        // line 9
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed(($context["base_url"] ?? null)), "html", null, true);
        echo "/images/arrow_next.png\" class=\"breadcrumbs_next\">
          <span>Register</span>
      </div>
    </div>
  </div>

  <div id=\"page_container\" class=\"page_login\">
    <div id=\"page_container_opacity\"></div>

    <div class=\"row handbook-main-title \">
      <div class=\"col\">
        <h2 class=\"text-center\">Rheem User Registration</h2>
          <p class=\"text-center\">Required fields are marked with *</p>
        <div class=\"text-center highlighted\">";
        // line 22
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed($this->getAttribute(($context["page"] ?? null), "highlighted", [])), "html", null, true);
        echo "</div>
      </div>
    </div>

    <div class=\"container\">

      <div class=\"page-header\">
      </div>

      <div class=\"login-form register-form\">
          ";
        // line 32
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed($this->getAttribute(($context["page"] ?? null), "content", [])), "html", null, true);
        echo "
      </div>

    </div>
  </div>

  ";
        // line 38
        $this->loadTemplate((($context["directory"] ?? null) . "/includes/footer.html.twig"), "themes/custom/rheem/templates/page--user--register.html.twig", 38)->display($context);
        // line 39
        echo "
</div>
";
    }

    public function getTemplateName()
    {
        return "themes/custom/rheem/templates/page--user--register.html.twig";
    }

    public function isTraitable()
    {
        return false;
    }

    public function getDebugInfo()
    {
        return array (  108 => 39,  106 => 38,  97 => 32,  84 => 22,  68 => 9,  61 => 4,  59 => 3,  55 => 1,);
    }

    /** @deprecated since 1.27 (to be removed in 2.0). Use getSourceContext() instead */
    public function getSource()
    {
        @trigger_error('The '.__METHOD__.' method is deprecated since version 1.27 and will be removed in 2.0. Use getSourceContext() instead.', E_USER_DEPRECATED);

        return $this->getSourceContext()->getCode();
    }

    public function getSourceContext()
    {
        return new Source("", "themes/custom/rheem/templates/page--user--register.html.twig", "/var/www/rheem-prod-admin.thehallway.co/html/themes/custom/rheem/templates/page--user--register.html.twig");
    }
}
