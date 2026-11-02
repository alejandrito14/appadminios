var fechavalidada=0;
var contador=0;
var resultimagencomprobante = [];
var arraycomentarios=[];
var validacioncupon=0;

function ObtenerDirecciones() {


	var iduser=localStorage.getItem('id_user');
	
		var datos="iduser="+iduser;
		var pagina = "ObtenerDirecciones.php";

		$.ajax({
		type: 'POST',
		dataType: 'json',
		url: urlphp+pagina,
		data:datos,
		async:false,
		success: function(datos){

			var direcciones=datos.respuesta;
				
			Pintardirecciones(direcciones);

		},error: function(XMLHttpRequest, textStatus, errorThrown){ 
			var error;
				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
		}

	});


}

function Pintardirecciones(direcciones) {
	var html='';

	if (direcciones.length>0) {


		for (var i = 0; i <direcciones.length; i++) {
		
		html+=`  <li>
            <label class="label-radio item-content">
                 <input type="radio" name="my-radio" class="direenvios"  id="direccion_`+direcciones[i].idclientes_envios+`">
              <div class="item-inner">
               
                <div class="item-text" style="margin-left: 1em;" id="direccionenvio_`+direcciones[i].idclientes_envios+`"><label>`+

                	direcciones[i].direccion+', '+direcciones[i].col+' '+
                	direcciones[i].cp+', <br>'+

                	direcciones[i].nombremunicipio+', '+direcciones[i].nombreestado+', '+direcciones[i].nombrepais

                +`

                </div>
              </div>
            </label>
          </li>`;


		}


		html+=` 

          <button onclick="Nuevadireccion()" class="button button-fill botonesaccion botonesredondeado estiloboton" style="margin-top: 1em;">Agregar una dirección</button>



          `;


	}else{


          html+=` 

          <button onclick="Nuevadireccion()" class="button button-fill botones botonesredondeado estiloboton" style="margin-top: 1em;">Agregar una dirección</button>



          `;

	}


	$("#lista-direcciones").html(html);

}

function Nuevadireccion() {
	
	app.router.navigate("/nuevadireccion/");

}



function ObtenerOpcionespedido() {


  var iduser=localStorage.getItem('id_user');
  
    var datos="iduser="+iduser;
    var pagina = "ObtenerOpcionespedido.php";

    $.ajax({
    type: 'POST',
    dataType: 'json',
    url: urlphp+pagina,
    data:datos,
    async:false,
    success: function(datos){

      var opciones=datos.respuesta;
        
      PintarOpciones(opciones);

    },error: function(XMLHttpRequest, textStatus, errorThrown){ 
      var error;
        if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
        if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
                //alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
                console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
    }

  });


}

function PintarOpciones(opciones) {
  var html='';

  if (opciones.length>0) {


    for (var i = 0; i <opciones.length; i++) {
    
    html+=`  <li>
            <label class="label-radio item-content">
                 <input type="radio" name="my-opcion" class="opcionespedidos" id="opciones_`+opciones[i].idopcionespedido+`"  onchange="HabilitarOpciones(`+opciones[i].confecha+`,`+opciones[i].condireccionentrega+`,`+opciones[i].idopcionespedido+`)">
              <div class="item-inner">
               
                <div class="item-text" style="margin-left: 1em;" id="opcionespedido_`+opciones[i].idopcionespedido+`">`+
                opciones[i].opcionpedido
                +`

                </div>
              </div>
            </label>
          </li>`;


    }




  }else{


          html+=` 

           <li>
            <label class="label-radio item-content">
                 <input type="radio" name="my-radio" checked="checked">
              <div class="item-inner">
               
                <div class="item-text" style="margin-left: 1em;">No se encuentran opciones de pedido registradas

                </div>
              </div>
            </label>
          </li>`;

          

  }


  $("#lista-opcionesentrega").html(html);

}


