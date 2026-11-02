
function detallepaquete(idpaquete) {


	var datos="idpaquete="+idpaquete;
		var pagina = "ObtenerDetallepaquete.php";

		$.ajax({
		type: 'POST',
		dataType: 'json',
		url: urlphp+pagina,
		data:datos,
		async:false,
		success: function(datos){
				

			var paquete=datos.respuesta.paquete;
			var grupos=datos.respuesta.grupos;
			var opciones=datos.respuesta.opciones;

			PintarDescripcion(paquete,grupos,opciones);


		},error: function(XMLHttpRequest, textStatus, errorThrown){ 
			var error;
				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
		}

	});
}


function PintarDescripcion(paquete,grupos,opciones) {

	$("#imagenpaquete").attr('src',urlimagenes+'paquetes/imagenespaquete/'+codigoserv+paquete.foto);
	
	$(".imagenpaquetediv").attr('onclick','VisualizarImagen(\''+urlimagenes+'paquetes/imagenespaquete/'+codigoserv+paquete.foto+'\')');

	var nombre=`<span id="paquete"  class="bordesredondeados paquetetitulo">`+paquete.nombrepaquete+`</span>`;
	
	$("#nombrepaquete").html(nombre);
	$("#descripcion").text(paquete.descripcion);

	var porfechas=paquete.definirfecha;
	var directo=paquete.aplicardirecto;
	var repetitivo=paquete.repetitivo;
	var lunes=paquete.lunes;
	var martes=paquete.martes;
	var miercoles=paquete.miercoles;
	var jueves=paquete.jueves;
	var viernes=paquete.viernes;
	var sabado=paquete.sabado;
	var domingo=paquete.domingo;


	if (paquete.promocion==1 && paquete.preciofijo!='' && paquete.preciofijo>0) {

		paquete.precioventa=paquete.preciofijo;

	}
	$("#precio").text(paquete.precioventa);
	$("#precioventa").text(paquete.precioventa);
	$("#preciouni").text(paquete.precioventa);
	$("#precioriginal").text('$'+paquete.precioventa);

	$(".preciopaquete").text('$'+paquete.precioventa);


	$("#agregaracesta").text('AGREGAR $'+paquete.precioventa);


	$("#cantidadx").text(' 1');
	$("#preciox").text('$'+paquete.precioventa);


	$("#agregaracesta2").attr('onclick','AgregarAcesta('+paquete.idpaquete+','+paquete.promocion+','+paquete.cantidad+','+paquete.considerar+',\''+paquete.nombrepaquete+'\','+porfechas+','+directo+','+repetitivo+','+lunes+','+martes+','+miercoles+','+jueves+','+viernes+','+sabado+','+domingo+')');

	var htmlgrupos="";
		if (grupos.length>0) {

		for (var i = 0; i <grupos.length; i++) {


			tope="";
			if (grupos[i].multiple==1) {
				if (grupos[i].tope!='' && grupos[i].tope!=0) {

					if (grupos[i].topesecundario!=0) {
						grupos[i].tope=grupos[i].topesecundario;
					}
					tope='<span style="color:#a09f9a;" id="topegrupo_'+grupos[i].idgrupo+'_'+grupos[i].idgrupopaquetes+'">(Escoge '+grupos[i].tope+')</span>';
				}

			}
			
			htmlgrupos+=`
			<div class="content-block-title grupoetiqueta" style=""><div class="ribbon"></div><p>`+grupos[i].nombregrupo+'</p>'+tope+`</div>
				<div class="list">
  				<ul id="grupo_`+grupos[i].idgrupo+`_`+grupos[i].idgrupopaquetes+`">


  				  </ul>
				</div>  

			`;

		}


	}

	$("#grupos").html(htmlgrupos);



	if (opciones.length>0) {
		for (var i = 0; i <opciones.length; i++) {



			for (var j = 0; j <opciones[i].length; j++) {
			
			
			
			if (opciones[i][j].multiple==1) {

				htmlopcion=` <li>`;

							     var costo="";
							     var precio="";
					        	if (opciones[i][j].sincoprecio==1) {

					        		costo='$'+opciones[i][j].costo;
					        		precio=opciones[i][j].costo;

					        	}

					        	if (opciones[i][j].topesecundario!=0) {
					        		
					        		opciones[i][j].tope=opciones[i][j].topesecundario;
					        	}
					    htmlopcion+=`<label class="item-checkbox item-content">
					        <!-- Checked by default -->
					        <input type="checkbox" class="opciones" onchange="Verificartope(`+opciones[i][j].idgrupo+`,`+opciones[i][j].idgrupopaquetes+`,`+opciones[i][j].idgrupoopcion+`,`+opciones[i][j].tope+`,`+precio+`)" name="grupoopcion_`+opciones[i][j].idgrupo+`_`+opciones[i][j].idgrupopaquetes+`"  id="grupoopcion_`+opciones[i][j].idgrupo+`_`+opciones[i][j].idgrupopaquetes+`_`+opciones[i][j].idgrupoopcion+`" value="`+opciones[i][j].opcion+`" style="display: block!important;">
					      
					        <div class="item-inner textosuma" id="texto_`+opciones[i][j].idgrupo+`_`+opciones[i][j].idgrupopaquetes+`_`+opciones[i][j].idgrupoopcion+`">`;
			
					        htmlopcion+=`  <div class="item-title" >`+opciones[i][j].opcion+` </div><div class="item-after">`+costo+`</div>
					        </div>
					      </label>
					    </li>`;

			var obtener=$("#grupo_"+opciones[i][j].idgrupo+"_"+opciones[i][j].idgrupopaquetes).html();

			obtener=obtener+htmlopcion;

			$("#grupo_"+opciones[i][j].idgrupo+"_"+opciones[i][j].idgrupopaquetes).html(obtener);


			}else{


				htmlopcion=`<li>`;
				  				 var costo="";
					        	if (opciones[i][j].sincoprecio==1) {

					        		costo='$'+opciones[i][j].costo;
					        	}

			      htmlopcion+=`<label class="item-checkbox item-content">
			        <input type="radio" class="opciones" name="grupoopcion_`+opciones[i][j].idgrupo+`_`+opciones[i][j].idgrupopaquetes+`"  value="`+opciones[i][j].opcion+`" id="grupoopcion_`+opciones[i][j].idgrupo+`_`+opciones[i][j].idgrupopaquetes+`_`+opciones[i][j].idgrupoopcion+`" style="display: block!important;margin-bottom: .2em;">
			        <div class="item-inner "  id="texto_`+opciones[i][j].idgrupo+`_`+opciones[i][j].idgrupopaquetes+`_`+opciones[i][j].idgrupoopcion+`">
			        `;
					      
					        htmlopcion+=`
			          <div class="item-title" >`+opciones[i][j].opcion+` </div><div class="item-after">`+costo+`</div>
			        </div>
			      </label>
			    </li>

				`;


			var obtener=$("#grupo_"+opciones[i][j].idgrupo+"_"+opciones[i][j].idgrupopaquetes).html();

			obtener=obtener+htmlopcion;

			$("#grupo_"+opciones[i][j].idgrupo+"_"+opciones[i][j].idgrupopaquetes).html(obtener);

			}




		


						for (var k = 0; k <grupos.length; k++) {


								if (opciones[i][j].idgrupo==grupos[k].idgrupo && opciones[i][j].idgrupopaquetes==grupos[k].idgrupopaquetes) {

									if (opciones[i][j].tope==opciones[i].length) {

										$("#topegrupo_"+opciones[i][j].idgrupo+"_"+opciones[i][j].idgrupopaquetes).css('display','none');
									}

								}

							}


						}

				}

		}





}

