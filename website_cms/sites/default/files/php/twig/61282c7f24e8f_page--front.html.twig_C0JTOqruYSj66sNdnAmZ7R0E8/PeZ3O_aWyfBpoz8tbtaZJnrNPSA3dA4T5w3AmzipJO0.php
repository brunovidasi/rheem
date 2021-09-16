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

/* themes/custom/rheem/templates/page--front.html.twig */
class __TwigTemplate_e46448a9818aa90d506de04032e0c11437874dccd1b091da076ef164f53d57c2 extends \Twig\Template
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
        $this->loadTemplate((($context["directory"] ?? null) . "/includes/header.html.twig"), "themes/custom/rheem/templates/page--front.html.twig", 3)->display($context);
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
          <span>Login</span>
      </div>
    </div>
  </div>

  <div id=\"page_container\" class=\"page_login\">
    <div id=\"page_container_opacity\"></div>

    <div class=\"row handbook-main-title\">
      <div class=\"col\">
        <h2 class=\"text-center\">Log In <img src=\"";
        // line 20
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed(($context["base_url"] ?? null)), "html", null, true);
        echo "/images/lock_icon.png\" class=\"lock_icon\"></h2>
      </div>
    </div>

    <div class=\"container\">

      <div class=\"login-header\">
        <h4>You must log in to access this section.</h4>
        <div class=\"text-center highlighted\">";
        // line 28
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed($this->getAttribute(($context["page"] ?? null), "highlighted", [])), "html", null, true);
        echo "</div>
      </div>

      <hr />

      <div class=\"login-form\">
        ";
        // line 34
        echo $this->env->getExtension('Drupal\Core\Template\TwigExtension')->escapeFilter($this->env, $this->sandbox->ensureToStringAllowed(($context["login_form"] ?? null)), "html", null, true);
        echo "

        <div class=\"forgot-password-content\">
          <a href=\"/user/password\">Forgot Password?</a>
        </div>
      </div>

      <hr />

      <div class=\"row home_section header_page_subsection block_user_register\">
        <div class=\"col\">
          <h2 class=\"text-center\">Don’t have a Rheem account?</h2>
          <p class=\"text-center\">It's free to join.</p>
          <div class=\"text-center\">
            <a class=\"btn btn-primary\" href=\"/user/register\">REGISTER</a>
          </div>
        </div>
      </div>

      <hr />

      <div class=\"row home_section header_page_subsection\">
        <div class=\"col\">
          <h2 class=\"text-center\">Need information about becoming a Rheem Regional Service Agent?</h2>
          <p class=\"text-center\"></p>
          <div class=\"text-center mx-auto pdf_link\">
              <i class=\"ri-mini ri-pdf\"></i>
              <a class=\"link\" href=\"/sites/default/files/SOP-02-1008ServiceAgentBrochure.pdf\" target=\"_blank\">DOWNLOAD OUR GUIDE</a>
            </div>
        </div>
      </div>

    </div>
  </div>

  ";
        // line 69
        $this->loadTemplate((($context["directory"] ?? null) . "/includes/footer.html.twig"), "themes/custom/rheem/templates/page--front.html.twig", 69)->display($context);
        // line 70
        echo "
</div>
";
    }

    public function getTemplateName()
    {
        return "themes/custom/rheem/templates/page--front.html.twig";
    }

    public function isTraitable()
    {
        return false;
    }

    public function getDebugInfo()
    {
        return array (  142 => 70,  140 => 69,  102 => 34,  93 => 28,  82 => 20,  68 => 9,  61 => 4,  59 => 3,  55 => 1,);
    }

    /** @deprecated since 1.27 (to be removed in 2.0). Use getSourceContext() instead */
    public function getSource()
    {
        @trigger_error('The '.__METHOD__.' method is deprecated since version 1.27 and will be removed in 2.0. Use getSourceContext() instead.', E_USER_DEPRECATED);

        return $this->getSourceContext()->getCode();
    }

    public function getSourceContext()
    {
        return new Source("", "themes/custom/rheem/templates/page--front.html.twig", "/var/www/rheem-prod-admin.thehallway.co/html/themes/custom/rheem/templates/page--front.html.twig");
    }
}
