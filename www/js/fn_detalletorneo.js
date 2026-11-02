function ObtenerAportaciones(idtorneo,iduser) {
	
	var id_user = localStorage.getItem("id_user");

	var datos= 'iduser='+id_user+'&idtorneo='+idtorneo;


	var pagina = urlphp+"listadoaportaciones.php";
	$.ajax({
		url: pagina,
		type: 'post',
		dataType: 'json',
		data:datos,
		beforeSend: function() {


		},

		success: function(data) {


			var listado=data.respuesta.aportaciones;
			var torneo=data.respuesta.torneo;
			$("#nombretorneo").text(torneo.nombre);
			PintarListadoAportaciones(listado);


		}
	}); 
}

function PintarListadoAportaciones(listado) {


	var html=``; 
	var total=0;   	
	if (listado.length>0) {
		for (var i = 0; i <listado.length; i++) {




			html+=`	 <li onclick="VisualizarImagen('`+urlphp+`upload/pagos/`+listado[i].foto+`')">
			<a  class="item-link item-content">
			<div class="item-media"><img src="`+urlphp+`upload/pagos/`+listado[i].foto+`"
			width="80" /></div>
			<div class="item-inner">
			<div class="item-title-row">
			<div class="item-title"></div>
			<div class="item-after"></div>
			</div>
			<div class="item-subtitle">CANTIDAD: $`+listado[i].cantidad+`</div>
			<div class="item-text">FECHA: `+listado[i].fechaaportacion+`</div>
			</div>
			</a>
			</li>`;


			total=parseFloat(total)+parseFloat(listado[i].cantidad);

		}


		html+=`<li>
		<a  class="item-link item-content">

		<div class="item-inner">
		<div class="item-title-row">
		<div class="item-title"></div>
		<div class="item-after"></div>  
		</div>
		<div class="item-subtitle" style="float:right;padding-right: 4em;">TOTAL $`+formato_numero(total.toFixed(2), 2,'.',',')+`</div>
		</div>
		</a>
		</li>`;



	}else{

		html+=`  <li>
		<a href="#" class="item-link item-content">
		<div class="item-media"></div>
		<div class="item-inner">
		<div class="item-title-row">
		<div class="item-title"></div>
		<div class="item-after"></div>
		</div>
		<div class="item-subtitle">NO SE ENCUENTRAN APORTACIONES REGISTRADAS.</div>
		<div class="item-text"></div>
		</div>
		</a>
		</li>`;

	}

	$("#listadoaportaciones").html(html);
	$("#listadoaportaciones2").html(html);

}

function ObtenerJuegosTorneo(idtorneo,estatus) {
	var id_user = localStorage.getItem("id_user");


	var datos= 'iduser='+id_user+'&idtorneo='+idtorneo+'&estatus='+estatus;


	var pagina = urlphp+"listadojuegos.php";
	$.ajax({
		url: pagina,
		type: 'post',
		dataType: 'json',
		data:datos,
		beforeSend: function() {


		},

		success: function(data) {

			var listado=data.respuesta.juegos;
			var marcadores=data.respuesta.marcadores;
			var jugadores=data.respuesta.jugadores;
			var resultados=data.respuesta.resultado;
			ListadoJuegos(listado,marcadores,jugadores,resultados);

		}
	}); 
}

