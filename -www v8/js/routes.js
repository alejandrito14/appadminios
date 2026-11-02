var routes = [
  // Index page
  {
    path: '/',
    url: './index.html',
    name: 'index',
  },
    // About page
  {
    path: '/recuperar/',
    url: './pages/recuperar.html',
    name: 'recuperar',
  },

   {
    path: '/home/',
    url: './pages/home.html',
    name: 'home',
  },

   {
    path: '/inicio/',
    url: './pages/inicio.html',
    name: 'inicio',
  },

  {
    path: '/notificacion/',
    url: './pages/notificacion.html',
    name: 'notificacion',
  },

   {
    path: '/verificacion/',
    url: './pages/verificacion.html',
    name: 'verificacion',
  },

   {
    path: '/todospedidos/',
    url: './pages/todospedidos.html',
    name: 'verificacion',
  },

  {
    path: '/detallepedido/',
    url: './pages/detallepedido.html',
    name: 'detallepedido',
  },


   {
    path: '/pedidos/',
    url: './pages/pedidos.html',
    name: 'pedidos',
  },

  {
    path: '/carrito/',
    url: './pages/carrito.html',
    name: 'carrito',
  },

  {
    path: '/promociones/',
    url: './pages/promociones.html',
    name: 'carrito',
  },

   {
    path: '/nuevadireccion/',
    url: './pages/nuevadireccion.html',
    name: 'nuevadireccion',
  },
  
  {
    path: '/continuar/',
    url: './pages/continuar.html',
    name: 'continuar',
  },

   {
    path: '/continuarpedido/',
    url: './pages/continuarpedido.html',
    name: 'continuarpedido',
  },

   
  {
    path: '/detallecategoria/',
    url: './pages/detallecategoria.html',
    name: 'detallecategoria',
  },

   {
    
    path: '/detallepaquete/',
    url: './pages/detallepaquete.html',
    name: 'detallepaquete',
  },
  {
    path: '/aviso/',
    url: './pages/aviso.html',
    name: 'aviso',
  },

   {
    path: '/estatuspedidos/',
    url: './pages/estatuspedidos.html',
    name: 'aviso',
  },

 

   {
    path: '/aportacion/',
    url: './pages/aportacion.html',
    name: 'aportacion',
  },

   {
    path: '/miperfil/',
    url: './pages/profile.html',
    name: 'miperfil',
  },

    {
    path: '/actualizardatos/',
    url: './pages/actualizardatos.html',
    name: 'actualizardatos',
  },
  // About page
  {
    path: '/registrarse/',
    url: './pages/registrarse.html',
    name: 'folios',
  },
  {
    path: '/validacion/',
    url: './pages/validacion.html',
    name: 'validacion',
  },

  {
    path: '/cambiocontra/',
    url: './pages/cambiocontra.html',
    name: 'cambiocontra',
  },
    {
    path: '/subirpago/',
    url: './pages/subirpago.html',
    name: 'subirpago',
  },

  {
    path: '/detalletorneo/',
    url: './pages/detalletorneo.html',
  },

  {
    path: '/detallejuego/',
    url: './pages/detallejuego.html',
  },

   {
    path: '/detallepago/:idclientepago/',
    url: './pages/detallepago.html',

  },
  
   // detalle
  {
    path: '/detalledoctor/',
    url: './pages/detalledoctor.html',
    name: 'detalledoctor',
  },
   {
    path: '/foliosmenu/',
    url: './pages/folios_menu.html',
    name: 'folios',
  },
  {
    path:'/locationdetails/',
    url:'./pages/location-detail.html',
    name:'project-detail',
  },
	
  // Right Panel pages
  {
    path: '/panel-right-1/',
    content: '\
      <div class="page">\
        <div class="navbar">\
          <div class="navbar-inner sliding">\
            <div class="left">\
              <a href="#" class="link back">\
                <i class="icon icon-back"></i>\
                <span class="ios-only">Back</span>\
              </a>\
            </div>\
            <div class="title">Panel Page 1</div>\
          </div>\
        </div>\
        <div class="page-content">\
          <div class="block">\
            <p>This is a right panel page 1</p>\
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quo saepe aspernatur inventore dolorum voluptates consequatur tempore ipsum! Quia, incidunt, aliquam sit veritatis nisi aliquid porro similique ipsa mollitia eaque ex!</p>\
          </div>\
        </div>\
      </div>\
    ',
  },
  {
    path: '/panel-right-2/',
    content: '\
      <div class="page">\
        <div class="navbar">\
          <div class="navbar-inner sliding">\
            <div class="left">\
              <a href="#" class="link back">\
                <i class="icon icon-back"></i>\
                <span class="ios-only">Back</span>\
              </a>\
            </div>\
            <div class="title">Panel Page 2</div>\
          </div>\
        </div>\
        <div class="page-content">\
          <div class="block">\
            <p>This is a right panel page 2</p>\
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quo saepe aspernatur inventore dolorum voluptates consequatur tempore ipsum! Quia, incidunt, aliquam sit veritatis nisi aliquid porro similique ipsa mollitia eaque ex!</p>\
          </div>\
        </div>\
      </div>\
    ',
  },

  // pages
  {
    path: '/homepage/',
    url: './pages/homepage.html',
    name: 'homepage',

  },
  {
    path: '/descripcionnota/:idcompra/',
    url: './pages/descripcionnota.html',
  },
  {
    path: '/doctos/',
    url: './pages/doctos.html',
  },
   {
    path: '/doctosmenu/',
    url: './pages/doctos_menu.html',
  },
  {
    path: '/doctosexpediente/:idexpediente/:no_expediente/:fecha/:no_notaria/:titular/',
    url: './pages/descripciondoctos.html',
  },
  {
    path: '/profile/',
    url: './pages/profile.html',
  },
    

  // Color Themes
  {
    path: '/color-themes/',
    componentUrl: './pages/color-themes.html',
  },

  // Page Loaders
  {
    path: '/page-loader-template7/:user/:userId/:posts/:postId/',
    templateUrl: './pages/page-loader-template7.html',
    // additional context
    options: {
      context: {
        foo: 'bar',
      },
    },
  },
  {
    path: '/page-loader-component/:user/:userId/:posts/:postId/',
    componentUrl: './pages/page-loader-component.html',
    // additional context
    options: {
      context: {
        foo: 'bar',
      },
    },
  },

  // Default route (404 page). MUST BE THE LAST
  {
    path: '(.*)',
    url: './pages/404.html',
  },
];
