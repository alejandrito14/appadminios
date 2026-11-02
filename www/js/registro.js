var watchID2 = "";
function Registrar() {

	$("#lblnombre").html("");
	$("#lblapellidop").html("");
	$("#lblapellidom").html("");
	$("#lbltelefono").html("");
	$("#lblemail").html("");
	$("#lblcontra1").html("");
	$("#lblnivel").html("");
	$("#lblposicion").html("");
	$("#lblfecha").html("");
	$("#lblcontra2").html("");
	$("#lblsexo").html("");
	$("#lblcodigopostal").html("");
	$("#lblpais").html("");
	$("#lblestado").html("");
	$("#lblmunicipio").html("");
	$("#lbldireccion").html("");
	$("#lblcolonia").html("");
	$("#lbledad").html("");
	$("#lblcelular").html("");
	
	var v_nombre=$("#v_nombre").val();
	var v_paterno=$("#v_paterno").val();
	var v_materno=$("#v_materno").val();
	var v_sexo=$("#v_sexo").val();
	var v_fecha=$("#v_fecha").val();
	var v_telefono=$("#v_telefono").val();
	var v_email=$("#v_email").val();
	var v_contra1=$("#v_contra1").val();
	var v_contra2=$("#v_contra2").val();
	var v_nivel=$("#v_nivel").val();
	var v_posicion=$("#v_posicion").val();
	var v_curp=$("#v_curp").val();

	var v_codigopostal=$("#v_codigopostal").val();
	var v_pais=$("#v_pais").val();
	var v_estado=$("#v_estado").val();
	var v_municipio=$("#v_municipio").val();
	var v_direccion=$("#v_direccion").val();
	var v_colonia=$("#v_colonia").val();
	var v_referencia=$("#v_referencia").val();
	var v_edad=$("#v_edad").val();
	var v_celular=$("#v_celular").val();

	var rutaine=localStorage.getItem('rutaine');

	var datos="v_nombre="+v_nombre+"&v_paterno="+v_paterno+"&v_materno="+v_materno+"&v_sexo="+v_sexo+"&v_fecha="+v_fecha+"&v_telefono="+v_telefono+"&v_email="+v_email+"&v_contra1="+v_contra1+"&v_nivel="+v_nivel+"&v_posicion="+v_posicion+"&v_curp="+v_curp+"&v_codigopostal="+v_codigopostal+"&v_pais="+v_pais+"&v_estado="+v_estado+"&v_municipio="+v_municipio+"&v_direccion="+v_direccion+"&v_referencia="+v_referencia+"&v_colonia="+v_colonia+"&v_edad="+v_edad+"&v_celular="+v_celular+"&rutaine="+rutaine;
	var pagina = "registrocliente.php";

	var msj="";
	var bandera=1;
	if (v_nombre=='') {
		usuario1='Campo requerido';
		bandera=0;
	}


	if (v_paterno=='') {
		apellidop1='Campo requerido';
		bandera=0;
	}

	if (v_materno=='') {
		apellidom1='Campo requerido';
		bandera=0;
	}



	/*if (v_telefono=='') {
		telefono1='Campo requerido';
		bandera=0;
	}*/
	if (v_email=='') {
		email1='Campo requerido';
		bandera=0;
	}

	if (v_contra1=='') {
		contra1='Campo requerido';
		bandera=0;
	}

	if (v_contra2=='') {
		contra1='Campo requerido';
		bandera=0;
	}

	if (v_nivel==0) {
		contra1='Campo requerido';
		bandera=0;
	}

	if (v_posicion==0) {
		nivel1='Campo requerido';
		bandera=0;
	}

	if (v_fecha=='') {
		fecha1='Campo requerido';
		bandera=0;
	}

	if (v_contra1!=v_contra2) {
		bandera=0;
			coincidePassword('v_contra1','v_contra2');
	}

	if (v_sexo==0) {
		sexo1='Campo requerido';
		bandera=0;
	}


		if (v_codigopostal=='') {
				v_codigopostal1='Campo requerido';
				bandera=0;

			}

			if (v_pais==0) {
				v_pais1='Campo requerido';
				bandera=0;

			}
			if (v_estado==0) {
				v_estado1='Campo requerido';
				bandera=0;

			}

			if (v_municipio==0) {
				v_municipio1='Campo requerido';
				bandera=0;

			}

			if (v_direccion=='') {
				v_direccion1='Campo requerido';
				bandera=0;

			}


			if (v_colonia=='') {
				v_colonia1='Campo requerido';
				bandera=0;

			}
			

			if (v_edad=='') {
				v_edad1='Campo requerido';
				bandera=0;

			}

			if (v_celular=='') {
				v_celular1='Campo requerido';
				bandera=0;

			}
	


	if (bandera==1) {

		$.ajax({
			type: 'POST',
			dataType: 'json',
			url: urlphp+pagina,
			data: datos,
			crossDomain: true,
			cache: false,
			beforeSend: function() {
        // setting a timeout
        app.preloader.show();

    },
    success: function(datos){
    	app.preloader.hide();

    	console.log(datos);

    	var respuesta=datos.respuesta;

    	if(respuesta.existe == 1)
    	{

    		localStorage.setItem("id_user", respuesta.idusuario);
    		localStorage.setItem("nombre", respuesta.nombre);
    		localStorage.setItem("paterno",respuesta.paterno);
    		localStorage.setItem("materno", respuesta.materno);
    		localStorage.setItem("foto", '');
    		if (localStorage.getItem('carrito')) {

    			  localStorage.removeItem('carrito');

    		}

    		app.router.navigate("/inicio/");
										//obtener_token();
									}else
									{

									//Si los datos estan mal lanzamos una alerta que estan los datos incorrectos
									alerta("El suario ya se encuentra registrado","");
									
								}
								
							},error: function(XMLHttpRequest, textStatus, errorThrown){ 
								app.preloader.hide();

								alert('Error de conexión');
								var error;
				  				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				  				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
							}
						});

	}else{



		

		if (v_nombre=='') {
			nombre1='Campo requerido';
			$("#lblnombre").html(nombre1);

			bandera=0;
		}

		if (v_paterno=='') {
			apellidop1='Campo requerido';
			$("#lblapellidop").html(apellidop1);

			bandera=0;
		}

		if (v_materno=='') {
			apellidom1='Campo requerido';
			$("#lblapellidom").html(apellidom1);

			bandera=0;
		}

		/*if (v_telefono==""){
			telefono='Campo requerido';
			$("#lbltelefono").html(telefono);
			bandera=0;
		}*/



		if (v_email=='') {
			email1='Campo requerido';
			bandera=0;
			$("#lblemail").html(email1);

		}

		if (v_contra1=='') {
			contra1='Campo requerido';
			bandera=0;
			$("#lblcontra1").html(contra1);

		}
		if (v_contra2=='') {
			contra2='Campo requerido';
			bandera=0;
			$("#lblcontra2").html(contra2);

		}

		if (v_nivel==0) {
			nivel1='Campo requerido';
			bandera=0;
			$("#lblnivel").html(nivel1);

		}

		if (v_posicion==0) {
			posicion1='Campo requerido';
			bandera=0;
			$("#lblposicion").html(posicion1);

		}
		if (v_fecha=='') {
			fecha1='Campo requerido';
			bandera=0;
			$("#lblfecha").html(fecha1);

		}

		if (v_sexo==0) {
			sexo1='Campo requerido';
			bandera=0;
			$("#lblsexo").html(sexo1);

		}

		if (v_contra1!=v_contra2) {
			bandera=0;

			coincidePassword('v_contra1','v_contra2');
		}


		if (v_codigopostal=='') {
				v_codigopostal1='Campo requerido';
				bandera=0;
			$("#lblcodigopostal").html(v_codigopostal1);

			}

			if (v_pais==0) {
				v_pais1='Campo requerido';
				bandera=0;
			$("#lblpais").html(v_pais1);

			}
			if (v_estado==0) {
				v_estado1='Campo requerido';
				bandera=0;
			$("#lblestado").html(v_estado1);

			}

			if (v_municipio==0) {
				v_municipio1='Campo requerido';
				bandera=0;
				$("#lblmunicipio").html(v_municipio1);

			}

			if (v_direccion=='') {
				v_direccion1='Campo requerido';
				bandera=0;

				$("#lbldireccion").html(v_direccion1);

			}


			if (v_colonia=='') {
				v_colonia1='Campo requerido';
				bandera=0;
				$("#lblcolonia").html(v_colonia1);

			}
			

			if (v_edad=='') {
				v_edad1='Campo requerido';
				bandera=0;
				$("#lbledad").html(v_edad1);

			}

			if (v_celular=='') {

				v_celular1='Campo requerido';
				bandera=0;
				$("#lblcelular").html(v_celular1);

			}

			if (bandera==0) {

				alerta('','Aún te falta por llenar algunos campos');
			}


	}
	
}

