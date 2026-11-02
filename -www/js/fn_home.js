function ObtenerListadoCategoria() {

	var idsucursales=localStorage.getItem('idsucursales');

	var pagina = "ObtenerListadoCategorias.php";
	var datos="idsucursales="+idsucursales;
	$.ajax({

		type: 'POST',
		dataType: 'json',
		url: urlphp+pagina,
		data:datos,
		async:false,
		success: function(datos){
				

			var categorias=datos.respuesta;
			var imagen=datos.imagenes;
	

			PintarCategorias(categorias,imagen);


		},error: function(XMLHttpRequest, textStatus, errorThrown){ 
			var error;
				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
					}
		});
}

function PintarCategorias(datos,imagenes) {
	

	var html="";
	if (datos.length>0) {

			localStorage.setItem('listadocategorias',JSON.stringify(datos));


			for (var i = 0; i < datos.length; i++) {
			
	
                var  html2="",html5="";
				html=`  <div   
                      data-speed="900"
                      data-pagination='{"el": ".swiper-pagination"}'
                      data-space-between="50"
                      class="swiper-container  slidersucursal  categoriasli clases`+datos[i].idcategorias+`" id="slidercategoria_`+datos[i].idcategorias+`"   onclick="DetalleCategoria(`+datos[i].idcategorias+`)">
                      <div class="swiper-wrapper" id="contenidoslide_`+datos[i].idcategorias+`" >

                      </div>
                       <div class="swiper-pagination"></div>

                    </div>

                     <div class="categoriasli clases`+datos[i].idcategorias+`"" id="tituloslider_`+datos[i].idcategorias+`" style="margin-top: -1em;"></div>


                    `;

                  

     			 $("#listadocategorias").append(html);


                   	html2+=`<div class="swiper-slide">`;
        			html2+=`<div class="contorno demo-facebook-card bordesredondeados" >
                        <div class="">
                          <div class="demo-facebook-avatar">
                        </div>
                        </div>
                        <div class="card-content"> 
                        <div style="" class="">
   
   
                        <img class="bordesredondeados" src="`+urlimagenes+`categoriasproducto/imagenes/`+codigoserv+datos[i].foto+`"
                          style="width:12em;margin-bottom:1em;" />

                          </div>`;
                 
                     
                     html2+=` </div>
                      </div>`;

                    html2+=` 

                     </div>`;



                     $("#contenidoslide_"+datos[i].idcategorias).html(html2);


                     if (imagenes[i].length>0) {

                     		

                     		for (var j = 0;j<imagenes[i].length;j++) {

                     			var html3="";

                     			obtener= $("#contenidoslide_"+imagenes[i][j].idcategorias).html();
                     				
                     				html3+=`<div class="swiper-slide">`;
				        		html3+=`<div class="contorno demo-facebook-card bordesredondeados" >
				                        <div class="">
				                          <div class="demo-facebook-avatar">
				                        </div>
				                        </div>
				                        <div class="card-content"> 
				                        <div style="" class="">
				   
				   
				                        <img class="bordesredondeados" src="`+urlimagenes+`categoriasproducto/imagenes/`+codigoserv+imagenes[i][j].imagen+`"
				                          style="width:12em;margin-bottom:1em;" />


				                          </div>`;
			

				                     html3+=` </div>
				                      </div>`;

				                    html3+=` 

				                     </div>`;

				                    htmlslider= obtener+html3;

                    			 $("#contenidoslide_"+imagenes[i][j].idcategorias).html(htmlslider);
                     		}
                     	}



                    html5=`<div class="" style="">
                          <div style="font-weight: bold;
   										 border-radius: 10%;
   							 padding: .2em;margin-top: .6em;color:#757575;font-size:16px;text-align:center;" class="fuente">`+datos[i].categoria+`</div>
                        </div>`;
                    $("#tituloslider_"+datos[i].idcategorias).html(html5);



		}	


		for (var i = 0; i < datos.length; i++) {


				 var swiper = new Swiper('#slidercategoria_'+datos[i].idcategorias, {

				      centeredSlides: true,
				      spaceBetween: 30,
				      pagination: {
				        el: '.swiper-pagination',
				       
				      },
				      autoplay: {
							    delay:2500,
							  },
				    });
	

		}

		html1=`<div class="card demo-facebook-card bordesredondeados clases0" style="display:none;">
                        <div class="card-header">
                          <div class="demo-facebook-avatar">
                        </div>
                        <div class="card-content"></div>
                        <div class="card-footer">
                        NO SE ENCONTRARON COINCIDENCIAS
                        </div>
                        </div>
                      </div>`;
        $("#listadocategorias").append(html1);

	}else{

		html+=``;

	}

			//$("#listadocategorias").html(html);
			ObtenerPromocionesSucursal(html);
	
}

