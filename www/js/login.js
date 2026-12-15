// JavaScript Document


/*=======================================================================================================
*   			INICIA FUNCIONES PARA EL REGISTO DEL TOKEN PARA NOTIFICACIONES PUSH						*
*=======================================================================================================*/

function obtener_token()
{
	console.log('calling push init');
	var push = PushNotification.init({
		"android": {
			"senderID": "738682709669"
		},
		"browser": {},
		"ios": {
			"sound": true,
			"vibration": true,
			"badge": true
		},
		"windows": {}
	});

	console.log('after init');

	push.on('registration', function(data) {
		console.log('registration event: ' + data.registrationId);

		var oldRegId = localStorage.getItem('token_diego');

		//obtenemos el sistema operativo del telefono.
		var t_device = 0;

		if(app.device.android) {
			t_device = 1;
		}

		if(app.device.ios) {
			t_device = 2;
		}

		// document.getElementById('token').innerHTML = oldRegId;

		//alert("ENTRO A EL TOKEN: "+oldRegId);

		if(oldRegId !== data.registrationId) {
			// Save new registration ID
			localStorage.setItem('so_diego',t_device);
			localStorage.setItem('token_diego', data.registrationId);
			// Post registrationId to your app server as the value has changed
		}

		//mandamos a llamar un metodo de registro para poder guardar el registro de nuestro app.
		registrarTelefonofirebase();
		//terminamos de realizar el jquery para poder guardar la informacion del telefono.
	});

	push.on('error', function(e) {
		console.log("push error = " + e.message);
	});

	push.on('notification', function(data) {
		console.log('notification event');
		navigator.notification.alert(
			data.message,         // message
			null,                 // callback
			data.title,           // title
			'Ok'                  // buttonName
			);
	});
}


function registrarTelefonofirebase()
{         
	//ENVIAMOS DATOS A SERVIDIOR PARA GUARDARLO EN UNA BASE DE DATOS

	//Obtenemos el usuario y la contraseña desde el formulario
	var userToken = localStorage.getItem("token_diego");
	var so = localStorage.getItem("so_diego");
	var id = localStorage.getItem("id_user");
	var alias = 'usuario';
	
	//Pagina a la que enviaremos los datos
	var pagina = "registrarphone.php";

	//Almacenamos los datos en una variable para poder pasar los parametros vía ajax al script en PHP
	var data = "userToken="+userToken+"&idusuario="+id+"&alias="+alias+"&so="+so+"&accion=1";

	console.log(data);

	$.ajax({
		type: 'POST',
		dataType: 'json',
		url: d_json+pagina,
		data: data,
		crossDomain: true,
		cache: false,
		success: function(datos){
			console.log(datos);
		},error: function(XMLHttpRequest, textStatus, errorThrown){ 
			var error;
			if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
			if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
			alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
		}
	});  
}


/*=======================================================================================================
*   			TERMINA FUNCIONES PARA EL REGISTO DEL TOKEN PARA NOTIFICACIONES PUSH					*
*=======================================================================================================*/


/*=========================================== FUNCIONES GENERALES DE LA APP ==========================================*/



//Funcion para eliminar una variable de local storage
function eliminar_storage(nombre)
{
	localStorage.removeItem(nombre);
}

//Funcion que sirve para lanzar una alerta
function alerta(mensaje,titulo)
{
	app.dialog.alert(mensaje,titulo);
}

//Funcion que sirve para realizar la validación del login
function validar_login()
{
	console.log("Ingreso a validar login");

	//app.router.navigate("/homepage/");
	//localStorage.setItem("id_user",1);

	//Obtenemos el usuario y la contraseña desde el formulario
	var usuario = $('#v_usuario').val();
	var password = $('#v_clave').val();
	var codigoser=$('#v_codigo').val();

	var mantenersession=0;

	if($('#mantenersession').is(':checked') ) {
   
		mantenersession=1;
	}
//Pagina a la que enviaremos los datos
	var pagina = "loginadministrador2.php";
	var tokenfirebase=localStorage.getItem('tokenfirebase');
	var sistema=localStorage.getItem('SO');
	var uuid=localStorage.getItem("UUID");

	//Almacenamos los datos en una variable para poder pasar los parametros vía ajax al script en PHP
	var data = "usuario="+usuario+"&contrasena="+password+"&codservicio="+codigoser+"&tokenfirebase="+tokenfirebase+"&sistema="+sistema+"&uuid="+uuid;

	if (usuario!='' && password!='') {
		if (!urlphp2) {
			onDeviceReady().done(validar_login).fail(function() {
				alerta('No se pudo conectar con el servidor. Intenta nuevamente.', '');
			});
			return;
		}
		$.ajax({
			type: 'POST',
			dataType: 'json',
			url: urlphp2+pagina,
			data: data,
			crossDomain: true,
			cache: false,
			success: function(datos){

				var resultado=datos.respuesta;

				if(resultado.respuesta==1)
								{

									codigoserv=codigoser+'/';
									var usuario=resultado.usuario;
									localStorage.setItem("codigoserv",codigoser);

									//Si todos los datos estan bien
									//Guardamos el id en una variable local

									localStorage.setItem("id_useradmin", usuario.idusuarios);
									localStorage.setItem("nombre", usuario.nombre);
									localStorage.setItem("paterno", usuario.paterno);
									localStorage.setItem("materno",usuario.materno);
									localStorage.setItem("tipousuario",usuario.tipo);

									
									localStorage.setItem("foto", '');
									localStorage.setItem("session",mantenersession);

									localStorage.setItem('pregunta',1);
							
									console.log("El ID del usuario es:" + localStorage.getItem("id_useradmin"));
									
									//Enviamos al user al index de la app
									//
									

										app.router.navigate("/inicio/");
	
										//obtener_token();

									}else
									{

									//Si los datos estan mal lanzamos una alerta que estan los datos incorrectos
									alerta("Datos incorrectos","");
									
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

		alerta('Ingresa tus datos de acceso','');


	}
}



//Funcion que sirve para cerrar la sesion
function salir_app()
{
	app.dialog.confirm('','¿Seguro que desea salir de la aplicación?' , function () {

	var id = localStorage.getItem("id_useradmin");
    var uuid=localStorage.getItem("UUID");

   	var pagina = "cerrarsessionadministrador.php";
   	var codigoser=localStorage.getItem("codigoserv");


	//Almacenamos los datos en una variable para poder pasar los parametros vía ajax al script en PHP
	var data = "uuid="+uuid+"&idusuario="+id+"&accion=0"+"&codigoserv="+codigoser;

    //eliminamos el registro de la tabla de push
    
       $.ajax({
   		type: 'POST',
		dataType: 'json',
		url: urlphp2+pagina,
		data: data,
		success: function(datos){
			localStorage.removeItem("id_useradmin");
			localStorage.setItem('pregunta',0);
			localStorage.setItem('session',0);
			localStorage.removeItem("session");
			localStorage.removeItem("idopcionespedido");
			localStorage.removeItem("iddireccion");
			localStorage.removeItem('pregunta');
			app.router.navigate("/");
             clearInterval(intervalo5);
             clearInterval(intervalo4);
				 clearInterval(intervalo);
				 clearInterval(intervalo2);
				 clearInterval(intervalo6);
				
		},error: function(XMLHttpRequest, textStatus, errorThrown){ 
			var error;
			if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
			if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
			alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
		}
	});  


    
    
 });
}
