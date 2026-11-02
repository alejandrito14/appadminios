function ObtenerDetallepedido(idpedido) {

	var codigoserv= localStorage.getItem("codigoserv");


	var datos="idpedido="+idpedido+"&codigoserv="+codigoserv;
		var pagina = "ObtenerDetallepedidoAdmin.php";

		$.ajax({
		type: 'POST',
		dataType: 'json',
		url: urlphp2+pagina,
		data:datos,
		async:false,
		success: function(datos){
				

			var paquete=datos.respuesta.nota;
			var descripcion=datos.respuesta.descripcion;
			
			PintarDetallepedido(paquete,descripcion);


		},error: function(XMLHttpRequest, textStatus, errorThrown){ 
			var error;
				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
		}

	});
}

var dynamicSheet="";
function CambioEstatuspedido(estatus) {


	/* dynamicSheet = app.sheet.create({
        content: `
          <div class="sheet-modal">
            <div class="toolbar estilostoolbar" style="background: #15496e!important;">
              <div class="toolbar-inner estilomodal">
                <div class="left"></div>
                <div class="right">
                  <a class="link sheet-close">x</a>
                </div>
              </div>
            </div>
            <div class="sheet-modal-inner">
              <div class="block">
                <label style="margin-left: 1em;">Comentario:</label>
                <div class="item-input-wrap">
					    <textarea class="cajacomentario" style="" id="comentario"></textarea>
					  </div>


				<button type="button" class="button gradient signinbuttn md-elevation-6 botonesredondeado botones" style="margin: auto;
    width: 90%;
    margin-top: 1em;" onclick="GuardarCambio(`+estatus+`)">Guardar</button>

				<div>

				</div>
              </div>
            </div>
          </div>
        `,
        // Events
        on: {
          open: function (sheet) {
            console.log('Sheet open');
          },
          opened: function (sheet) {
            console.log('Sheet opened');
          },
        }
      });

	  dynamicSheet.open();*/



	   app.dialog.create({
		          title: '',
		          text:'Ingresar comentario',
		          content: '<div class="dialog-input-field item-input"><div class=""> <textarea id="comentario" style="height: 4em;width: 100%;" placeholder="Escribir aqui"></textarea></div></div>',

		          buttons: [
		            {
		              text: 'Cerrar',
		            },
		            {
		              text: 'Guardar',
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
			              GuardarCambio(estatus);
			            }
			          
			        },
		          verticalButtons: false,
		        }).open();
      
	    	

	/**/
}

