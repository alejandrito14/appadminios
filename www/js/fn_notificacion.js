function ObtenerCantidadNuevasAdmin() {


	var id_useradmin=localStorage.getItem('id_useradmin');
	var codigoserv= localStorage.getItem("codigoserv");

		var datos="iduseradmin="+id_useradmin+"&codigoserv="+codigoserv;
		var pagina = "ObtenerNuevasNotificacionesAdmin.php";
		if(id_useradmin!=null){
		$.ajax({
		type: 'POST',
		dataType: 'json',
		url: urlphp2+pagina,
		data:datos,
		async:false,
		success: function(resultado){

			console.log(resultado);
			$(".badge6").text(resultado.respuesta);

			if (resultado.respuesta>0) {

				$('.badge6').css('display','block');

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
	
}


function ObtenerListadoNotificaciones() {
	
		var id_useradmin=localStorage.getItem('id_useradmin');

		var codigoserv= localStorage.getItem("codigoserv");

		var datos="iduseradmin="+id_useradmin+"&codigoserv="+codigoserv;;
	
		var pagina = "ObtenerNotificacionesAdmin2.php";

		$.ajax({
		type: 'POST',
		dataType: 'json',
		url: urlphp2+pagina,
		data:datos,
		async:false,
		success: function(resultado){
			var r=resultado.respuesta;
			PintarNotificaciones(r);
			

		},error: function(XMLHttpRequest, textStatus, errorThrown){ 
			var error;
				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
		}

	});
}

function PintarNotificaciones(r) {

		var html='';
	if (r.length>0) {
		for (var i = 0; i <r.length; i++) {

			var dividir=r[i].texto.split('|');

			if (r[i].estatus==0) {

				background='background: #ececec';
				palomita='<span style="color: red;"  class="material-icons material-icons-round">fiber_manual_record</span>';
				negritas='font-weight: bold;';
			}else{

				background='background: #fefefe';
				palomita='<span style="color: green;" class="material-icons material-icons-round">check_circle</span>';
				negritas='';
			}

			html+=`

				 <li style="`+background+`;border-radius: 10px;    margin-top: 1em;
    margin-bottom: 1em;" >
            <div class="item-content">
              <div class="item-media">`+palomita+`</div>
              <div class="item-inner">
                <div class="item-title-row">
                  <div class="item-title"></div>
                </div>
                <div onclick="CambiarEstatusNotificacion(`+r[i].idnotificacionadmin+`)">
                	<div class="item-subtitle" style="`+negritas+`" >`+dividir[0]+`</div>

                		<div class="item-subtitle" style="`+negritas+`">`+dividir[1]+`</div>
                	    <div class="item-subtitle" style="`+negritas+`">`+dividir[2]+`</div>

                	    <div id="informacion_`+r[i].idnotificacionadmin+`" style="display:none;">`;


						           if (r[i].habilitarsumaenvio==1) {
						            	var costo=r[i].datoscosto;
						            	dividircosto=costo.split('|');
						            	var costofinal=dividircosto[3];

						            	r[i].total=parseFloat(r[i].total)+parseFloat(costofinal);

						            }

						           if (r[i].sumatotalapagar!=null ) {

						           	r[i].total=r[i].sumatotalapagar;
						           }

						            
                	html+=`    <div class="item-subtitle" style="`+negritas+`">$`+formato_numero(r[i].total,2,'.',',')+`</div>
                				<div class="item-subtitle" style="`+negritas+`">`+r[i].opcionelegida+`</div>

                				<div class="item-subtitle" style="`+negritas+`">`+r[i].fechaformato+`</div>

                	</div>

                </div>


              </div>

               <div class="item-after">
              <span id="span_`+r[i].idnotificacionadmin+`" class="material-icons material-icons-outlined" onclick="Visualizarpagina(`+r[i].idnotificacionadmin+`)" style="
				    float: right;
				    
				">add_circle</span>
				</div>
            </div>
          </li>
        
	        	
	            
           
			`;


		}


		$("#listadonotificaciones").html(html);

	}else{



	}


	/*if (localStorage.getItem('idnotificacionadmin')!=0 && localStorage.getItem('idnotificacionadmin')!='') {
			var idnotificacionadmin=localStorage.getItem('idnotificacionadmin');
			$("#span_"+idnotificacionadmin).text('remove_circle');
			$("#informacion_"+idnotificacionadmin).css('display','block');


		}*/
}

function Visualizarpagina(idnotificacionadmin) {
		
	if (localStorage.getItem('idnotificacionadmin')==idnotificacionadmin) {
			
			$("#span_"+idnotificacionadmin).text('add_circle');
			$("#informacion_"+idnotificacionadmin).css('display','none');

			localStorage.setItem('idnotificacionadmin',0);
	}else{
	
		CambiarEstatusNotificacion(idnotificacionadmin);

	}




}

function CambiarEstatusNotificacion(idnotificacionadmin) {
		var codigoserv= localStorage.getItem("codigoserv");

		var datos="idnotificacionadmin="+idnotificacionadmin+"&codigoserv="+codigoserv;
		var pagina = "CambiarEstatusNotificacionAdmin.php";

		$.ajax({
		type: 'POST',
		dataType: 'json',
		url: urlphp2+pagina,
		data:datos,
		async:false,
		success: function(resultado){
		
				ObtenerListadoNotificaciones();
			$("#informacion_"+idnotificacionadmin).css('display','block');
			$("#span_"+idnotificacionadmin).text('remove_circle');
			localStorage.setItem('idnotificacionadmin',idnotificacionadmin);

		},error: function(XMLHttpRequest, textStatus, errorThrown){ 
			var error;
				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
		}

	});
}

function DesplegarDetallenota(idpedido,idnotificacionadmin) {
	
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
			
			ColocarDetalle(paquete,descripcion,idnotificacionadmin);


		},error: function(XMLHttpRequest, textStatus, errorThrown){ 
			var error;
				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
		}

	});
}

function ColocarDetalle(paquete,descripcion,idnotificacionadmin) {

	ObtenerListadoNotificaciones();


	var html=`
	<p style="margin-left:1em;"><span style="font-weight:bold;">Sucursal: </span><span style="" id="sucursal">`+paquete.sucursal+`</span></p>
	<p style="margin-left:1em;"><span style="font-weight:bold;">Folio: </span><span style="" id="foliopedido">`+paquete.folio+`</span></p>
	`;

	$("#textocon_"+idnotificacionadmin).html(html);

	$("#texto_"+idnotificacionadmin).css('display','block');

}