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
		var pagina = "Cambiarestatuspedido2.php";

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

