try{Typekit.load({ async: false });}catch(e){}

$('.collapse').on('hide.bs.collapse', function (event) {
  event.stopPropagation();

  var toggle_icon = $(this).parent().find('.card-header i').first();
  toggle_icon.removeClass("ri-minus-red").addClass("ri-plus-red");
})

$('.collapse').on('show.bs.collapse', function (event) {
  event.stopPropagation();

  var toggle_icon = $(this).parent().find('.card-header i').first();
  toggle_icon.removeClass("ri-plus-red").addClass("ri-minus-red");
})

window.setInterval(function(){
  const el = document.querySelector('html');
   if (el.classList.contains("inbenta-km")) {
     el.classList.remove("inbenta-km");
   }
}, 300);
