function ObtenerdatosPerfilActualizar() {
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

    	var respuesta=datos.respuesta[0];

    	$("#v_nombre").val(respuesta.nombre);
    	$("#v_paterno").val(respuesta.paterno);
    	$("#v_materno").val(respuesta.materno);	
    	$("#v_sexo").val(respuesta.sexo);
    	$("#v_fecha").val(respuesta.f_nacimiento);
    	$("#v_telefono").val(respuesta.telefono);
    	$("#v_nivel").val(respuesta.nivel);
    	$("#v_email").val(respuesta.usuario);
    	$("#v_celular").val(respuesta.celular);
    	$("#v_edad").val(respuesta.celular);
    	$("#v_codigopostal").val(respuesta.codigopostal);
    	$("#v_direccion").val(respuesta.direccion);
    	$("#v_edad").val(respuesta.edad);
    	$("#v_colonia").val(respuesta.colonia);
    	$("#v_referencia").val(respuesta.referencia);
    	ObtenerPais(respuesta.pais);
 		ObtenerEstado(respuesta.estado,respuesta.pais);
		ObtenerMunicipios(respuesta.municipio,respuesta.estado);


		$("#v_pais").attr('disabled',true);
		$("#v_estado").attr('disabled',true);
		$("#v_municipio").attr('disabled',true);
		var html=``;
		if (respuesta.ine!=0 && respuesta!='') {
			$(".btnine").css('display','none');
			var rutaimagen=urlphp+'upload/ine/'+respuesta.ine;
			
				html+=`<div id="fotoine">
                   <div class="badge3" onclick="EliminarImagenIne(`+iduser+`)">x</div>

			<div class="block row">

              <div  onclick="VisualizarImagen(\'`+rutaimagen+`\')" style="background-color:#dfdfdf;border-radius:10px;padding-top: .5px;padding-bottom: .5px;" id="aparecerimagen">
              <div class="block">
                  <div class="row no-gap" style="text-align: center;"> 
                   <img src="`+rutaimagen+`" id="imagencomprobante" width="60">
                  </div>
                </div>


		        </div>

		      </div>
		      <div>

			`;

			  localStorage.setItem("rutaine", respuesta.ine);


		}else
		{
			$(".btnine").css('display','block');
			localStorage.setItem("rutaine",'');

		}

		$("#imgine").html(html);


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


function GuardarPerfil() {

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

	var iduser=localStorage.getItem('id_user');
	var rutaine=localStorage.getItem('rutaine');

	//var datos="iduser="+iduser+"&v_nombre="+v_nombre+"&v_paterno="+v_paterno+"&v_materno="+v_materno+"&v_sexo="+v_sexo+"&v_telefono="+v_telefono+"&v_email="+v_email;
	
	var datos="iduser="+iduser+"&v_nombre="+v_nombre+"&v_paterno="+v_paterno+"&v_materno="+v_materno+"&v_sexo="+v_sexo+"&v_fecha="+v_fecha+"&v_telefono="+v_telefono+"&v_email="+v_email+"&v_contra1="+v_contra1+"&v_nivel="+v_nivel+"&v_posicion="+v_posicion+"&v_curp="+v_curp+"&v_codigopostal="+v_codigopostal+"&v_pais="+v_pais+"&v_estado="+v_estado+"&v_municipio="+v_municipio+"&v_direccion="+v_direccion+"&v_referencia="+v_referencia+"&v_colonia="+v_colonia+"&v_edad="+v_edad+"&v_celular="+v_celular+"&rutaine="+rutaine;

	var pagina = "actualizarcliente.php";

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


    	var respuesta=datos.respuesta;

    	if(respuesta.respuesta == 1)
    	{

    		localStorage.setItem("id_user", respuesta.idusuario);
    		localStorage.setItem("nombre", respuesta.nombre);
    		localStorage.setItem("paterno",respuesta.paterno);
    		localStorage.setItem("materno", respuesta.materno);

    		app.router.navigate("/miperfil/");
    		alerta('Se actualizó los datos de perfil correctamente','');
										//obtener_token();
			}


			if (respuesta.respuesta == 2) {

    		alerta('No se actualizarón los datos ,el correo ya se encuentra registrado','');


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

				alerta('','Campos obligatorios vacíos');
			}



	}
}

function EliminarImagenIne(iduser) {
	var iduser=localStorage.getItem('id_user');


	app.dialog.confirm('','¿Desea eliminar imagen de ine?' , function () {

	var datos="iduser="+iduser;
		var pagina = "EliminarImagenIne.php";

		$.ajax({
		type: 'POST',
		dataType: 'json',
		url: urlphp+pagina,
		data:datos,
		async:false,
		success: function(datos){
				

			console.log(datos);

			if (datos.respuesta==1) {
				$(".btnine").css('display','block');
				$("#fotoine").css('display','none');	
			}
		


			},error: function(XMLHttpRequest, textStatus, errorThrown){ 
				var error;
					if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
					if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
									//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
									console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
			}

		});

	});
}