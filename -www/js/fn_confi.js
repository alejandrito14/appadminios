function ObtenerConfiEmpresa() {
	
	    localStorage.setItem('rutaine',0);
		$("#imagenlogo").attr('src',imagenlogin);
    	$("#versionapp").text(version);

		/*var pagina = "Obtenerdatosconfi.php";

		$.ajax({
		type: 'POST',
		dataType: 'json',
		url: urlphp+pagina,
		async:false,
		success: function(datos){
				

		$("#imagenlogo").attr('src',urlimagenes+'configuracion/imagenes/'+codigoserv+datos.respuesta.logo);
		$("#nombrenegocio").text(datos.respuesta.nombrenegocio1);
		$("#versionapp").text(datos.respuesta.versionapp);

		localStorage.setItem('costoenvio',datos.respuesta.costoenvio);
		localStorage.setItem('montominimo',datos.respuesta.montominimo);
    	localStorage.setItem('rutaine',0);

		},error: function(XMLHttpRequest, textStatus, errorThrown){ 
			var error;
				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
		}

	});*/
}

function ObtenerrutaReporte() {

	var pagina = "ObtenerrutaReporte.php";
	var codigoser= localStorage.getItem("codigoserv");

	var datos="codigoserv="+codigoser;

		$.ajax({
		type: 'POST',
		dataType: 'json',
		data:datos,
		url: urlphp2+pagina,
		async:false,
		success: function(datos){
				
			var carpeta=datos.respuesta.carpeta;

			localStorage.setItem('carpetareporte',carpeta);


		},error: function(XMLHttpRequest, textStatus, errorThrown){ 
			var error;
				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
		}

	});
}



function ObtenerConfiVersion() {

		var codigoser= localStorage.getItem("codigoserv");

		var pagina = "ObtenerdatosconfiAdmin.php";
		var datos="codigoserv="+codigoser;
		$.ajax({
		type: 'POST',
		dataType: 'json',
		data:datos,
		url: urlphp2+pagina,
		async:false,
		success: function(datos){

		

    		var versionandroid=datos.respuesta.versionadminandroid;
    		var versionios=datos.respuesta.versionadminios;

    		var textodescarga=datos.respuesta.textoversionadmin;

    		var enlace="";

    		var versionenmarket="";
    	   var sistema=localStorage.getItem("SO");

    	   var rutaandroid=datos.respuesta.rutaadminandroid;
    	   var rutaios=datos.respuesta.rutaadminios;

    	if (sistema=='android') {
    			enlace=rutaandroid;
			versionenmarket=versionandroid;
    	}


    	if (sistema=='ios') {

	    		enlace=rutaios;
	    	versionenmarket=versionios;

    	}


    	if (sistema=='desktop') {

	    		enlace=rutaandroid;
	    	versionenmarket=versionandroid;
    	}



	    	if (version!=versionenmarket) {

		        app.dialog.create({
		          title: '',
		          text: textodescarga,
		          buttons: [
		            {
		              text: 'Omitir',
		            },
		            {
		              text: 'Descargar',
		            },
		            
		          ],

		          onClick: function (dialog, index) {

			            if(index === 0){
			                //Button 1 clicked

			                //alert(enlace);
			              // window.open(enlace);
			            }
			            else if(index === 1){
			                //Button 2 clicked
								showArchivo(enlace);
			            }
			          
			        },
		          verticalButtons: false,
		        }).open();
      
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

