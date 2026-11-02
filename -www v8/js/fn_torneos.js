   function ObtenerListadoTorneos() {
    	
    	var id_user = localStorage.getItem("id_user");


    	var datos= 'iduser='+id_user;


    	var pagina = urlphp+"listadotorneosCliente.php";
    	$.ajax({
    		url: pagina,
    		type: 'post',
    		dataType: 'json',
    		data:datos,
    		beforeSend: function() {
	        // setting a timeout
	      //  app.preloader.show()
 				
				    	

	    },

	    success: function(data) {

	    	//app.preloader.hide()

	    	

	    	var listado=data.respuesta.torneos;

	    	PintarListadoTorneos(listado);


	    }
	}); 
    }

    function PintarListadoTorneos(listado) {

    	var html=``;    	
    	if (listado.length>0) {
    		for (var i = 0; i <listado.length; i++) {
    			html+=`  <li onclick="Verdatalle(`+listado[i].idtorneo+`)">
    			<div  class="item-link item-content">
    			<div class="item-media"><img src="img/torneo.png"
                  width="80" /></div>
    			<div class="item-inner">
    			<div class="item-title-row">
    			<div class="item-title"></div>
    			<div class="item-after"></div> 
    			</div>
    			<div class="item-text" style="font-weight: bold;" >`+listado[i].nombre+`</div>
    			<div class="item-text">FECHA INICIO:`+listado[i].fechainical1+`</div>
                <div class="item-text">FECHA FINAL: `+listado[i].fechafinal1+`</div>`

                if (listado[i].costo>0) {

               html+=`<div class="item-text">APORTACIÓN: $`+listado[i].costo+`</div>`;
                    }
    			html+=`</div>
    			</div>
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
    		<div class="item-text">NO SE ENCUENTRA EN NINGUN TORNEO INSCRITO.</div>
    		</div>
    		</a>
    		</li>`;

    	}

    	$("#listadotorneos").html(html);
    }

    function Verdatalle(idtorneo) {

            localStorage.setItem('idtorneo',idtorneo);
            app.router.navigate("/detalletorneo/");

    }

    function InscribirTorneo() {

       var torneo=$("#v_torneos").val();
       var id_user=localStorage.getItem('id_user');

       if (torneo>0) {

            var datos= 'iduser='+id_user+"&torneo="+torneo;
            var pagina = urlphp+"inscribirTorneo.php";
            $.ajax({
                url: pagina,
                type: 'post',
                dataType: 'json',
                data:datos,
                beforeSend: function() {
                // setting a timeout
                app.preloader.show()
                   

            },

            success: function(data) {
                app.preloader.hide()

                if (data.respuesta==1) {

                     alerta('Inscrito al torneo correctamente','');
                    app.router.navigate("/validacion/");

                    }

                }
            }); 

        }else{

            alerta('SELECCIONAR TORNEO','');

        }

    }