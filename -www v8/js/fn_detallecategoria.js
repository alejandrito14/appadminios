function ObtenerListadoCategoria2() {

	var idsucursales=localStorage.getItem('idsucursales');
	var datos="idsucursales="+idsucursales;
	var pagina = "ObtenerListadoCategorias.php";

	$.ajax({

		type: 'POST',
		dataType: 'json',
		url: urlphp+pagina,
		data:datos,
		async:false,
		success: function(datos){
				
			var datos=datos.respuesta;

			
				PintarCategorias2(datos);
			



		},error: function(XMLHttpRequest, textStatus, errorThrown){ 
			var error;
				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
					}
		});
}

function PintarCategorias2(datos) {


	var html="";
	if (datos.length>0) {

			for (var i = 0; i < datos.length; i++) {
			
			html+=` <div class="swiper-slide" onclick="DetalleCategoria2(`+datos[i].idcategorias+`)" ><div style="font-weight:bold;
    border-radius:30px;padding: .2em;    margin-right: 1em!important;
    margin-left: 1em!important;" class="categoriaslider"> <span style="margin-left: .5em;margin-right: .5em;">`+datos[i].categoria+`</span></div></div>
                      `;

		}	

	}else{

		html+=``;

	}

			$("#slidecategoria").html(html);

	
}

function ObtenerPaquetesCategoria(idcategoria) {
	var idsucursal=localStorage.getItem('idsucursales');

	var datos="idcategoria="+idcategoria+"&idsucursal="+idsucursal;
		var pagina = "ObtenerListadoPaquetes.php";
		$.ajax({
		type: 'POST',
		dataType: 'json',
		url: urlphp+pagina,
		data:datos,
		async:false,
		success: function(datos){
				
			var datos=datos.respuesta;
			
			PintarPaquetes(datos);


		},error: function(XMLHttpRequest, textStatus, errorThrown){ 
			var error;
				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
					}
		});
}

function PintarPaquetes(datos) {
	var html='';
	
	if (datos.length>0) {


					localStorage.setItem('listadopaquetes',JSON.stringify(datos));


			for (var i = 0; i <datos.length; i++) {

					html+=`  <li class="categoriaslip clasesp`+datos[i].idpaquete+`" onclick="Verdetallepaquete(`+datos[i].idpaquete+`)">
            <a href="#" class="item-link item-content">
              <div class="item-media"><img class="bordesredondeados" src="`+urlimagenes+`paquetes/imagenespaquete/`+codigoserv+datos[i].foto+`" width="80" /></div>
              <div class="item-inner">
                <div class="item-title-row">
                
                </div>
                <div class="item-subtitle"></div>
                 <div class="item-title letrablack" >`+datos[i].nombrepaquete+`</div>
                  <div class="item-after">$`+datos[i].precioventa+`</div>
                <div class="item-text"></div>
              </div>
            </a></li>`;

			}


				html+=`  <li class="categoriaslip clasesp0" style="display:none;">
		<a href="#" class="item-link item-content">
		<div class="item-media"></div>
		<div class="item-inner">
		<div class="item-title-row">
		<div class="item-title"></div>
		<div class="item-after"></div>
		</div>
		<div class="item-subtitle"></div>
		<div class="item-text">
		NO SE ENCUENTRAN COINCIDENCIAS.
		</div>
		</div>
		</a>
		</li>`;
	}else{

			html+=`  <li class="categoriaslip clases0" style="display:none;">
		<a href="#" class="item-link item-content">
		<div class="item-media"></div>
		<div class="item-inner">
		<div class="item-title-row">
		<div class="item-title"></div>
		<div class="item-after"></div>
		</div>
		<div class="item-subtitle"></div>
		<div class="item-text">
		NO SE ENCUENTRAN REGISTROS.
		</div>
		</div>
		</a>
		</li>`;


	}

	$("#listadopaquetes").html(html);
}

function DetalleCategoria2(idcategoria) {
	app.preloader.show();
	ObtenerPaquetesCategoria(idcategoria);
		localStorage.setItem('idcategoria',idcategoria);
   app.preloader.hide();
}

function Verdetallepaquete(idpaquete) {
	
	localStorage.setItem('idpaquete',idpaquete);
 	app.router.navigate("/detallepaquete/");



	}


function FiltrarPorNombrePaquete() {
		var buscador=$("#buscador2").val();
	var concidencia=[];
	var listadopaquetes=JSON.parse(localStorage.getItem('listadopaquetes'));

	
	if (buscador!='') {
	if (listadopaquetes.length>0) {


	for (var i =0; i < listadopaquetes.length; i++) {
		

		$(".clasesp"+listadopaquetes[i].idpaquete).each(function() {

		  		//console.log('text'+$(this).text().toLowerCase());


		  		cadena=$(this).text().toLowerCase();


		  		if (cadena.indexOf(buscador.toLowerCase())!=-1 ) {

		  					if (!BuscarEnarray(concidencia,listadopaquetes[i].idpaquete)) {

						  		concidencia.push(listadopaquetes[i].idpaquete);
						  		
						  

						  	}

		  		}else{


		  					if (BuscarEnarray(concidencia,listadopaquetes[i].idpaquete)) {

		  						posicion=BuscarPosicion(concidencia,listadopaquetes[i].idpaquete);

		  						concidencia.splice(posicion,posicion);


						  	}



		  		}

			//console.log(concidencia);

		});


		



	}


		$(".categoriaslip").css('display','none');

		if (concidencia.length>0) {
			for (var i =0; i <concidencia.length; i++) {
				
				$(".clasesp"+concidencia[i]).css('display','block');
				}
			}else{

					$(".categoriaslip").css('display','none');
					$(".clasesp0").css('display','block');


			}
		}else{


			$(".categoriaslip").css('display','none');
			$(".clasesp0").css('display','block');


		}
	}else{

		$(".categoriaslip").css('display','block');
			$(".clasesp0").css('display','none');


	}
	}