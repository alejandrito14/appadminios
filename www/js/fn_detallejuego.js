function ActualizarMarcador() {

	var idjuego=localStorage.getItem('idjuego');
	/*var marcador1=$("#marcador1").val();
	var marcador2=$("#marcador2").val();*/
	var iduser=localStorage.getItem('id_user');

	var equipo1=[];
	var equipo2=[];

		$(".marca1").each(function(){
			var id=$(this).attr('id');
			var valor=$(this).val();

			/*const variable={
				id:id,
				valor:valor
			};*/

			equipo1.push(valor);
		});


		$(".marca2").each(function(){
			var id=$(this).attr('id');
			var valor=$(this).val();
		/*	const variable2={
				id:id,
				valor:valor
			};*/



			equipo2.push(valor);
		});
		
	var datos='idjuego='+idjuego+'&marcador1='+equipo1+'&marcador2='+equipo2+'&iduser='+iduser;


	var pagina = "ActualizarMarcador.php";
	$.ajax({
		type: 'POST',
		dataType: 'json',
		data:datos,
		url: urlphp+pagina,
	
		beforeSend: function() {
			 app.dialog.preloader('Actualizando');
       

		},
		success: function(datos){
		setTimeout(function () {
          app.dialog.close();
      
			
			var respuesta=datos.respuesta;

			if (respuesta==1) {
				
				alerta('Se actualizó marcador','');

			var idjuego=localStorage.getItem('idjuego');

			detallejuego(idjuego);

			}
		 }, 3000);

		},error: function(XMLHttpRequest, textStatus, errorThrown){ 
			var error;
				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
					}
		});
}

function AplicarTie(idsets) {
	
	var tiebreak1=$("#tiebreak1").val();
	var tiebreak2=$("#tiebreak2").val();

	var datos='idsets='+idsets+"&tiebreak1="+tiebreak1+"&tiebreak2="+tiebreak2;





	var pagina = "Aplicartie.php";
	$.ajax({
		type: 'POST',
		dataType: 'json',
		data:datos,
		url: urlphp+pagina,
	
		async:false,
		success: function(datos){
				

			$("#tibutton_"+idsets).css('display','none');
			
		        app.sheet.close('.sheet-modal');


		        	if (tiebreak1>tiebreak2) {
					$(".marca1").each(function(){
						var id=$(this).attr('id');
						var dividir=id.split('_');

						if (dividir[2]==idsets) {

							/*var valor=parseFloat($("#marcador_1_"+idsets).val()) + parseFloat(1);
							$("#marcador_1_"+idsets).val(valor);*/

						}

					});

			}else{


				$(".marca2").each(function(){

						var id=$(this).attr('id');
						var dividir=id.split('_');

						if (dividir[2]==idsets) {

							/*var valor=parseFloat($("#marcador_2_"+idsets).val()) + parseFloat(1);
							$("#marcador_2_"+idsets).val(valor);*/

						}

				
					});



			}
			ActualizarMarcador();




		},error: function(XMLHttpRequest, textStatus, errorThrown){ 
			var error;
				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
					}
		});


}