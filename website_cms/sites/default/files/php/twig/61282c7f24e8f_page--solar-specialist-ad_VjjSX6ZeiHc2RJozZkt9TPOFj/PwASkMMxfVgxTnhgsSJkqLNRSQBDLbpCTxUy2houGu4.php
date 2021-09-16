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

/* themes/custom/rheem/templates/page--solar-specialist-additional-page.html.twig */
class __TwigTemplate_94b1f0e45529ed7ab6b00180adbee7b29c4292d15112f37675181b8133f18aac extends \Twig\Template
{
    public function __construct(Environment $env)
    {
        parent::__construct($env);

        $this->parent = false;

        $this->blocks = [
        ];
        $this->sandbox = $this->env->getExtension('\Twig\Extension\SandboxExtension');
        $tags = ["include" => 51];
        $filters = ["escape" => 56];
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
        // line 48
        echo "
<div class=\"general-container container-fluid rheem-page\">

  ";
        // line 51
        $this->loadTemplate((($context["directory"] ?? null) . "/includes/header.html.twig"), "themes/custom/rheem/templates/page--solar-specialist-additional-page.html.twig", 51)->display($context);
        // line 52
        echo "
  <div id=\"breadcrumbs\" class=\"d-none d-sm-block\">
    <div class=\"row breadcrumb\">
      <div class=\"col\">
          <a href=\"";
        // line 56
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed(($context["base_path"] ?? null)), "html", null, true);
        echo "solar-specialist\" class=\"\">Home</a>
          <img src=\"";
        // line 57
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed(($context["base_url"] ?? null)), "html", null, true);
        echo "/images/arrow_next.png\" class=\"breadcrumbs_next\">
          <a href=\"";
        // line 58
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed(($context["base_path"] ?? null)), "html", null, true);
        echo "solar-specialist\" class=\"\">Solar Specialist</a>
          <img src=\"";
        // line 59
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed(($context["base_url"] ?? null)), "html", null, true);
        echo "/images/arrow_next.png\" class=\"breadcrumbs_next\">
          <span>";
        // line 60
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed($this->getAttribute(($context["node"] ?? null), "label", [])), "html", null, true);
        echo "</span>
      </div>
    </div>
  </div>



  <main role=\"main\">
    <a id=\"main-content\" tabindex=\"-1\"></a>";
        // line 69
        echo "
    <div class=\"layout-content solar-content\">
      ";
        // line 71
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed($this->getAttribute(($context["page"] ?? null), "content", [])), "html", null, true);
        echo "
    </div>";
        // line 73
        echo "

  </main>



   <!-- footer -->
  ";
        // line 80
        $this->loadTemplate((($context["directory"] ?? null) . "/includes/footer.html.twig"), "themes/custom/rheem/templates/page--solar-specialist-additional-page.html.twig", 80)->display($context);
        // line 81
        echo "</div>
";
    }

    public function getTemplateName()
    {
        return "themes/custom/rheem/templates/page--solar-specialist-additional-page.html.twig";
    }

    public function isTraitable()
    {
        return false;
    }

    public function getDebugInfo()
    {
        return array (  114 => 81,  112 => 80,  103 => 73,  99 => 71,  95 => 69,  84 => 60,  80 => 59,  76 => 58,  72 => 57,  68 => 56,  62 => 52,  60 => 51,  55 => 48,);
    }

    /** @deprecated since 1.27 (to be removed in 2.0). Use getSourceContext() instead */
    public function getSource()
    {
        @trigger_error('The '.__METHOD__.' method is deprecated since version 1.27 and will be removed in 2.0. Use getSourceContext() instead.', E_USER_DEPRECATED);

        return $this->getSourceContext()->getCode();
    }

    public function getSourceContext()
    {
        return new Source("", "themes/custom/rheem/templates/page--solar-specialist-additional-page.html.twig", "/var/www/rheem-prod-admin.thehallway.co/html/themes/custom/rheem/templates/page--solar-specialist-additional-page.html.twig");
    }
}
