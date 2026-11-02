function ObtenerPagos() {
	
	var pagina = "ObtenerPagos.php";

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
				html+=`<option value="0">SELECCIONAR PAGO</option>`;


				for (var i = 0; i < respuesta.length; i++) {

						//armar nivel
						html+=`<option value="`+respuesta[i].idpagos+`">`+respuesta[i].etiqueta+`</option>`;

					}
				}else{
					html+=`<option value="0">NO SE ENCUENTRAN PAGOS</option>`;



				}

				$("#v_pago").html(html);

			},error: function(XMLHttpRequest, textStatus, errorThrown){ 
				var error;
				  				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				  				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
							}
						});
}