var nuevo=[];


function Verificartope(idgrupo,idgrupopaquetes,idgrupoopcion,tope,costo) {

	var seleccionados=[];
	var noseleccionados=[];

	
	$("input[name=grupoopcion_"+idgrupo+"_"+idgrupopaquetes+"]").each(function( index ) {
				$('#'+$(this).attr('id')).attr("disabled", false);

				var id=$(this).attr('id');
	  if($('#'+$(this).attr('id')).is(':checked')){

	  			

	  			seleccionados.push(id);

			}else{

			noseleccionados.push(id);

			}

	});


	var contar=seleccionados.length;
	var dato="";

	if (contar>=tope) {


	$("input[name=grupoopcion_"+idgrupo+"_"+idgrupopaquetes+"]").each(function( index ) {



	  if($('#'+$(this).attr('id')).is(':checked')){
	  			var id1=$(this).attr('id');

	  			var id=$(this).attr('id').split('_');
	  			idgrupo1=id[1];
	  			idgrupopaquetes1=id[2];
	  			idgrupoopcion1=id[3];


	  				if (idgrupo1==idgrupo && idgrupopaquetes1==idgrupopaquetes && idgrupoopcion1==idgrupoopcion) {
	  					
	  					

	  					dato="grupoopcion_"+idgrupo+"_"+idgrupopaquetes+"_"+idgrupoopcion;
	  					
	  				}

	  			

			}

	});
	if(contar>tope) {

	
	$("#"+dato).prop('checked',false);
	$("#"+dato).attr("disabled", true);
	removeItemFromArr(seleccionados,dato);

	}



	$("input[name=grupoopcion_"+idgrupo+"_"+idgrupopaquetes+"]").each(function( index ) {
	  var id1=$(this).attr('id');
	  $("#"+id1).prop('checked',false);
	  $("#"+id1).attr("disabled", true);

	});

	for (var i = 0; i <seleccionados.length; i++) {

		$("#"+seleccionados[i]).prop('checked',true);
		$("#"+seleccionados[i]).attr("disabled", false);

	}

	for (var i = 0; i <noseleccionados.length; i++) {

		$("#"+noseleccionados[i]).prop('checked',false);
		$("#"+noseleccionados[i]).attr("disabled", true);

	}

}


var cantidad=$("#cantidad").val();

	suma=0;


	 

	$(".textosuma").each(function(){

		var id=$(this).attr('id');

		var grupo=id.split('_');

		formarid="grupoopcion_"+grupo[1]+'_'+grupo[2]+'_'+grupo[3];


			  if($('#'+formarid).is(':checked')){

				var id=$(this).attr('id');

	  			var texto=$("#"+id).text();
	  			

	  			var dividirtex=texto.split('$')[1];
	  			if (dividirtex=== undefined) {
	  				dividirtex=0;
	  			}
	  			dividirtex=parseFloat(dividirtex)*parseFloat(cantidad);

	  			suma=parseFloat(suma)+parseFloat(dividirtex);

	  		}

	});
	

	var preciopaquete=$("#precioventa").text();
	preciopaquete=parseFloat(preciopaquete)*parseFloat(cantidad);

	var sumatoria=parseFloat(suma)+parseFloat(preciopaquete);
	//$("#agregaracesta").text('AGREGAR $'+formato_numero(sumatoria,2,'.',','));

	$(".preciopaquete").text('$'+formato_numero(sumatoria,2,'.',','));
	$("#precio").text(sumatoria);
	$("#preciouni").text(sumatoria/cantidad);

	$("#preciox").text('$'+formato_numero(sumatoria,2,'.',','));
	$("#cantidad").val(cantidad);


}
function removeItemFromArr ( arr, item ) {
    var i = arr.indexOf( item );
 
    if ( i !== -1 ) {
        arr.splice( i, 1 );
    }
}
 

