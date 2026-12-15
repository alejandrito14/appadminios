var arrayimagenes=[];
var arraycomentarios1=[];
var intervalo=0;
function ObtenerTodospedidosAdmin() {

	var estatus="";
		var idsucursales=localStorage.getItem('idsucursales');
		var codigoserv= localStorage.getItem("codigoserv");



		var datos="idsucursales="+idsucursales+"&estatus="+estatus+"&codigoserv="+codigoserv;
		var pagina = "ObtenerTodosPedidosadmin4.php";

		$.ajax({
		type: 'POST',
		dataType: 'json',
		url: urlphp2+pagina,
		data:datos,
		async:false,
		success: function(datos){

			var notas=datos.respuesta;
	
			ContadordePedidos(notas);

		},error: function(XMLHttpRequest, textStatus, errorThrown){ 
			var error;
				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
		}

	});
}


function ContadordePedidos(datos) {
	var pendientes=0;
	var entregados=0;
	var cancelados=0;

	if (datos.length>0) {
	for (var i =0; i <datos.length; i++) {

		if (datos[i].estatus==0) {
			pendientes++;
		}
		if (datos[i].estatus==1) {
			entregados++;
		}
		if (datos[i].estatus==3) {
			cancelados++;
		}

	}
}

$("#divpendiente").html(pendientes);
$("#diventregado").html(entregados);
$("#divcancelado").html(cancelados);


}
function PintarNotas(datos,dia1) {

	console.log('entro pintar notas');
	
	var html='';

	if (datos.length>0){

			localStorage.setItem('listadopedidos',JSON.stringify(datos));
	for (var i =0; i <datos.length; i++) {

		var colorf="";

		
		if (datos[i].estatus==0) {
			colorf="red";//pendiente
		}
		if (datos[i].estatus==1) {
			colorf="#f5a640";//aceptado
		}

		if (datos[i].estatus==2) {
			colorf="#44a540";//enviado
		}






		if(i % 2 != 0){

		color='background:#f3f3f3;';

		}else{
		color='background:#dfdfdf;';



		}

		if (datos[i].estatus==3) {

			
			datos[i].folio='<del>'+datos[i].folio+'</del>';
			colorf="#550781";//cancelado

            }

          if (datos[i].nuevototal!=0 && datos[i].nuevototal!=null ) {
              	datos[i].total=parseFloat(datos[i].nuevototal);

              }


           if (datos[i].habilitarsumaenvio==1 && datos[i].datoscosto!='') {
            	var costo=datos[i].datoscosto;
            	dividircosto=costo.split('|');
            	var costofinal=dividircosto[3];

            	datos[i].total=parseFloat(datos[i].total)+parseFloat(costofinal);

            }  


            

              if (datos[i].sumatotalapagar!=null && datos[i].sumatotalapagar!=0) {
              	
              	datos[i].total=datos[i].sumatotalapagar;

              } 
		
		html+=`
          <li class="pedidosli  clases`+datos[i].idnota_remision+`" onclick="ObtenerdetallenotaPantalla(`+datos[i].idnota_remision+`)">

          	<div style="`+color+`border-radius:40px;">
           
              <div class="item-inner">
                <div class="item-title-row">

                  <div class="item-title">
                  <div class="" style="float:left;margin-left: 2em; color: black; margin-right: 1em;margin-top: .6em;">
                  <span style="background:`+colorf+`;border-radius:10px;color:white;padding: .2em;font-weight: bold;font-size:25px;">`+datos[i].folio+`</span>
	                    <div class="" style=" color: black; margin-right: 1em;font-size:23px;">
	                 <span style="white-space: break-spaces;">`+datos[i].nombre+' '+datos[i].paterno+`</span>
	                 <p style="font-size:16px;margin:0;">`+datos[i].celular+`</p>

	                  </div>
	                  <div class="">
		                  <div class="row" style="">
		                  	<div class="col">`;
		                  if (datos[i].horapedido!='') {

		                 	html+=`<div class="fondohora"><span class=" iconospeque pend"></span>`+datos[i].horapedido+'</div>';;

		                 	}

		                 	html+=`</div>`;

		                 	html+=`<div class="col">`
		                 	if (datos[i].horaaceptado!='') {

		               		 html+=`<div class="fondohora"><span class=" iconospeque acep"></span>`+datos[i].horaaceptado+'</div>';

		                 	}

		                 	html+=`</div>`;
		                 	html+=`<div class="col">`;
		                 	if (datos[i].horanenviado!='') {

		                 	html+=`<div class="fondohora"><span class=" iconospeque envi"> </span>`+datos[i].horanenviado+'</div>';

		                 	}

		                 	html+=`</div>`;

		               html+= `</div>

	                  <div class="row" style="margin-top:1em;">
	                  
	                 	<div class="col">`;

	                 	if (datos[i].minutotrasncurrido1!='') {

	                 	html+=`<div class="minutotranscurrido">`+datos[i].minutotrasncurrido1+'</div>';

	                 	}

	                 	html+=`</div>
	                	<div class="col">`;

	                	if (datos[i].minutotrasncurrido2!='') {

	                 	html+=`<div class="minutotranscurrido2">`+datos[i].minutotrasncurrido2+'</div>';

	                 	}
	                	html+=`</div>
	                 </div>
	                 </div>`;



	                html+=`<div class="row">
	                			 <div class="col-60">
	                			 <div style="
	                					    width: 100%;
	                					    white-space: normal;
	                					">`+datos[i].opcionelegida+`
	                			 </div>
	                			 </div><div class="col-20">
	                			 <div style="" class="precionota">$`+formato_numero(datos[i].total,2,'.',',')+`</div>
	                			 </div>
	              
	                		</div>`;					


	               html+=`
	               	  <p>`+datos[i].fechapedido+`</p>`;
	               	  if (datos[i].confechaentrega==1) {

  				       html+=`
  				       <div class="row">
	               	   	<div class="col-50" style="    word-break: break-word;">Fecha/Hora entrega aprox.:</div>
	               	   	<div class="col">`+datos[i].fechaparaentrega+`</div>
	               	   </div>
	               	   `;

	               	    html+=`
  				       <div class="row">
	               	   	<div class="col-50" style="    word-break: break-word;">Tiempo para la entrega:</div>
	               	   	<div class="col" style="font-size:16px;font-weight:bold;">`+datos[i].tiemporestante+`</div>
	               	   </div>
	               	   `;

	               	  }

                 
                 html+=` </div>
                  </div>

                  <div style="margin-right: 1em;
				    margin-left: 1em;
				    color: white;
				    font-weight: bold;font-size: 24px;"></div>
                  <div class="item-after" style="color:#042e62;font-weight: bold;font-size:16px;"></div>
                </div>

                </div>
               	<div id="" class="detallepedidocliente detallepedidonombre_`+datos[i].idnota_remision+`" style="">
               	
               	</div>

          </li>

          	<div id="detallepedido_`+datos[i].idnota_remision+`" class="detalle detallepedido_`+datos[i].idnota_remision+`" style="display:none;"></div>

          `;






			}

			html+=` <li class="" style="margin-top:4em;" >
				 <div class="item-inner">
	                <div class="item-title-row">

                  <div class="item-title">
                  <div class="" style="float:left;margin-left: 2em; color: black; margin-right: 1em;margin-top: .6em;">
                
                  <h2></h2>
                </div>
			</li>`;		

			}else{



		}

		if(dia1 == 0) {
		$("#listadopedidos").html('');

		$("#listadopedidos2").html(html);

		}

	if(dia1 == 1) {

			$("#listadopedidos").html(html);

			$("#listadopedidos2").html('');

	}

}

/*function Aceptados(){

	FiltrarpedidosAdmin(1,1);

}
function Pendientes(){

FiltrarpedidosAdmin(0,1);



}*/
function Todos(){

FiltrarpedidosAdmin('0,1',1);

  intervalo=setInterval("FiltrarpedidosAdmin('0,1',1)",1000);

}

function BuscarFechas() {
	FiltrarpedidosAdminFecha(0,0);
	 $("#buscados").css('display','block');
	 $("#listadopedidos2").css('display','block');

}