function HabilitarOpciones(confecha,condirecionentrega,idopcionespedido) {

  localStorage.setItem('confecha',confecha);
  localStorage.setItem('condirecionentrega',condirecionentrega);
    localStorage.setItem('idopcionespedido',idopcionespedido);

  var minutos=localStorage.getItem('minutosconsiderados');

      $("#habilitarfechaentrega").css('display','none');
    $("#habilitardireccionentrega").css('display','none');

  if (confecha==1) {
       
    
    fechahoraactual();

    $("#habilitarfechaentrega").css('display','block');
  }
  if (condirecionentrega==1) {
    $("#habilitardireccionentrega").css('display','block');
  }

  $(".opcionespedidos").attr('checked',false);


  $("#opciones_"+idopcionespedido).attr('checked',true);
}

function fechahoraactual() {

    var minutos=localStorage.getItem('minutosconsiderados');

    var datos='minutos='+minutos;

    var pagina = "obtenerfechaactual.php";

    $.ajax({
    type: 'POST',
    dataType: 'json',
    data:datos,
    url: urlphp+pagina,
    async:false,
    success: function(datos){

      console.log(datos);

      var fecha=datos.respuesta;

      $("#inputfecha").val(fecha);


    },error: function(XMLHttpRequest, textStatus, errorThrown){ 
      var error;
        if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
        if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
                //alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
                console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
    }

  });


}


function Validarfecha() {
    var minutos=localStorage.getItem('minutosconsiderados');

    var fecha=$("#inputfecha").val();

    var datos='fecha='+fecha+"&minutos="+minutos;

    var pagina = "Validarfecha.php";

    $.ajax({
    type: 'POST',
    dataType: 'json',
    data:datos,
    url: urlphp+pagina,
    async:false,
    success: function(datos){

      fechavalidada=datos.validado;

      if (datos.validado==0) {


         if (contador==1) {

           alerta('','La tolerancia para tomar su orden es de '+minutos+' minutos');
           
        }else{

           alerta('','La tolerancia para tomar su orden es de '+minutos+' minutos');

      
  
        }
       $("#inputfecha").val(datos.fecha);
      }

     /* console.log(datos);

      var fecha=datos.respuesta;

      $("#inputfecha").val(fecha);*/


    },error: function(XMLHttpRequest, textStatus, errorThrown){ 
      var error;
        if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
        if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
                //alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
                console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
    }

  });
}


