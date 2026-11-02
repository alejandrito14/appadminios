function recuperar() {


	var pagina = "recuperacion.php";

	var usuario=$("#v_email").val();
	var datos='v_email='+usuario;

	$.ajax({
		type: 'POST',
		dataType: 'json',
		data: datos,
		url: urlphp+pagina,
		crossDomain: true,
		cache: false,
		beforeSend: function() {
        // setting a timeout
        app.preloader.show();

    },
    success: function(datos){
    	app.preloader.hide();


    	var respuesta=datos.respuesta;


    	if (respuesta.idusuario>0) {
    		localStorage.setItem('email',respuesta.email);

    		app.router.navigate("/verificacion/");


    	}else{


    		alerta('E-mail no encontrado','');

    	}



    },error: function(XMLHttpRequest, textStatus, errorThrown){ 
    	app.preloader.hide();

    	var error;
				  				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				  				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
							}
						});


}

function VerificarToken() {
	var tokeningresado=$("#token").val();
	var email=localStorage.getItem('email');


	var pagina = "verificacion.php";

	var datos='v_email='+email+"&token="+tokeningresado;

	$.ajax({
		type: 'POST',
		dataType: 'json',
		data: datos,
		url: urlphp+pagina,
		crossDomain: true,
		cache: false,
		beforeSend: function() {
        // setting a timeout
        app.preloader.show();

    },
    success: function(datos){
    	app.preloader.hide();


    	var respuesta=datos.respuesta;


    	if (respuesta.idusuario>0) {


    		app.router.navigate("/cambiocontra/");


    	}else{


    		alerta('Token no válido','');

    	}



    },error: function(XMLHttpRequest, textStatus, errorThrown){ 
    	app.preloader.hide();

    	var error;
				  				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				  				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
							}
						});

}

function Reestablecercontra() {
	var contra1=$("#v_contra1").val();
	var contra2=$("#v_contra2").val();
	if (contra1!='' && contra2!='') {
		if (contra1==contra2) {

			var email=localStorage.getItem('email');

			var pagina = "cambiocontra.php";

			var datos='v_email='+email+"&v_contra="+contra1;

			$.ajax({
				type: 'POST',
				dataType: 'json',
				data: datos,
				url: urlphp+pagina,
				crossDomain: true,
				cache: false,
				beforeSend: function() {
        // setting a timeout
        app.preloader.show();

    },
    success: function(datos){
    	app.preloader.hide();


    	var respuesta=datos.respuesta;


    	if (respuesta.idusuario>0) {

    		alerta('La contraseña se reestableció exitosamente','');

    		app.router.navigate("/");


    	}else{


    		alerta('Falló al reestablecer contraseña','');

    	}



    },error: function(XMLHttpRequest, textStatus, errorThrown){ 
    	app.preloader.hide();

    	var error;
				  				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				  				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
							}
						});



		}else{

			var negacion = "No coinciden las contraseñas";

			var span = $('#spanrespuesta');

			span.text(negacion); 

		}
	}else{

		    		alerta('Ingrese y confirme contraseña','');


	}

}

function ReenvioToken() {
	
	var pagina = "recuperacion.php";

	var usuario=localStorage.getItem('email');
	var datos='v_email='+usuario;

	$.ajax({
		type: 'POST',
		dataType: 'json',
		data: datos,
		url: urlphp+pagina,
		crossDomain: true,
		cache: false,
		beforeSend: function() {
        // setting a timeout
        app.preloader.show();

    },
    success: function(datos){
    	app.preloader.hide();


    	var respuesta=datos.respuesta;


    	if (respuesta.idusuario>0) {
    		localStorage.setItem('email',respuesta.email);

    		alerta('Se envió token de verificación','');

    	}else{


    		alerta('E-mail no encontrado','');

    	}



    },error: function(XMLHttpRequest, textStatus, errorThrown){ 
    	app.preloader.hide();

    	var error;
				  				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				  				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
							}
						});
}