function FiltrarpedidosAdmin(estatus,dia1){
		var codigoserv= localStorage.getItem("codigoserv");

		//CambiarTabs(estatus,dia);
		var idsucursales=localStorage.getItem('idsucursales');
		var datos="idsucursales="+idsucursales+"&estatus="+estatus+"&dia="+dia1+"&codigoserv="+codigoserv;
		var pagina = "ObtenerTodosPedidosadmin5.php";

		$.ajax({
		type: 'POST',
		dataType: 'json',
		url: urlphp2+pagina,
		data:datos,
		async:false,
		success: function(datos){

			var notas=datos.respuesta;
			PintarNotas(notas,dia1);

		},error: function(XMLHttpRequest, textStatus, errorThrown){ 
			var error;
				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
		}

	});
}

function FiltrarpedidosAdmin2(estatus,dia1){
		var codigoserv= localStorage.getItem("codigoserv");

		var idsucursales=localStorage.getItem('idsucursales');
		var datos="idsucursales="+idsucursales+"&estatus="+estatus+"&dia="+dia1+"&codigoserv="+codigoserv;
		var pagina = "ObtenerTodosPedidosadmin5.php";

		$.ajax({
		type: 'POST',
		dataType: 'json',
		url: urlphp2+pagina,
		data:datos,
		async:false,
		success: function(datos){

			var notas=datos.respuesta;
			ContarNotas(notas,dia1);

		},error: function(XMLHttpRequest, textStatus, errorThrown){ 
			var error;
				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
		}

	});
}


function ContarNotas(datos,dia1) {

		var pendientes=0;
		var aceptados=0;
	
		for (var i =0; i <datos.length; i++) {


			if (datos[i].estatus==0) {
				pendientes++;
			}
			if (datos[i].estatus==1) {
				aceptados++;
			}


		}

		console.log('pen'+pendientes);

		$(".badge4").text(pendientes);
		$(".badge5").text(aceptados);

}

function FiltrarpedidosAdminFecha(estatus,dia1){
		var codigoserv= localStorage.getItem("codigoserv");

		//CambiarTabs(estatus,dia);
		var idsucursales=localStorage.getItem('idsucursales');
		var fechainicial=$("#txtfechainicial").val();
		var fechafinal=$("#txtfechafinal").val();

		localStorage.setItem('fechainicial',fechainicial);
		localStorage.setItem('fechafinal',fechafinal);
		localStorage.setItem('buscador',1);

		var datos="idsucursales="+idsucursales+"&estatus="+estatus+"&dia="+dia1+"&fechainicial="+fechainicial+"&fechafinal="+fechafinal+"&codigoserv="+codigoserv;
		var pagina = "ObtenerTodosPedidosadmin3.php";

		$.ajax({
		type: 'POST',
		dataType: 'json',
		url: urlphp2+pagina,
		data:datos,
		async:false,
		success: function(datos){

			var notas=datos.respuesta;
			PintarNotas2(notas,dia1);

		},error: function(XMLHttpRequest, textStatus, errorThrown){ 
			var error;
				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
		}

	});
}


function PintarNotas2(datos,dia1) {
	
	


	//console.log('entro pintar notas2');
	
	var html='';

	if (datos.length>0){

		localStorage.setItem('listadopedidos',JSON.stringify(datos));
	for (var i =0; i <datos.length; i++) {

		var colorf="";

		
		if (datos[i].estatus==0) {
			colorf="red";//pendiente
		}
		if (datos[i].estatus==1) {
			colorf="#f5a640";//aceptado
		}

		if (datos[i].estatus==2) {
			colorf="#44a540";//enviado
		}






		if(i % 2 != 0){

		color='background:#f3f3f3;';

		}else{
		color='background:#dfdfdf;';



		}

		if (datos[i].estatus==3) {

			
			datos[i].folio='<del>'+datos[i].folio+'</del>';
			colorf="#550781";//cancelado


            }

           if (datos[i].nuevototal!=0 && datos[i].nuevototal!=null ) {
              	datos[i].total=parseFloat(datos[i].nuevototal);

              }


           if (datos[i].habilitarsumaenvio==1 && datos[i].datoscosto!='') {
            	var costo=datos[i].datoscosto;
            	dividircosto=costo.split('|');
            	var costofinal=dividircosto[3];

            	datos[i].total=parseFloat(datos[i].total)+parseFloat(costofinal);

            }  

              



             if (datos[i].ivacompra!='' && datos[i].ivacompra!=0  && datos[i].ivacompra!=null) {
		      	var montofacturado=datos[i].montoafacturar;
		      	var ivacompra=datos[i].ivacompra;
				datos[i].total=parseFloat(datos[i].total)+parseFloat(ivacompra);
    		  }

    		 // alert(datos[i].comisiontotal);
              if (datos[i].comisiontotal!=null && datos[i].comisiontotal!=0 && datos[i].comisiontotal!='') {
              	var comisiontotal=datos[i].comisiontotal;
            	datos[i].total=parseFloat(datos[i].total)+parseFloat(comisiontotal);

              }

             
              if (datos[i].sumatotalapagar!=null && datos[i].sumatotalapagar!='' && datos[i].sumatotalapagar!=0) {
              	
              	datos[i].total=datos[i].sumatotalapagar;

              } 
		
		html+=`
          <li class="pedidosli  clases`+datos[i].idnota_remision+`" onclick="ObtenerdetallenotaPantalla(`+datos[i].idnota_remision+`)">

          	<div style="`+color+`border-radius:40px;">
           
              <div class="item-inner">
                <div class="item-title-row">

                  <div class="item-title">
                  <div class="" style="float:left;margin-left: 2em; color: black; margin-right: 1em;margin-top: .6em;">
                  <span style="background:`+colorf+`;border-radius:10px;color:white;padding: .2em;font-weight: bold;font-size:25px;">`+datos[i].folio+`</span>
	                    <div class="" style=" color: black; margin-right: 1em;font-size:23px;">
	                 <span style="white-space: break-spaces;">`+datos[i].nombre+' '+datos[i].paterno+`</span>
	                 <p style="font-size:16px;margin:0;">`+datos[i].celular+`</p>

	                  </div>
	                  <div class="">
		                  <div class="row" style="">
		                  	<div class="col">`;
		                  if (datos[i].horapedido!='') {

		                 	html+=`<div class="fondohora"><span class=" iconospeque pend"></span>`+datos[i].horapedido+'</div>';;

		                 	}

		                 	html+=`</div>`;

		                 	html+=`<div class="col">`
		                 	if (datos[i].horaaceptado!='') {

		               		 html+=`<div class="fondohora"><span class=" iconospeque acep"></span>`+datos[i].horaaceptado+'</div>';

		                 	}

		                 	html+=`</div>`;
		                 	html+=`<div class="col">`;
		                 	if (datos[i].horanenviado!='') {

		                 	html+=`<div class="fondohora"><span class=" iconospeque envi"> </span>`+datos[i].horanenviado+'</div>';

		                 	}

		                 	html+=`</div>`;

		               html+= `</div>

	                  <div class="row" style="margin-top:1em;">
	                  
	                 	<div class="col">`;

	                 	if (datos[i].minutotrasncurrido1!='') {

	                 	html+=`<div class="minutotranscurrido">`+datos[i].minutotrasncurrido1+'</div>';

	                 	}

	                 	html+=`</div>
	                	<div class="col">`;

	                	if (datos[i].minutotrasncurrido2!='') {

	                 	html+=`<div class="minutotranscurrido2">`+datos[i].minutotrasncurrido2+'</div>';

	                 	}
	                	html+=`</div>
	                 </div>
	                 </div>`;

	                html+=`
	               <div class="row">
	                	<div class="col-60">
	                	<div style="width: 100%;white-space: normal;">`+datos[i].opcionelegida+`
	                			 </div></div><div class="col-20">
	                			 <div style="" class="precionota">$`+formato_numero(datos[i].total,2,'.',',')+`</div>
	                			 </div>
	                		</div>
	           		   <p>`+datos[i].fechapedido+`</p>
                  </div>
                  </div>

                  <div style="margin-right: 1em;
				    margin-left: 1em;
				    color: white;
				    font-weight: bold;font-size: 24px;"></div>
                  <div class="item-after" style="color:#042e62;font-weight: bold;font-size:16px;"></div>
                </div>

                </div>
               	<div id="" class="detallepedidocliente detallepedidonombre_`+datos[i].idnota_remision+`" style="">
               	
               	</div>

          </li>

          	<div id="detallepedido_`+datos[i].idnota_remision+`" class="detalle detallepedido_`+datos[i].idnota_remision+`" style="display:none;"></div>

          `;






			}

			html+=` <li class="" style="margin-top:4em;" >
				 <div class="item-inner">
	                <div class="item-title-row">

                  <div class="item-title">
                  <div class="" style="float:left;margin-left: 2em; color: black; margin-right: 1em;margin-top: .6em;">
                
                  <h2></h2>
                </div>
			</li>`;		

			}else{



		}

		if(dia1 == 0) {
		$("#listadopedidos").html('');

		$("#listadopedidos2").html(html);

		}

	if(dia1 == 1) {

			$("#listadopedidos").html(html);

			$("#listadopedidos2").html('');

	}

}



