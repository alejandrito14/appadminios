function ObtenerTorneos(idtorneo) {
	
	var pagina = "ObtenerTorneos.php";

	$.ajax({
		type: 'POST',
		dataType: 'json',
		url: urlphp+pagina,
		crossDomain: true,
		cache: false,
		success: function(datos){


			var respuesta=datos.respuesta;

			console.log(respuesta.length);
			var html="";
			if (respuesta.length>0) {
				html+=`<option value="0">SELECCIONAR TORNEO</option>`;


				for (var i = 0; i < respuesta.length; i++) {

						//armar nivel
						html+=`<option value="`+respuesta[i].idtorneo+`">`+respuesta[i].nombre+`</option>`;

					}
				}else{
					html+=`<option value="0">NO SE ENCUENTRAN TORNEOS</option>`;



				}

				$("#v_torneos").html(html);

				if (idtorneo>0) {
					$("#v_torneos").val(idtorneo);

				}

			},error: function(XMLHttpRequest, textStatus, errorThrown){ 
				var error;
				  				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				  				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
							}
						});
}

function InscribirTorneo() {

	var torneo=$("#v_torneos").val();
	var id_user=localStorage.getItem("id_user");

	var datos="torneo="+torneo+"&iduser="+id_user;

	var pagina = "inscribirTorneo.php";

	$.ajax({
		type: 'POST',
		dataType: 'json',
		url: urlphp+pagina,
		crossDomain: true,
		cache: false,
		success: function(datos){




		},error: function(XMLHttpRequest, textStatus, errorThrown){ 
			var error;
				 	if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				  	if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
							}
						});

}

function CostoTorneo() {

	var torneo=$("#v_torneos").val();
	var iduser=localStorage.getItem('id_user');

	var datos="torneo="+torneo+"&iduser="+iduser;
	if (torneo>0) {
		var pagina = "costoTorneo.php";

		$.ajax({
			type: 'POST',
			dataType: 'json',
			url: urlphp+pagina,
			data:datos,
			crossDomain: true,
			cache: false,
			success: function(datos){

				console.log(datos.respuesta.costo);

				$("#nombretorneo").text(datos.respuesta.nombre);
				$("#costotorneo").text('APORTACIÓN: $'+datos.respuesta.costo);

				$("#fechainicial").text('FECHA INICIAL: '+datos.respuesta.fechainicial);
				$("#fechafinal").text('FECHA FINAL: '+datos.respuesta.fechafinal);

				$("#cardtorneo").css('display','block');
				$("#divinscripcion").css('display','block');
				$("#v_cantidad").val('');
					$("#respuesta").text('');


				if (datos.respuesta.costo>0) {

					$("#cardtorneo").css('display','block');
					$("#aportacionli").css('display','block');
					$("#cantidadli").css('display','block');
					$("#idadjuntar").css('display','block');
					$("#idinscribir").css('display','none');


				}else{
					$("#idadjuntar").css('display','none');
					$("#idinscribir").css('display','block');
					$("#cardtorneo").css('display','none');
					$("#aportacionli").css('display','none');
					$("#cantidadli").css('display','none');
					
					

				}

				if (datos.respuesta.inscrito==1) {
					$("#idadjuntar").css('display','none');
					$("#idinscribir").css('display','none');
					$("#cardtorneo").css('display','none');
					$("#aportacionli").css('display','none');
					$("#cantidadli").css('display','none');
					$("#respuesta").text('YA TE ENCUENTRAS INSCRITO');

				}

			},error: function(XMLHttpRequest, textStatus, errorThrown){ 
				var error;
				 	if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				  	if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
							}
						});
	}else{

		$("#cardtorneo").css('display','none');
		$("#divinscripcion").css('display','none');

	}
	
}

function NuevaAportacion() {

	app.router.navigate("/aportacion/");

	
}

function ObtenerTorneos2(idtorneo) {
	
	var pagina = "ObtenerTorneos.php";

	$.ajax({
		type: 'POST',
		dataType: 'json',
		url: urlphp+pagina,
		crossDomain: true,
		cache: false,
		success: function(datos){


			var respuesta=datos.respuesta;

			console.log(respuesta.length);
			var html="";
			if (respuesta.length>0) {
				html+=`<option value="0">SELECCIONAR TORNEO</option>`;


				for (var i = 0; i < respuesta.length; i++) {

						//armar nivel
						html+=`<option value="`+respuesta[i].idtorneo+`">`+respuesta[i].nombre+`</option>`;

					}
				}else{
					html+=`<option value="0">NO SE ENCUENTRAN TORNEOS</option>`;



				}

				$("#v_torneos").html(html);

				if (idtorneo>0) {
					$("#v_torneos").val(idtorneo);
					$("#v_torneos").attr('disabled',true);
					$("#divinscripcion").css('display','block');
					CostoTorneo();

				}

			},error: function(XMLHttpRequest, textStatus, errorThrown){ 
				var error;
				  				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				  				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
							}
						});
}