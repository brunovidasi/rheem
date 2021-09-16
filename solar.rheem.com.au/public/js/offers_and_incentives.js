$('input[name="state"]').on('change', function (){

  var state =  $(this).val();

  var offers_num = $('.state_' + state).length;

  if(offers_num > 0){

    $('.offer_state').hide();
    $('.state_' + state).show();

  } else {

    $('.offer_state').hide();
    $('.no_state').show();

  }



})
