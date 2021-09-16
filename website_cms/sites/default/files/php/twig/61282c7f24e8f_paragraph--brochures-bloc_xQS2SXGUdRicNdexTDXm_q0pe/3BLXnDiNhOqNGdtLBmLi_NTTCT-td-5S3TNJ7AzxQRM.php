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

/* themes/custom/rheem/templates/paragraph--brochures-block.html.twig */
class __TwigTemplate_c00f058ab7da30f5694df403f3715905e80d48cf42922d32a9ce57db96586918 extends \Twig\Template
{
    public function __construct(Environment $env)
    {
        parent::__construct($env);

        $this->parent = false;

        $this->blocks = [
        ];
        $this->sandbox = $this->env->getExtension('\Twig\Extension\SandboxExtension');
        $tags = ["set" => 1, "if" => 16];
        $filters = ["escape" => 1, "replace" => 18, "trim" => 18, "striptags" => 18];
        $functions = [];

        try {
            $this->sandbox->checkSecurity(
                ['set', 'if'],
                ['escape', 'replace', 'trim', 'striptags'],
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
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed($this->getAttribute(($context["content"] ?? null), "field_brochure_upload_pdf", [])), "html", null, true);
        $context["pdf"] = ('' === $tmp = ob_get_clean()) ? '' : new Markup($tmp, $this->env->getCharset());
        // line 2
        echo "
<div class=\"row brochure\">
  <div class=\"col\">

    <div class=\"text-center img-fluid d-block mx-auto brochure_image\">
      ";
        // line 7
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed($this->getAttribute(($context["content"] ?? null), "field_brochures_block_image", [])), "html", null, true);
        echo "
    </div>

    <div class=\"text-center brochure_description\">
      ";
        // line 11
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed($this->getAttribute(($context["content"] ?? null), "field_brochures_item_description", [])), "html", null, true);
        echo "
    </div>

    <p class=\"text-center brochure_subtitle\"></p>

    ";
        // line 16
        if (($context["pdf"] ?? null)) {
            // line 17
            echo "
    ";
            // line 18
            $context["pdf"] = twig_replace_filter(twig_trim_filter(strip_tags($this->sandbox->ensureToStringAllowed(($context["pdf"] ?? null)))), [" " => ""]);
            // line 19
            echo "
    <div class=\"text-center brochure_link\">

      ";
            // line 22
            if ((($context["pdf"] ?? null) == "DOWNLOADJPG")) {
                // line 23
                echo "        <i class=\"ri ri-img\"></i>
      ";
            } else {
                // line 25
                echo "        <i class=\"ri-mini ri-pdf\"></i>
      ";
            }
            // line 27
            echo "
      ";
            // line 28
            echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed($this->getAttribute(($context["content"] ?? null), "field_brochure_upload_pdf", [])), "html", null, true);
            echo "
    </div>
    ";
        }
        // line 31
        echo "
  </div>
</div>
";
    }

    public function getTemplateName()
    {
        return "themes/custom/rheem/templates/paragraph--brochures-block.html.twig";
    }

    public function isTraitable()
    {
        return false;
    }

    public function getDebugInfo()
    {
        return array (  112 => 31,  106 => 28,  103 => 27,  99 => 25,  95 => 23,  93 => 22,  88 => 19,  86 => 18,  83 => 17,  81 => 16,  73 => 11,  66 => 7,  59 => 2,  55 => 1,);
    }

    /** @deprecated since 1.27 (to be removed in 2.0). Use getSourceContext() instead */
    public function getSource()
    {
        @trigger_error('The '.__METHOD__.' method is deprecated since version 1.27 and will be removed in 2.0. Use getSourceContext() instead.', E_USER_DEPRECATED);

        return $this->getSourceContext()->getCode();
    }

    public function getSourceContext()
    {
        return new Source("", "themes/custom/rheem/templates/paragraph--brochures-block.html.twig", "/var/www/rheem-prod-admin.thehallway.co/html/themes/custom/rheem/templates/paragraph--brochures-block.html.twig");
    }
}