function CambiarTabs(estatus,dia1) {

var estatus=parseInt(estatus);
	if (dia1 == 1) {

		$("#btn1").removeClass('seleccionado');
		$("#btn1").addClass('deseleccionado');
		$("#btn0").removeClass('deseleccionado');
		$("#btn0").addClass('seleccionado');


	}	


	if (dia1 == 0) {

		$("#btn0").removeClass('seleccionado');
		$("#btn0").addClass('deseleccionado');
		$("#btn1").removeClass('deseleccionado');
		$("#btn1").addClass('seleccionado');


	}



}

function BuscarPedido() {
	var buscador=$("#buscador4").val();
	var concidencia=[];
	var listadopedidos=JSON.parse(localStorage.getItem('listadopedidos'));

	
	if (buscador!='') {
	if (listadopedidos.length>0) {


	for (var i =0; i < listadopedidos.length; i++) {
		

		$(".clases"+listadopedidos[i].idnota_remision).each(function() {

/*		  		console.log('text'+$(this).text().toLowerCase());
*/

		  		cadena=$(this).text().toLowerCase();

		  		console.log(cadena);
		  		if (cadena.indexOf(buscador.toLowerCase())!=-1 ) {

		  					if (!BuscarEnarray(concidencia,listadopedidos[i].idnota_remision)) {

						  		concidencia.push(listadopedidos[i].idnota_remision);
						  		
						  

						  	}

		  		}else{


		  					if (BuscarEnarray(concidencia,listadopedidos[i].idnota_remision)) {

		  						posicion=BuscarPosicion(concidencia,listadopedidos[i].idnota_remision);

		  						concidencia.splice(posicion,posicion);


						  	}



		  		}

			//console.log(concidencia);

		});


		



	}


		$(".pedidosli").css('display','none');

		if (concidencia.length>0) {
			for (var i =0; i <concidencia.length; i++) {
				
				$(".clases"+concidencia[i]).css('display','block');

				$(".clases0").css('display','none');

				}
			}else{

					$(".pedidosli").css('display','none');
					$(".clases0").css('display','block');


			}
		}else{


			$(".pedidosli").css('display','none');
			$(".clases0").css('display','block');


		}
	}else{

		$(".pedidosli").css('display','block');
			$(".clases0").css('display','none');


	}
}


function BuscarPedido2() {
	var buscador=$("#buscador2").val();
	var concidencia=[];
	var listadopedidos=JSON.parse(localStorage.getItem('listadopedidos'));

	
	if (buscador!='') {
	if (listadopedidos.length>0) {


	for (var i =0; i < listadopedidos.length; i++) {
		

		$(".clases"+listadopedidos[i].idnota_remision).each(function() {

/*		  		console.log('text'+$(this).text().toLowerCase());
*/

		  		cadena=$(this).text().toLowerCase();

		  		if (cadena.indexOf(buscador.toLowerCase())!=-1 ) {

		  					if (!BuscarEnarray(concidencia,listadopedidos[i].idnota_remision)) {

						  		concidencia.push(listadopedidos[i].idnota_remision);
						  		
						  	console.log(concidencia);

						  	}

		  		}else{


		  					if (BuscarEnarray(concidencia,listadopedidos[i].idnota_remision)) {

		  						posicion=BuscarPosicion(concidencia,listadopedidos[i].idnota_remision);

		  						concidencia.splice(posicion,posicion);


						  	}



		  		}

			//console.log(concidencia);

		});


		



	}


		$(".pedidosli").css('display','none');

		if (concidencia.length>0) {
			for (var i =0; i <concidencia.length; i++) {
				
				$(".clases"+concidencia[i]).css('display','block');

				$(".clases0").css('display','none');

				}
			}else{

					$(".pedidosli").css('display','none');
					$(".clases0").css('display','block');


			}
		}else{


			$(".pedidosli").css('display','none');
			$(".clases0").css('display','block');


		}
	}else{

		$(".pedidosli").css('display','block');
			$(".clases0").css('display','none');


	}
}

function Obtenerdetallenota(idnota) {
		var codigoserv= localStorage.getItem("codigoserv");


		var datos="idpedido="+idnota+"&codigoserv="+codigoserv;
		var pagina = "ObtenerDetallepedidoAdmin5.php";
		$.ajax({
		type: 'POST',
		dataType: 'json',
		url: urlphp2+pagina,
		data:datos,
		async:false,
		success: function(datos){

			PintarDetallepedido(datos,idnota);
			
		},error: function(XMLHttpRequest, textStatus, errorThrown){ 
			var error;
				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
		}

	});
}