function ObtenerNiveles() {
	var pagina = "ObtenerNiveles.php";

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
				html+=`<option value="0">SELECCIONAR NIVEL</option>`;


				for (var i = 0; i < respuesta.length; i++) {

						//armar nivel
						html+=`<option value="`+respuesta[i].idnivel+`">`+respuesta[i].nivel+`</option>`;

					}
				}else{
					html+=`<option value="0">NO SE ENCUENTRAN NIVELES</option>`;



				}

				$("#v_nivel").html(html);

			},error: function(XMLHttpRequest, textStatus, errorThrown){ 
				var error;
				  				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				  				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
							}
						});
}
function ObtenerPosiciones() {
	
	var pagina = "ObtenerPosiciones.php";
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
				html+=`<option value="0">SELECCIONAR POSICIÓN</option>`;


				for (var i = 0; i < respuesta.length; i++) {

						//armar nivel
						html+=`<option value="`+respuesta[i].idposicion+`">`+respuesta[i].nombre+`</option>`;

					}
				}else{
					html+=`<option value="0">NO SE ENCUENTRAN POSICIONES</option>`;



				}

				$("#v_posicion").html(html);

			},error: function(XMLHttpRequest, textStatus, errorThrown){ 
				var error;
				  				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				  				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
							}
						});
}

