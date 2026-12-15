
// Dom7
var $$ = Dom7;

// Theme
var theme = 'auto';
if (document.location.search.indexOf('theme=') >= 0) {
	theme = document.location.search.split('theme=')[1].split('&')[0];
}

// Init App
var app = new Framework7({
	id: 'io.framework7.mobileux',
	root: '#mobileux',
	theme: theme,
	data: function () {
		return {
			user: {
				firstName: 'John',
				lastName: 'Doe',
			},
		};
	},
	methods: {
		helloWorld: function () {
			app.dialog.alert('Hello World!');
		},
	},
	routes: routes,
	vi: {
		placementId: 'pltd4o7ibb9rc653x14',
	}
});

/* show hide app loader */
/*app.preloader.show();
$(window).on('load', function () {
	app.preloader.hide();
})*/

/* page inside iframe just for demo app */
if (self !== top) {
	$('body').addClass('max-demo-frame')
}




 var pictureSource;   // picture source
 var destinationType; // sets the format of returned value
 var urlphp2;
 var urlphp;
 var urlimagenes;
 var urlimagendefault;
 var urlimagenlogo;
 var imagenlogin;
 var urlphpapp;
 var logowhapsap;
 var codigoserv;
 var servidor;
 var rutaserver;
 var configuracionServidorPendiente = null;
 var inicioSucursalesPendiente = false;
$(document).ready(function() {

	
    // are we running in native app or in a browser?
    window.isphone = false;
    if(document.URL.indexOf("http://") === -1 
        && document.URL.indexOf("https://") === -1) {
        window.isphone = true;
    }

    onDeviceReady();






});


// Handle Cordova Device Ready Event
/*$$(document).on('deviceready', function() {*/
    //console.log("Device is ready!");
 

        var claveapp = "@aplicacion";
        var intervalo=0;
        var intervalo2=0;
        var intervalo4=0;
        var intervalo5=0;
        var intervalo6=0;
        var produccion = 1;
        var version='1.1.31';

       