function ObtenerPromocionesSucursal(html) {
	
	var idsucursales=localStorage.getItem('idsucursales');

	var pagina = "ObtenerTodasPromociones.php";
	var datos="idsucursales="+idsucursales;
	$.ajax({

		type: 'POST',
		dataType: 'json',
		url: urlphp+pagina,
		data:datos,
		async:false,
		success: function(datos){
				
			var datos=datos.respuesta;

			PintarPromodatos(datos,html);



		},error: function(XMLHttpRequest, textStatus, errorThrown){ 
			var error;
				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
					}
		});
}

function PintarPromodatos(datos,html) {

	console.log(datos);

	var html2="";
	if (datos.length>0) {


		 html2=``;

        	for (var i = 0; i < datos.length; i++) {


        		html2+=`<div class="swiper-slide">`;
        		html2+=`<div class="contorno demo-facebook-card bordesredondeados" onclick="Promociones()">
                        <div class="">
                          <div class="demo-facebook-avatar">
                        </div>
                        </div>
                        <div class="card-content"> 
                        <div style="" class="">
   
   
                        <img class="bordesredondeados" src="`+urlimagenes+`paquetes/imagenespaquete/`+datos[i].foto+`"
                          style="width:12em;margin-bottom:1em;" />


                          </div>
            
                      </div>
                      </div>`;

                    html2+=` 

                     </div>




                     `;







        		          	}


        		          $("#contenido").html(html2);



       					  htlmttitulo=`<div class="titulopromo" style="">

                          <div style="font-weight: bold;
   										 border-radius: 10%;
   							 padding: .2em;margin-top: .6em;font-size:16px;text-align:center;" class="fuente">Promociones</div>
                        </div>`;

                        $("#titulopromocion").html(htlmttitulo);

        		     

                  }

     
if (datos.length>0) {
       var swiper = new Swiper('.sliderpromocion', {

      centeredSlides: true,
      spaceBetween: 30,
      pagination: {
        el: '.swiper-pagination',
       
      },
      autoplay: {
			    delay:2500,
			  },
    });

   }
}

function ObtenerPromociones() {
	
	var idsucursales=localStorage.getItem('idsucursales');

	var pagina = "ObtenerPromocionesSucursal.php";
	var datos="idsucursales="+idsucursales;
	$.ajax({

		type: 'POST',
		dataType: 'json',
		url: urlphp+pagina,
		data:datos,
		async:false,
		success: function(datos){
				
			var datos=datos.respuesta;

			PintarPromocionesSucursal();


		},error: function(XMLHttpRequest, textStatus, errorThrown){ 
			var error;
				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
					}
		});
}

function DetalleCategoria(idcategoria) {


	localStorage.setItem('idcategoria',idcategoria);

		 app.router.navigate("/detallecategoria/");


}
function BuscarEnarray(array,elemento) {
	
	for (var i = 0; i <array.length; i++) {
		
		if (array[i]==elemento) {
			return true;
			break;
		}
	}
}

function BuscarPosicion(array,elemento) {
	
	for (var i = 0; i <array.length; i++) {
		
		if (array[i]==elemento) {
			return i;
		}
	}
}



function FiltrarPorNombreCategoria() {
	var buscador=$("#buscador1").val();
	var concidencia=[];
	var listadocategorias=JSON.parse(localStorage.getItem('listadocategorias'));

	
	if (buscador!='') {
	if (listadocategorias.length>0) {


	for (var i =0; i < listadocategorias.length; i++) {
		

		$(".clases"+listadocategorias[i].idcategorias).each(function() {

		  		//console.log('text'+$(this).text().toLowerCase());


		  		cadena=$(this).text().toLowerCase();


		  		if (cadena.indexOf(buscador.toLowerCase())!=-1 ) {

		  					if (!BuscarEnarray(concidencia,listadocategorias[i].idcategorias)) {

						  		concidencia.push(listadocategorias[i].idcategorias);
						  		
						  

						  	}

		  		}else{


		  					if (BuscarEnarray(concidencia,listadocategorias[i].idcategorias)) {

		  						posicion=BuscarPosicion(concidencia,listadocategorias[i].idcategorias);

		  						concidencia.splice(posicion,posicion);


						  	}



		  		}

			//console.log(concidencia);

		});


		



	}


		$(".categoriasli").css('display','none');

		if (concidencia.length>0) {
			for (var i =0; i <concidencia.length; i++) {
				
				$(".clases"+concidencia[i]).css('display','block');
				}
			}else{

					$(".categoriasli").css('display','none');
					$(".clases0").css('display','block');


			}
		}else{


			$(".categoriasli").css('display','none');
			$(".clases0").css('display','block');


		}
	}else{

		$(".categoriasli").css('display','block');
			$(".clases0").css('display','none');


	}





}

function Promociones() {
	
	app.router.navigate("/promociones/");
}