/* ═══════════════════════════════════════════════════════════════
   CATÁLOGO  —  Edita este objeto para personalizar la tienda
   ═══════════════════════════════════════════════════════════════

   Estructura:
   CATALOG = {
     "id_categoria": {
       label : "Nombre visible",
       brands: [
         {
           id    : "id_marca",          // único, sin espacios
           name  : "Nombre de marca",
           banner: "ruta/imagen.jpg",   // imagen del mini-banner (16:7)
                                        // → déjalo "" para mostrar placeholder
           products: [
             {
               id   : 101,             // número único global
               name : "Nombre",
               img  : "ruta/prod.jpg", // imagen del producto → "" = placeholder
               price: 25.50,
               old  : 30,             // precio tachado, null si no aplica
               unit : "pieza",
               tag  : "oferta"        // "oferta" | "nuevo" | null
             }
           ]
         }
       ]
     }
   }
   ═══════════════════════════════════════════════════════════════ */
const CATALOG = {
  abarrotes: {
    label: "Abarrotes",
    brands: [
      {
        id: "productosvarios", name: "Productos Variados", banner: "resources/images/sections/abarrotes/productos_varios/banner/productos_varios.jpg",
        products: [
          { id:101, name:"Salsa Valentina",           img:"resources/images/sections/abarrotes/productos_varios/productos/salsa_valentina_producto.png", price:25,   old:null, unit:"botella",   tag:null },
          { id:102, name:"Atún Dolores Agua",         img:"resources/images/sections/abarrotes/productos_varios/productos/atún_dolores_agua_producto.jpg", price:25,   old:null, unit:"lata",   tag:null },
          { id:103, name:"Atún Dolores Aceite",       img:"resources/images/sections/abarrotes/productos_varios/productos/atún_dolores_aceite_producto.jpg", price:25,   old:null, unit:"lata",   tag:null },
          { id:104, name:"Nescafé Sobre",             img:"resources/images/sections/abarrotes/productos_varios/productos/nescafé_sobre_producto.jpg", price:25,   old:null, unit:"bolsa",   tag:null },
          { id:105, name:"Chocolate Ibarra",          img:"resources/images/sections/abarrotes/productos_varios/productos/chocolate_ibarra_producto.jpg", price:25,   old:null, unit:"barra",   tag:null },
          { id:106, name:"Leche Carnation",           img:"resources/images/sections/abarrotes/productos_varios/productos/leche_carnation_producto.jpg", price:25,   old:null, unit:"lata",   tag:null },
          { id:107, name:"Lechera",                   img:"resources/images/sections/abarrotes/productos_varios/productos/lechera_producto.jpg", price:25,   old:null, unit:"lata",   tag:null },
          { id:108, name:"Vinagre Blanco Barrilito",  img:"resources/images/sections/abarrotes/productos_varios/productos/vinagre_blanco_b_producto.jpg", price:25,   old:null, unit:"botella",   tag:null },
          { id:109, name:"Vinagre Manzana Barrilito", img:"resources/images/sections/abarrotes/productos_varios/productos/vinagre_manzana_b_producto.jpg", price:25,   old:null, unit:"botella",   tag:null },
          { id:110, name:"Sopa Maruchan",             img:"resources/images/sections/abarrotes/productos_varios/productos/sopa_maruchan_producto.jpg", price:25,   old:null, unit:"envase",   tag:null },
          { id:111, name:"Sal de uvas picot",         img:"resources/images/sections/abarrotes/productos_varios/productos/sal_uvas_picot_producto.jpg", price:25,   old:null, unit:"sobre",   tag:null },
          { id:112, name:"Rico Pollo",                img:"resources/images/sections/abarrotes/productos_varios/productos/rico_pollo_producto.jpg", price:25,   old:null, unit:"sobre",   tag:null },
        ]
      },
      {
        id: "semigranel", name: "Semillas y A Granel", banner: "resources/images/sections/abarrotes/semillas_y_a_granel/banner/semillas_y_a_granel_banner.jpg",
        products: [
          { id:201, name:"Huevo ½ kg",          img:"resources/images/sections/abarrotes/semillas_y_a_granel/productos/huevo_500gr_producto.png", price:25,   old:null, unit:"gramaje",   tag:null },
          { id:202, name:"Huevo 1 kg",          img:"resources/images/sections/abarrotes/semillas_y_a_granel/productos/huevo_1kg_producto.jpg", price:25,   old:null, unit:"gramaje",   tag:null },
          { id:203, name:"Azúcar ½ kg",         img:"resources/images/sections/abarrotes/semillas_y_a_granel/productos/azucar_500gr_producto.jpg", price:14,   old:null, unit:"gramaje",   tag:null},
          { id:204, name:"Azúcar 1 kg",         img:"resources/images/sections/abarrotes/semillas_y_a_granel/productos/azucar_1kg_producto.jpg", price:22,   old:null, unit:"gramaje",   tag:null},
          { id:205, name:"Frijol Negro ½ kg",   img:"resources/images/sections/abarrotes/semillas_y_a_granel/productos/frijol_n_500g_producto.png", price:25,   old:null, unit:"gramaje",   tag:"nuevo" },
          { id:206, name:"Frijol Negro 1 kg",   img:"resources/images/sections/abarrotes/semillas_y_a_granel/productos/frijol_n_1kg_producto.png", price:25,   old:null, unit:"gramaje",   tag:"nuevo" },
          { id:207, name:"Frijol Bayo ½ kg",    img:"resources/images/sections/abarrotes/semillas_y_a_granel/productos/frijol_bayo_500g_producto.png", price:25,   old:null, unit:"gramaje",   tag:"nuevo" },
          { id:208, name:"Frijol Bayo 1 kg",    img:"resources/images/sections/abarrotes/semillas_y_a_granel/productos/frijol_bayo_1kg_producto.png", price:25,   old:null, unit:"gramaje",   tag:"nuevo" },
          { id:209, name:"Arroz ½ kg",          img:"resources/images/sections/abarrotes/semillas_y_a_granel/productos/arroz_500g_producto.png", price:25,   old:null, unit:"gramaje",   tag:"nuevo" },
          { id:210, name:"Arroz 1 kg",          img:"resources/images/sections/abarrotes/semillas_y_a_granel/productos/arroz_1kg_producto.png", price:25,   old:null, unit:"gramaje",   tag:"nuevo" }
        ]
      },
      {
        id: "limpiadores", name: "Cloro, Limpiadores y Jabones", banner: "resources/images/sections/abarrotes/cloro_limpiadores_jabones/banner/cloro_limpiadores_jabones.png",
        products: [
          { id:107, name:"Patitos 1 L",      img:"resources/images/sections/abarrotes/cloro_limpiadores_jabones/productos/patitos_1l_producto.jpg",             price:28,   old:null,unit:"botella",   tag:null },
          { id:107, name:"Cloralex 1 L",     img:"resources/images/sections/abarrotes/cloro_limpiadores_jabones/productos/cloralex_1l_producto.jpg",            price:28,   old:null,unit:"botella",   tag:null },
          { id:108, name:"Fabuloso 900ml",   img:"resources/images/sections/abarrotes/cloro_limpiadores_jabones/productos/fabulos_900ml_producto.jpg",          price:28,   old:null,unit:"botella",   tag:null },
          { id:108, name:"Patito Limpiador", img:"resources/images/sections/abarrotes/cloro_limpiadores_jabones/productos/patitos_limpiador_1l_producto.jpg",   price:28,   old:null,unit:"botella",   tag:null },
          { id:109, name:"Roma ½ kg",        img:"resources/images/sections/abarrotes/cloro_limpiadores_jabones/productos/roma_500gr_producto.jpg",             price:28,   old:null,unit:"bolsa",     tag:null },
          { id:110, name:"Roma 1 kg",        img:"resources/images/sections/abarrotes/cloro_limpiadores_jabones/productos/roma_1kg_producto.jpg",               price:88,   old:95,  unit:"bolsa",     tag:"oferta" },
          { id:111, name:"Ariel 1 kg",       img:"resources/images/sections/abarrotes/cloro_limpiadores_jabones/productos/ariel_1kg_producto.jpg",              price:88,   old:95,  unit:"bolsa",     tag:"oferta" },
          { id:112, name:"Ariel ½ kg",       img:"resources/images/sections/abarrotes/cloro_limpiadores_jabones/productos/ariel_500gr_producto.jpg",            price:88,   old:95,  unit:"bolsa",     tag:"oferta" },
        ]
      },
      {
        id: "costeña", name: "La Costeña", banner: "resources/images/sections/abarrotes/costeña/banner/costeña_banner.jpg",
        products: [
          //{ id:113, name:"Frijoles Bayos ½ kg",    img:"", price:14,   old:null, unit:"bolsa",   tag:null},
        ]
      },
      {
        id: "clemente", name: "Clemente Jacques", banner: "resources/images/sections/abarrotes/clemente/banner/clemente_banner.jpg",
        products: [
          { id:121, name:"Mermelada 980 g",     img:"resources/images/sections/abarrotes/clemente/productos/mermelada_fresa_980g_producto.jpg", price:22,   old:26,  unit:"frasco",    tag:null },
          { id:121, name:"Mermelada 470 g",     img:"resources/images/sections/abarrotes/clemente/productos/mermelada_fresa_470g_producto.jpg", price:22,   old:26,  unit:"frasco",    tag:null },
          { id:121, name:"Mermelada 270 g",     img:"resources/images/sections/abarrotes/clemente/productos/mermelada_fresa_270g_producto.jpg", price:22,   old:26,  unit:"frasco",    tag:null },
        ]
      },
      {
        id: "lamoderna", name: "La Moderna", banner: "resources/images/sections/abarrotes/moderna/banner/moderna_banner.jpg",
        products: [
          //{ id:136, name:"Sopa de codito 200 g",   img:"", price:14,   old:null,unit:"pieza",   tag:null },
          //{ id:137, name:"Sopa de fideo 200 g",    img:"", price:13,   old:null,unit:"pieza",   tag:null },
          //{ id:138, name:"Arroz Extra 1 kg",       img:"", price:28,   old:null,unit:"bolsa",   tag:"nuevo" }
        ]
      }
    ]
  },
  cremeria: {
    label: "Cremería",
    brands: [
      {
        id: "alpura", name: "Alpura", banner: "resources/images/sections/cremería/alpura/banner/alpura_banner.jpg",
        products: [
          { id:201, name:"Leche Alpura entera 1L",  img:"resources/images/sections/cremería/alpura/productos/leche_alpura_1l_producto.jpg",    price:20,   old:22,  unit:"pieza",   tag:null },
          { id:202, name:"Crema Alpura 450ml",      img:"resources/images/sections/cremería/alpura/productos/crema_alpura_450ml_producto.jpg", price:20,   old:22,  unit:"pieza",   tag:null },
          { id:203, name:"Crema Alpura 200ml",      img:"resources/images/sections/cremería/alpura/productos/crema_alpura_200ml_producto.jpg", price:20,   old:22,  unit:"pieza",   tag:null }
        ]
      },
      {
        id: "lala", name: "Lala", banner: "resources/images/sections/cremería/lala/banner/lala_banner.jpg",
        products: [
          { id:205, name:"Leche Lala entera 1 L",       img:"resources/images/sections/cremería/lala/productos/leche_lala_1l_producto.jpg", price:20,   old:22,  unit:"pieza",   tag:null },
          { id:205, name:"Leche Lala deslactosada 1 L", img:"resources/images/sections/cremería/lala/productos/leche_lala_deslactosada_1l_producto.jpg", price:20,   old:22,  unit:"pieza",   tag:null },
        ]
      },
    ]
  },
  bebidas: {
    label: "Jugos, Aguas y Refrescos",
    brands: [
      {
        id: "coca", name: "Coca-Cola", banner: "resources/images/sections/jugos_refrescos/coca/banner/coca_banner.jpg",
        products: [
          { id:301, name:"Coca-Cola 600ml",  img:"resources/images/sections/jugos_refrescos/coca/productos/coca_600ml_producto.jpg", price:18,   old:null, unit:"botella",   tag:null, bgColor: "#fff0f0" },
          { id:302, name:"Coca-Cola 3L",     img:"resources/images/sections/jugos_refrescos/coca/productos/coca_3l_producto.jpg",    price:32,      old:null, unit:"botella",   tag:null }
        ]
      },
      {
        id: "jumex", name: "Jumex", banner: "resources/images/sections/jugos_refrescos/jumex/banner/jumex_banner.jpg",
        products: [
          { id:303, name:"Jugo mango 500 ml",      img:"", price:18,   old:22,  unit:"botella",   tag:"oferta" },
          { id:304, name:"Jugo guayaba 500 ml",    img:"", price:18,   old:null,unit:"botella",   tag:null },
          { id:305, name:"Néctar durazno 1 L",     img:"", price:28,   old:null,unit:"botella",   tag:null }
        ]
      },
      {
        id: "valle", name: "Del Valle", banner: "resources/images/sections/jugos_refrescos/valle/banner/valle_banner.jpg",
        products: [
          //{ id:306, name:"Agua natural 1.5 L",     img:"", price:16,   old:null,unit:"botella",   tag:null },
          //{ id:307, name:"Agua natural 600 ml",    img:"", price:10,   old:null,unit:"botella",   tag:null }
        ]
      },
      {
        id: "boing", name: "Boing", banner: "resources/images/sections/jugos_refrescos/boing/banner/boing_banner.png",
        products: [
          { id:306, name:"Boing Mango 1 L",          img:"resources/images/sections/jugos_refrescos/boing/productos/boing_mango_1l_producto.jpg", price:16,   old:null,unit:"envase",   tag:null },
          { id:306, name:"Boing Guayaba 1 L",        img:"resources/images/sections/jugos_refrescos/boing/productos/boing_guayaba_1l_producto.jpg", price:16,   old:null,unit:"envase",   tag:null },
          { id:306, name:"Boing Manzana 1 L",        img:"resources/images/sections/jugos_refrescos/boing/productos/boing_manzana_1l_producto.jpg", price:16,   old:null,unit:"envase",   tag:null },
          { id:306, name:"Boing Mango 500 ml",       img:"resources/images/sections/jugos_refrescos/boing/productos/boing_mango_500ml_producto.jpg", price:16,   old:null,unit:"botella",   tag:null },
          { id:306, name:"Boing Guayaba 500 ml",     img:"resources/images/sections/jugos_refrescos/boing/productos/boing_guayaba_500ml_producto.jpg", price:16,   old:null,unit:"botella",   tag:null },
          { id:306, name:"Boing Manzana 500 ml",     img:"resources/images/sections/jugos_refrescos/boing/productos/boing_manzana_500ml_producto.jpg", price:16,   old:null,unit:"botella",   tag:null },

        ]
      },
      {
        id: "bonafont", name: "Bonafont", banner: "resources/images/sections/jugos_refrescos/bonafont/banner/bonafont_banner.jpg",
        products: [
          { id:308, name:"Agua Bonafont Natural 1.5L",     img:"resources/images/sections/jugos_refrescos/bonafont/productos/bonafont_natural_1_5l_producto.jpg",  price:16,   old:null,unit:"botella",   tag:null },
          { id:309, name:"Agua Bonafont Natural 1L",       img:"resources/images/sections/jugos_refrescos/bonafont/productos/bonafont_natural_1l_producto.jpg",    price:16,   old:null,unit:"botella",   tag:null },
          { id:310, name:"Agua Bonafont Natural 600ml",    img:"resources/images/sections/jugos_refrescos/bonafont/productos/bonafont_natural_600ml_producto.jpg", price:10,   old:null,unit:"botella",   tag:null }
        ]
      },
      {
        id: "peñafiel", name: "Peñafiel", banner: "resources/images/sections/jugos_refrescos/peñafiel/banner/peñafiel_banner.jpg",
        products: [
          { id:311, name:"Peñafiel Natural 2 L",    img:"resources/images/sections/jugos_refrescos/peñafiel/productos/peñafiel_natural_2l_producto.png", price:16,   old:null, unit:"botella",   tag:null },
          { id:312, name:"Peñafiel Natural 1 L",    img:"resources/images/sections/jugos_refrescos/peñafiel/productos/peñafiel_natural_1l_producto.png", price:16,   old:null, unit:"pieza",   tag:null },
          { id:313, name:"Peñafiel Natural 600 ml", img:"resources/images/sections/jugos_refrescos/peñafiel/productos/peñafiel_natural_600ml_producto.png", price:10,   old:null, unit:"botella", tag:null }
        ]
      }
    ]
  },
  botanas: {
    label: "Botanas",
    brands: [
      {
        id: "sabritas", name: "Sabritas", banner: "resources/images/sections/botanas/sabritas/banner/sabritas_banner.jpg",
        products: [
          { id:401, name:"Papas Sabritas 45 g",    img:"", price:15,   old:null,unit:"bolsa",   tag:null },
          { id:402, name:"Cheetos 40 g",           img:"", price:14,   old:null,unit:"bolsa",   tag:null },
          { id:403, name:"Ruffles 45 g",           img:"", price:15,   old:18,  unit:"bolsa",   tag:"oferta" }
        ]
      },
      {
        id: "barcel", name: "Barcel", banner: "resources/images/sections/botanas/barcel/banner/barcel_banner.jpg",
        products: [
          { id:404, name:"Papas Barcel 45 g",    img:"", price:15,   old:null,unit:"bolsa",   tag:null },
        ]
      },   
      {
        id: "gamesa", name: "Gamesa", banner: "resources/images/sections/botanas/gamesa/banner/gamesa_banner.png",
        products: [
          { id:405, name:"Galletas Marias 200 g",  img:"", price:22,   old:null,unit:"paquete", tag:null },
          { id:406, name:"Galletas Oreo 39 g",     img:"", price:16,   old:null,unit:"paquete", tag:null }
        ]
      }
    ]

  },
  alcohol: {
    label: "Cerveza y Más",
    brands: [
      {
        id: "corona", name: "Corona", banner: "resources/images/sections/alcohol/corona/banner/corona_banner.jpg",
        products: [
          { id:501, name:"Victoria Mega",   img:"resources/images/sections/alcohol/corona/productos/victoria_mega_producto.jpg", price:48,   old:null, unit:"botella",   tag:null },
          { id:502, name:"Victoria Latón",    img:"resources/images/sections/alcohol/corona/productos/victoria_latón_producto.jpg", price:28,   old:30,  unit:"botella",   tag:"oferta" }
        ]
      },
      {
        id: "newmix", name: "New Mix", banner: "resources/images/sections/alcohol/new_mix/banner/new_mix_banner.jpg",
        products: [
          { id:503, name:"New Mix Vampiro",   img:"resources/images/sections/alcohol/new_mix/productos/new_mix_vampiro_producto.jpg", price:35,   old:null, unit:"botella",   tag:null },
          { id:504, name:"New Mix Paloma",    img:"resources/images/sections/alcohol/new_mix/productos/new_mix_paloma_producto.jpg",  price:35,   old:30,  unit:"botella",   tag:"oferta" }
        ]
      },
    ]
  }
};