function onDeviceReady() {
 if (urlphp2) return $.Deferred().resolve().promise();
 if (configuracionServidorPendiente) return configuracionServidorPendiente.promise();
 var configuracion = $.Deferred();
 configuracionServidorPendiente = configuracion;

 if (produccion == 0) {
      codigoservicio='00';

    }else{
      codigoservicio='170';
    }
 
    var datos="clave=issoftware"+"&codservicio="+codigoservicio;
  $.ajax({
    type: 'POST',
    dataType: 'json',
    url: 'https://iss2.mx/is-admin/Obtenerdatosservidor.php',
    crossDomain: true,
    cache: false,
    timeout: 15000,
    data:datos,
  
    success: function(resp){
    if (resp.vigente != 1 || (produccion != 0 &&
        (!resp.datosservidor || !resp.datosservidor.urlapp || !resp.datosservidor.carpetaapp))) {
        configuracionServidorPendiente = null;
        configuracion.reject();
        return;
    }
		
    var puertosockect="";
    var carpetaapp="";
    codigoserv=codigoservicio;
	var servidor="";
	var puertosocket="";
    if (resp.datosservidor!=null) {
    	  servidor=resp.datosservidor.urlapp;
         puertosocket=resp.datosservidor.puertosocket;
         rutaserver=resp.datosservidor.urlapp;
         puertosockect=resp.datosservidor.puertosocket;
         carpetaapp=resp.datosservidor.carpetaapp;
	
    }else{

    	 server="http://localhost:8888/is-market/";
        	//var urlphp = "http://localhost:8888/is-market/app/php/"; 
            urlimagenes = "http://localhost:8888/is-market/www/catalogos/"; 
        	urlphp2 = "http://localhost:8888/is-market/app/php/administrador/"; 
        	imagenlogin = "http://localhost:8888/is-market/www/images/loginapp.png"; 
        	urlphpapp = "http://localhost:8888/is-market/";
        	logowhapsap="http://localhost:8888/is-market/www/images/whatsapp.png";

    }
   

        localStorage.setItem('servidor',servidor);
        localStorage.setItem('puertosocket',puertosocket);


      if (resp.vigente==1) {


	  if (produccion == 0)
        {
        	  
		var valorcod=localStorage.getItem("codigoserv");
				    codigoserv=valorcod+'/';


      	

			server="http://localhost:8888/is-market/";
        	//var urlphp = "http://localhost:8888/is-market/app/php/"; 
            urlimagenes = "http://localhost:8888/is-market/www/catalogos/"; 
        	urlphp2 = "http://localhost:8888/is-market/app/php/administrador/"; 
        	imagenlogin = "http://localhost:8888/is-market/www/images/loginapp.png"; 
        	urlphpapp = "http://localhost:8888/is-market/";
        	logowhapsap="http://localhost:8888/is-market/www/images/whatsapp.png";


        	//var urlsistema = "http://192.168.8.106/svnonline/aexa/www/sisadmin/"; 
        }else
        {


			if (localStorage.getItem("codigoserv")!=undefined && localStorage.getItem("codigoserv")) {

				valorcod=localStorage.getItem("codigoserv");
				codigoserv=valorcod+'/';


			}else{
				codigoserv="";

			}
        	urlphp2 = rutaserver+"/IS-U-ORDER/app/"+carpetaapp+"/administrador/";

        	urlphp = rutaserver+"/IS-U-ORDER/app/isuorder_pepers/php/";
        	urlimagenes = rutaserver+"/IS-U-ORDER/catalogos/"; 
        	urlimagendefault=rutaserver+"/IS-U-ORDER/images/sinimagen.png";
        	urlimagenlogo=rutaserver+"/IS-U-ORDER/images/sinimagenlogo.png";

        	imagenlogin = rutaserver+"/IS-U-ORDER/images/loginapp.png";

        	urlphpapp = rutaserver+"/IS-U-ORDER/app/";
			logowhapsap=rutaserver+"/IS-U-ORDER/images/whatsapp.png";

        }

        
 		ObtenerConfiEmpresa();
		if (window.FirebasePlugin) {
			try { getToken(); } catch (error) { console.error('Error al obtener el token:', error); }
		}

 		  var tokenfirebase=localStorage.getItem('tokenfirebase');


	localStorage.setItem('idsucursales',0);
	localStorage.setItem('rutaine',0);

	localStorage.setItem('confecha',0);
  	localStorage.setItem('condirecionentrega',0);
  	localStorage.setItem('idtipodepago',0);
    localStorage.setItem('llevafoto',0);
    localStorage.setItem('rutacomprobante','');
    localStorage.setItem('idopcionespedido',0);
	localStorage.setItem('iddireccion',0);
   // pictureSource=navigator.camera.PictureSourceType;
   // destinationType=navigator.camera.DestinationType;


    if (Framework7.device.ios) {
    	localStorage.setItem("SO", "ios");
    }

    if (Framework7.device.android) {
    	localStorage.setItem("SO", "android");
    }

    if (Framework7.device.desktop) {
    	localStorage.setItem("SO", "desktop");
    }

   // ObtenerConfiEmpresa();
        if (window.device && window.device.uuid) {
            localStorage.setItem("UUID", window.device.uuid);
        }
        configuracionServidorPendiente = null;
        configuracion.resolve();

  }


   },error: function(XMLHttpRequest, textStatus, errorThrown){
        configuracionServidorPendiente = null;
        console.error('Error al obtener la configuración del servidor:', textStatus, errorThrown);
        configuracion.reject();
      }
    });
    return configuracion.promise();



}





function actualizarSucursalesAlReanudar() {
    if (localStorage.getItem('id_useradmin') && $('.page-current[data-name="inicio"]').length) {
        if (urlphp2) {
            ObtenerSucursales();
        } else {
            iniciarPantallaSucursales();
        }
    }
}

document.addEventListener('deviceready', function() {
    if (navigator.camera) {
        pictureSource = navigator.camera.PictureSourceType;
        destinationType = navigator.camera.DestinationType;
    }
    if (window.device && window.device.uuid) {
        localStorage.setItem('UUID', window.device.uuid);
    }
    document.addEventListener('resume', actualizarSucursalesAlReanudar, false);
}, false);
window.addEventListener('online', actualizarSucursalesAlReanudar, false);

$$(document).on('page:init','.page[data-name="index"]',function(e)
{

		onDeviceReady().done(ObtenerConfiEmpresa);
 		//ObtenerrutaReporte();

 	var session=localStorage.getItem('session');



   if (session==1) {

   		app.router.navigate("/inicio/");

   }else{

   	localStorage.setItem('pregunta',0);

   	   //app.router.navigate("/");

   }
	

});


$$(document).on('page:init','.page[data-name="aviso"]',function(e)
{

	

});





