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

/* themes/custom/rheem/templates/paragraph--solar-specialist-promotions.html.twig */
class __TwigTemplate_7dd050e36cf65a41f1faef32c575aee42639100350120f35c871baeaed3bc14e extends \Twig\Template
{
    public function __construct(Environment $env)
    {
        parent::__construct($env);

        $this->parent = false;

        $this->blocks = [
        ];
        $this->sandbox = $this->env->getExtension('\Twig\Extension\SandboxExtension');
        $tags = ["set" => 1, "if" => 55];
        $filters = ["escape" => 2, "render" => 11, "replace" => 41, "trim" => 41, "striptags" => 41];
        $functions = [];

        try {
            $this->sandbox->checkSecurity(
                ['set', 'if'],
                ['escape', 'render', 'replace', 'trim', 'striptags'],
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
        ob_start(function () { return ''; });
        // line 2
        echo "     ";
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed($this->getAttribute(($context["content"] ?? null), "field_promotion_image", [])), "html", null, true);
        echo "
";
        $context["imgbgUrl"] = ('' === $tmp = ob_get_clean()) ? '' : new Markup($tmp, $this->env->getCharset());
        // line 4
        ob_start(function () { return ''; });
        // line 5
        echo "     ";
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed($this->getAttribute(($context["content"] ?? null), "field_promotion_price", [])), "html", null, true);
        echo "
";
        $context["promotionPrice"] = ('' === $tmp = ob_get_clean()) ? '' : new Markup($tmp, $this->env->getCharset());
        // line 7
        ob_start(function () { return ''; });
        // line 8
        echo "     ";
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed($this->getAttribute(($context["content"] ?? null), "field_promotion_colour", [])), "html", null, true);
        echo "
";
        $context["promotionColor"] = ('' === $tmp = ob_get_clean()) ? '' : new Markup($tmp, $this->env->getCharset());
        // line 10
        echo "
";
        // line 11
        $context["empty_promotion_price"] = $this->env->getExtension('Drupal\Core\Template\TwigExtension')->renderVar($this->sandbox->ensureToStringAllowed($this->getAttribute(($context["content"] ?? null), "field_promotion_price", [])));
        // line 12
        echo "
";
        // line 13
        $context["replaces"] = ["/" => "", "." => "", "#" => "", "\$" => "", "%" => "", "(" => "", ")" => "", "{" => "", "}" => "", "[" => "", "]" => "", "&" => "", "!" => "", "?" => "", "," => "", "+" => "", "=" => "", "@" => "", "^" => "", ":" => "", ";" => "", "\"" => "", "'" => "", "`" => "", "~" => ""];
        // line 40
        echo "
";
        // line 41
        ob_start(function () { return ''; });
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, twig_replace_filter(twig_trim_filter(strip_tags($this->sandbox->ensureToStringAllowed(($context["imgbgUrl"] ?? null)))), $this->sandbox->ensureToStringAllowed(($context["replaces"] ?? null))), "html", null, true);
        $context["id"] = ('' === $tmp = ob_get_clean()) ? '' : new Markup($tmp, $this->env->getCharset());
        // line 42
        echo "