function phoneFormatter(element) { 



	$('#'+element).attr({ placeholder : '(___) ___-____' }); 

	$('#'+element).on('input', function() { 

		var number = $(this).val().replace(/[^\d]/g, '') 

		if (number.length == 7) { 

			number = number.replace(/(\d{3})(\d{4})/, "$1-$2"); 

		} else if (number.length == 10) { 

			number = number.replace(/(\d{3})(\d{3})(\d{4})/, "($1) $2-$3"); 



		} 

		$(this).val(number) 

		$('#'+element).attr({ maxLength:10}); 



	}); 

} 


function ObtenerPais(idpais) {
	
	var pagina = "obtenerpais.php";
	$.ajax({
		type: 'GET',
		url: urlphp+pagina,
	
		success: function(datos){

			var respuesta=datos.respuesta;

			console.log(respuesta.length);
			var html="";
			if (respuesta.length>0) {
				html+=`<option value="0">Seleccionar país</option>`;


				for (var i = 0; i < respuesta.length; i++) {

						//armar nivel
						html+=`<option  value="`+respuesta[i].idpais+`">`+respuesta[i].pais+`</option>`;

					}
				}else{
					html+=`<option value="0">No se encuentran país</option>`;



				}

				$("#v_pais").html(html);

				if (idpais>0) {
				$("#v_pais").val(idpais);

				}
			},error: function(XMLHttpRequest, textStatus, errorThrown){ 
				var error;
				  				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				  				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+pagina+" "+ error,"ERROR");
							}
						});
}


