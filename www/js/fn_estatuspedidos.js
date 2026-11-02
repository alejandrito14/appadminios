function estatuspedidos() {

	var iduser=localStorage.getItem('id_user');

	var estatus="";
	var datos="iduser="+iduser+"&estatus="+estatus;
		var pagina = "ObtenerTodospedidos.php";

		$.ajax({
		type: 'POST',
		dataType: 'json',
		url: urlphp+pagina,
		data:datos,
		async:false,
		success: function(datos){
				console.log(datos);

			var notas=datos.respuesta;
			PintarPedidosEstatus(notas);

		},error: function(XMLHttpRequest, textStatus, errorThrown){ 
			var error;
				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
		}

	});
}

function PintarPedidosEstatus(datos) {

		var html='';

	if (datos.length>0){

			//localStorage.setItem('listadopedidos',JSON.stringify(datos));
	for (var i =0; i <datos.length; i++) {


		var htmtdelete="";

		if(i % 2 != 0){


		color='background:#f3f3f3;';


		}else{

		color='background:#dfdfdf;';

		}

		if (datos[i].estatus==0) {

			linea1='estadoverde';
			linea2='estadodeseleccionado'
			linea3='estadodeseleccionado';

			letraestatus='Pendiente';
						letracolor="";

		}

		if (datos[i].estatus==1) {
			linea1='estadoverde';
			linea2='estadoverde'
			linea3='estadodeseleccionado';
			letraestatus='Aceptado';
			letracolor="";

		}

		if (datos[i].estatus==2) {
			linea1='estadoverde';
			linea2='estadoverde'
			linea3='estadoverde';
			letraestatus='Entregado';
			letracolor="";
		}


		if (datos[i].estatus==3) {
			linea1='estadoseleccionado';
			linea2='estadoseleccionado'
			linea3='estadodeseleccionado';
			letraestatus='Cancelado';
			letracolor="color:red;"
			datos[i].folio='<del>'+datos[i].folio+'</del>'
		/*	htmtdelete=`  <a href="#" class="stat">
						    <i class="material-icons">power_settings_new</i>
						  </a>

                           ` ;*/

                            		}
		
		html+=`

		  <li id="detalleestatus_`+datos[i].idnota_remision+`" >


		  <div class="item-inner">
		  	<div class="row">
		  	<div class="circulo `+linea1+`">
  
				</div>
				<div class="linea1 `+linea1+`"></div>
				<div class="circulo `+linea2+`">
				`+htmtdelete+`
				</div>
				<div class="linea2 `+linea2+`"></div>

				<div class="circulo `+linea3+`">
				 
				</div>

				<div class="linea3 `+linea3+`"></div>

				</div>
			</div>

		  </li>

          <li class="pedidosli  clases`+datos[i].idnota_remision+`" onclick="Obtenerdetallenota(`+datos[i].idnota_remision+`)">

          	<div style="`+color+`border-radius:40px;">
           
              <div class="item-inner">
                <div class="item-title-row">

                  <div class="item-title">
                  <div class="" style="float:left;margin-left: 2em; color: black; margin-right: 1em;margin-top: .6em;">
                  Folio:
                  </div>

                  <div style="    margin-right: 1em;
    margin-left: 1em;
    color: #042e62;
    font-weight: bold;
    font-size: 24px;">`+datos[i].folio+`</div></div>

                  <div class="item-after" style="color:#042e62;font-weight: bold;">$`+datos[i].total+`</div>
                </div>

                <div class="item-title-row">
                 <div class="" style="float:left;margin-left: 3em; color: black; margin-right: 1em;font-size:10px;">
                  Estatus: <span style="font-weight: bold;`+letracolor+`">`+letraestatus+`</span>
                  </div>
                   <div style="margin-right:1em;margin-left: 1em;color:black;"></div></div>

                  <div class="item-after" style="color:#042e62;font-weight: bold;"></div>


                </div>

                </div>
     
          </li>
          	<div id="detallepedido_`+datos[i].idnota_remision+`" class="detalle detallepedido_`+datos[i].idnota_remision+`" style="display:none;"></div>

          `;






			}
		}else{
			html+=` <li class="">

         
           
              <div class="item-inner">
                <div class="item-title-row">

                  <div class="item-title">
                  <div class="" style="float:left;margin-left: 1em;font-weight: bold; color: black; margin-right: 1em;">
                  No se encuentran pedidos registrados
                  </div>

              
                </div>

     
          </li>
`;

		}

		$("#listadopedidospendientes").html(html);
	
}

function Inicio() {
			var idsucursales=localStorage.getItem('idsucursales');

			if (idsucursales>0) {

			 app.router.navigate("/home/");

			}else{

			app.router.navigate("/inicio/");

			}

}