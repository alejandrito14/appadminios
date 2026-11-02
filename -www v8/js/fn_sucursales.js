function ObtenerSucursales() {

	var pagina = "ObtenerListadoSucursalesAdmin.php";

	var tipo=localStorage.getItem("tipousuario");
	var iduseradmin=localStorage.getItem('id_useradmin');
	var codigoser= localStorage.getItem("codigoserv");

	var datos="iduseradmin="+iduseradmin+"&tipo="+tipo+"&codigoserv="+codigoser;
	//alert('aq'+datos);
	$.ajax({

		type: 'POST',
		dataType: 'json',
		url: urlphp2+pagina,
		async:false,
		data:datos,
		success: function(datos){
				

			var sucursales=datos.respuesta;
			var imagen=datos.imagenes;
			

		

			PintarSucursales(sucursales,imagen);
			

		},error: function(XMLHttpRequest, textStatus, errorThrown){ 
			var error;
				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
					}
		});

	}

	function PintarSucursales(datos,imagenes) {
              
		 $("#listadosucursales").html('');
		 
	var html="";
	
	if (datos.length>0) {

			localStorage.setItem('listadosucursales',JSON.stringify(datos));

			for (var i = 0; i < datos.length; i++) {
				var  html2="",oscurecer="",imagenopcaidad="",cerrado="";

				html=`  <div   
                      data-speed="900"
                      data-pagination='{"el": ".swiper-pagination"}'
                      data-space-between="50"
                      class="swiper-container   slidersucursal sucursalesli clases`+datos[i].idsucursales+`" id="slidersucursal_`+datos[i].idsucursales+`"   onclick="DetalleSucursal(`+datos[i].idsucursales+`,\'`+datos[i].sucursal+`\',`+datos[i].abierto+`,`+datos[i].minutosconsiderados+`,`+datos[i].minutosconsiderados+`)">
                      <div class="swiper-wrapper" id="contenido_`+datos[i].idsucursales+`" >

                      </div>
                       <div class="swiper-pagination"></div>


                    </div>

                    <div class="sucursalesli clases`+datos[i].idsucursales+`" id="titulo_`+datos[i].idsucursales+`" style="margin-top: -1em;"></div>


                    `;

                   $("#listadosucursales").append(html);

                   if (datos[i].abierto==0) {

                   	oscurecer="oscurecer";
                   	imagenopcaidad="imagenconopacidad";

                   	cerrado=`<div class="divcerrado">


   						<div class="cerrado">Cerrado</div>
   						<div class="horario">

   						<div>Horario</div>
	   						<div>
								`+datos[i].horaentrada+`-`+datos[i].horasalida+`</div>

	   						</div>
   						</div>`;


                   	  }


                   	html2+=`<div class="swiper-slide">`;
        		html2+=`<div class="contorno demo-facebook-card bordesredondeados " >
                        <div class="">
                          <div class="demo-facebook-avatar">
                        </div>
                        </div>
                          <div class="card-content"> `;

                        if (datos[i].foto!='' && datos[i].foto!=null) {

                        	imagen=urlimagenes+`sucursales/imagenes/`+codigoserv+datos[i].foto;

                        }else{

                        	imagen=urlimagendefault;
                        }


                       html2+=`<div style="" class="`+oscurecer+`">
   
                        `+cerrado+`
                        <img class="bordesredondeados `+imagenopcaidad+`" src="`+imagen+`"
                          style="width:12em;margin-bottom:1em;" />


                          </div>`;
                       /* <div class="card-footer" style="">

                          <div style="font-weight: bold;
   										 border-radius: 10%;
   							 padding: .2em;margin-top: .6em;font-size:16px;" class="fuente">`+datos[i].sucursal+`</div>
                        </div>*/
                      html2+=`</div>
                      </div>`;

                    html2+=` 

                     </div>`;

                     $("#contenido_"+datos[i].idsucursales).html(html2);
                    
                     	if (imagenes[i].length>0) {

                     		

                     		for (var j = 0;j<imagenes[i].length;j++) {

                     			var html3="";

                     			obtener= $("#contenido_"+imagenes[i][j].idsucursales).html();
                     				
                     				html3+=`<div class="swiper-slide">`;
				        		html3+=`<div class="contorno demo-facebook-card bordesredondeados" >
				                        <div class="">
				                          <div class="demo-facebook-avatar">
				                        </div>
				                        </div>
				                        <div class="card-content"> 
				                        <div style="" class="`+oscurecer+`">
				   						
				                           `+cerrado+`

				                        <img class="bordesredondeados `+imagenopcaidad+`" src="`+urlimagenes+`sucursales/imagenes/`+codigoserv+imagenes[i][j].imagen+`"
				                          style="width:12em;margin-bottom:1em;" />


				                          </div>`;
				        
				                    html3+= ` </div>
				                      </div>`;

				                    html3+=` 

				                     </div>`;

				                    htmlslider= obtener+html3;

                    			 $("#contenido_"+imagenes[i][j].idsucursales).html(htmlslider);




                     		}



                     	


                              }

                          html5=`<div class="" style="">

                          <div style="font-weight: bold;
   										 border-radius: 10%;
   							 padding: .2em;margin-top: .6em;font-size:16px;color:#757575;text-align:center;" class="fuente">`+datos[i].sucursal+`</div>
                        </div>`;


                    $("#titulo_"+datos[i].idsucursales).html(html5);


			}



			for (var i = 0; i < datos.length; i++) {


				 var swiper = new Swiper('#slidersucursal_'+datos[i].idsucursales, {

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

        $("#listadosucursales").append(html1);


	}else{

		html+=`<div class="card demo-facebook-card bordesredondeados">
                        <div class="card-header">
                          <div class="demo-facebook-avatar">
                        </div>
                        <div class="card-content"> </div>
                        <div class="card-footer">
                         NO SE ENCUENTRAN SUCURSALES
                        </div>
                        </div>
                      </div>`;

                $("#listadosucursales").html(html);


	}


	}


	function DetalleSucursal(idsucursal,nombre,abierto,minutosconsiderados) {


		if (abierto==0) {


			  app.dialog.confirm('','La sucursal se encuentra cerrada ¿Desea entrar ?', function () {
					  			localStorage.setItem('idsucursales',idsucursal);
								localStorage.setItem('nombresucursal',nombre);
								localStorage.setItem('minutosconsiderados',minutosconsiderados);

					  			 app.router.navigate("/home/");
					  			 localStorage.removeItem('carrito');

					  	     });


		}else{
		var id=localStorage.getItem('idsucursales')

	
		if (id==0) {
			localStorage.setItem('idsucursales',idsucursal);
			localStorage.setItem('nombresucursal',nombre);
			localStorage.setItem('minutosconsiderados',minutosconsiderados);

				app.router.navigate("/home/");

		}else{

				productoLS = obtenerProductosLocalStorage();
				var contador=productoLS.length;


				if (idsucursal==id) {
					localStorage.setItem('idsucursales',idsucursal);
					localStorage.setItem('nombresucursal',nombre);
					localStorage.setItem('minutosconsiderados',minutosconsiderados);

					 app.router.navigate("/home/");
	
				}else{

				if (contador>0) {


					  app.dialog.confirm('','Tienes productos en tu carrito de compras, al cambiar de sucursal se eliminarán ¿Estás seguro ?', function () {
					  			localStorage.setItem('idsucursales',idsucursal);
								localStorage.setItem('nombresucursal',nombre);
								localStorage.setItem('minutosconsiderados',minutosconsiderados);

					  			 app.router.navigate("/home/");
					  			 localStorage.removeItem('carrito');

					  	     });

				}else{
					localStorage.setItem('idsucursales',idsucursal);
					localStorage.setItem('nombresucursal',nombre);
					localStorage.setItem('minutosconsiderados',minutosconsiderados);

					 app.router.navigate("/home/");


				}
			}



		}
	}
		

	}

	function FiltrarPorNombreSucursal() {
	var buscador=$("#buscador3").val();
	var concidencia=[];
	var listadosucursales=JSON.parse(localStorage.getItem('listadosucursales'));

	
	if (buscador!='') {
	if (listadosucursales.length>0) {


	for (var i =0; i < listadosucursales.length; i++) {
		

		$(".clases"+listadosucursales[i].idsucursales).each(function() {

/*		  		console.log('text'+$(this).text().toLowerCase());
*/

		  		cadena=$(this).text().toLowerCase();

		  		console.log(cadena);
		  		if (cadena.indexOf(buscador.toLowerCase())!=-1 ) {

		  					if (!BuscarEnarray(concidencia,listadosucursales[i].idsucursales)) {

						  		concidencia.push(listadosucursales[i].idsucursales);
						  		
						  

						  	}

		  		}else{


		  					if (BuscarEnarray(concidencia,listadosucursales[i].idsucursales)) {

		  						posicion=BuscarPosicion(concidencia,listadosucursales[i].idsucursales);

		  						concidencia.splice(posicion,posicion);


						  	}



		  		}

			//console.log(concidencia);

		});


		



	}


		$(".sucursalesli").css('display','none');

		if (concidencia.length>0) {
			for (var i =0; i <concidencia.length; i++) {
				
				$(".clases"+concidencia[i]).css('display','block');

				$(".clases0").css('display','none');

				}
			}else{

					$(".sucursalesli").css('display','none');
					$(".clases0").css('display','block');


			}
		}else{


			$(".sucursalesli").css('display','none');
			$(".clases0").css('display','block');


		}
	}else{

		$(".sucursalesli").css('display','block');
			$(".clases0").css('display','none');


	}
	}