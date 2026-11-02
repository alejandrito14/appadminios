function ObtenerdatosPerfil() {

	var iduser=localStorage.getItem('id_user');

	var pagina = "ObtenerdatosPerfil.php";

	var datos='iduser='+iduser;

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

    	console.log(datos);
    	app.preloader.hide();

    	if (datos.respuesta[0].foto!=null) {

			localStorage.getItem('foto',datos.respuesta[0].foto);

    	}else{

			localStorage.getItem('foto',"img/icon-usuario.png");


    	}
    	$("#correocliente").text('');
    	var nombre=datos.respuesta[0].nombre+" "+datos.respuesta[0].paterno+" "+datos.respuesta[0].materno;
    	$("#nombrecliente").text(nombre);
    	$("#correocliente").text(datos.respuesta[0].email);
    	CargarFoto();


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