function PintarDetallepedido(datos,idnota) {

//pintar detalle 1
	$(".detalle").css('display','none');

		var htmlsecciones="";

	var nota=datos.respuesta.nota;
	localStorage.setItem('datosnota',JSON.stringify(nota));

	var detalle=datos.respuesta.descripcion;
	var comentarios=datos.respuesta.comentarios;
	var datosfacturacionnota=datos.respuesta.datosfacturacionnota;
	var imagenescomprobantes=datos.respuesta.imagenescomprobantes;
	var suma=0;
	var html="";
	var cont=0;
	var subtotal=0;
	var subtotal1=0;
	var descuento=0;
		if (comentarios.length>0) {
	html+=`<div class="divisiones8" ><span style="margin-top: .5em;margin-left: .5em;">Comentarios</span></div>`;
html+=`<div class="list media-list" style="    background: #839ab8;
    color: white!important;
    margin-left: 1em;
    margin-right: 1em;
    border-radius: 10px;">`;
		for (var i = 0; i <comentarios.length; i++) {


			
			   html+=` <div id="comentarios" class="block" style="    padding-top: .2em;
    padding-bottom: .2em;">
			   <span class="material-icons" style="
					    float: left;
					">
					keyboard_arrow_right
					</span>

			   `;

			      	var comentariodefault=comentarios[i].comentariodefault;
			      	var comentario=comentarios[i].comentario;
			html+=` <div class="item-text" style="font-weight: bold;color: white!important;">`+comentariodefault+`</div>
			            `;

		    if (comentario!='') {
			            	comentario=comentario;
			            }

		   		  html+=`
			              <div class="item-text" style="color: white!important;">`+comentario+`</div>
			            `;
 			

			  

			html+=`
			       <div class="item-text" style="color: white!important;    padding-left: 1.8em;
">`+comentarios[i].fechaformato+`</div>
			            `; 
			  html+=`  </div>`;
		}

		

		html+=` </div>`;
	}

	 if (nota.estatus==0) {

				estatus="Pendiente";

		      }


		      if (nota.estatus==1) {
		   

				estatus="En preparación";

		      }
		    
		    if (nota.estatus==2) {

		    
				estatus="Enviado";

		    }

		    if (nota.estatus==3) {
		  
			estatus="Cancelado";
		    }

		    if (nota.estatus==100) {
		  
			estatus="Pago no autorizado";
		    }

	html+=`<div class="divisiones5em" ><span style="margin-top: .5em;margin-left: .5em;">Pedido</span></div>`;

		
	html+=`<p style="margin-left:1em;"><span style="font-weight:bold;">Sucursal: </span><span style="" id="sucursal">`+nota.sucursal+`</span></p>`;


	html+=`<p style="margin-left:1em;"><span style="font-weight:bold;">Folio: </span><span style="font-size: 24px;font-weight: bold;" id="foliopedido">`+nota.folio+`</span></p>`;




	html+=`<p style="margin-left:1em;"><span style="font-weight:bold;">Cliente: </span><span>`+nota.nombre+` `+nota.paterno+` `+nota.materno+`</span></p>`;

	html+=`<p style="margin-left:1em;"><span style="font-weight:bold;">Celular: </span><span>`+nota.celular+`</span></p>`;


	html+=`<p style="margin-left:1em;"><span style="font-weight:bold;">Fecha: </span><span>`+nota.fechapedidoformato+`</span></p>`;

	html+=`<div class="block">
		                <div class="row" style="">
		                  	<div class="col">`;
		                  if (nota.fecha!='') {

		                 	html+=`<div class="fondohora"><span class=" iconospeque pend"></span>`+nota.fecha+'</div>';

		                 	}

		                 	html+=`</div>`;

		                 	html+=`<div class="col">`
		                 	if (nota.horaaceptado!='') {

		               		 html+=`<div class="fondohora"><span class=" iconospeque acep"></span>`+nota.horaaceptado+'</div>';

		                 	}

		                 	html+=`</div>`;
		                 	html+=`<div class="col">`;
		                 	if (nota.horanenviado!='') {

		                 	html+=`<div class="fondohora"><span class=" iconospeque envi"> </span>`+nota.horanenviado+'</div>';

		                 	}

		                 	html+=`</div>`;

		               html+= `</div>

	                  <div class="row" style="margin-top:1em;">
	                  
	                 	<div class="col">`;

	                 	if (nota.minutotrasncurrido1!='') {

	                 	html+=`<div class="minutotranscurrido3">`+nota.minutotrasncurrido1+'</div>';

	                 	}

	                 	html+=`</div>
	                	<div class="col">`;

	                	if (nota.minutotrasncurrido2!='') {

	                 	html+=`<div class="minutotranscurrido4">`+nota.minutotrasncurrido2+'</div>';

	                 	}
	                	html+=`</div>
	                 </div>
	                 </div>

                  </div>
                  </div>`;

	html+=`<p style="margin-left:1em;"><span style="font-weight:bold;">Estatus: </span><span>`+estatus+`</span></p>`;

	html+=`<div class="divisiones4" ><span style="margin-top: .5em;margin-left: .5em;">Detalles del pedido</span></div>`;

	html+=`<input type="hidden" id="estatusactual" value="`+nota.estatus+`">`;


		html+=`<ul style="padding-left: 14px!important;">`;
		for (var i = 0; i <detalle.length; i++) {
			
	 var htmlpromocion='';
        if (detalle[i].promocion==1 ) {
			htmlpromocion=`
        	<li>

        	<div class="row">

        	<div class="col-20"></div>
        	<div class="col-70">
        	<span style="margin-left:.6em;background: yellow; border-radius: 40px;">Promoción</span>`;

        	if (detalle[i].porfechas==1) {

        	 htmlpromocion+=`<div style="margin-left:1.2em;font-size:10px;">Promoción por fechas</div>`;
	
        	}

        	if(detalle[i].directo==1){

               htmlpromocion+=`<div style="margin-left:1.2em;font-size:10px;">Promoción directa</div>`;

        	}

        	if (detalle[i].repetitivo==1) {

        		var lunes=1;
				var martes=2;
				var miercoles=3;
				var jueves=4;
				var viernes=5;
				var sabado=6;
				var domingo=7;

        			var lu="",ma="",mie="",jue="",vie="",sa="",domi="";
	        		var diasem=diasemana(nota.fechapedido);

					if (lunes==diasem) {
						lu="divdias";
					}
					if (martes==diasem) {
						ma="divdias";
					}
					if(miercoles==diasem){
						mie="divdias";
					}
					if(jueves==diasem){
						jue="divdias";
					}
					if (viernes==diasem) {
						vie="divdias"
					}

					if (sabado==diasem) {
						sa="divdias";
				
					}
					if (domingo==diasem) {
						domi="divdias";
					}
					var dias='';
					dias+='<span style="padding:.3em;" class="'+lu+'">L</span> ';
					dias+='<span style="padding:.3em;" class="'+ma+'">M</span> ';
					dias+='<span style="padding:.3em;" class="'+mie+'">M</span> ';
					dias+='<span style="padding:.3em;" class="'+jue+'">J</span> ';
					dias+='<span style="padding:.3em;" class="'+vie+'">V</span> ';
					dias+='<span style="padding:.3em;" class="'+sa+'">S</span>  ';
					dias+='<span style="padding:.3em;" class="'+domi+'">D</span>';



       		 htmlpromocion+=`<div style="margin-left:1.2em;font-size:10px;">`+dias+`</div>`;

        	}

        	if (detalle[i].considerar>1) {
        	htmlpromocion+=`<div style="margin-left:1.2em;font-size:10px;">`+detalle[i].considerar+`x`+detalle[i].cantidadpromo+`</div>`;


        	}


        	htmlpromocion+=`
        		</div>
        		</div>
        	</li>`;
        
        }

        html+=`

        <li id="elemento_`+cont+`" class="elemento" style="margin-top: 1em;">
        <div class="">
        <div class="item-row">

        <div class="item-cell">`;

              if (detalle[i].img!='' && detalle[i].img!=null) {
                imagen=urlimagenes+`paquetes/imagenespaquete/`+codigoserv+detalle[i].img;

                     }else{

               	imagen=urlimagendefault;
                       }


             if (detalle[i].preciooriginal==0) {
              	detalle[i].preciooriginal='';
              }else{

              	detalle[i].preciooriginal="$"+detalle[i].preciooriginal;
              }

       html+=` <div class="item-media" style="" onclick="VisualizarImagen(\'`+imagen+`\')">
        <img class="bordesredondeados" style="width:80%;" src="`+imagen+`" width="80"/></div>`;
 	
 	if (detalle[i].preciooriginal!='') {
    		html+=` <div class="preciooriginal2" >`+detalle[i].preciooriginal+`</div>`;
    	
        }


     html+=`   </div>
        <div class="item-cell">
        <div class="" style="font-size: 15px;" >`+detalle[i].nombre+`</div>
        <div class="item-text" ><span style="font-size: 20px;" ></span>

        </div>
        <div class="item-after">
        </div>
		<div  style="font-size: 16px;">

		<span style="font-weight:bold;">`+detalle[i].cantidad+` `+`</span>x<span style="font-size: 15px;"> $`+formato_numero(detalle[i].precio/detalle[i].cantidad,2,'.',',')+`</span>


		</div>`;
      
			if (detalle[i].aplicado==1) {

			 html+=`<div class="divdescuentoaplicado">Desc. aplicado</div>`;

			}

      html+=`</div>
           <div class="">

           </div>



        <div class="item-cell">

                <span style="font-size: 16px;font-weight:bold;margin-top: 1.6em;">$`+formato_numero(detalle[i].precio,2,'.',',')+`</span>

        <div class="item-row">


        </div>
        <div class="item-row">
        <div class="item-cell">


        </div>
        </div>

        <div class="item-row">
        <div class="item-cell">


        </div>
        <div class="item-row">`;

      


       html+=` </div>
        </div>
        </div>


        </div>

        </div>

          <div class="item-row" >`+htmlpromocion+`</div>
        <div class="" style="border-bottom: 1px solid #f3f3f3;" >`;

          ;

              if (detalle[i].complementos!='' ||  detalle[i].tituloscomplementos!=null) {
       	

       			if (detalle[i].tituloscomplementos!='' && detalle[i].tituloscomplementos!=null ) {

       		 	html+=`<p class="titulocomplementos" style="text-align: center;font-weight:bold;">Complementos</p>`;

       				var opcionesdegrupo=JSON.parse(detalle[i].tituloscomplementos);
       				anterior=0;
       				for (var k = 0; k <opcionesdegrupo.length; k++) {


       			if (anterior!=opcionesdegrupo[k].idgrupo1) {
       		 		html+=`<p id="grupo_`+k+`_`+opcionesdegrupo[k].idgrupo1+`" class="grupo`+opcionesdegrupo[k].idgrupo1+`" style="text-align: center;font-weight:bold;">`+opcionesdegrupo[k].grupo+`</p>`;
       		 		
       		 		}
       		 		var comple=opcionesdegrupo[k].textoetiqueta;
       		 		var encontrado=comple.indexOf('$');
	        		classdiv="";
	        		dato1=comple;
					dato2="";

	        		if (encontrado!= -1) {

	        			classdiv="divcomplemento";
	        			dividircomple=comple.split('$');
	        			dato1=dividircomple[0];
	        			dato2='$'+dividircomple[1];
	        		}

       		 		html+=`<div> 

       		 			<p style="text-align: center;" ><span>`+detalle[i].cantidad+` x </span>
	        		`+dato1+`<span class="`+classdiv+`">`+dato2+`</span></p>

       		 		</div>`;

       		 		anterior=opcionesdegrupo[k].idgrupo1;
       					
       				}




       			}else{

       		if(detalle[i].complementos!=''){
       				 var grupoopcion=detalle[i].complementos.split(',');
       				

       		 if (grupoopcion.length>0) {


       		 	html+=`<p class="titulocomplementos" style="text-align: center;font-weight:bold;">Complementos</p>`;

	        	for(var j = 0; j < grupoopcion.length-1; j++) {

	        		var comple=grupoopcion[j].split('|');

	        		var encontrado=comple[1].indexOf('$');
	        		classdiv="";
	        		dato1=comple[1];
					dato2="";
	        		if (encontrado!= -1) {

	        			classdiv="divcomplemento";

	        			dividircomple=comple[1].split('$');
	        			dato1=dividircomple[0];
	        			dato2='$'+dividircomple[1];
	        		}
	        		
	        		html+=`

	        		<div class="row">
	        		<div class="col-10"></div>

	        		<div class="">
	        		<p style="text-align: center;" ><span>`+detalle[i].cantidad+` x </span>
	        		`+dato1+`<span class="`+classdiv+`">`+dato2+`</span></p>
	        		</div>
	        		<div class="col-10"></div>

	        		</div>

	        		`;

	        	}

       	
       		}
       	}
       			}



       	}


       

       		if (detalle[i].comentario!='') {

       		html+=`<p style="text-align: center;font-weight:bold;">Instrucciones especiales</p>`;
       		html+=`<p style="text-align: center;">`+detalle[i].comentario+`</p>`;

           		}

           		if (detalle[i].tituloscomplementos=='' && detalle[i].complementos=='') {

       		  html+=`<div class="item-row" style="margin-bottom:2em;"></div>`;

       	}


       html+=` 
       		</div>
       </li>

        `;



       		

  if (nota.requierefactura==1 && nota.montonuevoafacturar!=0 && nota.montonuevoafacturar!=null) {


    	suma=parseFloat(suma)+parseFloat(detalle[i].precio);	
		
    }
    else{


    	 if (nota.requierefactura==1 && nota.montonuevoafacturar==0) {
       

		  		if (detalle[i].totpaquedesc!=0 && detalle[i].totpaquedesc!=null) {
		  					

		  			suma=parseFloat(suma)+parseFloat(detalle[i].totpaquedesc);	
		  		}

		  		else if (detalle[i].totantespagar!=0 && detalle[i].totpaquedesc!=null){
		  					

		  	  			suma=parseFloat(suma)+parseFloat(detalle[i].totantespagar);	
			

			}else{

    			suma=parseFloat(suma)+parseFloat(detalle[i].precio);	


			}


		  

    }else{


    	suma=parseFloat(suma)+parseFloat(detalle[i].precio);	



    }

   

    	

    }

    subtotal=parseFloat(subtotal)+parseFloat(detalle[i].totantespagar);
    subtotal1=parseFloat(subtotal1)+parseFloat(detalle[i].totpaquedesc);

    // alert(suma+'subtotal'+subtotal+'subtotal1'+subtotal1);






        cont++;


		}
    descuento=parseFloat(subtotal1)-parseFloat(subtotal);

		    // alert('descuento'+descuento);


		html+=`</ul>`;




		var montodescontado=0;
		var totalg=parseFloat(suma);
		var codigocupon=nota.codigocupon;
		var datoscupon="";

		if (nota.requierefactura==1 && (nota.montonuevoafacturar==0 || nota.montonuevoafacturar==null)) {
						if (codigocupon!='' && codigocupon!=null) {

							if (descuento!=0 && descuento!=null) {

								montodescontado=descuento;
	
							}else{

							montodescontado=nota.montodescontado;
	
							}
						//totalg=suma;
					}
	   			 }

		  else if(nota.requierefactura==1 && nota.montonuevoafacturar!=0) {


				montodescontado=nota.montodescontado;

		    }

		    else{

		    	if (codigocupon!='' && codigocupon!=null) {

						montodescontado=nota.montodescontado;
						//totalg=suma;
					}

		    }

		
		var htmlsuma2=`

			<div id="totalesdecarrito" style="padding:.5em;">
		<div style="background-color:#dfdfdf;border-radius:10px;padding-top: .5px;padding-bottom: .5px;">
		<div class="block">
        <div class="row no-gap" style="text-align: center;"> 
          <div class=""><span style="font-size: 22px;margin-left: .8em;">Subtotal:</span></div>
          <div class="" style="font-size: 22px;">$`+formato_numero(totalg,2,'.',',')+`</div>
        </div>
      </div>`;

        var descuento=0;
       if (codigocupon!='' && codigocupon!=null) {

        descuento= montodescontado;

      
     
      	var letra="";
       	if (nota.datoscupon!='' && nota.datoscupon!=null) {
        	
       		datoscupon=JSON.parse(nota.datoscupon);

      	if (datoscupon.cupon[0].tipodescuento==1) {
      		letra=" $"+datoscupon.cupon[0].descuento;

      	}
      	if (datoscupon.cupon[0].tipodescuento==0) {
      		letra=" "+Math.trunc(datoscupon.cupon[0].descuento)+"%";
      	}

      }

      htmlsuma2+=`
		<div class="block">
        <div class="row no-gap" style="text-align: center;"> 
          <div class=""><span style="font-size: 22px;padding-left:1em;color:red;">Dcto.`+letra+`:</span></div>
          <div class="" style="font-size: 22px;color:red;">-$`+formato_numero(descuento,2,'.',',')+`</div>
        </div>
      </div>
		`;
  }



  		
     if (descuento!=0) {

     	htmlsuma2+=`<div class="block lineadividir" id="lineadividir1">
            <div class="row no-gap" style="text-align: center;border-bottom: 1px solid;margin-left: 15em;">
              
            </div>
          </div>`;
	htmlsuma2+=`      <div class="block subtotal2aparecer" id="subtotal2aparecer" style="">
          <div class="row no-gap" style="text-align: center;">
              <div class=""><span style="font-weight:bold;font-size: 22px;padding-left: 1em;"></span></div>
              <div class="subtotal2aparecerresult" id="subtotal2aparecerresult" style="font-size: 22px;font-weight:bold;">$`+formato_numero(totalg-descuento,2,'.',',')+`</div>
            </div>
            </div>

          `;

      }
		var aparecer="display:none;";
        var cadena2=0;
      var habilitarsumaenvio=nota.habilitarsumaenvio;
      if (habilitarsumaenvio==1 && nota.datoscosto!='') {

				var cadena=nota.datoscosto.split('|');
				var cadena2="";
				

					if (cadena[2]==cadena[3]) {

							cadena2=cadena[2];
						}else{

							cadena2=cadena[3];
						}

			  	 if (nota.totalantivaenvio!=0) {
		    	 
		    	 	 cadena2=nota.totalantivaenvio;	

		    	 }


   	 htmlsuma2+=`	<div class="block">
      <div class="row no-gap" style="text-align: center;">
          <div class=""><span style="font-size: 22px;padding-left: 1em;">Envío:</span></div>
          <div class="" style="font-size: 22px;">$`+formato_numero(cadena2,2,'.',',')+`</div>
        </div>
        </div>

       
		`;

		aparecer="display:block;";
      }

	totalg=parseFloat(totalg)-parseFloat(descuento)+parseFloat(cadena2);

	

          if ( cadena2!=0) {

          	 htmlsuma2+=`
      <div class="block lineadividir" id="lineadividir2" style="`+aparecer+`">
            <div class="row no-gap" style="text-align: center;border-bottom: 1px solid;margin-left: 15em;">
              
            </div>
          </div>`;

     htmlsuma2+=`  <div class="block subtotal3aparecer" id="subtotal3aparecer" style="">
          <div class="row no-gap" style="text-align: center;">
              <div class=""><span style="font-weight:bold;font-size: 22px;padding-left: 1em;"></span></div>
              <div class="subtotal3aparecerresult" id="subtotal3aparecerresult" style="font-weight:bold;font-size: 22px;">$`+formato_numero(totalg,2,'.',',')+`</div>
            </div>
            </div>

      `;

 		 }

       if (nota.montonuevoafacturar!='' && nota.montonuevoafacturar!=0) {

      	var montonuevo=nota.montonuevoafacturar;


      htmlsuma2+=`<div class="block montonuevoafacturar" id="montonuevoafacturar" style="">
          <div class="row no-gap" style="text-align: center;">
              <div class=""><span style="font-size: 22px;padding-left: 1em;">Monto a facturar<span style="font-size: 10px" class=""></span>:</span></div>
              <div class="montonuevo" id="montonuevo" style="font-size: 22px;">$`+formato_numero(montonuevo,2,'.',',')+`</div>
            </div>
            </div>`;

      }

       if (nota.ivacompra!='' && nota.ivacompra!=0 && nota.ivacompra!=null) {

      	var montofacturado=nota.montoafacturar;
      	var ivacompra=nota.ivacompra;

      htmlsuma2+=` 	<div class="block ivaaparecer" id="ivaaparecer" style="">
          <div class="row no-gap" style="text-align: center;">
              <div class=""><span style="font-size: 22px;padding-left: 1em;">I.V.A.<span style="font-size: 10px" class="montoafacturar"></span>:</span></div>
              <div class="costoiva" id="costoiva" style="font-size: 22px;">$`+formato_numero(ivacompra,2,'.',',')+`</div>
            </div>
            </div>`;


          	totalg=parseFloat(totalg)+parseFloat(ivacompra);


      }


      if (nota.comisiontotal!='' && nota.comisiontotal!=0) {

      		var comisiontotal=nota.comisiontotal;

      	htmlsuma2+=`
      		<div class="block comisionaparecer" id="comisionaparecer">
          <div class="row no-gap" style="text-align: center;">
              <div class=""><span style="font-size: 22px;padding-left: 1em;">Com. de tarjeta:</span></div>
              <div class="comision" id="comision" style="font-size: 22px;">$`+formato_numero(comisiontotal,2,'.',',')+`</div>
            </div>
            </div>

      	`;

      	          	totalg=parseFloat(totalg)+parseFloat(comisiontotal);


      }


        htmlsuma2+=`
      <div class="block lineadividir" id="lineadividir3">
            <div class="row no-gap" style="text-align: center;border-bottom: 1px solid;margin-left: 15em;">
              
            </div>
          </div>`;


	 htmlsuma2+=`	<div class="block">
      <div class="row no-gap" style="text-align: center;">
          <div class=""><span style="font-weight:bold;font-size: 22px;padding-left: 1em;">Total:</span></div>
          <div class="" style="font-size: 22px;font-weight:bold;">$`+formato_numero(totalg,2,'.',',')+`</div>
        </div>
        </div>

        </div>



		</div>
		`;


		html+=htmlsuma2;

		if (codigocupon!='' && codigocupon!=null) {

				var letra="";
       	if (nota.datoscupon!='' && nota.datoscupon!=null) {
        	
       		datoscupon=JSON.parse(nota.datoscupon);

      	if (datoscupon.cupon[0].tipodescuento==1) {
      		letra=" $"+datoscupon.cupon[0].descuento;

      	}
      	if (datoscupon.cupon[0].tipodescuento==0) {
      		letra=" "+Math.trunc(datoscupon.cupon[0].descuento)+"%";
      	}

      }

		htmlsecciones+=` <div id="cuponaplicado" >
		  <div class="divisiones5"  style="margin-top: 2em;"><span style="margin-top: .5em;margin-left: .5em;">Cupón aplicado</span></div>

		     <div class="list media-list">
		      <div id="cupondescripcion" class="block" style="font-weight: bold;"><div class="item-text">`+codigocupon+` `+letra+`</div></div>

		  </div>

		</div>`;

	}

		 var confecha=nota.confechaentrega;
		var condireccionentrega=nota.idclientes_envios;

htmlsecciones+=` <div class="divisiones5" style="margin-top: 2em;"><span style="margin-top: .5em;margin-left: .5em;">Detalles de envío</span></div>
  

  <div class="list media-list">
      <div id="opcionelegida" class="block" style="font-weight: bold;">`;

        htmlsecciones+=`<div class="item-text">`+nota.opcionelegida+`</div>
              
      </div>
  </div>
  <div class="list media-list">
      <div id="fechaentrega" class="block" style="font-weight: bold;">`;

      		if (confecha==1) {


			var fechaen=nota.fechaparaentrega.split('T');
			var fechadividida=fechaen[0].split('-');

			var fechaordena=fechadividida[2]+'/'+fechadividida[1]+'/'+fechadividida[0];

				htmlsecciones+=`
                <div class="item-text" style="font-size: 18px;">`+fechaordena+' '+fechaen[1]+`</div>
             `;

             htmlsecciones+=`
                <div class="item-text" id="tiemporestanteetiqueta"  style="font-size: 18px;padding-top:1em;color:red;"><p>Tiempo restante:</p><span id="tiemporestantenota"> `+nota.tiemporestante+`</span></div>
             `;
		}
     htmlsecciones+=` </div>

  </div>

   <div class="list media-list">
      <div id="direccionentrega" class="block">`;
      if (condireccionentrega>0) {

			var direccion=nota.direcciondeenvio;
			
			htmlsecciones+=`
                <div class="item-text" style="-webkit-line-clamp:5!important;">`+direccion+`</div>
            `;

		}

   

    htmlsecciones+=`  </div>

			  </div>`;

			   var datoscosto=nota.datoscosto;


		     if (datoscosto!='') {

		     	var cadena=datoscosto.split('|');

		     	if (cadena[2]==cadena[3]) {

		     		cadena[2]="$"+cadena[2];
		     		cadena[3]='';
		     	}else{



		     		cadena[2]="de $"+cadena[2]+" hasta $"+cadena[3];
		     		cadena[3]='';

		     	}
				htmlenvio=` <div class="item-text">`+cadena[1]+` `+cadena[2]+` `+cadena[3]+`</div>`;

		     	htmlsecciones+=`<div class="divisiones7" id="costodeenviopedido">
		     		  <span style="margin-top: .5em;margin-left: .5em;">Costo de envío</span></div>
					   <div class="list media-list">
					      <div  id="costoenvio" class="block" style="font-weight: bold;">`+htmlenvio+`</div>
					  </div>`;

					

		     }

			htmlsecciones+=` <div class="divisiones7" ><span style="margin-top: .5em;margin-left: .5em;">Forma de pago</span></div>
			   <div class="list media-list">
			      <div id="formadepago" class="block" style="font-weight: bold;">`;


			      var formapago=nota.opcionelegidapago;
						htmlsecciones+=`
			              <div class="item-text">`+formapago+`</div>
			            `;

			          if (nota.datostarjeta!='' && nota.datostarjeta!=null) {

						htmlsecciones+=`
			              <div cla2ss="item-text" style="font-size: 14px;color: gray;">`+nota.datostarjeta+` `+nota.datostarjeta2+`</div>
			            `;			            
			        }

			          if (nota.montopagocliente!=0 && nota.montopagocliente!='' && nota.montopagocliente!=null) {

			          htmlsecciones+=`
			              <div class="item-text">$`+nota.montopagocliente+`</div>
			            `;

			            }
			    htmlsecciones+=`  </div>

			  </div>`;


			    	if (nota.confoto==1) {

			  		var arrayimagenes=[];
			  		for (var i = 0; i < imagenescomprobantes.length; i++) {
			  			
			  			arrayimagenes.push(imagenescomprobantes[i].rutacomprobante);
			  			arraycomentarios1.push(imagenescomprobantes[i].comentario);

			  		}

     				localStorage.setItem('rutacomprobante',arrayimagenes);
     				localStorage.setItem('comentarioimagenes',arraycomentarios1);
			  		htmlsecciones+=` 
			  			 <div class="list" id="habilitarfoto" style="display: block;">
		                <ul>
		                           <div class="check-list" style="    display: none;
		                                        margin-right: 10em;
		                                         top: -.2em;
		                                        position: absolute;
		                                           right: -6em;"><span></span></div>
		                </ul>

		                    <div class="block m-0"> 
		                     <div class="list media-list sortable" id="" style="">           

		                    <ul id="lista-imagenescomprobante">
		                        
		                    </ul>
		                </div> 

		                </div>   
                
              </div>
			  		 `;
			  	}
		    htmlsecciones+=` <div id="" class="block">
		        

		      
		      </div>`;

		      html+=htmlsecciones;


		         var requierefactura=nota.requierefactura;

		     if (requierefactura==1) {

		     	

		     var datosfacturacion=datosfacturacionnota.split('|');


	html+=`<div class="divisiones4" ><span style="margin-top: .5em;margin-left: .5em;">Datos de facturación</span></div>`;	      

	html+=` <div class="list media-list">
	      <div  id="razonsocial" class="block" style="color:#757575">`+datosfacturacion[0]+`<br>`+datosfacturacion[1]+`<br>`+datosfacturacion[14]+`</div>

	     <div  id="razonsocial" class="block" style="color:#757575">`+


	      datosfacturacion[2]+',';

                  if (datosfacturacion[3]!='') {

                   html+=" no. exterior "+datosfacturacion[3]+",";

                 }



                  if (datosfacturacion[4]!='') {

                    html+=" no. interior "+datosfacturacion[4]+ ',';

                  }
                  html+='<br>';

                  if (datosfacturacion[5]!='') {

                     html+=" Entre "+datosfacturacion[5];
                  }

                  if (datosfacturacion[5]!='' && datosfacturacion[6]!='') {

                      html+=' Y '; 
                    }


                     if (datosfacturacion[6]!='') {

                       html+=datosfacturacion[6]+', ';
                     }



                  html+=datosfacturacion[7]+' ' +datosfacturacion[8]+',';
                 
                  if (datosfacturacion[9]!='') {

                    html+=' referencia '+ datosfacturacion[9]+', ';
                  }

                 
                 html+='<br>'+datosfacturacion[10] +', '+

                  datosfacturacion[11]+', '+datosfacturacion[12]+', '+datosfacturacion[13];

                

	 html+= `<br></div>

	      <div  id="metodopago1" class="block" style="color:#757575">`+nota.metodopago+`-`+nota.metodopagodescripcion+`</div>

	     <div  id="formapago1" class="block" style="color:#757575">`+nota.formapago+`-`+nota.formapagodescripcion+`</div>

	     <div  id="usocfdi1" class="block" style="color:#757575">`+nota.usocfdi+`-`+nota.usocfdidescripcion+`</div>

	  </div>


      <div id="" class="block">
        
      
      </div>`;

		     }


		if (nota.observacionespedido!=null && nota.observacionespedido!='') {
			html+=` <div class="divisiones7" id="observacionespedido"><span style="margin-top: .5em;margin-left: .5em;">Observaciones</span></div>
		   <div class="list media-list">
		      <div  id="observaciones" class="block" style="color:#757575;">`+nota.observacionespedido+`</div>

		  </div>`;
		}


	/*	     if (comentarios.length>0) {
	html+=`<div class="divisiones8" ><span style="margin-top: .5em;margin-left: .5em;">Comentarios</span></div>`;

		      
		for (var i = 0; i <comentarios.length; i++) {


			html+=`<div class="list media-list">
			      <div id="comentarios" class="block" >`;

			      	var comentariodefault=comentarios[i].comentariodefault;
			      	var comentario=comentarios[i].comentario;
			html+=` <div class="item-text" style="font-weight: bold;">`+comentariodefault+`</div>
			            `;

			            if (comentario!='') {
			            	comentario='*'+comentario;
			            }

		   		  html+=`
			              <div class="item-text">`+comentario+`</div>
			            `;


			    html+=`  </div>

			  </div>`;
			
		}
	}
*/
		     

		      if (nota.estatus==0) {

		      	$("#btnaceptado").css('display','block');
				$("#btncancelado").css('display','block');
				$("#btnenviado").css('display','none');
				$("#btnimprimir").css('display','none');
				$("#btnimprimir2").css('display','none');
				$("#btnimprimir3").css('display','none');

				estatus="Pendiente";

		      }


		      if (nota.estatus==1) {
		      	$("#btnaceptado").css('display','none');

		      	$("#btncancelado").css('display','block');
				$("#btnenviado").css('display','block');
				$("#btnimprimir").css('display','none');
				$("#btnimprimir2").css('display','none');
				$("#btnimprimir3").css('display','none');


				if (nota.tproduccion==1) {

					$("#btnimprimir").css('display','block');
				}

				if (nota.tventa==1) {

					$("#btnimprimir2").css('display','none');
	
				}

				if (nota.habilitarnotaventa==1) {

					$("#btnimprimir3").css('display','block');
				}
				estatus="En preparación";

		      }
		    
		    if (nota.estatus==2) {

		    	$("#btnaceptado").css('display','none');
				$("#btncancelado").css('display','block');
				$("#btnenviado").css('display','none');
				$("#btnimprimir").css('display','none');
				$("#btnimprimir2").css('display','none');
				$("#btnimprimir3").css('display','none');

				estatus="Enviado";

				if (nota.tproduccion==1) {

				$("#btnimprimir").css('display','block');

				}
			
				if (nota.tventa==1) {



				$("#btnimprimir2").css('display','block');

				}

				if (nota.habilitarnotaventa==1) {

					$("#btnimprimir3").css('display','block');
		
				}

		    }

		    if (nota.estatus==3) {
		    	
			    $("#btnaceptado").css('display','block');
			    $("#btncancelado").css('display','none');
				$("#btnenviado").css('display','none');
				$("#btnimprimir").css('display','none');
				$("#btnimprimir2").css('display','none');
				$("#btnimprimir3").css('display','none');

				estatus="Cancelado";
		    }

		/*var confecha=nota.confechaentrega;
		var condireccionentrega=nota.idclientes_envios;



		var opcionelegida=datosextras.opcionelegida;

		htmlopcionelegida=`
                <div class="item-text">`+nota.opcionelegida+`</div>
              `;

		$("#opcionelegida").html(htmlopcionelegida);

		if (confecha==1) {

			var fechaen=nota.fechaparaentrega.split('T');
			var fechadividida=fechaen[0].split('-');

			var fechaordena=fechadividida[2]+'/'+fechadividida[1]+'/'+fechadividida[0];

				htmlfe=`
                <div class="item-text">`+fechaordena+' '+fechaen[1]+`</div>
             `;
			$("#fechaentrega").html(htmlfe);

		}

		

		if (condireccionentrega>0) {

			var direccion=nota.direcciondeenvio;

			//var htmldire=`<p style="font-weight:bold;">DIRECCIÓN DE ENVÍO:</p><p style="text-align:center">`+direccion+`</p>`;		
			
			htmldire=`
                <div class="item-text">`+direccion+`</div>
            `;

			$("#direccionentrega").html(htmldire);

		}

		var formapago=nota.opcionelegidapago;
			htmlforma=`
                <div class="item-text">`+formapago+`</div>
            `;

			$("#formadepago").html(htmlforma);*/



	$(".detallepedido_").html(html);
		PintarlistaImagen2();
		var datosnotapedido=JSON.stringify(nota);
		localStorage.setItem('notapedido',datosnotapedido);
		var intervalopedido=0;
	if (confecha==1) {

	intervalo=setInterval("PintartiempoRestante();",1000);
	
		}else{

		myStopFunction(intervalo);	
		}


	var filtrado=localStorage.getItem('filtrado');
	$("#tiemporestanteetiqueta").css('display','block');

	if (filtrado==1) {
		$("#tiemporestanteetiqueta").css('display','none');
	}


}