function HacerSuma() {
	
	var seleccionados=[];
	var noseleccionados=[];


	
	$(".opciones").each(function( index ) {

				var id=$(this).attr('id');
	  		if($('#'+$(this).attr('id')).is(':checked')){

	  			

	  			seleccionados.push(id);

			}else{

			noseleccionados.push(id);

			}


	});
	suma=0;
		var cantidad=parseInt($("#cantidad").val())+1;

	for (var i = 0; i <seleccionados.length; i++) {


				var id=seleccionados[i].split('_');
	  			idgrupo1=id[1];
	  			idgrupopaquetes1=id[2];
	  			idgrupoopcion1=id[3];

	  			var texto=$("#texto_"+idgrupo1+"_"+idgrupopaquetes1+"_"+idgrupoopcion1).text();
	  			

	  			var dividirtex=texto.split('$')[1];
	  			if (dividirtex=== undefined) {
	  				dividirtex=0;
	  			}
	  			dividirtex=parseFloat(dividirtex)*parseFloat(cantidad);
	  			suma=parseFloat(suma)+parseFloat(dividirtex);



	}


	var preciopaquete=$("#precioventa").text();

	preciopaquete=parseFloat(preciopaquete)*parseFloat(cantidad);
	var sumatoria=parseFloat(suma)+parseFloat(preciopaquete);
	$("#agregaracesta").text('AGREGAR $'+formato_numero(sumatoria,2,'.',','));
	$("#precio").text(sumatoria);

	$("#preciouni").text(sumatoria/cantidad);

	 $(".preciopaquete").text('$'+formato_numero(sumatoria,2,'.',','));

	 $("#cantidadx").text(' '+cantidad);
	$("#preciox").text('$'+formato_numero(sumatoria,2,'.',','));

	$("#cantidad").val(cantidad);
}



function HacerResta() {


	
	var seleccionados=[];
	var noseleccionados=[];
		var resta=$("#cantidad").val()-1;

	if (resta<=0) {



	}else{



	
	
	$(".opciones").each(function( index ) {

				var id=$(this).attr('id');
	  		if($('#'+$(this).attr('id')).is(':checked')){

	  			

	  			seleccionados.push(id);

			}else{

			noseleccionados.push(id);

			}


	});
	suma=0;
		var cantidad=parseInt($("#cantidad").val())-1;

	for (var i = 0; i <seleccionados.length; i++) {


				var id=seleccionados[i].split('_');
	  			idgrupo1=id[1];
	  			idgrupopaquetes1=id[2];
	  			idgrupoopcion1=id[3];

	  			var texto=$("#texto_"+idgrupo1+"_"+idgrupopaquetes1+"_"+idgrupoopcion1).text();
	  			

	  			var dividirtex=texto.split('$')[1];
	  			if (dividirtex=== undefined) {
	  				dividirtex=0;
	  			}
	  			dividirtex=parseFloat(dividirtex)*parseFloat(cantidad);
	  			suma=parseFloat(suma)+parseFloat(dividirtex);



	}


	var preciopaquete=$("#precioventa").text();

	preciopaquete=parseFloat(preciopaquete)*parseFloat(cantidad);
	var sumatoria=parseFloat(suma)+parseFloat(preciopaquete);
	$("#agregaracesta").text('AGREGAR $'+formato_numero(sumatoria,2,'.',','));
	$("#precio").text(sumatoria);

	$("#preciouni").text(sumatoria/cantidad);

	 $(".preciopaquete").text('$'+formato_numero(sumatoria,2,'.',','));

	 $("#cantidadx").text(' '+cantidad);
	$("#preciox").text('$'+formato_numero(sumatoria,2,'.',','));

	$("#cantidad").val(cantidad);
	}
}

function AgregarAcesta(idpaquete,promocion,cantidad,considerar,nombreproducto,porfechas,directo,repetitivo,lunes,martes,miercoles,jueves,viernes,sabado,domingo) {
	var opciones=[];
	var texto=[];
	app.dialog.confirm('','¿Desea agregar '+nombreproducto+' al carrito de compras?' , function () {


	$(".opciones").each(function(index) {

	  if($('#'+$(this).attr('id')).is(':checked')){

	  			var id=$(this).attr('id').split('_');
	  			idgrupo1=id[1];
	  			idgrupopaquetes1=id[2];
	  			idgrupoopcion1=id[3];

	  			var textoetiqueta=$("#texto_"+idgrupo1+"_"+idgrupopaquetes1+"_"+idgrupoopcion1).text();	  			
	  			opciones.push($(this).attr('id'));
	  			texto.push(textoetiqueta);

			}

	});

	var comple=1;

	if (opciones.length==0) {

	 comple=0;
		//alerta('','Seleccionar complementos');

	}

	
		var foto =$("#imagenpaquete").attr('src');
		var nombrepaquete=$("#paquete").text();
		var cantidadpro=$("#cantidad").val();


		if (comple==1) {


			if (cantidadpro>=cantidad) {
					AgregarPaquete(idpaquete,promocion,opciones,texto,foto,nombrepaquete,cantidad,considerar,porfechas,directo,repetitivo,lunes,martes,miercoles,jueves,viernes,sabado,domingo);
					Contarcarrito();

			}else{

				alerta('','La cantidad debe ser mayor para aplicar promoción');
			}

		

		}

		if (comple==0) {

			 app.dialog.confirm('','No seleccionaste complementos ¿Deseas continuar?', function () {
			 if (cantidadpro>=cantidad) {

				AgregarPaquete(idpaquete,promocion,opciones,texto,foto,nombrepaquete,cantidad,considerar,porfechas,directo,repetitivo,lunes,martes,miercoles,jueves,viernes,sabado,domingo);
				Contarcarrito();

			}else{
				alerta('','La cantidad debe ser mayor para aplicar promoción');


			}


         
      				  });



		}
		

	
      	 });

	
}


