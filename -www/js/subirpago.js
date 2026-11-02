
	//Funcion para abrir la camara del phone
	function TomarFotopago(iduser) {
		var srcType = Camera.PictureSourceType.CAMERA;
		var options = setOptions(srcType);
		navigator.camera.getPicture(onSuccessPago,onError,options);
	}

	//El valor devuleto al tomar la foto lo envia a esta funcion 
	function onSuccessPago(RutaImagen) {
		//app.popup.close('.popup-opciones-subir-fotos');
		//document.getElementById("miimagen").src = RutaImagen;
		fichero=RutaImagen;
		
		var iduser = localStorage.getItem("id_user");
		
		//alert(v_idcamiones_gasolina);
		//app.dialog.alert("El ID DE CAMIONES GASOLINA ES: "+v_idcamiones_gasolina);
		
		
		guardar_foto_pago(iduser);
	}



	function guardar_foto_pago(iduser) {

		//app.preloader.show()
	        app.dialog.preloader('Cargando...');

		var idpago=$("#v_torneos").val();
		var cantidad=$("#v_cantidad").val();

		var options = new FileUploadOptions();
		options.fileKey = "file";
		options.fileName = fichero.substr(fichero.lastIndexOf('/') + 1);
		options.mimeType = "image/jpeg";
		options.chunkedMode = false;
		

		//Agregamos parametros
		var params = new Object();
		params.iduser = iduser;
		params.idpago = idpago;
		params.cantidad=cantidad;

		console.log("Valor del parametro "+iduser+' od');
		
		options.params = params;

		
		
		var ft = new FileTransfer();

		//ft.upload(fichero, "http://192.168.1.69/svnonline/iasistencia/registroasistencia/php/asistencia_fotos_g_actividad.php", respuesta, fail, options);
		
		
		console.log("El ID DEL PERFIL ES: "+iduser);
		//ft.upload(fichero, urlphp+"asistencia_fotos_g_actividad.php", respuesta, fail, options);
		
		ft.upload(fichero, urlphp+"subirpago.php", respuestafotopago, fail, options);

		
	}


	function respuestafotopago(r)
	{
		var resp = r.response;
		var obj = JSON.parse(resp);
		var result = obj[0]['respuesta'];
		var ruta = obj[0]['ruta'];
		var idclientepago = obj[0]['idclientepago'];

		//app.preloader.hide();
		app.dialog.close();
		if(result == 1){

			localStorage.setItem('fotopago',ruta);

			//Todo se completo bien
			//$('#v_descripcion_detalle_foto').val('');
			//$('#miimagen').attr("src","img/lazy-placeholder.gif");

			//closepop('.popup-detalle-actividad-foto');
			app.dialog.alert("Registro guardado correctamente",localStorage.getItem("UserName"));
    	    app.router.navigate("/validacion/");

			//alerta('La foto se ha guardado correctamente','PROCESO TERMINADO');
			
			//cargar_datos_actividad(idservicios_seguimientos);
			
			//CargarFotoPago();
			//var idclientepago=idclientepago;

		//	Cargardetalle(idclientepago);


	}else{
			//Hubo un error
			alerta(result,"ERROR");
		}	
	}




	
	function AbrirModalFotoPago() {

		var id_user=localStorage.getItem("id_user");
		var pago=$("#v_torneos").val();
		var cantidad=$("#v_cantidad").val();

		if (pago>0 && cantidad!='') {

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
                TomarFotopago(id_user)
              //  app.dialog.alert("Tomar foto");
          }
          else if(index === 1){
                //Button 2 clicked
                getPhotopago(pictureSource.PHOTOLIBRARY);
                // app.dialog.alert("foto GALERIA");

            }
            else if(index === 2){
                //Button 3 clicked

            }
        },
        verticalButtons: true,
    }).open();

		}else{

			if (pago==0) {
				alerta('SELECCIONA UN TORNEO','');

			}

			if (cantidad =='') {

				alerta('COLOCAR CANTIDAD','');
			}


		}
	}






	function onPhotoDataSuccessPago(imageData) {

		var id_user = localStorage.getItem("id_user");
		var idpago=$("#v_torneos").val();
		var cantidad = $("#v_cantidad").val();


		var datos= 'iduser='+id_user+'&imagen='+imageData+'&idpago='+idpago+'&cantidad='+cantidad;


		var pagina = urlphp+"subirpago2.php";

		$.ajax({
			url: pagina,
			type: 'post',
			dataType: 'json',
			data:datos,
			async:false,
			beforeSend: function() {
        // setting a timeout
	        app.dialog.preloader('Cargando...');

    },

    success: function(data) {



	        app.dialog.close();

    	localStorage.setItem('fotopago',data.ruta);

    	app.dialog.alert("Registro guardado correctamente",localStorage.getItem("UserName"));
    	    	app.router.navigate("/validacion/");

           // CargarFoto();
         //  var idclientepago=data.idclientepago;

          // Cargardetalle(idclientepago);


      }
  }); 

	}

 //
 function getPhotopago(source) {

      // Retrieve image file location from specified source
      navigator.camera.getPicture(onPhotoDataSuccessPago, onError, { quality: 50,
      	destinationType: destinationType.DATA_URL,
      	sourceType: source });


        //  navigator.camera.getPicture(onSuccess,onError,options);

    }



    function Cargardetalle(idclientepago) {

    	app.router.navigate("/detallepago/"+idclientepago);

    }


    function ObtenerListadoPagos() {
    	
    	var id_user = localStorage.getItem("id_user");


    	var datos= 'iduser='+id_user;


    	var pagina = urlphp+"listadopagos.php";
    	$.ajax({
    		url: pagina,
    		type: 'post',
    		dataType: 'json',
    		data:datos,
    		beforeSend: function() {
	        // setting a timeout
	      //  app.preloader.show()
 				
				    	

	    },

	    success: function(data) {

	    	//app.preloader.hide()

	    	

	    	var listado=data.respuesta;

	    	PintarListado(listado);


	    }
	}); 
    }

    function PintarListado(listado) {

    	var html=``;    	
    	if (listado.length>0) {
    		for (var i = 0; i <listado.length; i++) {
    			html+=`  <li>
    			<div  class="item-link item-content">
    			<div class="item-media"><img src="`+urlphp+`upload/pagos/`+listado[i].foto+`"
    			width="80" /></div>
    			<div class="item-inner">
    			<div class="item-title-row">
    			<div class="item-title"></div>
    			<div class="item-after"></div>
    			</div>
    			<div class="item-subtitle">`+listado[i].etiqueta+`</div>
    			<div class="item-text">$`+listado[i].cantidad+`</div>`;

    			if (listado[i].estatuspago==0) {

    				html+=`	<div class="item-media" style="float: right;">
    				<span onclick="EliminarPago(`+listado[i].idclientepago+`)">
    				<i class="icon material-icons md-only">delete</i>
    				<i class="icon f7-icons ios-only">delete</i>
    				<span class="if-not-md"></span>
    				</span>
    				</div>`;
    			}
    			


    			`</div>
    			</div>
    			</li>`;

    		}
    	}else{

    		html+=`  <li>
    		<a href="#" class="item-link item-content">
    		<div class="item-media"></div>
    		<div class="item-inner">
    		<div class="item-title-row">
    		<div class="item-title"></div>
    		<div class="item-after"></div>
    		</div>
    		<div class="item-subtitle">NO SE ENCUENTRAN PAGOS REGISTRADOS.</div>
    		<div class="item-text"></div>
    		</div>
    		</a>
    		</li>`;

    	}

    	$("#listadopagos").html(html);
    }


    function EliminarPago(idclientepago) {
    	

    	var datos= 'idclientepago='+idclientepago;
    	var pagina = urlphp+"eliminarpago.php";
    		app.dialog.confirm('¿SEGURO DE ELIMINAR EL PAGO?','', function () {

    			$.ajax({
    				url: pagina,
    				type: 'post',
    				dataType: 'json',
    				data:datos,
    				beforeSend: function() {
					        // setting a timeout
					        app.preloader.show()

					    },

				    success: function(data) {
				    	app.preloader.hide();
				    	ObtenerListadoPagos();


				    }
				});

    		});
    
    }