function ListadoJuegos(listado,marcadores,jugadores,resultados) {
	
	var html=``;  
		if (listado!=null) {  	

			localStorage.setItem('listadojuegos',JSON.stringify(listado));
	if (listado.length>0) {

		for (var i = 0; i <listado.length; i++) {

			html+=`	
			<li  class="juegosli clases`+listado[i].idjuego+`" onclick="VerdatalleJuego(`+listado[i].idjuego+`)" id="juegodetalle_`+listado[i].idjuego+`">
			<a  class="item-link item-content">
			<div class="item-media"><img src="img/torneo.png"
			width="80" /></div>
			<div class="item-inner">
			<div class="item-title-row">
			<div class="item-title">`+listado[i].nombre+`</div>
			<div class="item-after"></div>
			</div>
			<div class="item-subtitle"></div>
			<div class="item-text">`+listado[i].descripcion+`</div>
			<div class="item-text">LUGAR: `+listado[i].nombreespacio+`</div>
			<div class="item-text">HORARIO: `+listado[i].solofecha+`</div>`;

		html+=`<div class="item-text" id="jugadores_`+listado[i].idjuego+`_1" ><span style="color:#f1853c;font-weight: bold;">EQUIPO 1:<span id="ganador_`+listado[i].idjuego+`_1"></span><br></span></div>
				
		   	<div class="item-text" id="jugadores_`+listado[i].idjuego+`_2" ><span style="color:#f1853c;font-weight: bold;">EQUIPO 2:<span id="ganador_`+listado[i].idjuego+`_2"></span><br></span></div>
		      	
		   	  <div class="item-text"  style="display: block;">`;
if (listado[i].fechaactualizado!='' && listado[i].fechaactualizado!=null && listado[i].nombrecliente!=null) {
	      	  if (listado[i].nombrecliente!=null) {
		      	html+=`<span style="font-weight:bold;color:#df526e;">ÚLTIMA ACTUALIZACIÓN: </span><br>`+listado[i].nombrecliente+` `+listado[i].paterno+` `+listado[i].materno+`</span>`;
		      	html+=`<br>`;
		       }

		      if (listado[i].fechaactualizado!='' && listado[i].fechaactualizado!=null) {
		      	html+=`<span style="font-weight:bold;color:#df526e;"></span>`+listado[i].fechaactualizado+`</span>`;
		      }
		  }

	      	html+= `</div>



	      	 <div class="item-text" style="display:none;" id="marcadortitutlo_`+listado[i].idjuego+`_1">
					<span style="font-weight:bold;color:#df6e16;"></span>
					<span id="marcador_`+listado[i].idjuego+`_1"> </span>
				</div>


				 <div class="item-text" style="display:none;" id="marcadortitutlo_`+listado[i].idjuego+`_2">
		      	 <span style="font-weight:bold;color:#df6e16;"></span> 
		      	 <span id="marcador_`+listado[i].idjuego+`_2"> </span>
	      	 </div>

	   
	      	




			`;


			html+=`</div>


			</a>
			</li>

			`;

		}

			html+=`  <li class="juegosli clases0" style="display:none;">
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

		html+=`  <li>
		<a href="#" class="item-link item-content">
		<div class="item-media"></div>
		<div class="item-inner">
		<div class="item-title-row">
		<div class="item-title"></div>
		<div class="item-after"></div>
		</div>
		<div class="item-subtitle"></div>
		<div class="item-text">
		NO SE ENCUENTRAN JUEGOS REGISTRADOS.
		</div>
		</div>
		</a>
		</li>`;

	}
}else{

	html+=`  <li>
		<a href="#" class="item-link item-content">
		<div class="item-media"></div>
		<div class="item-inner">
		<div class="item-title-row">
		<div class="item-title"></div>
		<div class="item-after"></div>
		</div>
		<div class="item-subtitle"></div>
		<div class="item-text">
		NO SE ENCUENTRAN JUEGOS REGISTRADOS.
		</div>
		</div>
		</a>
		</li>`;
}
	$("#listadojuegos").html(html);


	if (marcadores.length>0) {

		for (var i =0; i <marcadores.length; i++) {


			if (marcadores[i].length>0) {

				for (var j =0; j <marcadores[i].length; j++) {

					$("#marcadortitutlo_"+marcadores[i][j].idjuego+"_1").css('display','block');

					$("#marcadortitutlo_"+marcadores[i][j].idjuego+"_2").css('display','block');
					variable1="";
					variable2="";

					//aqui
					//
					if (parseFloat(marcadores[i][j].marcador1)>parseFloat(marcadores[i][j].marcador2)) {
						color1="font-weight:bold;color:#469924;";
						color2="";
						variable1='mayor_'+marcadores[i][j].idjuego+"_1";

					}


					if (parseFloat(marcadores[i][j].marcador1)<parseFloat(marcadores[i][j].marcador2)) 

					{
						color1="";
						color2="font-weight:bold;color:#469924;";
						variable2='mayor_'+marcadores[i][j].idjuego+"_2";

					}

					if (parseFloat(marcadores[i][j].marcador1) == parseFloat(marcadores[i][j].marcador2)) {

						color1="";
						color2="";
					}

					cadena1='<span  class="'+variable1+'" style="margin-left: .5em;'+color1+'">'+marcadores[i][j].marcador1;
					if (marcadores[i][j].tiebreak1!=null && marcadores[i][j].tiebreak1!='') {
						cadena1+='<sup>'+marcadores[i][j].tiebreak1+'</sup>';
					}
					cadena1+='</span>';

					obtenengo=$("#marcador_"+marcadores[i][j].idjuego+'_1').html()+cadena1;

					cadena2='<span class="'+variable2+'" style="margin-left: .5em;'+color2+'">'+marcadores[i][j].marcador2;

					if (marcadores[i][j].tiebreak2!=null && marcadores[i][j].tiebreak2!='') {

						cadena2+='<sup>'+marcadores[i][j].tiebreak2+'</sup>';

					}
					cadena2+='</span>';


					obtenengo2=$("#marcador_"+marcadores[i][j].idjuego+'_2').html()+cadena2;




					$("#marcador_"+marcadores[i][j].idjuego+'_1').html(obtenengo);
					$("#marcador_"+marcadores[i][j].idjuego+'_2').html(obtenengo2)


				}


			}

		}
	}

	if (jugadores.length>0) {

		var cadena1="";
		var cadena2="";

		for (var i = 0; i < jugadores.length; i++) {


			if (jugadores[i].length>0) {

				for (var j =0; j <jugadores[i].length; j++) {


					if (jugadores[i][j].equipo==1) {

						cadena1='<span class="item-text"><i class="icon material-icons md-only" style="font-size: 10px;">person</i><i class="icon f7-icons ios-only" style="font-size: 10px;">person</i> '+jugadores[i][j].nombre+' '+jugadores[i][j].paterno+' '+jugadores[i][j].materno+'</span>';

						obtengojugador1=$("#jugadores_"+jugadores[i][j].idjuego+'_1').html()+' '+cadena1;

						console.log(obtengojugador1);

						$("#jugadores_"+jugadores[i][j].idjuego+'_1').html(obtengojugador1);


					}else{

						cadena2='<span class="item-text"><i class="icon material-icons md-only" style="font-size: 10px;">person</i><i class="icon f7-icons ios-only" style="font-size: 10px;">person</i> '+jugadores[i][j].nombre+' '+jugadores[i][j].paterno+' '+jugadores[i][j].materno+'</span>';
						obtengojugador2=$("#jugadores_"+jugadores[i][j].idjuego+'_2').html()+' '+cadena2;
						console.log('ok '+obtengojugador2);
					$("#jugadores_"+jugadores[i][j].idjuego+'_2').html(obtengojugador2);


					}



				}


			}


		}
	}

	if (listado!=null) {
	if (listado.length>0) {

		for (var i = 0; i <listado.length; i++) {

			var contar=0;
			var contar2=0;
			var variable=`<span style="color:#69b153"><i class='icon material-icons md-only'>stars</i>
						<i class="icon f7-icons ios-only">stars</i>
					</span>`;

			contar=$(".mayor_"+listado[i].idjuego+"_1").length;

			contar2=$(".mayor_"+listado[i].idjuego+"_2").length;



			if (contar>contar2) {

				$("#ganador_"+listado[i].idjuego+"_1").html(variable);

			}

			if (contar<contar2){



				$("#ganador_"+resultados[i][0].idjuego+"_2").html(variable);

			}


		}



	}




}

 /* var searchbar = app.searchbar.create({
        el: '.searchbar',
        searchContainer: '.buscar',
        searchIn: '.item-title',
        on: {
          search(sb, query, previousQuery) {
            console.log(query, previousQuery);
          }
        }
      });*/





}

function VerdatalleJuego(idjuego) {
	localStorage.setItem('idjuego',idjuego);

	app.router.navigate("/detallejuego/");
	

}


function detallejuego(idjuego) {


	var datos='idjuego='+idjuego;

	var pagina = urlphp+"ObtenerDetalleJuego.php";

	$.ajax({
					url:pagina, //Url a donde la enviaremos
					type:'POST', //Metodo que usaremos
					data: datos, //Le pasamos el objeto que creamos con los archivos
					dataType:'json',
					async:false,
					error:function(XMLHttpRequest, textStatus, errorThrown){
						var error;
						console.log(XMLHttpRequest);
						  if (XMLHttpRequest.status === 404)  error="Pagina no existe"+XMLHttpRequest.status;// display some page not found error 
						  if (XMLHttpRequest.status === 500) error="Error del Servidor"+XMLHttpRequest.status; // display some server error 
						  $('#abc').html('<div class="alert_error">'+error+'</div>');	
						  //aparecermodulos("catalogos/vi_ligas.php?ac=0&msj=Error. "+error,'main');
						},
						success:function(msj){
							var bloqueo=msj.respuesta.bloqueo;
							var respuesta=msj.respuesta.juego;
							var fechajuego=msj.respuesta.fechajuego;

							var marcadores=msj.respuesta.marcadores;
							localStorage.setItem('marcador',respuesta.jugado);




							var html=`<div class="card w-75">
							<div class="card-body" style="padding: 1em;">
							<p class="card-text"><span style="font-weight:bold;">NOMBRE: </span><span style="color:#8896a4;">`+respuesta.nombre+`</span></p>
							<p class="card-text"><span style="font-weight:bold;">TORNEO: </span> <span style="color:#8896a4;">`+respuesta.nombretorneo+`</span></p>
							<p class="card-text"><span style="font-weight:bold;">TIPO DE JUEGO: </span> <span style="color:#8896a4;">`+respuesta.nombretipojuego+`</span></p>
							<p class="card-text"><span style="font-weight:bold;">TIPO DE PARTIDO: </span> <span style="color:#8896a4;"> `+respuesta.nombretipopartido+`</span></p>
							<p class="card-text"><span style="font-weight:bold;">ESPACIO: </span> <span style="color:#8896a4;">`+respuesta.nombreespacio+`</span></p>
							<p class="card-text"><span style="font-weight:bold;">HORARIO: </span> <span style="color:#8896a4;">`+fechajuego+`</span></p>


							</div>
							</div>`;
							$("#detallejuegoid").html(html);


							var marca=`<div class="card w-75">
							<div class="card-body" style="padding: 1em;">
							<div class="item-text" style="display: block;" id="marcadorti_`+respuesta.idjuego+`_1">
							<span style="font-weight:bold;color:#df6e16;">EQUIPO 1:</span>
							<span id="marcado_`+respuesta.idjuego+`_1"> 
							</span>
							</div>

							<div class="item-text" style="display: block;" id="marcadorti_`+respuesta.idjuego+`_2">
							<span style="font-weight:bold;color:#df6e16;">EQUIPO 2:</span>
							<span id="marcado_`+respuesta.idjuego+`_2"> 
							</span>
							</div>
							</div>
							</div>

							`;

							$("#resultadomarcadores").html(marca);

							var jugadores=msj.respuesta.jugadores;
							var equipo1='';
							var equipo2='';


							for (var i = 0; i < jugadores.length; i++) {


								if (jugadores[i].equipo==1) {

									equipo1+=`

									<li>
									<div class="item-content">
									<div class="item-media">`

									if (jugadores[i].foto==null) {
										equipo1+=`<img src="img/icon-usuario.png" alt="" id="" width="44">`;

									}else{

										equipo1+=`<img src="`+urlphp+`/upload/perfil/`+jugadores[i].foto+`" width="44" onclick="VisualizarImagenPeril('`+urlphp+`upload/perfil/`+jugadores[i].foto+`')">`;

									}

									equipo1+=`</div>
									<div class="item-inner">
									<div class="item-title-row">
									<div class="item-title"></div>
									</div>
									<div class="item-text">
									<div class="row">
									<h4><a class="" onclick="window.open('whatsapp://send?phone=`+jugadores[i].telefono+`','_system');" >`+jugadores[i].nombre+' '+
									jugadores[i].paterno+' '+
									jugadores[i].materno +`</h4></a>
									</div>

									


									</div>
									



									</div>
									</div>
									</div>
									</li>




									`;


								}else{

									equipo2+=`

									<li>
									<div class="item-content">
									<div class="item-media">`

									if (jugadores[i].foto==null) {
										equipo2+=`<img src="img/icon-usuario.png" alt="" id="" width="44">`;

									}else{

										equipo2+=`<img src="`+urlphp+`/upload/perfil/`+jugadores[i].foto+`" width="44" onclick="VisualizarImagenPeril('`+urlphp+`upload/perfil/`+jugadores[i].foto+`')">`;

									}

									equipo2+=`</div>
									<div class="item-inner">
									<div class="item-title-row">
									<div class="item-title"></div>
									</div>
									<div class="item-text">
									<div class="row">
									<h4><a class="" onclick="window.open('whatsapp://send?phone=`+jugadores[i].telefono+`','_system');" >`+jugadores[i].nombre+' '+
									jugadores[i].paterno+' '+
									jugadores[i].materno +`</h4></a>
									</div>

									


									</div>
									



									</div>
									</div>
									</div>
									</li>




									`;




								}
								

							}


							$("#player1").html(equipo1);
							$("#player2").html(equipo2);

							$("#marcador1").val(respuesta.marcador1);
							$("#marcador2").val(respuesta.marcador2);

							var htmlmarcador='';
							for (var i = 0; i < marcadores.length; i++) {
								
								htmlmarcador+=`

								<div class="row">
								<div class="col">
								<h3 class"block-title">SET `+marcadores[i].numeroset+`</h3>

								</div>
								</div>
								<div class="row">
								<div class="col">
								<label for="">EQUIPO 1</label>`;

								var valor="",valor2="";
								if (marcadores[i].marcador1!='null') {
									valor=marcadores[i].marcador1;
								}

							/*htmlmarcador+=` <div class="stepper stepper-init">
								              <div class="stepper-button-minus" onclick="Restar(1,`+marcadores[i].idsets+`)"></div>
									              <div class="stepper-input-wrap">
									                <input type="text" value="`+valor+`" id="marcador_1_`+marcadores[i].idsets+`" min="0" max="100" class="marca1" step="1" readonly  onchange="Editar(1,`+marcadores[i].idsets+`,`+valor+`)" />
									              </div>
								              <div class="stepper-button-plus" onclick="Sumar(1,`+marcadores[i].idsets+`)"></div>
								            </div>
								            */
								            htmlmarcador+=`<input type="number" value="`+valor+`" class="marca1" onchange="Editar(1,`+marcadores[i].idsets+`,`+valor+`)"  id="marcador_1_`+marcadores[i].idsets+`" style="font-size: 40px;width: 70%;border-bottom: #d7d7d7 solid;text-align: center;" disabled>
								            </div>
								            <div class="col">
								            <br>
								            <div class="stepper-button-plus estilobtnmas" onclick="Sumar(1,`+marcadores[i].idsets+`,`+valor+`)"></div>

								            <div class="stepper-button-minus estilobtnmenos" onclick="Restar(1,`+marcadores[i].idsets+`,`+valor+`)"></div>

								            <div>
								            </div>
								            </div>
								            <div class="col">
								            <label for="">EQUIPO 2</label>`;
								            var valor2="";

								            if (marcadores[i].marcador2!='null') {
								            	valor2=marcadores[i].marcador2;
								            }

							/*	htmlmarcador+=`	 <div class="stepper stepper-init">
							              <div class="stepper-button-minus" onclick="Restar(2,`+marcadores[i].idsets+`)"></div>
							              <div class="stepper-input-wrap">
							                <input type="text" value="`+valor2+`"  id="marcador_2_`+marcadores[i].idsets+`" min="0" max="100"  class="marca2" step="1"   onchange="Editar(2,`+marcadores[i].idsets+`,`+valor2+`)" readonly />
							              </div>
							              <div class="stepper-button-plus" onclick="Sumar(2,`+marcadores[i].idsets+`)"></div>
							            </div>
							            </div>*/
							            htmlmarcador+=`<input type="number" value="`+valor2+`"  class="marca2" onchange="Editar(2,`+marcadores[i].idsets+`,`+valor2+`)" id="marcador_2_`+marcadores[i].idsets+`"  style="font-size: 40px;width: 70%;border-bottom: #d7d7d7 solid;text-align: center;" disabled>




							            </div>

							            <div class="col">
							            <br>

							            <div class="stepper-button-plus estilobtnmas" onclick="Sumar(2,`+marcadores[i].idsets+`,`+valor2+`)"></div>
							            <div class="stepper-button-minus estilobtnmenos" onclick="Restar(2,`+marcadores[i].idsets+`,`+valor2+`)"></div>

							            <div>
							            </div>

							            </div>


							            <div class="col">
							            <br>
							            `;



							            htmlmarcador+=`<a class="button" id="tibutton_`+marcadores[i].idsets+`"  onclick="AgregarTie(`+marcadores[i].idsets+`,`+marcadores[i].numeroset+`)" style="background: #69b153; color: #fefefe;font-size: 10px;display:none;border-radius: 15px;"> 
							            TB
							            </a>`;

							            if (marcadores[i].tiebreak1!='' && marcadores[i].tiebreak2!=''  && marcadores[i].tiebreak1!=null && marcadores[i].tiebreak2!=null) {

							            	htmlmarcador+=`<div class="row" id="timarcador1_`+marcadores[i].idsets+`" ><span>`+marcadores[i].tiebreak1+`<span></div>`;
							            	htmlmarcador+=`<div class="row" id="timarcador2_`+marcadores[i].idsets+`"  ><span>`+marcadores[i].tiebreak2+`<span></div>`;

							            }



							            htmlmarcador+=`</div>
							            </div>
							            </div>

							            `;	
							        }


							        $("#marcadores").html(htmlmarcador);




							        if (marcadores.length>0) {

							        	for (var i =0; i <marcadores.length; i++) {


							        		$("#marcadorti_"+marcadores[i].idjuego+"_1").css('display','block');
							        		$("#marcadorti_"+marcadores[i].idjuego+"_2").css('display','block');

							        		if (marcadores[i].marcador1!='' && marcadores[i].marcador2!='' ) {
							        			if (parseFloat(marcadores[i].marcador1)>parseFloat(marcadores[i].marcador2)) {
							        				color1="font-weight:bold;color:#469924;";
							        				color2="";
							        			}


							        			if (parseFloat(marcadores[i].marcador1)<parseFloat(marcadores[i].marcador2)) 

							        			{
							        				color1="";
							        				color2="font-weight:bold;color:#469924;";
							        			}

							        			if (parseFloat(marcadores[i].marcador1) == parseFloat(marcadores[i].marcador2)) {

							        				color1="";
							        				color2="";
							        			}

							        			var cadena1='<span style="margin-left: .5em;'+color1+'">'+marcadores[i].marcador1;

							        			if (marcadores[i].tiebreak1!=null && marcadores[i].tiebreak1!='') {
							        				cadena1+='<sup>'+marcadores[i].tiebreak1+'</sup>';

							        			}
							        			cadena1+='</span>';

							        			var cadena2='<span style="margin-left: .5em;'+color2+'">'+marcadores[i].marcador2;

							        			if (marcadores[i].tiebreak2!=null && marcadores[i].tiebreak2!='') {

							        				cadena2+='<sup>'+marcadores[i].tiebreak2+'</sup>';
							        			}

							        			cadena2+='</span>';


							        			obtenengo=$("#marcado_"+marcadores[i].idjuego+'_1').html()+cadena1;
							        			obtenengo2=$("#marcado_"+marcadores[i].idjuego+'_2').html()+cadena2;
							        			$("#marcado_"+marcadores[i].idjuego+'_1').html(obtenengo);
							        			$("#marcado_"+marcadores[i].idjuego+'_2').html(obtenengo2)
							        		}

							        	}
							        }





							    }
							});
}

