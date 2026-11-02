function AbrirPantallaCuponera() {


      $(".popup").removeClass('modal-in');
      $(".popup").addClass('modal-out');
      $(".popup").css('display','none');
      $(".popup-backdrop").removeClass('backdrop-in');
      $(".popup").remove();
      $(".ptr-content").css('overflow','scroll');

         app.router.navigate("/cuponera/");

}


function RegresarAlinicio() {
    
    
     app.router.navigate("/inicio/");

}
function ObtenerCuponesDisponibles() {

	var idcliente=localStorage.getItem('id_user');

    var datos="idcliente="+idcliente;

    var pagina = "ObtenerCuponesDisponibles.php";
    $.ajax({
    type: 'POST',
    dataType: 'json',
    url: urlphp+pagina,
    data:datos,
    async:false,
    success: function(datos){


    	var cupones=datos.cupones;
        
     	PintarCupones(cupones);

    },error: function(XMLHttpRequest, textStatus, errorThrown){ 
      var error;
        if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
        if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
                //alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
                console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
          }
    });

}

function PintarCupones(cupones) {
	
	var html='';

	var logo =localStorage.getItem('logo');
	if (cupones.length>0) {
		for (var i =0; i <cupones.length; i++) {


      var json=JSON.stringify(cupones[i]);
			html+=` <li>
            <a onclick="Abririnfo(`+cupones[i].idcupon+`)" class="item-link item-content">
              <div class="item-media"><img style="border-radius: 50%;" src="`+logo+`"
                  width="80" /></div>
              <div class="item-inner">
                <div class="item-title-row">
                  <div class="item-title" style="font-weight:bold;">`+cupones[i].codigocupon+`</div>
                  <div class="item-after"></div>
                </div>
                <div class="item-subtitle"></div>
                <div class="item-text">Válido hasta el `+cupones[i].fechafinalformato +`</div>`;
               

                if (cupones[i].horainicial!='') {
              html+=`  <div class="item-text">
                	A partir de `+cupones[i].horainicial+` a `+cupones[i].horafinal+` Hrs.

                </div>`;
            }



            if (cupones[i].tipodescuento==0) {
              //porcentaje
                html+=`  <div class="item-text">
                       <span style="font-weight:bold;">Obtén `+Math.trunc(cupones[i].descuento)+`% de descuento</span>

                </div>`;
            }

            if (cupones[i].tipodescuento==1) {
              //monto
              html+=`  <div class="item-text">
                        <span style="font-weight:bold;"> Obtén $`+cupones[i].descuento+` de descuento</span>

                </div>`;
            }


              html+=`
              </div>
            </a></li>`;

		}
	}else{

		html+=` <li>
            <a href="#" class="item-link item-content">
              <div class="item-media"><img src="`+logo+`"
                  width="80" /></div>
              <div class="item-inner">
                <div class="item-title-row">
                  <div class="item-title">Lo sentimos</div>
                  <div class="item-after"></div>
                </div>
                <div class="item-subtitle"></div>
                <div class="item-text">Por el momento no se encuentran cupones disponibles</div>
              </div>
            </a></li>`;

	}

	$("#listadocupones").html(html);
}


function Abririnfo(idcupon) {

    var datos="idcupon="+idcupon;

    var pagina = "Obtenerdetallecupon.php";
    $.ajax({
    type: 'POST',
    dataType: 'json',
    url: urlphp+pagina,
    data:datos,
    async:false,
    success: function(datos){


      var cupon=datos.cupon[0];
        
      PintarDetallecupon(cupon);

    },error: function(XMLHttpRequest, textStatus, errorThrown){ 
      var error;
        if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
        if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
                //alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
                console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
          }
    });
}