function ContinuarDetalle() {

  
  var confecha=localStorage.getItem('confecha');
  var condireccion='';
  var confoto='';
  if (localStorage.getItem('condirecionentrega')==null) {

    condireccion=0;

  }else{

    condireccion=localStorage.getItem('condirecionentrega');
  }


  if (localStorage.getItem('llevafoto')==null) {

     confoto=0;

  }else{
     confoto=localStorage.getItem('llevafoto');
  }


  var fecha=$("#inputfecha").val();
  localStorage.getItem('fecha',fecha);

  var direenvios='';
  var opciones=0;
  var opcionespago=0;

  var validarllevadireccion=0;


  if (condireccion==1) {

    validarllevadireccion=1;
  }


  $(".direenvios").each(function(index) {
      if ($(this).is(':checked')) {
        var id=$(this).attr('id').split('_')[1];
        direenvios=id;
        return 0;
      }

  });

    $(".opcionespedidos").each(function(index) {

      if($(this).is(':checked')) {
        var id=$(this).attr('id').split('_')[1];
        opciones=id;
        return 0;
      }

  });


     $(".opcionestipodepago").each(function(index) {

      if($(this).is(':checked')) {
        var id=$(this).attr('id').split('_')[1];
        opcionespago=id;
        return 0;
      }

  });






 var textodireccion= $("#direccionenvio_"+direenvios).text();
 var opcionelegida= $("#opcionespedido_"+opciones).text();
 var opcionelegidapago=$("#tipodepagos_"+opcionespago).text();

llevadireccion=0;

var variable1;
var variable2=0;
var variable3=0;
var variable4=0;

if (opciones=='') {
    validado=0;
    variable1=0;

    }else{
      validado=1;
      variable1=1;


      if (validarllevadireccion) {

      if (direenvios!='') {

        llevadireccion=1;


      }else{

        llevadireccion=0;

      }

           if (validarllevadireccion==1 && llevadireccion==1) {

        validado=1;
        variable4=1;
        }


        if(validarllevadireccion==1 && llevadireccion==0) {

          validado=0;
          variable4=0;

        }


    }else{

          validado=1;
         variable4=1;

    }


    
}

 // console.log('llevadireccion'+llevadireccion);
     rutacomprobante= localStorage.getItem('rutacomprobante');

if (opcionespago=='') {

  validado=0;
      variable2=0;

}else{

      variable3=0;
      validado=0;
      variable2=1;

    if (confoto==1 && rutacomprobante!='') {

      validado=1;
      variable3=1;

    }

      if (confoto==0 && rutacomprobante=='') {

      validado=1;
      variable3=1;

    }

    if (confoto=='null' && rutacomprobante=='') {

      validado=1;
      variable3=1;

    }


  

}


//console.log(variable1+''+variable2+''+variable3+' '+variable4);


  


  if (validado==1 && variable1==1 && variable2==1 && variable4==1) {

   var elegido={ 
        direenvios:direenvios,
        opciones:opciones,
        textodireccion:textodireccion,
        opcionelegida:opcionelegida,
        fecha:fecha,
        opciontipopago:opcionespago,
        opcionelegidapago:opcionelegidapago,
        confecha:confecha,
        rutacomprobante:rutacomprobante
    };

    localStorage.setItem('datosextras',JSON.stringify(elegido));


      app.router.navigate("/continuarpedido/");


  }else{

    var msj="";


     if (variable1==0 ) {


      msj+='Selecciona una opción de entrega<br>';

    }



    if (variable1==1 && variable4==0) {

  
    if(validarllevadireccion==1){

      if (llevadireccion==0) {

      msj+='Selecciona una dirección de envío<br>';
      }
    }

  }


    if (variable1==1 &&  variable2==0 && variable4==1) {


      msj+='Selecciona una opción de pago<br>';
      }

    if (variable1==1 && variable2==1  && variable4==1 && variable3==0) {

       msj+='Falta subir el comprobante<br>';

    }



    alerta('',msj);

  }
  
}


function Obtenertipodepagos() {



    var pagina = "obtenertipodepagos.php";

    $.ajax({
    type: 'POST',
    dataType: 'json',
    url: urlphp+pagina,
    async:false,
    success: function(datos){

      var opciones=datos.respuesta;
        
      Pintartipodepagos(opciones);

    },error: function(XMLHttpRequest, textStatus, errorThrown){ 
      var error;
        if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
        if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
                //alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
                console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
    }

  });

}

function Pintartipodepagos(opciones) {
   var html='';

  if (opciones.length>0) {


    for (var i = 0; i <opciones.length; i++) {
    
    html+=`  <li>
            <label class="label-radio item-content">
                 <input type="radio" name="my-opciontipo" class="opcionestipodepago" id="tipodepago_`+opciones[i].idtipodepago+`"  onchange="HabilitarOpcionespago(`+opciones[i].idtipodepago+`,`+opciones[i].habilitarfoto+`,`+opciones[i].constripe+`)">
              <div class="item-inner">
               
                <div class="item-text" style="margin-left: 1em;" id="tipodepagos_`+opciones[i].idtipodepago+`">`+
                opciones[i].tipo
                +`

                </div>
              </div>
            </label>
          </li>`;


          if (opciones[i].habilitarfoto) {


            html+=` <li class="cuentas" id="cuenta_`+opciones[i].idtipodepago+`" style="display:none;" >
            <label class="label-radio item-content">
              <div class="item-inner">
               
                <div class="item-text" style="margin-left: 1em;text-align: center;" >

                  <div style="padding-top: .2em;padding-bottom: .2em;background: #dfdfdf;border-radius: 40px;">
                `+
                opciones[i].cuenta
                +`
                  </div>
                </div>
              </div>
            </label>
          </li>`;

          }


    }




  }else{


          html+=` 

           <li>
            <label class="label-radio item-content">
                 <input type="radio" name="my-radio" checked="checked">
              <div class="item-inner">
               
                <div class="item-text" style="margin-left: 1em;">No se encuentran opciones de pedido registradas

                </div>
              </div>
            </label>
          </li>`;

          

  }


  $("#lista-tipodepagos").html(html);

}