function AgregarTie(idsets,numeroset) {
	$("#tiebreak").html('');

	var html=`<div class="sheet-modal sheet-modal-top my-sheet-top">
	<div class="toolbar toolbar-bottom">
	<div class="toolbar-inner">
	<div class="left"><h3> TIE-BREAK SET `+numeroset+`</h3></div>
	<div class="right"><a class="link sheet-close" href="#">Cerrar</a></div>
	</div>
	</div>
	<div class="sheet-modal-inner">
	<div class="block">


	<div class=" row">
	<div class="col-20">
	<label for="">EQUIPO 1</label>
	<input type="number"  id="tiebreak1" style="font-size: 40px;width: 100%;border-bottom: #d7d7d7 solid;text-align: center;" value="0" disabled>



	</div>

		<div class="col">
		<br>
			<div class="stepper-button-plus estilobtnmas" onclick="SumarT(1)"></div>
			<div class="stepper-button-minus estilobtnmenos" onclick="RestarT(1)"></div>

			<div>
		</div>

		</div>

	<div class="col-20">
	<label for="">EQUIPO 2</label>

	<input type="number"  id="tiebreak2"  style="font-size: 40px;width: 100%;border-bottom: #d7d7d7 solid;text-align: center;" value="0" disabled>


	</div>

		<div class="col">
		<br>
		<div class="stepper-button-plus estilobtnmas" onclick="SumarT(2)"></div>

		<div class="stepper-button-minus estilobtnmenos" onclick="RestarT(2)"></div>

		<div>
		</div>


	</div>
	</div>

	<div class="col">

	<a class="button fill-form-from-data" id="actualizartie" onclick="AplicarTie(`+idsets+`)" style="background: #15496e;color: #fefefe;">APLICAR</a>
	</div>
	</div>
	</div>`;


	$("#tiebreak").html(html);



	app.sheet.open('.sheet-modal');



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

function VisualizarImagenPeril(foto) {

	/*=== Popup Dark ===*/
	var myPhotoBrowserPopupDark2 = app.photoBrowser.create({
		photos: [
		foto,
		],

		type: 'popup',
		theme: 'dark',
	});

	$(".link .popup-close .icon-only > i").remove('icon icon-back ');


	myPhotoBrowserPopupDark2.open();

}

function Editar(equipo,idsets,valoranterior) {

	var valor =parseInt($("#marcador_"+equipo+"_"+idsets).val());

	
	if (valor>=0) {





		if (valor<=7) {
			var tiebreak1='';
			var tiebreak2='';	
			var datos='idsets='+idsets+"&tiebreak1="+tiebreak1+"&tiebreak2="+tiebreak2;

			var pagina = urlphp+"Aplicartie.php";
			$.ajax({
					url:pagina, //Url a donde la enviaremos
					type:'POST', //Metodo que usaremos
					data: datos, //Le pasamos el objeto que creamos con los archivos
					dataType:'json',
					async:false,
					error:function(XMLHttpRequest, textStatus, errorThrown){
						var error;
						console.log(XMLHttpRequest);
						  if (XMLHttpRequest.status === 404)  error="Pagina no existe"+XMLHttpRequest.status;// display some page not found error 
						  if (XMLHttpRequest.status === 500) error="Error del Servidor"+XMLHttpRequest.status; // display some server error 
						  $('#abc').html('<div class="alert_error">'+error+'</div>');	
						  //aparecermodulos("catalogos/vi_ligas.php?ac=0&msj=Error. "+error,'main');
						},
						beforeSend: function() {


						},

						success: function(data) {

							$("#tibutton_"+idsets).css('display','block');
							$("#timarcador1_"+idsets).css('display','none');
							$("#timarcador2_"+idsets).css('display','none');
						}
					}); 

		}else{

			$("#marcador_"+equipo+"_"+idsets).val(valoranterior);


			alerta('','EL VALOR MÁXIMO ES DE 7');


		}
	}else{
		$("#marcador_"+equipo+"_"+idsets).val(valoranterior);

		alerta('','NO SE ACEPTA NÚMEROS NEGATIVOS');
	}

	

}


function Sumar(equipo,idset,valor) {



	var valor = parseInt($("#marcador_"+equipo+"_"+idset).val(),10);
	
	if(!isNaN(valor)){

		$("#marcador_"+equipo+"_"+idset).val(valor+1);
		Editar(equipo,idset,valor);


	}else{
		$("#marcador_"+equipo+"_"+idset).val(0);
	}

	
}

function Restar(equipo,idset,valor) {
	
	valor=parseInt($("#marcador_"+equipo+"_"+idset).val(),10);

	valor=valor-1;

	if(!isNaN(valor)){

		if(valor >= 0){


			$("#marcador_"+equipo+"_"+idset).val(valor);
			Editar(equipo,idset,valor);

		}

	}else{

		$("#marcador_"+equipo+"_"+idset).val(0);
	}



}

function SumarT(equipo) {



	var valor = parseInt($("#tiebreak"+equipo).val(),10);
	
	if(!isNaN(valor)){

		$("#tiebreak"+equipo).val(valor+1);


	}else{
		$("#tiebreak"+equipo).val(0);
	}

	
}

function RestarT(equipo) {
	
	valor=parseInt($("#tiebreak"+equipo),10);

	valor=valor-1;

	if(!isNaN(valor)){

		if(valor >= 0){


			$("#tiebreak"+equipo).val(valor);
			Editar(equipo,idset,valor);

		}

	}else{

		$("#tiebreak"+equipo).val(0);
	}



}

function FiltrarJuegos(estatus) {
	var idtorneo=localStorage.getItem('idtorneo');


	var estatus=parseInt(estatus);
	if (estatus==0) {

		

	
		$("#jugados").removeClass('seleccionado');
		$("#jugados").addClass('deseleccionado');


		$("#todos").removeClass('seleccionado');
		$("#todos").addClass('deseleccionado');

		$("#nojugados").removeClass('deseleccionado');
		$("#nojugados").addClass('seleccionado');


	}	


	if (estatus==1) {

		$("#nojugados").removeClass('seleccionado');

		$("#nojugados").addClass('deseleccionado');

		$("#todos").removeClass('seleccionado');

		$("#todos").addClass('deseleccionado');


		$("#jugados").removeClass('deseleccionado');

		$("#jugados").addClass('seleccionado');


		

	}

	if (estatus==2) {


		$("#todos").removeClass('deseleccionado');

		$("#todos").addClass('seleccionado');

		$("#jugados").removeClass('seleccionado');

		$("#jugados").addClass('deseleccionado');
		$("#nojugados").removeClass('seleccionado');

		$("#nojugados").addClass('deseleccionado');


	}
	localStorage.setItem('filtrarjuegos',estatus);

	ObtenerJuegosTorneo(idtorneo,estatus);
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


/*function FiltrarPorNombre() {
	var buscador=$("#buscador").val();

	var listadojuegos=JSON.parse(localStorage.getItem('listadojuegos'));

	

	if (listadojuegos.length>0) {


	for (var i =0; i < listadojuegos.length; i++) {
		

		$(".clases"+listadojuegos[i].idjuego).each(function() {

		  		//console.log('text'+$(this).text().toLowerCase());


		  		cadena=$(this).text().toLowerCase()..split(' ');

		  		console.log(cadena);
		  		for (var j = 0; j < cadena.length; j++) {
		  			salir=0;
	
		  			console.log(cadena[j].trim()+'=='+buscador.toLowerCase().trim()+'  id juego '+listadojuegos[i].idjuego);

		  			if (cadena[j].trim()==buscador.toLowerCase().trim()) {

		  					if (!BuscarEnarray(concidencia,listadojuegos[i].idjuego)) {

		  						console.log('agrego');

		  						alert('agrego');

						  		concidencia.push(listadojuegos[i].idjuego);
						  		
						  		salir=1;


						  	}else{

						  		if (BuscarEnarray(concidencia,listadojuegos[i].idjuego)) {

				  						posicion=BuscarPosicion(concidencia,listadojuegos[i].idjuego);

				  						concidencia.splice(posicion,posicion);


				  						console.log('borro');

				  						salir=0;
								  	}
						  	}

						  	if (salir==1) {

						  		break;
						  	}




		  			}

		  			if (cadena[j].indexOf(buscador.toLowerCase())==-1){

		  				if (BuscarEnarray(concidencia,listadojuegos[i].idjuego)) {

		  						posicion=BuscarPosicion(concidencia,listadojuegos[i].idjuego);

		  						concidencia.splice(posicion,posicion);


		  						console.log('borro');
						  	}




		  			}



		  		}

			console.log(concidencia);

		});

	}


	}else{




	}





}*/


function FiltrarPorNombre() {
	var buscador=$("#buscador").val();
	var concidencia=[];
	var listadojuegos=JSON.parse(localStorage.getItem('listadojuegos'));

	
	if (buscador!='') {
	if (listadojuegos.length>0) {


	for (var i =0; i < listadojuegos.length; i++) {
		

		$(".clases"+listadojuegos[i].idjuego).each(function() {

		  		//console.log('text'+$(this).text().toLowerCase());


		  		cadena=$(this).text().toLowerCase();


		  		if (cadena.indexOf(buscador.toLowerCase())!=-1 ) {

		  					if (!BuscarEnarray(concidencia,listadojuegos[i].idjuego)) {

		  						console.log('agrego');


						  		concidencia.push(listadojuegos[i].idjuego);
						  		
						  

						  	}

		  		}else{


		  					if (BuscarEnarray(concidencia,listadojuegos[i].idjuego)) {

		  						posicion=BuscarPosicion(concidencia,listadojuegos[i].idjuego);

		  						concidencia.splice(posicion,posicion);


		  					//	console.log('borro');
						  	


						  	}



		  		}

			//console.log(concidencia);

		});


		



	}


		$(".juegosli").css('display','none');

		if (concidencia.length>0) {
			for (var i =0; i <concidencia.length; i++) {
				
				$(".clases"+concidencia[i]).css('display','block');
			}
		}else{

				$(".juegosli").css('display','none');
				$(".clases0").css('display','block');


		}
	}else{


		$(".juegosli").css('display','none');
		$(".clases0").css('display','block');


	}
}else{

	$(".juegosli").css('display','block');
		$(".clases0").css('display','none');


}





}