function PintartiempoRestante() {
	var nota=localStorage.getItem('notapedido');

	var datosnotapedido=JSON.parse(nota);
	var idnota=datosnotapedido.idnota_remision;
	var fechaentrega=datosnotapedido.fechaparaentrega;

	var id_useradmin=localStorage.getItem('id_useradmin');
	var codigoserv= localStorage.getItem("codigoserv");

		var datos="iduseradmin="+id_useradmin+"&codigoserv="+codigoserv+"&idnota="+idnota+"&fechaentrega="+fechaentrega;
		var pagina = "ObtenerTiemporestanteNota.php";

		$.ajax({
		type: 'POST',
		dataType: 'json',
		url: urlphp2+pagina,
		data:datos,
		async:false,
		success: function(resultado){

			
			$("#tiemporestantenota").text(resultado.tiemporestante);

		},error: function(XMLHttpRequest, textStatus, errorThrown){ 
			var error;
				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
		}

	});

}

function PintarlistaImagen2() {

    var html="";

      localStorage.setItem('comentarioimagenes',arraycomentarios1);

     $(".check-list").css('display','none');

      if (localStorage.getItem('rutacomprobante')!=undefined && localStorage.getItem('rutacomprobante')!='') {
     
          var comprobante=localStorage.getItem('rutacomprobante');
          var comprobante1=comprobante.split(',');

      if (comprobante1.length) {
         $(".check-list").css('display','none')
        for (var i = 0; i < comprobante1.length; i++) {
                     // ruta=urlphp+`upload/comprobante/`+comprobante1[i];

             var carpeta=localStorage.getItem('carpetareporte');

            ruta=urlphpapp+carpeta+'/php/upload/comprobante/'+comprobante1[i];

                     
            html+=`<li>
            <label class="label-radio item-content">
              <div class="item-inner">
            
                <div class="item-text"  style="margin-left: 1em;color:#757575;font-size: 14px;" id="">
                <label>

                    <img onclick="VisualizarImagen(\'`+ruta+`\')"  class="bordesredondeados" src="`+ruta+`" width="80">
                    </label>
                  </div>

                  <div class="item-subtitle"></div>
                       <div class="item-title letrablack" >
                           <div class="item-text" >
                           
                            </div>


                       </div>

                  
                </div>

                <div class="item-after">`;

              
                

                html+=` </div>

               </label> 
          </li>
          <li>


            <label  class="item-content">

            <div class="item-row"> 
            `;


            var visible="display:none";
              if (arraycomentarios1[i]!='' && arraycomentarios1[i]!=null) {
             visible="display:block";

              }
                      html+=`<span style="font-weight:bold;vertical-align:text-top;margin-right: 4px;`+visible+`" id="comentariocomprobante_`+i+`">

                       Comentario:
                           </span>
                           <span style="color:#757575;" id="textocomprobante_`+i+`">`+arraycomentarios1[i]+`</span>
         
                  </div>
          </label>
          </li>


          `;
            }
      }else{

        html+=`<li class="" onclick="">
            <a href="#" class="item-link item-content"> <div class="item-media"></div>
              <div class="item-inner">
                <div class="item-title-row">
                
                </div>
                <div class="item-subtitle"></div>
                 <div class="item-title letrablack"></div>
                  <div class="item-after"></div>
                <div class="item-text">
                   No se encontraron imagenes
                </div>
              </div>
            </a></li>`;



      }

    }else{


       html+=`<li class="" onclick="">
            <a href="#" class="item-link item-content"> <div class="item-media"></div>
              <div class="item-inner">
                <div class="item-title-row">
                
                </div>
                <div class="item-subtitle"></div>
                 <div class="item-title letrablack"></div>
                  <div class="item-after"></div>
                <div class="item-text">
                   No se encontraron imagenes
                </div>
              </div>
            </a></li>`;

    }

      $("#lista-imagenescomprobante").html(html);
  }