function HabilitarOpcionespago(idtipodepago,foto,stripe) {
  
    $("#habilitarfoto").css('display','none');
    $(".cuentas").css('display','none');

    localStorage.setItem('llevafoto',foto);
    localStorage.setItem('idtipodepago',idtipodepago);

  if (foto==1) {
    $("#datosdecuenta").css('display','block');

    $("#cuenta_"+idtipodepago).css('display','block');

   // $("#datosdecuenta").html(cuenta);
    $("#habilitarfoto").css('display','block');

  }else{

  $("#cuenta_"+idtipodepago).css('display','none');

    $("#habilitarfoto").css('display','none');
   // $("#datosdecuenta").css('display','none');

  }

  if (stripe==1) {

  }

  $(".opcionestipodepago").attr('checked',false);
  $("#tipodepago_"+idtipodepago).attr('checked',true);


}

function AbrirModalFotoComprobante() {

  var id_user=localStorage.getItem('id_user');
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
                TomarFotoComprobante(id_user)
              //  app.dialog.alert("Tomar foto");
          }
          else if(index === 1){
                //Button 2 clicked
                getFotocomprobante(pictureSource.PHOTOLIBRARY);
                // app.dialog.alert("foto GALERIA");

            }
            else if(index === 2){
                //Button 3 clicked

            }
        },
        verticalButtons: true,
    }).open();

}


//Funcion para abrir la camara del phone
  function TomarFotoComprobante(iduser) {
    var srcType = Camera.PictureSourceType.CAMERA;
    var options = setOptions(srcType);
    navigator.camera.getPicture(onSuccessComprobante,onError,options);
  }

  //El valor devuleto al tomar la foto lo envia a esta funcion 
  function onSuccessComprobante(RutaImagen) {
    //app.popup.close('.popup-opciones-subir-fotos');
    //document.getElementById("miimagen").src = RutaImagen;
    fichero=RutaImagen;
    
    var iduser = 0;
  
    
    guardar_foto_comprobante(iduser);
  }



  function guardar_foto_comprobante(iduser) {

    //app.preloader.show()
          app.dialog.preloader('Cargando...');




  var pagina = "subircomprobante.php";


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
    
    ft.upload(fichero, urlphp+pagina, respuestafotocomprobante, fail, options);

    
  }


  function respuestafotocomprobante(r)
  {
    borrarfoto();

    var resp = r.response;
    var obj = JSON.parse(resp);
    var result = obj[0]['respuesta'];
    var ruta = obj[0]['ruta'];

    //app.preloader.hide();
    app.dialog.close();
    if(result == 1){
      $(".check-list").css('display','block');
      localStorage.setItem('rutacomprobante',ruta);
      alerta('','Imágen importada exitosamente');
      var rutaimagen=urlphp+'upload/comprobante/'+ruta;

      $("#imagencomprobante").attr('src',rutaimagen);
      $("#aparecerimagen").css('display','block');
      $("#aparecerimagen").attr('onclick','VisualizarImagen(\''+rutaimagen+'\')');

    }else{
      //Hubo un error
      alerta(result,"ERROR");
    $(".check-list").css('display','none');

      $("#aparecerimagen").css('display','none');
      $("#aparecerimagen").attr('onclick','');

    } 
  }