function ObtenerEstado(idestado,idpais) {
	
	var pagina = "obtenerestados.php";
	var datos="idpais="+idpais;
	$.ajax({
		type: 'POST',
		url: urlphp+pagina,
		data:datos,
		dataType:'json',
		success: function(datos){

			var respuesta=datos.respuesta;

			console.log(respuesta.length);
			var html="";
			if (respuesta.length>0) {
				html+=`<option value="0">Seleccionar estado</option>`;


				for (var i = 0; i < respuesta.length; i++) {

						//armar nivel
						html+=`<option value="`+respuesta[i].id+`">`+respuesta[i].nombre+`</option>`;

					}
				}else{
					html+=`<option value="0">No se encuentran estados</option>`;



				}



				$("#v_estado").html(html);

				if (idestado>0) {
					$("#v_estado").val(idestado);
				}

			},error: function(XMLHttpRequest, textStatus, errorThrown){ 
				var error;
				  				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				  				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+pagina+" "+ error,"ERROR");
							}
						});
}

function ObtenerMunicipios(idmunicipio,idestado) {
	
	var pagina = "obtenermunicipios.php";
	var datos="idestado="+idestado;
	$.ajax({
		type: 'POST',
		url: urlphp+pagina,
		data:datos,
		dataType:'json',
		success: function(datos){

			var respuesta=datos.respuesta;

			console.log(respuesta.length);
			var html="";
			if (respuesta.length>0) {
				html+=`<option value="0">Seleccionar municipio</option>`;


				for (var i = 0; i < respuesta.length; i++) {

						//armar nivel
						html+=`<option value="`+respuesta[i].id+`">`+respuesta[i].nombre+`</option>`;

					}
				}else{
					html+=`<option value="0">No se encuentran municipios</option>`;


				}

				$("#v_municipio").html(html);

				if (idmunicipio>0) {

					$("#v_municipio").val(idmunicipio);
				}

			},error: function(XMLHttpRequest, textStatus, errorThrown){ 
				var error;
				  				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				  				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+pagina+" "+ error,"ERROR");
							}
						});
}


function ValidarEdad() {
	var edad=$("#v_edad").val();

	if (parseFloat(edad)>17) {

		//$("#btnregistro").attr('onclick',"AgregarConImagen()");

	}else{

		//$("#btnregistro").attr('onclick',"Registrar()");

	}
}

function AgregarConImagen() {

	AbrirModalFotoIne();
}