<div class=\"solar-promotion\">

   <div class=\"solar-promo-header text-center\">
        ";
        // line 46
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed($this->getAttribute(($context["content"] ?? null), "field_promotion_header", [])), "html", null, true);
        echo "
  </div>

  <!--
  <div class=\"offer_state col-md-12 col-12\">
    <div class=\"offer_details\" style=\"background-color: ";
        // line 51
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, twig_trim_filter(strip_tags($this->sandbox->ensureToStringAllowed(($context["promotionColor"] ?? null)))), "html", null, true);
        echo "\">

      <img class=\"offer_image\" src=\"";
        // line 53
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, twig_trim_filter(strip_tags($this->sandbox->ensureToStringAllowed(($context["imgbgUrl"] ?? null)))), "html", null, true);
        echo "\" />

      ";
        // line 55
        if ( !twig_test_empty(($context["empty_promotion_price"] ?? null))) {
            // line 56
            echo "      <span class=\"badge badge-primary offer_save \">save<br>\$";
            echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, twig_trim_filter(strip_tags($this->sandbox->ensureToStringAllowed(($context["promotionPrice"] ?? null)))), "html", null, true);
            echo "</span>
      ";
        }
        // line 58
        echo "
      <div class=\"bottom bottom_black\">
        ";
        // line 60
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed($this->getAttribute(($context["content"] ?? null), "field_promotion_details", [])), "html", null, true);
        echo "
      </div>

    </div>
  </div> -->

  <div id=\"home_offers\" class=\"carousel slide row home_section\" data-ride=\"carousel\" data-interval=\"false\">
    <div class=\"carousel-inner\">

      <div class=\"carousel-item active offer\" style=\"background-color: ";
        // line 69
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, twig_trim_filter(strip_tags($this->sandbox->ensureToStringAllowed(($context["promotionColor"] ?? null)))), "html", null, true);
        echo "\">
        <div class=\"row offer_item\">
          <div class=\"col-12 offset-sm-2 col-md-4 offer_save_image\">
            <div class=\"mx-auto\">
            ";
        // line 73
        if ( !twig_test_empty(($context["empty_promotion_price"] ?? null))) {
            // line 74
            echo "                <span class=\"badge badge-primary offer_save\" rel=\"promotions\">save<br />\$";
            echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, twig_trim_filter(strip_tags($this->sandbox->ensureToStringAllowed(($context["promotionPrice"] ?? null)))), "html", null, true);
            echo "</span>
            ";
        }
        // line 76
        echo "                <img class=\"d-block offer_image\" src=\"";
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, twig_trim_filter(strip_tags($this->sandbox->ensureToStringAllowed(($context["imgbgUrl"] ?? null)))), "html", null, true);
        echo "\" alt=\"\">
            </div>
          </div>
          <div class=\"col-11 offset-md-1 col-md-5 offer_text\">
              ";
        // line 80
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed($this->getAttribute(($context["content"] ?? null), "field_promotion_details", [])), "html", null, true);
        echo "
          </div>
        </div>
      </div>

    </div>
  </div>

  <div class=\"solar-promo-overview text-center\">
      ";
        // line 89
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed($this->getAttribute(($context["content"] ?? null), "field_promotion_overview", [])), "html", null, true);
        echo "
  </div>

  <div class=\"solar-promo-related-pdf text-center\">
      <i class=\"ri-mini ri-pdf\"></i> ";
        // line 93
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed($this->getAttribute(($context["content"] ?? null), "field_promotion_related_pdf", [])), "html", null, true);
        echo "
  </div>

  <div class=\"collapse_section\">

    <div id=\"accordion-";
        // line 98
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed(($context["id"] ?? null)), "html", null, true);
        echo "\" class=\"accordion_rheem\" role=\"tablist\">

      <div class=\"card\">
        <div class=\"card-header\" role=\"tab\" id=\"heading-";
        // line 101
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed(($context["id"] ?? null)), "html", null, true);
        echo "\">
          <h5 class=\"mb-0\">
            <a data-toggle=\"collapse\" href=\"#collapse-";
        // line 103
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed(($context["id"] ?? null)), "html", null, true);
        echo "\" aria-expanded=\"false\" aria-controls=\"collapse-";
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed(($context["id"] ?? null)), "html", null, true);
        echo "\">
              Terms and Conditions <span class=\"float-right\"><i class=\"ri ri-plus-red\"></i></span>
            </a>
          </h5>
        </div>

        <div id=\"collapse-";
        // line 109
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed(($context["id"] ?? null)), "html", null, true);
        echo "\" class=\"collapse\" role=\"tabpanel\" aria-labelledby=\"heading-";
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed(($context["id"] ?? null)), "html", null, true);
        echo "\" data-parent=\"#accordion-";
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed(($context["id"] ?? null)), "html", null, true);
        echo "\">
          <div class=\"card-body features\">

            ";
        // line 112
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed($this->getAttribute(($context["content"] ?? null), "field_promotion_accordion", [])), "html", null, true);
        echo "

          </div>
        </div>
      </div>

    </div>
  </div>

  <hr />

</div>
";
    }

    public function getTemplateName()
    {
        return "themes/custom/rheem/templates/paragraph--solar-specialist-promotions.html.twig";
    }

    public function isTraitable()
    {
        return false;
    }

    public function getDebugInfo()
    {
        return array (  226 => 112,  216 => 109,  205 => 103,  200 => 101,  194 => 98,  186 => 93,  179 => 89,  167 => 80,  159 => 76,  153 => 74,  151 => 73,  144 => 69,  132 => 60,  128 => 58,  122 => 56,  120 => 55,  115 => 53,  110 => 51,  102 => 46,  96 => 42,  92 => 41,  89 => 40,  87 => 13,  84 => 12,  82 => 11,  79 => 10,  73 => 8,  71 => 7,  65 => 5,  63 => 4,  57 => 2,  55 => 1,);
    }

    /** @deprecated since 1.27 (to be removed in 2.0). Use getSourceContext() instead */
    public function getSource()
    {
        @trigger_error('The '.__METHOD__.' method is deprecated since version 1.27 and will be removed in 2.0. Use getSourceContext() instead.', E_USER_DEPRECATED);

        return $this->getSourceContext()->getCode();
    }

    public function getSourceContext()
    {
        return new Source("", "themes/custom/rheem/templates/paragraph--solar-specialist-promotions.html.twig", "/var/www/rheem-prod-admin.thehallway.co/html/themes/custom/rheem/templates/paragraph--solar-specialist-promotions.html.twig");
    }
}