function onPhotoDataSuccessComprobante(imageData) {
  borrarfoto();
  var pagina = "subircomprobante2.php";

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
      

      localStorage.setItem('rutacomprobante',data.ruta);
      $(".check-list").css('display','block');
      rutaimagen=urlphp+'upload/comprobante/'+data.ruta;
       $("#imagencomprobante").attr('src',rutaimagen);
       $("#aparecerimagen").css('display','block');
       $("#aparecerimagen").attr('onclick','VisualizarImagen(\''+rutaimagen+'\')');

      },error: function(XMLHttpRequest, textStatus, errorThrown){ 
                        var error;
                        if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
                        if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
                                                 //alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
                         app.dialog.alert('Error leyendo fichero jsonP '+error,'Error');
                     $(".check-list").css('display','none');
                    }
                                       

  }); 

  }

 //
 function getFotocomprobante(source) {

      // Retrieve image file location from specified source
      navigator.camera.getPicture(onPhotoDataSuccessComprobante, onError, { quality: 50,
        destinationType: destinationType.DATA_URL,
        sourceType: source });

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

  function borrarfoto(){

   var rutacomprobante="";
    if (localStorage.getItem("rutacomprobante")!=null) { 
          rutacomprobante =localStorage.getItem('rutacomprobante');


      }


     if(rutacomprobante!='') {

    var pagina = "eliminarimagen.php";

    var datos= 'imageneliminar='+rutacomprobante;
    pagina = urlphp+pagina;

    $.ajax({
      url: pagina,
      type: 'post',
      dataType: 'json',
      data:datos,
      async:false,
    success: function(data) {
      
      localStorage.setItem('rutacomprobante','');          

      },error: function(XMLHttpRequest, textStatus, errorThrown){ 
                        var error;
                        if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
                        if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
                                                 //alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
                         app.dialog.alert('Error leyendo fichero jsonP '+error,'Error');
                     $(".check-list").css('display','none');
                     $("#aparecerimagen").css('display','none');
                    }
                                       

          }); 
     }



  }

function VisualizarImagen(foto) {


  /*=== Popup Dark ===*/
  var myPhotoBrowserPopupDark = app.photoBrowser.create({
    photos: [
    foto,
    ],
    type: 'popup',
    theme: 'dark',
  });

  $(".link .popup-close .icon-only > i").remove('icon icon-back ');


  myPhotoBrowserPopupDark.open();

}


function RealizarOrden() {
  
    app.dialog.confirm('','¿Está seguro  de realizar el pedido?' , function () {

        var carrito=localStorage.getItem('carrito');
        var datosextras=localStorage.getItem('datosextras');
        var id_user=localStorage.getItem('id_user');
        var idsucursal=localStorage.getItem('idsucursales');

        var datos="carrito="+carrito+"&datosextras="+datosextras+"&iduser="+id_user+"&idsucursal="+idsucursal;

         var pagina = "Realizarpedido.php";

          pagina = urlphp+pagina;

          $.ajax({
            url: pagina,
            type: 'post',
            dataType: 'json',
            data:datos,
            async:false,
          success: function(data) {
            
           var respuesta=data.respuesta;
           if (respuesta==1) {

              var pedido=data.idnota;

              localStorage.setItem('pedido',pedido);
                localStorage.removeItem('carrito');

                localStorage.removeItem('datosextras');

             app.router.navigate("/estatuspedidos/");
   


           }




            },error: function(XMLHttpRequest, textStatus, errorThrown){ 
                              var error;
                              if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
                              if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
                                                       //alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
                               app.dialog.alert('Error leyendo fichero jsonP '+error,'Error');
                           $(".check-list").css('display','none');
                           $("#aparecerimagen").css('display','none');
                          }
                                             

                }); 



      });

}


function diasemana(fecha) {
  const fechaComoCadena = fecha; // día lunes
const dias = [
  'D',
  'L',
  'M',
  'M',
  'J',
  'V',
  'S',
];
const numeroDia = new Date(fechaComoCadena).getDay();

//const nombreDia = dias[numeroDia];

return numeroDia;

}