function PintarDetallecupon(cupon) {      


  var html=` <div class="sheet-modal">
            <div class="toolbar" id="toolbardetallecupon">
              <div class="toolbar-inner">
                <div class="left"></div>
                <div class="right">
                  <a class="link sheet-close">Cerrar</a>
                </div>
              </div>
            </div>
            <div class="sheet-modal-inner">
              <div class="">
                <div class="card card-outline">
                    <div class="card-header">CUPÓN `+cupon.codigocupon+`</div>
                    <div class="card-content card-content-padding">
                     <span>Válido hasta el `+cupon.fechafinalformato +`</span>`;
               
                     if (cupon.montocompra!=0) {

                       html+=` 
                       <div class="item-text">
                       <span>Monto mínimo $`+cupon.montocompra +`</span>
                       </div>`
                       ;
 
                    }



            if (cupon.tipodescuento==0) {
              //porcentaje
                html+=`  <div class="item-text">
                       <span style="font-weight:bold;">Obtén `+Math.trunc(cupon.descuento)+`% de descuento</span>

                </div>`;
            }

            if (cupon.tipodescuento==1) {
              //monto
              html+=`  <div class="item-text">
                        <span style="font-weight:bold;"> Obtén $`+cupon.descuento+` de descuento</span>

                </div>`;
            }

                 if (cupon.tsucursales==1) {

               html+=`  <div class="item-text">
                        <span style="font-weight:bold;"> Válido en todas las sucursales</span>

                </div>`;

            }

             if (cupon.sucursales.length>0) {

               html+=`  <div class="item-text">
                        <span style="font-weight:bold;"> Válido en la(s) sucursal</span>

                </div>`;


                for (var i = 0; i <cupon.sucursales.length; i++) {
                  html+=`<div class="item-text">
                    -`+cupon.sucursales[i].sucursal+`

                  </div>`;
                }


            }

            if (cupon.paquetes.length>0) {

               html+=`  <div class="item-text">
                        <span style="font-weight:bold;"> Válido en el/los paquetes</span>

                </div>`;


                for (var i = 0; i <cupon.paquetes.length; i++) {
                  html+=`<div class="item-text">
                    -`+cupon.paquetes[i].nombrepaquete+`

                  </div>`;
                }


            }


      

                 html+=`   <div class="card-footer"></div>
                  </div>

              </div>
            </div>
          </div>`;
  

    var dynamicSheet = app.sheet.create({
        content: html,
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


function ObtenerCuponesDisponiblesAutomaticos() {

    
    var idcliente=localStorage.getItem('id_user');
    var idsucursales=localStorage.getItem('idsucursales');

    var datos="idcliente="+idcliente+"&idsucursales="+idsucursales;


    var datos="idcliente="+idcliente;

    var pagina = "ObtenerCuponesDisponiblesAutomaticos.php";
    $.ajax({
    type: 'POST',
    dataType: 'json',
    url: urlphp+pagina,
    data:datos,
    async:false,
    success: function(datos){


      var cupones=JSON.stringify(datos.cupones);
        
    localStorage.setItem('cuponesautomaticos',cupones);

    },error: function(XMLHttpRequest, textStatus, errorThrown){ 
      var error;
        if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
        if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
                //alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
                console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
          }
    });


}


function PintarCuponesAutomaticos() {
  
  var idcliente=localStorage.getItem('id_user');
  var idsucursales=localStorage.getItem('idsucursales');
  var cuponesautomaticos=localStorage.getItem('cuponesautomaticos');
  var carrito=localStorage.getItem('carrito');
 
    var datos="cuponesautomaticos="+cuponesautomaticos+"&idcliente="+idcliente+"&idsucursales="+idsucursales+"&carrito="+carrito;

    var pagina = "Validarsiaplicacuponautomatico.php";
    $.ajax({
    type: 'POST',
    dataType: 'json',
    url: urlphp+pagina,
    data:datos,
    async:false,
    success: function(datos){

      var respuesta=datos.respuesta;
      var cupones=datos.cupones;

      PintarModalCupones(cupones);

     

    },error: function(XMLHttpRequest, textStatus, errorThrown){ 
      var error;
        if (XMLHttpRequest.status === 404) error = "Pagina no existe "+pagina+" "+XMLHttpRequest.status;// display some page not found error 
        if (XMLHttpRequest.status === 500) error = "Error del Servidor"+XMLHttpRequest.status; // display some server error 
                //alerta("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR"); 
                console.log("Error leyendo fichero jsonP "+d_json+pagina+" "+ error,"ERROR");
          }
    });



}

function PintarModalCupones(cupones) {

  alert('aq');
  
     if (cupones.length>0) {

  var logo =localStorage.getItem('logo');

  var html=` <div class="" style="height:500px!important;">
            <div class="toolbar">
              <div class="toolbar-inner">
                <div class="left">

                <span style="color:black;margin-left:1em;font-size: 14px;
    font-weight: bold;"></span></div>

             

              
                <div class="right">
                 
                </div>
              </div>
            </div>
            <div class="sheet-modal-inner" style="">
              <div class="">
                <div class="list media-list " style="    border-radius: 5px; box-shadow: 0 0 20px grey;">
         
           <div class="block-title"></div>
      <div
        data-pagination='{"el": ".swiper-pagination"}'
        data-space-between="50"
        class="swiper-container swiper-init demo-swiper" id="cuponerapromo"
      >
        <div class="swiper-pagination"></div>
         <div class="swiper-wrapper">

  



        
              `;
               if (cupones.length>0) {


    for (var i =0; i <cupones.length; i++) {


      var json=JSON.stringify(cupones[i]);
      html+=`
        <div class="swiper-slide" onclick="HabilitarCupon2(`+cupones[i].idcupon+`,\'`+cupones[i].codigocupon+`\')">
       <li style="padding-bottom: 1em;" >

          <div class="item-media" style="display: flex;justify-content: center;align-items: center;">                                                                                                           
              <input  type="checkbox"  style="display:none;" onchange="HabilitarCupon(`+cupones[i].idcupon+`,\'`+cupones[i].codigocupon+`\')" name="cuponesopciones" class="cuponesopciones" id="cupones_`+cupones[i].idcupon+`" >
              <img  style="border-radius: 50%;" src="`+logo+`"
                  width="80" />

          </div>
            <span  class="item-link item-content">
              
              <div class="item-inner">
              
                  <div class="item-title" style="font-weight:bold;">`+cupones[i].codigocupon+`</div>
                  <div class="item-after"></div>
              
                <div class="item-subtitle"></div>


          


                <div class="item-text">Válido hasta el `+cupones[i].fechafinalformato +`</div>`;
               

                if (cupones[i].horainicial!='') {
              html+=`  <div class="item-text">
                  A partir de `+cupones[i].horainicial+` a `+cupones[i].horafinal+` Hrs.

                </div>`;
            }



            if (cupones[i].tipodescuento==0) {
              //porcentaje
                html+=`  <div class="item-text">
                       <span style="font-weight:bold;font-size: 19px;">Obtén `+Math.trunc(cupones[i].descuento)+`% de descuento</span>

                </div>`;
            }

            if (cupones[i].tipodescuento==1) {
              //monto
              html+=`  <div class="item-text">
                        <span style="font-weight:bold;font-size: 19px;"> Obtén $`+cupones[i].descuento+` de descuento</span>

                </div>`;
            }


              html+=`
              </div>

              <div class="item-after"  style="float: right;top: 1em;
                position: absolute;right: 1em;">

          <div style="">
            </div>
          </div>


            </span>
               
                <label style="padding-top: .2em;padding-bottom: .2em;background: #e9e9e9;border-radius: 10px;font-size:16px;padding-left: 1em; padding-right: 1em;"  class="label-radio item-content textocupon" id="textocupon_`+cupones[i].idcupon+`" >
              <div class="">
               
                <div class="item-text " style="margin-left: 1em;text-align: center;-webkit-line-clamp:10;">`;


                   if (cupones[i].montocompra!=0) {

                       html+=` 
                       <div class="item-text">
                       <span>Monto mínimo $`+cupones[i].montocompra +`</span>
                       </div>`
                       ;
 
                    }


                  if (cupones[i].cantidadcompra!=0) {

                    html+=` 
                       <div class="item-text">
                       <span>Cantidad mínima de paquetes `+cupones[i].cantidadcompra +`</span>
                       </div>`
                       ;
                  }
          if (cupones[i].tsucursales==1) {

               html+=`  <div class="item-text">
                        <span style="font-weight:bold;"> Válido en todas las sucursales</span>

                </div>`;

            }



   if (cupones[i].sucursales.length>0) {

               html+=`  <div class="item-text">
                        <span style="font-weight:bold;"> Válido en la(s) sucursal</span>

                </div>`;


                for (var k = 0; k <cupones[i].sucursales.length; k++) {
                  html+=`<div class="item-text">
                    -`+cupones[i].sucursales[k].sucursal+`

                  </div>`;
                }


            }

            if (cupones[i].paquetes.length>0) {

               html+=`  <div class="item-text">
                        <span style="font-weight:bold;"> Válido en el/los paquetes</span>

                </div>`;


                for (var j = 0; j <cupones[i].paquetes.length; j++) {
                  html+=`<div class="item-text">
                    -`+cupones[i].paquetes[j].nombrepaquete+`

                  </div>`;
                }


            }
             
             html+=`   </div>
              </div>
            </label>



            </li>
                



            `;

             html+=`</div>`;

    }

    html+=` </div>
      </div>`;



  


    /* html+=`
       <div class="block block-strong row">
        <div class="col"><a class="button convert-form-to-data" onclick="CerrarM()" >Cancelar</a></div>
        <div class="col"><a class="button  fill-form-from-data" onclick="AplicarCupon()" >Aplicar</a></div>
      </div>

    `;*/

  }else{

    html+=` <li>
            <a href="#" class="item-link item-content">
              <div class="item-media"><img src="`+logo+`"
                  width="80" /></div>
              <div class="item-inner">
                <div class="item-title-row">
                  <div class="item-title">Lo sentimos</div>
                  <div class="item-after"></div>
                </div>
                <div class="item-subtitle"></div>
                <div class="item-text">Por el momento no se encuentran cupones disponibles</div>
              </div>
            </a></li>`;

  }

             html+=`


        </ul>
      </div>
             </div>
            </div>
          </div>`;
  

   

 app.dialog.create({
              title: '',
              text:'',
              content:html,

              buttons: [
                {
                  text: 'Cerrar',
                },
               
                
              ],

              onClick: function (dialog, index) {

                  if(index === 0){
                      //Button 1 clicked

                      //alert(enlace);
                    // window.open(enlace);
                  }
                 
                
              },
              verticalButtons: false,
            }).open();
      
         var swiper = new Swiper('#cuponerapromo', {

              centeredSlides: true,
              spaceBetween: 30,
              pagination: {
                el: '.swiper-pagination',
               
              },
            
            });

       }

}