function iniciarPantallaSucursales() {
    if (inicioSucursalesPendiente) return;
    inicioSucursalesPendiente = true;
    onDeviceReady().done(function() {
    inicioSucursalesPendiente = false;
	myStopFunction(intervalo);
	myStopFunction(intervalo6);
	localStorage.setItem('buscador',0);
	
	ObtenerSucursales();
	ObtenerConfiVersion();
	ObtenerrutaReporte();
	$('.badge6').css('aadisplay','none');

	intervalo5=setInterval("ObtenerCantidadNuevasAdmin()",5000);

	var pregunta=localStorage.getItem('pregunta');

		if (pregunta==0) {

	   app.dialog.confirm('','¿Desea mantener la sesión activa?', function () {

	      localStorage.setItem('session',1);

	   	  localStorage.setItem('pregunta',1);

          app.dialog.alert('','Se guardo la sesión'); 

        });

		}
		$(".menuoculto").css('display','none');

			//Contarcarrito();
			//ContarPedidospendientes();

		if (localStorage.getItem("codigoserv")!=undefined && localStorage.getItem("codigoserv")) {

				var valorcod=localStorage.getItem("codigoserv");
				    codigoserv=valorcod+'/';



			}

			
 		//ObtenerTodospedidosAdmin();

 		var nombre=localStorage.getItem('nombre');
 			$("#nombreusuario").text('¡Hola '+nombre+'!');

 		if (nombre.length>10) {

 			$("#nombreusuario").css('width','20em');
 		}

 			myStopFunction(intervalo4);
			intervalo4=setInterval("ObtenerSucursales()",4000);
    }).fail(function() {
        inicioSucursalesPendiente = false;
        console.error("No se pudo cargar la configuración del servidor.");
    });
}

$$(document).on('page:init','.page[data-name="inicio"]',function(e) {
    iniciarPantallaSucursales();
});


$$(document).on('page:init','.page[data-name="home"]',function(e)
{
		var idsucursales=localStorage.getItem('idsucursales');
		$("#txtfechainicial").val('');
		$("#txtfechafinal").val('');
				localStorage.setItem('filtrado',0);

		localStorage.setItem('fechainicial','');
		localStorage.setItem('fechafinal','');
		localStorage.setItem('buscador',0);

			 var session=localStorage.getItem('session');

   			FiltrarpedidosAdmin('0,1',1);
   			fechahoraactualboton();
			var nombresucursal=localStorage.getItem('nombresucursal');

		$(".nombresucursal2").text(nombresucursal);
  			// Contarcarrito();


  	intervalo=setInterval("FiltrarpedidosAdmin('0,1',1)",1000);
			
  	intervalo2=setInterval("FiltrarpedidosAdmin2('0,1',1)",2000);

	 
	  
//ContarPedidospendientes();
});


$$(document).on('page:init','.page[data-name="todospedidos"]',function(e)
{
				myStopFunction(intervalo);
				myStopFunction(intervalo4);
				myStopFunction(intervalo6);
				localStorage.setItem('filtrado',1);
			var idsucursales=localStorage.getItem('idsucursales');

			 var session=localStorage.getItem('session');
			

			 ObtenerFechaInicialFinal();

			 $("#buscados").css('display','none');
			 $("#listadopedidos2").css('display','none');


   			//FiltrarpedidosAdminFecha(0,0);
			var nombresucursal=localStorage.getItem('nombresucursal');

		$(".nombresucursal2").text(nombresucursal);

		if (localStorage.getItem('fechainicial')!='' && localStorage.getItem('fechafinal')!='') {

			var fechainicial=localStorage.getItem('fechainicial');
			var fechafinal=localStorage.getItem('fechafinal');
			$("#txtfechainicial").val(fechainicial);
			$("#txtfechafinal").val(fechafinal);

			BuscarFechas();
		}
			
	  
//ContarPedidospendientes();
});

$$(document).on('page:init','.page[data-name="detallecategoria"]',function(e)
{
		var nombresucursal=localStorage.getItem('nombresucursal');
		$("#nombresucursal1").text(nombresucursal);
		Contarcarrito();

   		ObtenerListadoCategoria2();
   		var categoriaid=localStorage.getItem('idcategoria');
   		ObtenerPaquetesCategoria(categoriaid);

//ContarPedidospendientes();
 


});


$$(document).on('page:init','.page[data-name="promociones"]',function(e)
{
		var nombresucursal=localStorage.getItem('nombresucursal');
		$("#nombresucursal1").text(nombresucursal);
		Contarcarrito();
   		ObtenerPaquetesPromociones();

//ContarPedidospendientes();


});


$$(document).on('page:init','.page[data-name="detallepaquete"]',function(e)
{
	myStopFunction(intervalo);
		myStopFunction(intervalo6);

   			
   			var paqueteid=localStorage.getItem('idpaquete');

   			detallepaquete(paqueteid);

   		
});

