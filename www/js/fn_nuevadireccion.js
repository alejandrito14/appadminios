var watchID = "";

function Guardardireccion() {

	
	$("#lblcodigopostal").html("");
	$("#lblpais").html("");
	$("#lblestado").html("");
	$("#lblmunicipio").html("");
	$("#lbldireccion").html("");
	$("#lblcolonia").html("");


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
	var datos="iduser="+iduser+"&v_codigopostal="+v_codigopostal+"&v_pais="+v_pais+"&v_estado="+v_estado+"&v_municipio="+v_municipio+"&v_direccion="+v_direccion+"&v_referencia="+v_referencia+"&v_colonia="+v_colonia
	var pagina = "nuevadireccion.php";

	var msj="";
	var bandera=1;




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


    		if (respuesta==1) {
    			var iddireccion=datos.idclientes_envios;

    			localStorage.setItem('iddireccion',iddireccion);

    				alerta('','Se agrega dirección');

    				app.router.navigate("/continuar/");

    			}else{	

    				alerta('','No se agregó dirección');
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
			




	}
	

}


  var watchIDactividades = "";

    function ObtenerPosicionGeo(position) {
        
        var coordenada = 'Latitude: '  + position.coords.latitude      + '<br />' +
                        'Longitude: ' + position.coords.longitude     + '<br />' ;
		
         var lonylat = position.coords.latitude+','+position.coords.longitude;

         //alert(lonylat);
		
		    localStorage.setItem("lonylat", lonylat);    //Longitud y latitud.   
		     
	direccion(position.coords.longitude,position.coords.latitude);
		
    }


    var geo_options = {
  enableHighAccuracy: true,
  maximumAge        : 30000,
  timeout           : 27000
};

    function IniciarSeguimientoGeo()
     {   	//si se requiere un cierto tiempo agregar un timeout a la funcion whatchposition
	    
	    watchID = navigator.geolocation.watchPosition(ObtenerPosicionGeo, ErrorGeoSeguimiento,geo_options);
	 
	     
	 }



	 	function ErrorGeoSeguimiento(error) {
				var error = 'code: '    + error.code    + '\n' +
							'message: ' + error.message + '\n';
					alert(error);
			}


  function TerminarSeguimientoGeo()
    {
		    navigator.geolocation.clearWatch(watchID);
	}




	function direccion(long,latitude){
		TerminarSeguimientoGeo();
	var content = document.getElementById("geolocation-test");
	//var url="https://maps.googleapis.com/maps/api/geocode/json?latlng="+latitude+","+long+"&key=AIzaSyBI-XaZRFtjHqMRdnUJnRtnkB6yxTVUfTo";
	var url="https://maps.googleapis.com/maps/api/geocode/json?latlng="+latitude+","+long+"&key=AIzaSyAHf-riigQZYI7pFVWJxspXp8X2TAA_kyI";


	$.ajax({
			type: 'GET',
			dataType: 'json',
			url: url,
			crossDomain: true,
			cache: false,
			beforeSend: function() {
	        // setting a timeout
	        app.preloader.show();

    },
    success: function(datos){
    	

    	//alert(JSON.stringify(datos));


    		var jsondatos=JSON.stringify(datos);

    		var estatus=JSON.stringify(datos,['status']);
    		var estado=JSON.parse(estatus);

    	
    		if (estado.status=="OK") {	

    			  Pintardatos(datos);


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

	function Pintardatos(jsondatos) {

		var addres=jsondatos.results;

		var direccion=JSON.stringify(addres,['formatted_address']);
		var objetodireccion=JSON.parse(direccion);	

		var format=JSON.stringify(objetodireccion[0]);

		var json=JSON.parse(format);

		var dividir=json.formatted_address;
		var codigo = dividir.split(',');

		var code=codigo[2].substring(0,6);
		
		$(".v_codigopostal").val(code);

		Buscarcodigo();
		app.preloader.hide();

		
	}