function ObtenerdetallenotaPantalla(idnota) {
		localStorage.setItem('notifica',0);

		localStorage.setItem('pedido',idnota);
	 	app.router.navigate("/detallepedido/");

}

function fechahoraactualboton() {

    var minutos=0;

    var datos='minutos='+minutos;

    var pagina = "obtenerfechaletra.php";

    $.ajax({
    type: 'POST',
    dataType: 'json',
    data:datos,
    url: urlphp2+pagina,
    async:false,
    success: function(datos){


      var fecha=datos.respuesta;

      $("#fechahoy").text(fecha);


    },error: function(XMLHttpRequest, textStatus, errorThrown){ 
      var error;
        if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
        if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
                //alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
                console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
    }

  });


}

function ObtenerFechaInicialFinal() {
	

    var pagina = "obtenerfechainicialfinal.php";

    $.ajax({
    type: 'POST',
    dataType: 'json',
    url: urlphp2+pagina,
    async:false,
    success: function(datos){


      var fecha=datos.fechainicial;
      var fechafinal=datos.fechafinal;

      $("#txtfechainicial").val(fecha);
      $("#txtfechafinal").val(fechafinal);



    },error: function(XMLHttpRequest, textStatus, errorThrown){ 
      var error;
        if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
        if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
                //alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
                console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
    }

  });
}