$$(document).on('page:init','.page[data-name="dashboard"]',function(e)
{

	//homepage
	var id_user=localStorage.getItem("id_user");

	var nombre=localStorage.getItem('nombre');
	var paterno=localStorage.getItem('paterno');
	var materno= localStorage.getItem('materno');

	var completo=nombre+' '+paterno+' '+materno;

	$("#nombreusuario").text(completo);

	CargarFoto();


});

function CargarFoto() {

	var foto=localStorage.getItem("foto");


	if (foto!='null' && foto!='') {

		$("#imagenusuario").attr('src',urlphp+"upload/perfil/"+foto);
		$("#imagenusuario2").attr('src',urlphp+"upload/perfil/"+foto);
		$("#imagencliente").attr('src',urlphp+"upload/perfil/"+foto);

	}else{

		$("#imagenusuario").attr('src','img/icon-usuario.png');
		$("#imagenusuario2").attr('src','img/icon-usuario.png');

		$("#imagencliente").attr('src','img/icon-usuario.png');

	}

}


$$(document).on('page:init', '.page[data-name="carrito"]', function (e) {  
	console.log('listadocarrito');


		leerLocalStorage();	

		var nombresucursal=localStorage.getItem('nombresucursal');

		$("#nombresucursal").text(nombresucursal);

});	

$$(document).on('page:init','.page[data-name="validacion"]',function(e)
{

	var nombre=localStorage.getItem('nombre');
	var paterno=localStorage.getItem('paterno');
	var materno= localStorage.getItem('materno');

	var completo=nombre+' '+paterno+' '+materno;

	$("#nombreusuario").text(completo);
	CargarFoto();

		var pregunta=localStorage.getItem('pregunta');

		if (pregunta==0) {

	   app.dialog.confirm('','¿Desea mantener la session activa?', function () {

	      localStorage.setItem('session',1);

	   	  localStorage.setItem('pregunta',1);

          app.dialog.alert('','Se guardo la sesión'); 

        });

		}
	ObtenerListadoTorneos();

});


$$(document).on('page:init','.page[data-name="registrarse"]',function(e)
{

	/*ObtenerNiveles();
	ObtenerPosiciones();
*/
	phoneFormatter('v_telefono');
	
	phoneFormatter('v_celular');
	ObtenerPais(0);
	/*$("#v_pais").attr('disabled',true);
	$("#v_estado").attr('disabled',true);
	$("#v_municipio").attr('disabled',true);*/

});


$$(document).on('page:init','.page[data-name="nuevadireccion"]',function(e)
{

	/*ObtenerNiveles();
	ObtenerPosiciones();
*/
	
	ObtenerPais(0);
	$("#v_pais").attr('disabled',true);
	$("#v_estado").attr('disabled',true);
	$("#v_municipio").attr('disabled',true);

});

$$(document).on('page:init','.page[data-name="subirpago"]',function(e)
{

	ObtenerPagos();
	ObtenerListadoPagos();



});



$$(document).on('page:init','.page[data-name="notificacion"]',function(e)
{
		myStopFunction(intervalo);
		myStopFunction(intervalo2);
		myStopFunction(intervalo5);
		myStopFunction(intervalo4);

	localStorage.setItem('idnotificacionadmin',0);
	ObtenerListadoNotificaciones();

	intervalo6=setInterval('ObtenerListadoNotificaciones()',1000);

});


$$(document).on('page:init','.page[data-name="verificacion"]',function(e)
{

	var email=localStorage.getItem('email');
	$("#v_email").val(email);



});


$$(document).on('page:init','.page[data-name="miperfil"]',function(e)
{
	ObtenerdatosPerfil();
	CargarFoto();
});

$$(document).on('page:init','.page[data-name="actualizardatos"]',function(e)
{
	/*ObtenerNiveles();
	ObtenerPosiciones();*/

	phoneFormatter('v_telefono');
	phoneFormatter('v_celular');

	ObtenerdatosPerfilActualizar();

});

	