function GuardarCambio(estatus) {
	var foliotexto=$("#foliopedido").text();
	var codigoserv= localStorage.getItem("codigoserv");

	var estatusactual=$("#estatusactual").val();
	var iduseradmin=localStorage.getItem('id_useradmin');
	var comentario=$("#comentario").val();
		var estatustexto="";
			if (estatus==1) {
				estatustexto='En preparación';
			}
			if (estatus==2) {
				estatustexto='Enviado';
			}

			if (estatus==3) {
				estatustexto='Cancelado';
			}
				

	app.dialog.confirm('','¿Seguro de cambiar el estatus del pedido '+foliotexto+' a '+estatustexto+' ?' , function () {
		                          app.dialog.preloader('Procesando...');


		var idpedido=localStorage.getItem('pedido');
	
		var datos="idpedido="+idpedido+"&estatus="+estatus+"&iduseradmin="+iduseradmin+"&estatusactual="+estatusactual+"&comentario="+comentario+"&codigoserv="+codigoserv;
		var pagina = "Cambiarestatuspedido3.php";

		$.ajax({
		type: 'POST',
		dataType: 'json',
		url: urlphp2+pagina,
		data:datos,
		async:false,
		  beforeSend: function(){
                 

                 },
		success: function(datos){

			 setTimeout(function(){
                    app.dialog.close();
             }, 3000);


			if (datos.respuesta==1) {

				if (estatus==1) {
				estatus='En preparación';
			}


			if (estatus==2) {
				estatus='Enviado';
			}


			if (estatus==3) {
				estatus='Cancelado';
			}
				
				 // dynamicSheet.close();
				//Obtenerdetallenota(idpedido);
				app.dialog.close();
				app.router.navigate("/home/");
	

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

function Imprimir() {
 
		var carpeta=localStorage.getItem('carpetareporte');

		var idpedido=localStorage.getItem('pedido');
		var datos="idpedido="+idpedido;
		var pagina = "ticketproduccion.php";
		$.ajax({
		type: 'GET',
		dataType: 'json',
		url: urlphpapp+carpeta+'/php/'+pagina,
		data:datos,
		async:false,
		success: function(datos){
				
			var rutanota=datos.nota;
			var rutaarchivo=urlphpapp+carpeta+'/php/'+'notasproduccion/'+rutanota;
			showArchivo(rutaarchivo);

		},error: function(XMLHttpRequest, textStatus, errorThrown){ 
			var error;
				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
		}

	});


   // window.open(encodeURI(url), '_blank', 'location=yes');
	//var url="https://issoftware.com.mx/appismarket/php/notaremisions-20-04-2021.pdf";

    //showHelp(url);
}


function Imprimirventa() {

		var carpeta=localStorage.getItem('carpetareporte');


		var idpedido=localStorage.getItem('pedido');
		var datos="idpedido="+idpedido;
		var pagina = "ticketventa.php";
		$.ajax({
		type: 'GET',
		dataType: 'json',
		url: urlphpapp+carpeta+'/php/'+pagina,
		data:datos,
		async:false,
		success: function(datos){
				
			var rutanota=datos.nota;

			var rutaarchivo=urlphpapp+carpeta+'/php/'+'notas/'+rutanota;

			showArchivo(rutaarchivo);

		},error: function(XMLHttpRequest, textStatus, errorThrown){ 
			var error;
				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
		}

	});


   // window.open(encodeURI(url), '_blank', 'location=yes');
	//var url="https://issoftware.com.mx/appismarket/php/notaremisions-20-04-2021.pdf";

    //showHelp(url);
}


function Imprimirnotaventa(argument) {
	var carpeta=localStorage.getItem('carpetareporte');
	var codigoserv= localStorage.getItem("codigoserv");



		var idpedido=localStorage.getItem('pedido');
		var datos="idpedido="+idpedido+"&codigoserv="+codigoserv;;
		var pagina = "notacompleta.php";
		$.ajax({
		type: 'GET',
		dataType: 'json',
		url: urlphpapp+carpeta+'/php/'+pagina,
		data:datos,
		async:false,
		success: function(datos){
				
			var rutanota=datos.nota;

			var rutaarchivo=urlphpapp+carpeta+'/php/'+'notacompleta/'+rutanota;

			showArchivo(rutaarchivo);

		},error: function(XMLHttpRequest, textStatus, errorThrown){ 
			var error;
				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
		}

	});


}

var inAppBrowserRef;

function showArchivo(url) {

/* var ref = cordova.InAppBrowser.open(''+url+'', '_blank', 'location=yes');
     ref.addEventListener('loadstart', function(event) { alert(event.url); });*/

var inAppBrowserRef;
var target = "_system";
var options = "location=yes,hidden=no,enableViewportScale=yes,toolbar=no,hardwareback=yes";
inAppBrowserRef = cordova.InAppBrowser.open(url, target, options); 

  /* var ref = cordova.InAppBrowser.open(''+url+'', '_system', 'location=yes');
        ref.addEventListener('loadstart', function(event) { alert(event.url); });
*/
        /*  var ref = window.open(url, 'location=yes');
         ref.addEventListener('loadStartCallBack', function(event) { alert('start: ' + event.url); });
         ref.addEventListener('loadStopCallBack', function(event) { alert('stop: ' + event.url); });
         ref.addEventListener('loadErrorCallBack', function(event) { alert('error: ' + event.message); });
         ref.addEventListener('exit', function(event) { alert(event.type); });*/
}

function loadStartCallBack() {

    $('#status-message').text("loading please wait ...");

}

function loadStopCallBack() {

    if (inAppBrowserRef != undefined) {

        inAppBrowserRef.insertCSS({ code: "body{font-size: 25px;}" });

        inAppBrowserRef.executeScript({ code: "\
            var message = 'this is the message';\
            var messageObj = {my_message: message};\
            var stringifiedMessageObj = JSON.stringify(messageObj);\
            webkit.messageHandlers.cordova_iab.postMessage(stringifiedMessageObj);"
        });

        $('#status-message').text("");

        inAppBrowserRef.show();
    }

}

function loadErrorCallBack(params) {

    $('#status-message').text("");

    var scriptErrorMesssage =
       "alert('Sorry we cannot open that page. Message from the server is : "
       + params.message + "');"

    inAppBrowserRef.executeScript({ code: scriptErrorMesssage }, executeScriptCallBack);

    inAppBrowserRef.close();

    inAppBrowserRef = undefined;

}

function executeScriptCallBack(params) {

    if (params[0] == null) {

        $('#status-message').text(
           "Sorry we couldn't open that page. Message from the server is : '"
           + params.message + "'");
    }

}

function beforeloadCallBack(params, callback) {

    if (params.url.startsWith("http://www.example.com/")) {

        // Load this URL in the inAppBrowser.
        callback(params.url);
    } else {

        // The callback is not invoked, so the page will not be loaded.
        $('#status-message').text("This browser only opens pages on http://www.example.com/");
    }

}

function messageCallBack(params){
    $('#status-message').text("message received: "+params.data.my_message);
}


function ListarProvedores() {
	
		var codigoserv= localStorage.getItem("codigoserv");


	var datos="codigoserv="+codigoserv;
		var pagina = "ObtenerProveedoresadmin.php";

		$.ajax({
		type: 'POST',
		dataType: 'json',
		url: urlphp2+pagina,
		data:datos,
		async:false,
		success: function(datos){

			var proveedores=datos.proveedores;
				
			PintarProveedorespantalla(proveedores);
			


		},error: function(XMLHttpRequest, textStatus, errorThrown){ 
			var error;
				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
		}

	});

}

function PintarProveedorespantalla(proveedores) {
	  

  var html=` <div class="sheet-modal" style="height:500px!important;">
            <div class="toolbar">
              <div class="toolbar-inner">
                <div class="left">

                <span style="color:black;margin-left:1em;font-size: 14px;
    font-weight: bold;">Selecciona proveedor</span></div>
                <div class="right">
                  <a class="link sheet-close">Cerrar</a>
                </div>
              </div>
            </div>
            <div class="sheet-modal-inner" style="
    overflow: scroll;">
              <div class="">
                <div class="list media-list ">
		          <ul id="listadocupones">


		      <li>
              <div class="item-content item-input">
              <div class="item-inner">

   
                </div>
              </div>
            </li>



        
              `;
     if (proveedores.length>0) {


    for (var i =0; i <proveedores.length; i++) {


      html+=` <li>
            <span  class="item-link item-content">
              <div class="item-media" onclick="MandarWhat(\'`+proveedores[i].celular+`\')">                                                                                                           
				<img style="margin:0px auto;" src="`+logowhapsap+`" width="30" />
             </div>
              <div class="item-inner">
              
                  <div class="item-title" style="font-weight:bold;padding-left:2em;" onclick="MandarWhat(\'`+proveedores[i].celular+`\')">`+proveedores[i].nombre+`</div>
                  <div class="item-after"></div>
              
                <div class="item-subtitle" style="padding-left:2em;" onclick="MandarWhat(\'`+proveedores[i].celular+`\')">`+proveedores[i].celular+`</div>

              `;
               

              html+=`
              </div>

               

            </li>`;
                 


      

    }



  


     html+=`
       <div class="block block-strong row">
        <div class="col"><a class="button convert-form-to-data" onclick="CerrarM()" >Cancelar</a></div>
      </div>

    `;

  }else{

    html+=` <li>
            <a href="#" class="item-link item-content">
              <div class="item-media"><img src="`+logowhapsap+`" width="30" /></div>
              <div class="item-inner">
                <div class="item-title-row">
                  <div class="item-title">Lo sentimos</div>
                  <div class="item-after"></div>
                </div>
                <div class="item-subtitle"></div>
                <div class="item-text">Por el momento no se encuentran proveedores disponibles</div>
              </div>
            </a></li>`;

  }

             html+=`


		        </ul>
		      </div>
             </div>
            </div>
          </div>`;
  

     dynamicSheet = app.sheet.create({
        content: html,
        // Events
        on: {
          open: function (sheet) {
            console.log('Sheet open');
          },
          opened: function (sheet) {
            

           
          },
        }
      });


    dynamicSheet.open();



}
function CerrarM() {

	 dynamicSheet.close();
}


function MandarWhat(celular) {



	 app.dialog.create({
		    title: '',
		    text:'Captura el tiempo de recolección',
		    content: '<div class="dialog-input-field item-input"><div class=""><input type="text" id="txtminutos" style="height: 4em;width: 100%;text-align:center; border-radius: 10px;border: 1px solid #e4e6e9;color: black;" placeholder="" value=""></div></div>',

		        buttons: [
		          {
		          text: 'Cerrar',
		          },
		          {
		          text: 'Enviar',
		            },
		            
		        ],

		          onClick: function (dialog, index) {

			            if(index === 0){

                  		
			            }
			            else if(index === 1){
			                //Button 2 clicked
			             Enviarwhat(celular);
			            }
			          
			        },
		          verticalButtons: false,
		        }).open();
	 					$("#txtminutos").focus();
}

function Enviarwhat(celularproveedor) {
	var nota=JSON.parse(localStorage.getItem('datosnota'));

	var minutos=$("#txtminutos").val();
	var empresa=nota.empresa+'%0A';
	var nombresucursal=nota.sucursal+'%0A';
	var fechahorapedido=nota.fechapedidoformato+'%0A';
	var folio=nota.folio+'%0A';
	var nombrecliente=nota.nombre+' '+nota.paterno+' '+nota.materno+'%0A';
	var celular=nota.celular+'%0A';
	var direcciondeenvio=nota.direcciondeenvio+'%0A';

	var mensaje='SOLICITUD IS U-ORDER'+'%0A';
		mensaje+='Empresa: '+empresa;
		mensaje+='Sucursal: '+nombresucursal;
		mensaje+='Fecha de pedido: '+fechahorapedido;
		mensaje+='Folio: '+folio;
		mensaje+='Cliente: '+nombrecliente;
		mensaje+='Celular: '+celular;
		mensaje+='Dirección:'+direcciondeenvio;
		mensaje+=minutos;

		window.open('whatsapp://send?phone='+celularproveedor+'&text='+mensaje+'','_system');

}