function AgregarPaquete(idpaquete,promocion,opciones,texto,foto,nombre,cantidadp,considerar,porfechas,directo,repetitivo,lunes,martes,miercoles,jueves,viernes,sabado,domingo) {
	

		var cantidad=$("#cantidad").val();
		var precio=$("#precio").text();
		var preuni=$("#preciouni").text();
		var descripcion=$("#descripcion").text();
		var lu="",ma="",mie="",jue="",vie="",sa="",domi="";
	
		if (lunes==1) {
			lu="divdias";
		}
		if (martes==1) {
			ma="divdias";
		}
		if(miercoles==1){
			mie="divdias";
		}
		if(jueves==1){
			jue="divdias";
		}
		if (viernes==1) {
			vie="divdias"
		}

		if (sabado==1) {
			sa="divdias";
		}
		if (domingo==1) {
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


	  	const prod = {
	  		idpaquete : idpaquete,
	  		cant : cantidad,
	  		opciones : opciones,
	  		texto : texto,
	  		img : foto,
	  		nombre:nombre,
	  		price:precio,
	  		preuni:preuni,
	  		cantidad:cantidadp,
	  		considerar:considerar,
	  		promocion:promocion,
	  		porfechas:porfechas,
	  		directo:directo,
	  		repetitivo:repetitivo,
	  		dias:dias,
	  		descripcion:descripcion

	  	}



	  	let productosLS;

	  	productosLS = obtenerProductosLocalStorage();
	  	var encontrado=0;
	 if (productosLS==null || productosLS.length==0) {

	  		guardarProductoLocalStorage(prod);

	  		//alerta('','Producto agregado al carrito exitosamente');

	//productos = obtenerProductosLocalStorage();

	}else{



		localStorage.setItem('carrito', JSON.stringify(productosLS));


		guardarProductoLocalStorage(prod);
	  	//	alerta('','Producto agregado al carrito exitosamente');

	}

	if (promocion==1) {


		app.router.navigate("/promociones/");


	}else{
	 app.router.navigate("/detallecategoria/");
	}


}

//Comprobar elementos en localStorage
function obtenerProductosLocalStorage() {
	let productoLS;

	//console.log(localStorage.getItem('carrito'));
    //comprobar si hay algo en localSotrage
    if(localStorage.getItem('carrito')===null){
    	productoLS = [];
    }else{

    	productoLS = JSON.parse(localStorage.getItem('carrito'));
    }

    console.log(productoLS);
    return productoLS;
}


function guardarProductoLocalStorage(producto){

	
	//console.log(producto);
	console.log('entro a guardar cariito');
	let productos;

	productos = obtenerProductosLocalStorage();
	productos.push(producto);

    //curso seleccionado se agrega al arreglo vacio o al final de los elementos existentes
    
    localStorage.setItem('carrito', JSON.stringify(productos))

    console.log(JSON.parse(localStorage.getItem('carrito')));



}


//Imprimir  de localStorage
/*function leerLocalStorage() {
	console.log('entro leer carrito');
	let productoLS;

	productoLS = obtenerProductosLocalStorage();
	var html ='';

	var contador=productoLS.length;
	var suma=0;
	var cont=0;
	//console.log('contador'+contador);
	if(contador>0) {
		productoLS.forEach(function (producto){
        //construir template
        var htmlpromocion='';
        if (producto.promocion==1 ) {

        	htmlpromocion=`
        	<li>

        	<div class="row">

        	<div class="col-20"></div>
        	<div class="col-80">
        	<span style="margin-left:.6em;background: yellow; border-radius: 40px;">Promoción</span>`;

        	if (producto.porfechas==1) {

        	 htmlpromocion+=`<div style="margin-left:1.2em;font-size:10px;">Promoción por fechas</div>`;
	
        	}

        	if(producto.directo==1){

               htmlpromocion+=`<div style="margin-left:1.2em;font-size:10px;">Promoción directa</div>`;

        	}

        	if (producto.repetitivo==1) {

        		 htmlpromocion+=`<div style="margin-left:1.2em;font-size:10px;">`+producto.dias+`</div>`;

        	}

        	if (producto.considerar>1) {
        	htmlpromocion+=`<div style="margin-left:1.2em;font-size:10px;">`+producto.considerar+`x`+producto.cantidad+`</div>`;


        	}


        	htmlpromocion+=`
        		</div>
        		</div>
        	</li>`;
        }


        html+=`

        <li id="elemento_`+cont+`" class="elemento">
        <div class="item-inner item-cell">
        <div class="item-row">

        <div class="item-cell">

        <div class="item-media" style="margin:1em;" onclick="VisualizarImagen(\'`+producto.img+`\')">
        <img style="width:100%;" src="`+producto.img+`" width="80"/></div>

        </div>
        <div class="item-cell">
        <div class="" style="font-size: 15px;" >`+producto.nombre+`</div>
        <div class="item-text" ><span style="font-size: 20px;" ></span>

        </div>
        <div class="item-after">
        </div>
		<div  style="font-size: 16px;">

		<span>`+producto.cant+`</span>x<span style="font-size: 15px;">$`+formato_numero(producto.preuni,2,'.',',')+`</span>

		</div>
       
		

        </div>
           <div class="item-cell">
        <span style="margin-left:3em;font-size: 16px;float:right;font-weight:bold;margin-top: 1.6em;">$`+formato_numero(producto.price,2,'.',',')+`</span>

           </div>



        <div class="item-cell">
        <div class="item-row">


        </div>
        <div class="item-row">
        <div class="item-cell">

         <span class="botoneliminar" onclick="eliminarProducto(`+cont+`)" data-id="`+producto.idpaquete+`" >
                <i class="icon f7-icons ios-only">delete_forever</i>
                <i class="icon material-icons md-only">delete_forever</i>
                <span class="if-not-md"></span>

            </span>

        </div>
        </div>

        <div class="item-row">
        <div class="item-cell">


        </div>
        <div class="item-row">


        </div>
        </div>
        </div>


        </div>

        </li>

        `+htmlpromocion+`


        `;

        total=parseFloat(producto.cant)*parseFloat(producto.preuni);
        suma=parseFloat(suma)+parseFloat(total);	



        cont++;


    });


		var totalg=parseFloat(suma);
		var htmlsuma=`

		<div class="list media-list">
		<ul>
			<li>
			<a href="#" class="item-link item-content">
			<div class="item-inner item-cell">
				<div class="item-row">
				<div class="item-cell"></div>
				<div class="item-cell"></div>
				<div class="item-cell"></div>
				</div>
			<div class="row">
			<div class="col-22"></div>
			<div class="col-70">

			<label style="font-size:16px;"><span style="font-weight:bold;">SUBTOTAL:</span> $`+formato_numero(suma,2,'.',',')+`</label>
			</div>
			</div>
			<div class="row">
			<div class="col-40"></div>
			<div class="col-60">
			
			<div class="row">
			<label style="font-size:16px;margin-left: .2em;" id="totalpedido"><span style="font-weight:bold;">TOTAL:</span> $`+formato_numero(totalg,2,'.',',')+`</label>
			</div>
			</div>
			</div>
			</div>
			</a>
			</li>
		</ul>
		</div>


		`;



		var htmlsuma2=`<div id="totalesdecarrito">
		<div style="background-color:#dfdfdf;border-radius:10px;padding-top: .5px;padding-bottom: .5px;">
		<div class="block">
        <div class="row no-gap" style="text-align: center;"> 
          <div class=""><span style="font-size: 22px;margin-left: .8em;">Subtotal:</span></div>
          <div class="" style="font-size: 22px;">$`+formato_numero(suma,2,'.',',')+`</div>
        </div>
      </div>


		<div class="block">
      <div class="row no-gap" style="text-align: center;">
          <div class=""><span style="font-weight:bold;font-size: 22px;padding-left: 2em;">Total:</span></div>
          <div class="" style="font-size: 22px;font-weight:bold;">$`+formato_numero(totalg,2,'.',',')+`</div>
        </div>
        </div>

        </div>

    
		
		<div class="list inset" style="margin-top:2em;">
		<ul>
		<li>
		<button onclick="ContinuarPedido()" class="col button button-fill botones botonesredondeado" style="
    font-weight:bold;text-transform:unset;width: 14em;
    margin-left: auto;
    margin-right: auto;">Confirmar orden </button>
		</li>

	<br>
		<li>
		<a href="/home/" class="col button button-fill botones botonesredondeado" style="
    font-weight:bold;text-transform:unset; width: 14em;
    margin-left: auto;
    margin-right: auto;">Seguir comprando</a>
		</li>

		</ul>
		</div>

		</div>`;
		
		
	
		$("#totalesdecarrito").html(htmlsuma2);
		

	}else{


		html+=`<div class="card ">
		<div class="card-header"></div>
		<div class="card-content card-content-padding">
		CARRITO VACÍO

		</div>
		</div>`;
		
		$("#totalesdecarrito").html('');

	}

	$("#lista-carrito").html(html);

}*/


function leerLocalStorage() {
	console.log('entro leer carrito');
	let productoLS;

	productoLS = obtenerProductosLocalStorage();
	var html ='';

	var contador=productoLS.length;
	var suma=0;
	var cont=0;
	
	//console.log('contador'+contador);
	if(contador>0) {


		productoLS.forEach(function (producto){
        //construir template

       	
        var htmlpromocion='';
        if (producto.promocion==1 ) {

        	htmlpromocion=`
        
			<li>

        	<div class="row">

        	<div class="col-20"></div>
        	<div class="col-70">
        	<span style="margin-left:.8em;background: yellow; border-radius: 40px;">Promoción</span>`;

        	if (producto.porfechas==1) {

        	 htmlpromocion+=`<div style="margin-left:1.2em;font-size:10px;">Promoción por fechas</div>`;
	
        	}

        	if(producto.directo==1){

               htmlpromocion+=`<div style="margin-left:1.2em;font-size:10px;">Promoción directa</div>`;

        	}

        	if (producto.repetitivo==1) {

        		 htmlpromocion+=`<div style="margin-left:1.2em;font-size:10px;">`+producto.dias+`</div>`;

        	}

        	if (producto.considerar>1) {
        	htmlpromocion+=`<div style="margin-left:1.2em;font-size:10px;">`+producto.considerar+`x`+producto.cantidad+`</div>`;


        	}


        	htmlpromocion+=`
        		</div>
        		</div>
        	`;
        }

        html+=`

        <li id="elemento_`+cont+`" class="elemento"  >
        <div class="">
        <div class="item-row">

	        <div class="item-cell">

		        <div class="item-media" style="margin:1em;" onclick="VisualizarImagen(\'`+producto.img+`\')">
		        <img style="width:100%;" src="`+producto.img+`" width="80"/></div>

		        </div>
		        <div class="item-cell">
		        <div class="" style="font-size: 15px;" >`+producto.nombre+`</div>
		        <div class="item-text" ><span style="font-size: 20px;" ></span>

		        </div>
		        <div class="item-after">
		        </div>
				<div  style="font-size: 16px;">
				<span>`+producto.cant+`</span>x<span style="font-size: 15px;">$`+formato_numero(producto.preuni,2,'.',',')+`</span>
				</div>
		       
	        </div>
	           <div class="">

	           </div>



		        <div class="item-cell">
		        <div class="item-row">
		       

		        </div>
		        <div class="item-row">
		        <div class="item-cell">



        `;


		       html+=` </div>
		        </div>

        <div class="item-row">
                        <span style="font-size: 16px;float:right;font-weight:bold;margin-top: 1.6em;">$`+formato_numero(producto.price,2,'.',',')+`</span>

	        <div class="item-cell">

	         <span class="botoneliminar" onclick="eliminarProducto(`+cont+`)" data-id="`+producto.idpaquete+`" >
                <i class="icon f7-icons ios-only">delete_forever</i>
                <i class="icon material-icons md-only">delete_forever</i>
                <span class="if-not-md"></span>

            </span>
	        </div>
        
        <div class="item-row">
         

        </div>
        </div>
        </div>


        </div>

        </div>
        <div class="item-row" >`+htmlpromocion+`</div>
        <div class="" style="border-bottom: 1px solid #f3f3f3;" >`;


       		 var grupoopcion=producto.texto;

       		 if (grupoopcion.length>0) {

       		 	html+=`<p style="text-align: center;font-weight:bold;">Complementos</p>`;

	        	for(var i = 0; i < grupoopcion.length; i++) {


	        		
	        		html+=`<p style="text-align: center;">`+grupoopcion[i]+`</p>`;
	        	}
       	
       		}

      html+= ` </div>

        </li>
               


        `;





       


       	total=parseFloat(producto.cant)*parseFloat(producto.preuni);
        suma=parseFloat(suma)+parseFloat(total);	
        cont++;

    });





		var totalg=parseFloat(suma);


		var htmlsuma2=`

			<div id="totalesdecarrito">
		<div style="background-color:#dfdfdf;border-radius:10px;padding-top: .5px;padding-bottom: .5px;">
		<div class="block">
        <div class="row no-gap" style="text-align: center;"> 
          <div class=""><span style="font-size: 22px;margin-left: .8em;">Subtotal:</span></div>
          <div class="" style="font-size: 22px;">$`+formato_numero(suma,2,'.',',')+`</div>
        </div>
      </div>


		<div class="block">
      <div class="row no-gap" style="text-align: center;">
          <div class=""><span style="font-weight:bold;font-size: 22px;padding-left: 2em;">Total:</span></div>
          <div class="" style="font-size: 22px;font-weight:bold;">$`+formato_numero(totalg,2,'.',',')+`</div>
        </div>
        </div>

        </div>



		</div>
		`;

		$("#totalesdecarrito").html(htmlsuma2);
	}else{


		html+=`<div class="card ">
		<div class="card-header"></div>
		<div class="card-content card-content-padding">
		CARRITO VACÍO

		</div>
		</div>`;
		
		$("#totalesdecarrito").html('');

		$("#continuarpedido").css('display','none');

	}

	$("#lista-carrito").html(html);

}

function ContinuarPedido() {

	app.router.navigate("/continuar/");

	
}

//Eliminar curso del carrito en el DOM
function eliminarProducto(idcontador){
   // e.preventDefault();

   let producto, productoId;
  /*  if(e.target.classList.contains('borrar-curso')){
    	alert('aqui');
        producto = e.target.parentElement.parentElement;
        productoId = curso.querySelector('a').getAttribute('data-id');
        e.target.parentElement.parentElement.remove();
    }*/
  app.dialog.confirm('','¿Seguro de eliminar el producto?', function () {
          
       
    $(".elemento").each(function(){
    	var id=$(this).attr('id');

    	console.log(id);

    	var elemento=id.split('_');
    	console.log(elemento[1]);

    	if (idcontador==elemento[1]) {
    		$("#elemento_"+idcontador).remove();
    	}


    });


    eliminarProductoLocalStorage(idcontador);

   // alerta('','Producto eliminado');

   	productoLS = obtenerProductosLocalStorage();
	var contador=productoLS.length;

		if (contador==0) {

			Inicio();

			//app.router.navigate("/home/");

		}

    leerLocalStorage();

     });
}

//Eliminar  por el data-id en el localStorage
function eliminarProductoLocalStorage(idcontador){
	let productosLS;

	productosLS = obtenerProductosLocalStorage();
	console.log('eliminando');
	conta=0;
	productosLS.forEach(function(productoLS, index){
		console.log('entro al for'+productoLS.idpaquete+'-'+idcontador);
	
		if (conta==idcontador) {

		productosLS.splice(index, 1);

		}


	conta++;
		
	});

	localStorage.setItem('carrito', JSON.stringify(productosLS));
}

function Contarcarrito() {
	productoLS = obtenerProductosLocalStorage();
	var contador=productoLS.length;
 
 	var paddin=0;
	if (contador>0) {
		$(".badge1").text(contador);

			paddin=1;
	
		}else{
			$(".iconocarrito").css('display','none');
			$(".badge1").text(0);

			paddin=0;
		}

		console.log('paddin'+paddin);
	ContarPedidospendientes(paddin);

	
}

function ContarPedidospendientes(paddin) {
	
		var iduser=localStorage.getItem('id_user');

	var estatus="";
	var datos="iduser="+iduser+"&estatus="+0;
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

			var contardor=notas.length;

			if (contardor>0) {
				$(".badge2").text(contardor);

			}else{


			$(".iconopedido").css('display','none');
			$(".badge2").text(0);

			}

			if (paddin==1) {

				$(".iconopedido").css('padding-bottom','6em');
				console.log('padding-bottom','5em');
			}else{

				$(".iconopedido").css('padding-bottom','0em');
				console.log('padding-bottom','0em');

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


//Imprimir  de localStorage
function leerCarrito() {
	console.log('entro leer carrito');
	let productoLS;

	productoLS = obtenerProductosLocalStorage();
	var html ='';

	var contador=productoLS.length;
	var suma=0;
	var cont=0;
	//console.log('contador'+contador);
	if(contador>0) {


		productoLS.forEach(function (producto){
        //construir template

       	
        var htmlpromocion='';
        if (producto.promocion==1 ) {

        	htmlpromocion=`
        	<li>

        	<div class="row">

        	<div class="col-20"></div>
        	<div class="col-70">
        	<span style="margin-left:.8em;background: yellow; border-radius: 40px;">Promoción</span>`;

        	if (producto.porfechas==1) {

        	 htmlpromocion+=`<div style="margin-left:1.2em;font-size:10px;">Promoción por fechas</div>`;
	
        	}

        	if(producto.directo==1){

               htmlpromocion+=`<div style="margin-left:1.2em;font-size:10px;">Promoción directa</div>`;

        	}

        	if (producto.repetitivo==1) {

        		 htmlpromocion+=`<div style="margin-left:1.2em;font-size:10px;">`+producto.dias+`</div>`;

        	}

        	if (producto.considerar>1) {
        	htmlpromocion+=`<div style="margin-left:1.2em;font-size:10px;">`+producto.considerar+`x`+producto.cantidad+`</div>`;


        	}


        	htmlpromocion+=`
        		</div>
        		</div>
        	</li>`;
        }

        html+=`

        <li id="elemento_`+cont+`" class="elemento"  >
        <div class="">
        <div class="item-row">

        <div class="item-cell">

        <div class="item-media" style="margin:1em;" onclick="VisualizarImagen(\'`+producto.img+`\')">
        <img style="width:100%;" src="`+producto.img+`" width="80"/></div>

        </div>
        <div class="item-cell">
        <div class="" style="font-size: 15px;" >`+producto.nombre+`</div>
        <div class="item-text" ><span style="font-size: 20px;" ></span>

        </div>
        <div class="item-after">
        </div>
		<div  style="font-size: 16px;"><span>`+producto.cant+`</span>x<span style="font-size: 15px;">$`+formato_numero(producto.preuni,2,'.',',')+`</span>
		</div>
       
        </div>
           <div class="">

           </div>



        <div class="item-cell">
        <div class="item-row">


        </div>
        <div class="item-row">
        <div class="item-cell">

                <span style="margin-left:3em;font-size: 16px;float:right;font-weight:bold;margin-top: 1.6em;">$`+formato_numero(producto.price,2,'.',',')+`</span>


        `;


       html+=` </div>
        </div>

        <div class="item-row">
        <div class="item-cell">


        </div>
        <div class="item-row">


        </div>
        </div>
        </div>


        </div>
        </div>

         <div class="item-row" >`+htmlpromocion+`</div>
        <div class="" style="border-bottom: 1px solid #f3f3f3;" >`;


       		 var grupoopcion=producto.texto;

       		 if (grupoopcion.length>0) {

       		 	html+=`<p style="text-align: center;font-weight:bold;">Complementos</p>`;

	        	for(var i = 0; i < grupoopcion.length; i++) {


	        		
	        		html+=`<p style="text-align: center;">`+grupoopcion[i]+`</p>`;
	        	}
       	
       		}

      html+= ` </div>

        </li>
               


        `;





       
/*
       		 var grupoopcion=producto.texto;

       		 if (grupoopcion.length>0) {

       		 	html+=`<p style="text-align: center;font-weight:bold;">Complementos</p>`;

	        	for(var i = 0; i < grupoopcion.length; i++) {


	        		
	        		html+=`<p style="text-align: center;">`+grupoopcion[i]+`</p>`;
	        	}
       	
       		}*/

       	total=parseFloat(producto.cant)*parseFloat(producto.preuni);
        suma=parseFloat(suma)+parseFloat(total);	
        cont++;

    });





		var totalg=parseFloat(suma);


		var htmlsuma2=`

			<div id="totalesdecarrito">
		<div style="background-color:#dfdfdf;border-radius:10px;padding-top: .5px;padding-bottom: .5px;">
		<div class="block">
        <div class="row no-gap" style="text-align: center;"> 
          <div class=""><span style="font-size: 22px;margin-left: .8em;">Subtotal:</span></div>
          <div class="" style="font-size: 22px;">$`+formato_numero(suma,2,'.',',')+`</div>
        </div>
      </div>


		<div class="block">
      <div class="row no-gap" style="text-align: center;">
          <div class=""><span style="font-weight:bold;font-size: 22px;padding-left: 2em;">Total:</span></div>
          <div class="" style="font-size: 22px;font-weight:bold;">$`+formato_numero(totalg,2,'.',',')+`</div>
        </div>
        </div>

        </div>



		</div>
		`;

		$("#totalesdecarrito").html(htmlsuma2);


		var confecha=localStorage.getItem('confecha');
		var condireccionentrega=localStorage.getItem('condirecionentrega');

		var datosextras=JSON.parse(localStorage.getItem('datosextras'));

		console.log(datosextras);

		var opcionelegida=datosextras.opcionelegida;

		htmlopcionelegida=`
                <div class="item-text">`+opcionelegida+`</div>
              `;

		$("#opcionelegida").html(htmlopcionelegida);

		if (confecha==1) {

			var fechaen=datosextras.fecha.split('T');
			var fechadividida=fechaen[0].split('-');

			var fechaordena=fechadividida[2]+'/'+fechadividida[1]+'/'+fechadividida[0];

				htmlfe=`
                <div class="item-text">`+fechaordena+' '+fechaen[1]+`</div>
             `;
			$("#fechaentrega").html(htmlfe);

		}

		

		if (condireccionentrega==1) {

			var direccion=datosextras.textodireccion;

			//var htmldire=`<p style="font-weight:bold;">DIRECCIÓN DE ENVÍO:</p><p style="text-align:center">`+direccion+`</p>`;		
			
			htmldire=`
                <div class="item-text">`+direccion+`</div>
            `;

			$("#direccionentrega").html(htmldire);

		}

		var formapago=datosextras.opcionelegidapago;
			htmlforma=`
                <div class="item-text">`+formapago+`</div>
            `;

			$("#formadepago").html(htmlforma);

		

	}else{


		html+=`<div class="card ">
		<div class="card-header"></div>
		<div class="card-content card-content-padding">
		NO SE ENCONTRARON DATOS

		</div>
		</div>`;
		
		$("#totalesdecarrito").html('');

	}

	$("#lista-carrito").html(html);

}


function ObtenerPaquetesPromociones() {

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

			PintarPaquetespromociones(datos);



		},error: function(XMLHttpRequest, textStatus, errorThrown){ 
			var error;
				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
					}
		});
}

