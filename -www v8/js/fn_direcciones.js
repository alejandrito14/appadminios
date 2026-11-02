function ObtenerDirecciones2() {


	var iduser=localStorage.getItem('id_user');
	
		var datos="iduser="+iduser;
		var pagina = "ObtenerDirecciones.php";

		$.ajax({
		type: 'POST',
		dataType: 'json',
		url: urlphp+pagina,
		data:datos,
		async:false,
		success: function(datos){

			var direcciones=datos.respuesta;
				
			Pintardirecciones2(direcciones);

		},error: function(XMLHttpRequest, textStatus, errorThrown){ 
			var error;
				if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
				if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
								//alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
								console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
		}

	});


}

function Pintardirecciones2(direcciones) {

	var html='';

	if (direcciones.length>0) {


		for (var i = 0; i <direcciones.length; i++) {
		
		html+=`  <li>
            <label class="label-radio item-content">
              <div class="item-inner">
               
                 <div class="item-text" style="margin-left: 1em;-webkit-line-clamp: 5!important;" id="direccionenvio_`+direcciones[i].idclientes_envios+`"><label>`+
                   direcciones[i].calle+',';

                  if (direcciones[i].no_ext!='') {

                   html+=" no. exterior "+direcciones[i].no_ext+",";

                 }

            /*      if (direcciones[i].no_int!='' && direcciones[i].no_ext!='') {
                    
                    html+='-';

                  }*/

                  if (direcciones[i].no_int!='') {

                    html+=" no. interior "+direcciones[i].no_int+ ',';

                  }
                  html+='<br>';

                  if (direcciones[i].calle1!='') {

                     html+=" Entre "+direcciones[i].calle1;
                  }

                  if (direcciones[i].calle1!='' && direcciones[i].calle2!='') {

                      html+=' Y '; 
                    }


                     if (direcciones[i].calle2!='') {

                       html+=direcciones[i].calle2+', ';
                     }



                  html+=direcciones[i].asentamiento+' ' +direcciones[i].col+',';
                 
                  if (direcciones[i].referencia!='') {

                    html+=' referencia '+ direcciones[i].referencia+', ';
                  }

                 
                 html+='<br>'+direcciones[i].cp +', '+

                  direcciones[i].nombremunicipio+', '+direcciones[i].nombreestado+', '+direcciones[i].nombrepais

                +`

                </div>


              

              </div>
               <div class="item-after">
                <span class="botoneditar" onclick="Editardireccion2(`+direcciones[i].idclientes_envios+`);" >
                
                <i class="icon material-icons ">edit</i>
                <span class="if-not-md"></span>

                </span>

                  <span class="botoneliminar" onclick="Eliminardireccion(`+direcciones[i].idclientes_envios+`)" >
                  
                    <i class="icon material-icons ">delete_forever</i>
                    <span class="if-not-md"></span>

                </span>
                </div>
            </label>
          </li>`;


		}


		html+=` 

          <button onclick="Nuevadireccion(1)" class="button button-fill botonesaccion botonesredondeado estiloboton" style="margin-top: 1em;">Agregar una dirección</button>



          `;


	}else{


          html+=` 

          <button onclick="Nuevadireccion(1)" class="button button-fill botonesaccion botonesredondeado estiloboton" style="margin-top: 1em;">Agregar una dirección</button>



          `;

	}


	$("#lista-direcciones").html(html);

}


function Regresardireccionesventa() {

  contar=0;
      $(".colonias").each(function( index ) {
      
        if ($(this).is(':checked')) {
          contar++;
        }

    });


      if (contar==0) {

        localStorage.removeItem('datosbuscar6');
        localStorage.setItem('asenta','');
        localStorage.setItem('nuevadireccion',1);

      }
  

      app.router.navigate("/editardirecciondesdeventa/");

}

function RegresarAposicion() {
  var posicion=localStorage.getItem('posicion');

  if (posicion==2) {
      
      app.router.navigate("/continuar/");

  }

  if (posicion==1) {
      
      app.router.navigate("/datosdirecciones/");

  }
}

function Regresar() {

        localStorage.removeItem('datosbuscar3');

        app.router.navigate("/datosfacturacioncliente/");

}