function AbrirModalFotoIne() {

		var id_user=0;


		

			app.dialog.create({
				title: '',
				text: '',
				buttons: [
				{
					text: 'Tomar Foto',
				},
				{
					text: 'Subir Foto',
				},
				{
					text: 'Cancelar',
					color:'#ff3b30',

				},

				],

				onClick: function (dialog, index) {
					if(index === 0){
                //Button 1 clicked
                TomarFotoIne(id_user)
              //  app.dialog.alert("Tomar foto");
          }
          else if(index === 1){
                //Button 2 clicked
                getPhotoIne(pictureSource.PHOTOLIBRARY);
                // app.dialog.alert("foto GALERIA");

            }
            else if(index === 2){
                //Button 3 clicked

            }
        },
        verticalButtons: true,
    }).open();

		
	}


	function ValidarRegistro() {
		
			$("#lblnombre").html("");
			$("#lblapellidop").html("");
			$("#lblapellidom").html("");
			$("#lbltelefono").html("");
			$("#lblemail").html("");
			$("#lblcontra1").html("");
			$("#lblnivel").html("");
			$("#lblposicion").html("");
			$("#lblfecha").html("");
			$("#lblcontra2").html("");
			$("#lblsexo").html("");
			var v_nombre=$("#v_nombre").val();
			var v_paterno=$("#v_paterno").val();
			var v_materno=$("#v_materno").val();
			var v_sexo=$("#v_sexo").val();
			var v_fecha=$("#v_fecha").val();
			var v_telefono=$("#v_telefono").val();
			var v_email=$("#v_email").val();
			var v_contra1=$("#v_contra1").val();
			var v_contra2=$("#v_contra2").val();
			var v_nivel=$("#v_nivel").val();
			var v_posicion=$("#v_posicion").val();
			var v_curp=$("#v_curp").val();

			var v_codigopostal=$("#v_codigopostal").val();
			var v_pais=$("#v_pais").val();
			var v_estado=$("#v_estado").val();
			var v_municipio=$("#v_municipio").val();
			var v_direccion=$("#v_direccion").val();
			var v_colonia=$("#v_colonia").val();
			var v_referencia=$("#v_referencia").val();
			var v_edad=$("#v_edad").val();
			var v_celular=$("#v_celular").val();


			var datos="v_nombre="+v_nombre+"&v_paterno="+v_paterno+"&v_materno="+v_materno+"&v_sexo="+v_sexo+"&v_fecha="+v_fecha+"&v_telefono="+v_telefono+"&v_email="+v_email+"&v_contra1="+v_contra1+"&v_nivel="+v_nivel+"&v_posicion="+v_posicion+"&v_curp="+v_curp+"&v_codigopostal="+v_codigopostal+"&v_pais="+v_pais+"&v_estado="+v_estado+"&v_municipio="+v_municipio+"&v_direccion="+v_direccion+"&v_referencia="+v_referencia+"&v_colonia="+v_colonia+"&v_edad="+v_edad+"&v_celular="+v_celular;
			var pagina = "registrocliente.php";

			var msj="";
			var bandera=1;
			if (v_nombre=='') {
				usuario1='Campo requerido';
				bandera=0;
			}


			if (v_paterno=='') {
				apellidop1='Campo requerido';
				bandera=0;
			}

			if (v_materno=='') {
				apellidom1='Campo requerido';
				bandera=0;
			}



			if (v_telefono=='') {
				telefono1='Campo requerido';
				bandera=0;
			}
			if (v_email=='') {
				email1='Campo requerido';
				bandera=0;
			}

			if (v_contra1=='') {
				contra1='Campo requerido';
				bandera=0;
			}

			if (v_contra2=='') {
				contra1='Campo requerido';
				bandera=0;
			}

			if (v_nivel==0) {
				contra1='Campo requerido';
				bandera=0;
			}

			if (v_posicion==0) {
				nivel1='Campo requerido';
				bandera=0;
			}

			if (v_fecha=='') {
				fecha1='Campo requerido';
				bandera=0;
			}

			if (v_contra1!=v_contra2) {
				bandera=0;
					coincidePassword('v_contra1','v_contra2');
			}

			if (v_sexo==0) {
				sexo1='Campo requerido';
				bandera=0;
			}


			if (v_codigopostal) {
				v_codigopostal1='Campo requerido';
				bandera=0;

			}

			if (v_pais) {
				v_pais1='Campo requerido';
				bandera=0;

			}
			if (v_estado) {
				v_estado1='Campo requerido';
				bandera=0;

			}

			if (v_municipio) {
				v_municipio1='Campo requerido';
				bandera=0;

			}

			if (v_direccion) {
				v_direccion1='Campo requerido';
				bandera=0;

			}


			if (v_colonia) {
				v_colonia1='Campo requerido';
				bandera=0;

			}
			

			if (v_edad) {
				v_edad1='Campo requerido';
				bandera=0;

			}

			if (v_celular) {
				v_celular1='Campo requerido';
				bandera=0;

			}



			if (bandera==1) {
				return 1;
			}else{


		if (v_nombre=='') {
			nombre1='Campo requerido';
			$("#lblnombre").html(nombre1);

			bandera=0;
		}

		if (v_paterno=='') {
			apellidop1='Campo requerido';
			$("#lblapellidop").html(apellidop1);

			bandera=0;
		}

		if (v_materno=='') {
			apellidom1='Campo requerido';
			$("#lblapellidom").html(apellidom1);

			bandera=0;
		}

		if (v_telefono==""){
			telefono='Campo requerido';
			$("#lbltelefono").html(telefono);
			bandera=0;
		}



		if (v_email=='') {
			email1='Campo requerido';
			bandera=0;
			$("#lblemail").html(email1);

		}

		if (v_contra1=='') {
			contra1='Campo requerido';
			bandera=0;
			$("#lblcontra1").html(contra1);

		}
		if (v_contra2=='') {
			contra2='Campo requerido';
			bandera=0;
			$("#lblcontra2").html(contra2);

		}

		if (v_nivel==0) {
			nivel1='Campo requerido';
			bandera=0;
			$("#lblnivel").html(nivel1);

		}

		if (v_posicion==0) {
			posicion1='Campo requerido';
			bandera=0;
			$("#lblposicion").html(posicion1);

		}
		if (v_fecha=='') {
			fecha1='Campo requerido';
			bandera=0;
			$("#lblfecha").html(fecha1);

		}

		if (v_sexo==0) {
			sexo1='Campo requerido';
			bandera=0;
			$("#lblsexo").html(sexo1);

		}

		if (v_contra1!=v_contra2) {
			bandera=0;

			coincidePassword('v_contra1','v_contra2');
		}

			return 0;
			}
	}


	//Funcion para abrir la camara del phone
	function TomarFotoIne(iduser) {
		var srcType = Camera.PictureSourceType.CAMERA;
		var options = setOptions(srcType);
		navigator.camera.getPicture(onSuccessIne,onError,options);
	}

	//El valor devuleto al tomar la foto lo envia a esta funcion 
	function onSuccessIne(RutaImagen) {
		//app.popup.close('.popup-opciones-subir-fotos');
		//document.getElementById("miimagen").src = RutaImagen;
		fichero=RutaImagen;
		
		var iduser = 0;
		
		//alert(v_idcamiones_gasolina);
		//app.dialog.alert("El ID DE CAMIONES GASOLINA ES: "+v_idcamiones_gasolina);
		
		
		guardar_foto_ine(iduser);
	}



	function guardar_foto_ine(iduser) {

		//app.preloader.show()
	        app.dialog.preloader('Cargando...');




	var pagina = "subirine1.php";


		var options = new FileUploadOptions();
		options.fileKey = "file";
		options.fileName = fichero.substr(fichero.lastIndexOf('/') + 1);
		options.mimeType = "image/jpeg";
		options.chunkedMode = false;
		

		//Agregamos parametros
		var params = new Object();
	
		
		options.params = params;

		
		
		var ft = new FileTransfer();

		//ft.upload(fichero, "http://192.168.1.69/svnonline/iasistencia/registroasistencia/php/asistencia_fotos_g_actividad.php", respuesta, fail, options);
		
		
		//ft.upload(fichero, urlphp+"asistencia_fotos_g_actividad.php", respuesta, fail, options);
		
		ft.upload(fichero, urlphp+pagina, respuestafotoine, fail, options);

		
	}


	function respuestafotoine(r)
	{
		var resp = r.response;
		var obj = JSON.parse(resp);
		var result = obj[0]['respuesta'];
		var ruta = obj[0]['ruta'];

		//app.preloader.hide();
		app.dialog.close();
		if(result == 1){
			$(".check-list").css('display','block');
			localStorage.setItem('rutaine',ruta);
			alerta('','Imágen importada exitosamente');

			var rutaimagen=urlphp+'upload/ine/'+ruta;
			$("#aparecerimagenine").css('display','block');
			$("#imagenine").attr('src',rutaimagen);
    	   $("#aparecerimagenine").attr('onclick','VisualizarImagen(\''+rutaimagen+'\')');

		}else{
			//Hubo un error
			alerta(result,"ERROR");
		$(".check-list").css('display','none');
		   $("#aparecerimagenine").css('display','none');

		}	
	}