function PintarPaquetespromociones(datos) {
	var html='';
	
	if (datos.length>0) {

					localStorage.setItem('listadopaquetes',JSON.stringify(datos));


			for (var i = 0; i <datos.length; i++) {

				var htmlpromocion="";
				if (datos[i].promocion==1 && datos[i].preciofijo!='' && datos[i].preciofijo>0) {

					datos[i].precioventa=datos[i].preciofijo;
			
				}


				if (datos[i].promocion==1 && datos[i].considerar>1) {

							htmlpromocion=`

					<div class="item-after">`+datos[i].considerar+'x'+datos[i].cantidad +`</div>

					`;
				}


					html+=`  <li class="categoriaslip clasesp`+datos[i].idpaquete+`" onclick="Verdetallepaquete(`+datos[i].idpaquete+`)">
            <a href="#" class="item-link item-content">
              <div class="item-media"><img class="bordesredondeados" src="`+urlimagenes+`paquetes/imagenespaquete/`+datos[i].foto+`" width="80" /></div>
              <div class="item-inner">
                <div class="item-title-row">
                
                </div>
                <div class="item-subtitle"></div>
                 <div class="item-title letrablack" >`+datos[i].nombrepaquete+`</div>


                 `+htmlpromocion+`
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

/*
var dynamicSheet="";
function AbrirModalInstrucciones(){

	 dynamicSheet = app.sheet.create({
        content: `
          <div class="sheet-modal">
            <div class="toolbar">
              <div class="toolbar-inner">
                <div class="left"></div>
                <div class="right">
                  <a class="link sheet-close">x</a>
                </div>
              </div>
            </div>
            <div class="sheet-modal-inner">
              <div class="block">
            <label style="font-weight: bold;font-size: 15px;">Instrucciones especiales</label>
            <div class="item-input-wrap">
             <textarea id="comentariopaquete" style="height: 4em;width: 100%;"></textarea>
           </div>
				<button type="button" class="button gradient signinbuttn md-elevation-6 botonesredondeado botones" style="margin: auto;
    width: 90%;
    margin-top: 1em;" onclick="GuardarInstrucciones()">Guardar</button>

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

	  dynamicSheet.open();

	
}

function GuardarInstrucciones() {
	var instrucciones=$("#comentariopaquete").val();
	localStorage.setItem('comentariopaquete',instrucciones);
}*/
