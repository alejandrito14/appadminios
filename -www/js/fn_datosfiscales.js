function Guardardatosfiscales() {


		app.dialog.confirm('','¿Seguro que son correctos los datos fiscales a ingresar ?' , function () {


	$("#lblrazon").html("");
	$("#lblrfc").html("");
	$("#lblcodigopostal").html("");
	$("#lblpais").html("");
	$("#lblestado").html("");
	$("#lblmunicipio").html("");
	$("#lblcolonia").html("");
	$("#lblcorreo").html("");
	$("#lbldireccion").html("");
	$("#lblcolonia").html("");

	var bandera=1;
	var v_nombre=$("#v_nombre").val();
	var v_rfc=$("#v_rfc").val();
	var v_codigopostal=$("#v_codigopostal").val();
	var v_pais=$("#v_pais").val();
	var v_estado=$("#v_estado").val();
	var v_municipio=$("#v_municipio").val();
	var v_colonia=$("#v_colonia").val();
	var v_direccion=$("#v_direccion").val();
	var v_nointerior=$("#v_nointerior").val();
	var v_noexterior=$("#v_exterior").val();
	var v_correo=$("#v_correo").val();
	var v_iddatofiscal=$("#iddatofiscal").val();
	var v_calle=$("#v_calle").val();
	var v_calle1=$("#v_calle1").val();
	var v_calle2=$("#v_calle2").val();
	var asentamiento=$("#v_tipoasentamiento").val();
	var referencia=$("#v_referencia").val();


/*	var v_metodopago=$("var_metodopago").val();
	var v_formapago=$("v_formapago").val();
	var v_uso=$("v_uso").val();*/
	var iduser=localStorage.getItem('id_user');

	var datos="idusuario="+iduser+"&v_nombre="+v_nombre+"&v_rfc="+v_rfc+"&v_codigopostal="+v_codigopostal+"&v_pais="+v_pais+"&v_estado="+v_estado+"&v_municipio="+v_municipio+"&v_colonia="+v_colonia+"&v_direccion="+v_direccion+"&v_nointerior="+v_nointerior+"&v_exterior="+v_noexterior+"&v_correo="+v_correo+"&iddatosfiscal="+v_iddatofiscal+"&v_calle="+v_calle+"&v_calle1="+v_calle1+"&v_calle2="+v_calle2+"&asentamiento="+asentamiento+"&referencia="+referencia;
	var pagina = "Guardardatosfiscales.php";


		if (v_nombre=='') {
				bandera=0;

			}


		if (v_rfc=='') {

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
	
		if (v_correo=='') {
				v_correo1='Campo requerido';
				bandera=0;

			}

	if (bandera==1) {

	$.ajax({

		type: 'POST',
		dataType: 'json',
		url: urlphp+pagina,
		data:datos,
		async:false,
		success: function(datos){

		localStorage.removeItem('datosbuscar6','');
    	localStorage.removeItem('datosbuscar3','');
    	localStorage.setItem('asenta','');
				
			if (datos.respuesta==1) {

				localStorage.setItem('idfacturacion',datos.iddatosfiscal);
				

				var lugar=localStorage.getItem('lugar');

				if (v_iddatofiscal==0) {

								alerta('','Se agregó los datos fiscales');

							}else{

								alerta('','Se actualizaron los datos fiscales');

							}

				if (lugar==1) {
						
							

							app.router.navigate("/continuar/");


						}else{



							app.router.navigate("/datosfacturacioncliente/");

					}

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

		if (v_nombre=='') {
				v_nombre1='Campo requerido';
				bandera=0;
			$("#lblrazon").html(v_nombre1);

			}


		if (v_rfc=='') {
				v_rfc1='Campo requerido';
				bandera=0;
			$("#lblrfc").html(v_rfc1);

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

			if (v_colonia=='') {
				v_colonia1='Campo requerido';
				bandera=0;
				$("#lblcolonia").html(v_colonia1);

			}

			if (v_correo=='') {
				v_correo1='Campo requerido';
				bandera=0;
				$("#lblcorreo").html(v_correo1);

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



      	 });
}

function ObtenerListadoDatosFacturacion() {
	
	var iduser=localStorage.getItem('id_user');
  
    var datos="iduser="+iduser;
    var pagina = "ObtenerDatosfiscales.php";

    $.ajax({
	    type: 'POST',
	    dataType: 'json',
	    url: urlphp+pagina,
	    data:datos,
	    async:false,
	    success: function(datos){

	      var fiscales=datos.respuesta;
	        
	      Pintardatosfiscales2(fiscales);

	    },error: function(XMLHttpRequest, textStatus, errorThrown){ 
	      var error;
	        if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
	        if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
	                //alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
	                console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
	    }

	  });
}

function Pintardatosfiscales2(fiscales) {
  var html='';

  if (fiscales.length>0) {


    for (var i = 0; i <fiscales.length; i++) {
    
    html+=`  <li>
            <label class="label-radio item-content">
              <div class="item-inner">
            
                <div class="item-text" style="margin-left: 1em;" id="datosfiscal_`+fiscales[i].idclientesdatosfiscales+`"><label>`+

                  fiscales[i].nombre +'<br>'+
                  fiscales[i].nombremunicipio+', '+fiscales[i].nombreestado+`
                  </div>
                </div>
          		 <div class="item-after">
                <span class="botoneditar" onclick="Editardatosfiscales2(`+fiscales[i].idclientesdatosfiscales+`);" >
                
                <i class="icon material-icons ">edit</i>
                <span class="if-not-md"></span>

                </span>

                  <span class="botoneliminar" onclick="Eliminardatosfiscales(`+fiscales[i].idclientesdatosfiscales+`)" >
                  
                    <i class="icon material-icons ">delete_forever</i>
                    <span class="if-not-md"></span>

                </span>
                </div>
          </li>`;


    }


    html+=` 

          <button onclick="Nuevofiscal(2)" class="button button-fill botonesaccion botonesredondeado estiloboton" style="margin-top: 1em;">Agregar un dato fiscal</button>



          `;


  }else{


          html+=` 

          <button onclick="Nuevofiscal(2)" class="button button-fill botonesaccion botonesredondeado estiloboton" style="margin-top: 1em;">Agregar un dato fiscal</button>



          `;

  }


  $("#lista-datosfiscales2").html(html);

}


function Obtenerdatofiscal(iddatosfiscal) {
	
	var iduser=localStorage.getItem('id_user');
  
    var datos="iduser="+iduser+"&iddatosfiscal="+iddatosfiscal;
    var pagina = "ObtenerDatofiscal.php";

    $.ajax({
	    type: 'POST',
	    dataType: 'json',
	    url: urlphp+pagina,
	    data:datos,
	    async:false,
	    success: function(datos){

	    	var respuesta=datos.respuesta[0];

	   	PintarenFormulario(respuesta);

	    },error: function(XMLHttpRequest, textStatus, errorThrown){ 
	      var error;
	        if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
	        if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
	                //alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
	                console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
	    }

	  });
}


function PintarenFormulario(respuesta) {
	
	

	$("#v_nombre").val(respuesta.razonsocial);
	$("#v_rfc").val(respuesta.rfc);
	$("#v_codigopostal").val(respuesta.codigopostal);
	ObtenerPais(respuesta.pais);
	ObtenerEstado(respuesta.estado,respuesta.pais);
	ObtenerMunicipios(respuesta.municipio,respuesta.estado);
	//$("#v_pais").val();
	//	$("#v_estado").val(respuesta.estado);
	//$("#v_municipio").val(respuesta.municipio);
	$("#v_colonia").val(respuesta.colonia);
	$("#v_direccion").val(respuesta.direccion);
	$("#v_nointerior").val(respuesta.nointerior);
	$("#v_exterior").val(respuesta.noexterior);
	$("#v_correo").val(respuesta.correo);
	$("#iddatofiscal").val(respuesta.idclientesdatosfiscales);

	$("#v_calle").val(respuesta.calle);
	$("#v_calle1").val(respuesta.calle1);
	$("#v_calle2").val(respuesta.calle2);
	
	  //ObtenerTipoAsentamiento2(respuesta.asentamiento);
 ObtenerTipoAsentamiento2(respuesta.pais,respuesta.estado,respuesta.municipio,respuesta.codigopostal,respuesta.asentamiento) 

	  $("#v_referencia").val(respuesta.referencia);

	  


}

function ColocarColonia3() {

	var idpais= $("#v_pais").val();
	var idestado=$("#v_estado").val();
	var idmunicipio=$("#v_municipio").val();
	var tipoasentamiento=$("#v_tipoasentamiento").val();
	var codigopostal=$("#v_codigopostal").val();

	var calle=$("#v_calle").val();
	var no_exterior=$("#v_exterior").val();
	var no_interior=$("#v_nointerior").val();
	var v_calle1=$("#v_calle1").val();
	var v_calle2=$("#v_calle2").val();
	var v_referencia=$("#v_referencia").val();
	var v_nombre=$("#v_nombre").val();
	var v_rfc=$("#v_rfc").val();
	var id=$("#iddatofiscal").val();
	var correo=$("#v_correo").val();
	var colonia=$("#v_colonia").val();



	var objeto={
		idpais:idpais,
		idestado:idestado,
		idmunicipio:idmunicipio,
		tipoasentamiento:tipoasentamiento,
		codigopostal:codigopostal,
		calle:calle,
		no_exterior:no_exterior,
		no_interior:no_interior,
		v_calle1:v_calle1,
		v_calle2:v_calle2,
		v_referencia:v_referencia,
		v_nombre:v_nombre,
		v_rfc:v_rfc,
		id:id,
		correo:correo,
		colonia:colonia

	};


	localStorage.setItem('datosbuscar3',JSON.stringify(objeto));

	if (codigopostal!='') {

	if (idpais>0) {

		if (idestado>0) {

			if (idmunicipio>0) {

				if (tipoasentamiento!=0) {

					localStorage.setItem('nuevofiscal',2);
					 app.router.navigate("/colonias3/");


				}else{

				alerta('','Elige un tipo de asentamiento');

				}
			}else{
				alerta('','Elige un municipio');

			}
		}else{

			alerta('','Elige un estado');

			}
		}else{


			alerta('','Elige un pais');
		}
	}else{

		alerta('','Falta código postal');


	}

}

function Regresardireccionespostal() {	

	   app.router.navigate("/nuevodatofiscal/");


}


function ColocarColonia5() {

	var idpais= $("#v_pais").val();
	var idestado=$("#v_estado").val();
	var idmunicipio=$("#v_municipio").val();
	var tipoasentamiento=$("#v_tipoasentamiento").val();
	var codigopostal=$("#v_codigopostal").val();

	var calle=$("#v_calle").val();
	var no_exterior=$("#v_exterior").val();
	var no_interior=$("#v_nointerior").val();
	var v_calle1=$("#v_calle1").val();
	var v_calle2=$("#v_calle2").val();
	var v_referencia=$("#v_referencia").val();
	var v_nombre=$("#v_nombre").val();
	var v_rfc=$("#v_rfc").val();



	var objeto={
		idpais:idpais,
		idestado:idestado,
		idmunicipio:idmunicipio,
		tipoasentamiento:tipoasentamiento,
		codigopostal:codigopostal,
		calle:calle,
		no_exterior:no_exterior,
		no_interior:no_interior,
		v_calle1:v_calle1,
		v_calle2:v_calle2,
		v_referencia:v_referencia,
		v_nombre:v_nombre,
		v_rfc:v_rfc

	};


	localStorage.setItem('datosbuscar3',JSON.stringify(objeto));

	if (codigopostal!='') {

	if (idpais>0) {

		if (idestado>0) {

			if (idmunicipio>0) {

				if (tipoasentamiento!=0) {

					localStorage.setItem('nuevofiscal',2);
					 app.router.navigate("/colonias5/");


				}else{

				alerta('','Elige un tipo de asentamiento');

				}
			}else{
				alerta('','Elige un municipio');

			}
		}else{

			alerta('','Elige un estado');

			}
		}else{


			alerta('','Elige un pais');
		}
	}else{

		alerta('','Falta código postal');


	}

}

function Regresardireccionesfiscales() {
/*		var variable=localStorage.getItem('nuevadireccion');	
*/
	contar=0;
      $(".colonias").each(function( index ) {
      
        if ($(this).is(':checked')) {
          contar++;
        }

    });


      if (contar==0) {

        localStorage.removeItem('datosbuscar3');
        localStorage.setItem('asenta','');
      }			


       app.router.navigate("/editardatofiscal/");


	/*if (variable==2) {

	  app.router.navigate("/editardireccion/");

	}else{

	  app.router.navigate("/nuevadireccion/");
	
	}*/
	

}