function onPhotoDataSuccessIne(imageData) {

	var pagina = "subirine2.php";

		var datos= 'imagen='+imageData;


		var pagina = urlphp+pagina;
	    app.dialog.preloader('Cargando...');

		$.ajax({
			url: pagina,
			type: 'post',
			dataType: 'json',
			data:datos,
			async:false,
			beforeSend: function() {
        // setting a timeout

    },

    success: function(data) {



	    app.dialog.close();

		alerta('','Imágen importada exitosamente');
    	

    	localStorage.setItem('rutaine',data.ruta);
			$(".check-list").css('display','block');

    	   var rutaimagen=urlphp+'upload/ine/'+data.ruta;
		   $("#aparecerimagenine").css('display','block');
		   $("#imagenine").attr('src',rutaimagen);
    	   $("#aparecerimagenine").attr('onclick','VisualizarImagen(\''+rutaimagen+'\')');


      },error: function(XMLHttpRequest, textStatus, errorThrown){ 
                  	    var error;
                        if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
                        if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
                                                 //alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
                         app.dialog.alert('Error leyendo fichero jsonP '+error,'Error');
                     $(".check-list").css('display','none');
                     		   $("#aparecerimagenine").css('display','none');

                    }
                                       

  }); 

	}

 //
 function getPhotoIne(source) {

      // Retrieve image file location from specified source
      navigator.camera.getPicture(onPhotoDataSuccessIne, onError, { quality: 50,
      	destinationType: destinationType.DATA_URL,
      	sourceType: source });


        //  navigator.camera.getPicture(onSuccess,onError,options);

    }