$$(document).on('page:init', '.page[data-name="continuar"]', function (e) {  

	ObtenerOpcionespedido();
	ObtenerDirecciones();	
	Obtenertipodepagos();
	fechahoraactual();
 
	 /* calendarDateTime = app.calendar.create({
        inputEl: '#demo-calendar-date-time',
        timePicker: true,

        dateFormat: { month: 'numeric',day: 'numeric', year: 'numeric', hour: 'numeric', minute: 'numeric' },
      });*/

      if (localStorage.getItem('idopcionespedido')!=0) {

      		var confecha=localStorage.getItem('confecha');
      		var condirecionentrega=localStorage.getItem('condirecionentrega');
      		var  opciones=localStorage.getItem('idopcionespedido');
      	   	HabilitarOpciones(confecha,condirecionentrega,opciones);


      	   	if (condirecionentrega==1) {

      	   		if (localStorage.getItem('iddireccion')!=0) {

      	   			 var iddireccion=localStorage.getItem('iddireccion');
      	   		    $(".direenvios").attr('checked',false);
      	   		    $("#direccion_"+iddireccion).attr('checked',true);	
      	   		}
      	   		  

      	   	}

      }




    if (localStorage.getItem('idtipodepago')!=0) {

    	var llevafoto=localStorage.getItem('llevafoto');
	    var idtipopago=localStorage.getItem('idtipodepago');

    	HabilitarOpcionespago(idtipopago,llevafoto,0);

    	var ruta=localStorage.getItem('rutacomprobante');

    	if (ruta!='') {
    	 $(".check-list").css('display','block');
     	 var rutaimagen=urlphp+'upload/comprobante/'+ruta;

      $("#imagencomprobante").attr('src',rutaimagen);
      $("#aparecerimagen").css('display','block');
      $("#aparecerimagen").attr('onclick','VisualizarImagen(\''+rutaimagen+'\')');


    	}
    	
    }

      


});	

$$(document).on('page:init', '.page[data-name="continuarpedido"]', function (e) {  

	leerCarrito();
	
});

$$(document).on('page:init','.page[data-name="detallepedido"]',function(e)
{
		myStopFunction(intervalo);
		myStopFunction(intervalo2);
		 myStopFunction(intervalo5);
		 myStopFunction(intervalo4);
		myStopFunction(intervalo6);
	
	$(".iconowhatsap").attr('src',logowhapsap);
		 
	var idpedido=localStorage.getItem('pedido');


	Obtenerdetallenota(idpedido);
			var variable=localStorage.getItem('buscador');

			if (variable==1) {

				$("#regresarpedido").attr('href','/todospedidos/');


			}else{

				$("#regresarpedido").attr('href','/home/');


			}

});

$$(document).on('page:init','.page[data-name="pedidos"]',function(e)
{
	console.log('pedidos')

	var id_user=localStorage.getItem('id_user');
	ObtenerTodospedidos(id_user);
	Filtrarpedidos(0);

	Contarcarrito();
	localStorage.setItem('idnota',0);
});


$$(document).on('page:init','.page[data-name="estatuspedidos"]',function(e)
{
	estatuspedidos();
	Contarcarrito();
//ContarPedidospendientes();
});
/*
$$(document).on('page:init','.page[data-name="detalletorneo"]',function(e)
{

	var idtorneo=localStorage.getItem('idtorneo');
	var id_user=localStorage.getItem('id_user');

	ObtenerAportaciones(idtorneo,id_user);
	//ObtenerJuegosTorneo(idtorneo,id_user);
	
	FiltrarJuegos(2);

});

$$(document).on('page:init','.page[data-name="detallejuego"]',function(e)
{

	var idjuego=localStorage.getItem('idjuego');

	detallejuego(idjuego);
	

});*/


/*
$$(document).on('page:init','.page[data-name="detallepago"]',function(e)
{
	   var idclientepago  = app.view.main.router.currentRoute.params.idclientepago;
	  alerta(idclientepago,'');

	});
*/






$$(document).on('page:init', '.page[data-name="descripcionnota"]', function (e) {

	var idcompra  = app.view.main.router.currentRoute.params.idcompra;
	//app.dialog.alert('El id de la compra es: '+idcompra,'Alerta');
	
	CompraFolio(idcompra);
	
});




$$(document).on('page:init', '.page[data-name="profile"]', function (e) {
	$(".dynamicsparkline").sparkline([5, 6, 7, 2, 0, 4, 2, 5, 6, 7, 2, 0, 4, 2, 4], {
		type: 'bar',
		height: '25',
		barSpacing: 2,
		barColor: '#a9d7fe',
		negBarColor: '#ef4055',
		zeroColor: '#ffffff'
	});
});

$$(document).on('page:init', '.page[data-name="project-detail"]', function (e) {
	$(".dynamicsparkline").sparkline([5, 6, 7, 2, 0, 4, 2, 5, 6, 7, 2, 0, 4, 2, 4], {
		type: 'bar',
		height: '25',
		barSpacing: 2,
		barColor: '#a9d7fe',
		negBarColor: '#ef4055',
		zeroColor: '#ffffff'
	});


});



      // create searchbar
    
   



