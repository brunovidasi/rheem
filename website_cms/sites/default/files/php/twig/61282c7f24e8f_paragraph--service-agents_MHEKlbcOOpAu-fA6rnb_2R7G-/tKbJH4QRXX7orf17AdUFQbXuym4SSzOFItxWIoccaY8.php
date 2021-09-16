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

/* themes/custom/rheem/templates/paragraph--service-agents.html.twig */
class __TwigTemplate_9217100e1ca5629c3bba88f55a749eefa5a3fee33c12b2faaf7901bbb2d99827 extends \Twig\Template
{
    public function __construct(Environment $env)
    {
        parent::__construct($env);

        $this->parent = false;

        $this->blocks = [
        ];
        $this->sandbox = $this->env->getExtension('\Twig\Extension\SandboxExtension');
        $tags = ["set" => 1, "if" => 4];
        $filters = ["escape" => 2, "trim" => 2, "striptags" => 2];
        $functions = [];

        try {
            $this->sandbox->checkSecurity(
                ['set', 'if'],
                ['escape', 'trim', 'striptags'],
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
        $context["image_side_2"] = ('' === $tmp = "left") ? '' : new Markup($tmp, $this->env->getCharset());
        // line 2
        ob_start(function () { return ''; });
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, twig_trim_filter(strip_tags($this->sandbox->ensureToStringAllowed(($context["image_side_2"] ?? null)))), "html", null, true);
        $context["image_side"] = ('' === $tmp = ob_get_clean()) ? '' : new Markup($tmp, $this->env->getCharset());
        // line 3
        echo "
";
        // line 4
        if ((($context["image_side"] ?? null) == "left")) {
            // line 5
            echo "  ";
            $context["text_side"] = ('' === $tmp = "    right
  ") ? '' : new Markup($tmp, $this->env->getCharset());
        } else {
            // line 9
            echo "  ";
            $context["text_side"] = ('' === $tmp = "    left
  ") ? '' : new Markup($tmp, $this->env->getCharset());
        }
        // line 13
        echo "<div id=\"order_spares_section\" class=\"row home_section block_drupal\">
  <div class=\"col\">
    <div class=\"col-12 col-md-3 float-";
        // line 15
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, twig_trim_filter(strip_tags($this->sandbox->ensureToStringAllowed(($context["image_side"] ?? null)))), "html", null, true);
        echo "\" >
      ";
        // line 16
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed($this->getAttribute(($context["content"] ?? null), "field_service_agent_block_image", [])), "html", null, true);
        echo "
    </div>
    <div class=\"col-12 col-md-4 float-";
        // line 18
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, twig_trim_filter(strip_tags($this->sandbox->ensureToStringAllowed(($context["text_side"] ?? null)))), "html", null, true);
        echo " block_drupal_description\">
      <div class=\"text-center text-sm-left\">
        ";
        // line 20
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed($this->getAttribute(($context["content"] ?? null), "field_service_agent_block_detail", [])), "html", null, true);
        echo "
        <div class=\"btn btn-primary\">
          ";
        // line 22
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed($this->getAttribute(($context["content"] ?? null), "field_service_agent_block_link", [])), "html", null, true);
        echo "
        </div>
      </div>
    </div>
  </div>
</div>
";
    }

    public function getTemplateName()
    {
        return "themes/custom/rheem/templates/paragraph--service-agents.html.twig";
    }

    public function isTraitable()
    {
        return false;
    }

    public function getDebugInfo()
    {
        return array (  99 => 22,  94 => 20,  89 => 18,  84 => 16,  80 => 15,  76 => 13,  71 => 9,  66 => 5,  64 => 4,  61 => 3,  57 => 2,  55 => 1,);
    }

    /** @deprecated since 1.27 (to be removed in 2.0). Use getSourceContext() instead */
    public function getSource()
    {
        @trigger_error('The '.__METHOD__.' method is deprecated since version 1.27 and will be removed in 2.0. Use getSourceContext() instead.', E_USER_DEPRECATED);

        return $this->getSourceContext()->getCode();
    }

    public function getSourceContext()
    {
        return new Source("", "themes/custom/rheem/templates/paragraph--service-agents.html.twig", "/var/www/rheem-prod-admin.thehallway.co/html/themes/custom/rheem/templates/paragraph--service-agents.html.twig");
    }
}