function myStopFunction(variable) {

  clearInterval(variable);
  variable=null;
}

function PintarNotasrespaldo() {
	/*var html='';

	if (datos.length>0){

			localStorage.setItem('listadopedidos',JSON.stringify(datos));
	for (var i =0; i <datos.length; i++) {




		if(i % 2 != 0){

		color='background:#f3f3f3;';

		}else{
		color='background:#dfdfdf;';


		}


		if (datos[i].estatus==0) {

			

			letraestatus='Pendiente';
			letracolor="background:#f3f30b;border-radius:10px;color:black!important;";

		}
		



		if (datos[i].estatus==1) {
			
			letraestatus='En preparación';
			letracolor="background:#f5a640;border-radius:10px;";

		}

		if (datos[i].estatus==2) {
			
			letraestatus='Enviado';
			letracolor="background:#5cb85c;border-radius:10px;";
			
			if (datos[i].etiquetamostrar!='') {

				letraestatus=datos[i].etiquetamostrar;				
			}

		}


		if (datos[i].estatus==3) {

			letraestatus='Cancelado';
			letracolor="background:red;border-radius:10px;"
			datos[i].folio='<del>'+datos[i].folio+'</del>';
	

            }
		
		html+=`
          <li class="pedidosli  clases`+datos[i].idnota_remision+`" onclick="ObtenerdetallenotaPantalla(`+datos[i].idnota_remision+`)">

          	<div style="`+color+`border-radius:40px;">
           
              <div class="item-inner">
                <div class="item-title-row">

                  <div class="item-title">
                  <div class="" style="float:left;margin-left: 2em; color: black; margin-right: 1em;margin-top: .6em;">
                  Folio:
                  </div>

                  <div style="margin-right: 1em;
							    margin-left: 1em;
							    color: #042e62;
							    font-weight: bold;font-size: 24px;">`+datos[i].folio+`</div></div>
                  <div class="item-after" style="color:#042e62;font-weight: bold;">$`+datos[i].total+`</div>
                </div>

                <div class="item-title-row">
                 <div class="" style="float:left;margin-left: 2em; color: black; margin-right: 1em;font-size:14px;">
                  Estatus: <span style="font-weight: bold;    padding-right: 1em;
    padding-left: 1em;color:white;`+letracolor+`">`+letraestatus+`</span>
                  </div>
                   <div style="margin-right:1em;margin-left: 1em;color:black;"></div></div>

                  <div class="item-after" style="color:#042e62;font-weight: bold;"></div>


                </div>

                </div>

                </div>
               	<div id="" class="detallepedidocliente detallepedidonombre_`+datos[i].idnota_remision+`" style="display:none;">`+datos[i].nombre+' '+datos[i].materno+' '+datos[i].paterno+`</div>

          </li>

          	<div id="detallepedido_`+datos[i].idnota_remision+`" class="detalle detallepedido_`+datos[i].idnota_remision+`" style="display:none;"></div>

          `;






			}
		}else{



		}

		if(dia1 == 0) {
		$("#listadopedidos").html('');

		$("#listadopedidos2").html(html);

		}

	if(dia1 == 1) {

			$("#listadopedidos").html(html);

			$("#listadopedidos2").html('');

	}*/
}