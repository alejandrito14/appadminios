 $(document).ready( function () {
      $(".mayusculas").blur( function () {
      	alert('as');
       $input=$(this);
       setTimeout(function () {
        $input.val($input.val().toUpperCase());
       },50);
      });
     });
  
  function mayu(objeto) {
  	 $input=objeto.id;
       setTimeout(function () {
        $("#"+$input).val($("#"+$input).val().toUpperCase());
       },50);
  }


