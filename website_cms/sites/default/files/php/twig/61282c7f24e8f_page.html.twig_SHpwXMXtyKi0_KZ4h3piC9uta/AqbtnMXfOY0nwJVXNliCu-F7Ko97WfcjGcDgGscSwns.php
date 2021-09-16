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

/* themes/custom/rheem/templates/page.html.twig */
class __TwigTemplate_b174827c08b5bd617372a5fd45cfd8419f9cfb5eae851ed019c0fc5c437d604c extends \Twig\Template
{
    public function __construct(Environment $env)
    {
        parent::__construct($env);

        $this->parent = false;

        $this->blocks = [
        ];
        $this->sandbox = $this->env->getExtension('\Twig\Extension\SandboxExtension');
        $tags = ["include" => 51, "if" => 56];
        $filters = ["escape" => 57];
        $functions = [];

        try {
            $this->sandbox->checkSecurity(
                ['include', 'if'],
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
        $this->loadTemplate((($context["directory"] ?? null) . "/includes/header.html.twig"), "themes/custom/rheem/templates/page.html.twig", 51)->display($context);
        // line 52
        echo "
  <div id=\"breadcrumbs\" class=\"d-none d-sm-block\">
    <div class=\"row breadcrumb\">
      <div class=\"col\">
          ";
        // line 56
        if (twig_in_filter("solar_specialist_user", $this->getAttribute(($context["user"] ?? null), "getroles", [0 => true], "method"))) {
            // line 57
            echo "           <a href=\"";
            echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed(($context["base_path"] ?? null)), "html", null, true);
            echo "solar-specialist\" class=\"\">Home</a>
           <img src=\"";
            // line 58
            echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed(($context["base_url"] ?? null)), "html", null, true);
            echo "/images/arrow_next.png\" class=\"breadcrumbs_next\">
           <span>Solar Specialist</span>
         ";
        } else {
            // line 61
            echo "           <a href=\"";
            echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed(($context["base_path"] ?? null)), "html", null, true);
            echo "service-agents\" class=\"\">Home</a>
           <img src=\"";
            // line 62
            echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed(($context["base_url"] ?? null)), "html", null, true);
            echo "/images/arrow_next.png\" class=\"breadcrumbs_next\">
           <span>Service Agents</span>
         ";
        }
        // line 65
        echo "      </div>
    </div>
  </div>
<div class=\"text-center highlighted\">";
        // line 68
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed($this->getAttribute(($context["page"] ?? null), "highlighted", [])), "html", null, true);
        echo "</div>
  <main role=\"main\">
    <a id=\"main-content\" tabindex=\"-1\"></a>";
        // line 71
        echo "
    <div class=\"layout-content\">
      ";
        // line 73
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed($this->getAttribute(($context["page"] ?? null), "content", [])), "html", null, true);
        echo "
    </div>";
        // line 75
        echo "

  </main>

   <!-- footer -->
  ";
        // line 80
        $this->loadTemplate((($context["directory"] ?? null) . "/includes/footer.html.twig"), "themes/custom/rheem/templates/page.html.twig", 80)->display($context);
        // line 81
        echo "</div>
";
    }

    public function getTemplateName()
    {
        return "themes/custom/rheem/templates/page.html.twig";
    }

    public function isTraitable()
    {
        return false;
    }

    public function getDebugInfo()
    {
        return array (  119 => 81,  117 => 80,  110 => 75,  106 => 73,  102 => 71,  97 => 68,  92 => 65,  86 => 62,  81 => 61,  75 => 58,  70 => 57,  68 => 56,  62 => 52,  60 => 51,  55 => 48,);
    }

    /** @deprecated since 1.27 (to be removed in 2.0). Use getSourceContext() instead */
    public function getSource()
    {
        @trigger_error('The '.__METHOD__.' method is deprecated since version 1.27 and will be removed in 2.0. Use getSourceContext() instead.', E_USER_DEPRECATED);

        return $this->getSourceContext()->getCode();
    }

    public function getSourceContext()
    {
        return new Source("", "themes/custom/rheem/templates/page.html.twig", "/var/www/rheem-prod-admin.thehallway.co/html/themes/custom/rheem/templates/page.html.twig");
    }
}