//Funcion para reportar error al usar la camara del phone
	function onError(err)
	{ 
		console.log(err); 
	}

	function resp(r){
		alerta("RESPUESTA : "+r.response);
	}

	function fail(error)
	{
		//app.preloader.hide();
		alerta("Ocurrio un error durante la ejecuccion: "+error.code);
	}





	 var geo_options2 = {
	  enableHighAccuracy: true,
	  maximumAge        : 30000,
	  timeout           : 27000
	};

    function IniciarSeguimientoGeo2()
     {   	//si se requiere un cierto tiempo agregar un timeout a la funcion whatchposition
	    
	    watchID2 = navigator.geolocation.watchPosition(ObtenerPosicionGeo2, ErrorGeoSeguimiento2,geo_options2);
	 
	     
	 }

 function ObtenerPosicionGeo2(position) {
        var coordenada = 'Latitude: '  + position.coords.latitude      + '<br />' +
                        'Longitude: ' + position.coords.longitude     + '<br />' ;
		
         var lonylat = position.coords.latitude+','+position.coords.longitude;
		localStorage.setItem("lonylat", lonylat);    //Longitud y latitud.   
		direccion2(position.coords.longitude,position.coords.latitude);
		
    }

 function ErrorGeoSeguimiento2(error) {
				var error = 'code: '    + error.code    + '\n' +
							'message: ' + error.message + '\n';
					alert(error);
			}


  function TerminarSeguimientoGeo2()
    {
		    navigator.geolocation.clearWatch(watchID2);
	}




	function direccion2(long,latitude){
		TerminarSeguimientoGeo2();
		var content = document.getElementById("geolocation-test");
		//var url="https://maps.googleapis.com/maps/api/geocode/json?latlng="+latitude+","+long+"&key=AIzaSyBI-XaZRFtjHqMRdnUJnRtnkB6yxTVUfTo";
		var url="https://maps.googleapis.com/maps/api/geocode/json?latlng="+latitude+","+long+"&key=AIzaSyAHf-riigQZYI7pFVWJxspXp8X2TAA_kyI";

	        app.preloader.show();

	$.ajax({
			type: 'GET',
			dataType: 'json',
			url: url,
			crossDomain: true,
			cache: false,
			beforeSend: function() {
	        // setting a timeout

    },
    success: function(datos){
    	

    	//alert(JSON.stringify(datos));


    		var jsondatos=JSON.stringify(datos);

    		var estatus=JSON.stringify(datos,['status']);
    		var estado=JSON.parse(estatus);

    	
    		if (estado.status=="OK") {	

    			  Pintardatos2(datos);

    		}else{


    			alerta('','No se ha podido geolocalizar su ubicación');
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

	function Pintardatos2(jsondatos) {

		var addres=jsondatos.results;

		var direccion=JSON.stringify(addres,['formatted_address']);
		var objetodireccion=JSON.parse(direccion);	

		var format=JSON.stringify(objetodireccion[0]);

		var json=JSON.parse(format);

		var dividir=json.formatted_address;
		var codigo = dividir.split(',');

		var code=codigo[2].substring(0,6);
		
		$(".codigopostalclase").val(code);

		Buscarcodigo();
		app.preloader.hide();

		
	}



