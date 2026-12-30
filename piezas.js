/* ============================================================
   PIEZAS DEL PORTAFOLIO
   Para agregar algo nuevo:
   1. Sube el archivo a la carpeta img (imagenes) o clip (videos cortos).
   2. Copia una linea de abajo, cambia los datos y listo:
      la pieza aparece sola en su seccion, en el contador y en el visor.

   s    seccion: modelado | animacion3d | animacion2d | ilustracion | plasticas | videojuegos
   sub  subseccion: props o escenarios (en modelado) | dibujo o motion (en animacion2d)
   t    titulo
   d    descripcion o creditos
   i    imagen, ruta completa:  'img/archivo.jpg'
   v    video en bucle, sin extension:  'clip/tyler'  (usa clip/tyler.mp4 y clip/tyler.jpg de portada)
   g    varias vistas para girar:  ['img/a.jpg','img/b.jpg']
   r    segundo del demo reel donde sale (opcional)
   ============================================================ */
window.PIEZAS=[
/* ---------- MODELADO 3D ---------- */
{s:'modelado',t:'Bovem',d:'Personaje original: modelado, pelo y render',i:'img/bovem.jpg'},
{s:'modelado',t:'Link',d:'Busto con textura pintada. Fan art. Se gira al arrastrarlo',g:['img/link0.jpg','img/link1.jpg','img/link2.jpg','img/link3.jpg','img/link4.jpg'],r:52},
{s:'modelado',t:'Darth Maul',d:'Busto con textura pintada. Fan art. Se gira al arrastrarlo',g:['img/maul0.jpg','img/maul1.jpg','img/maul2.jpg','img/maul3.jpg','img/maul4.jpg']},
{s:'modelado',t:'Bootlem en 3D',d:'Personaje original. Se gira al arrastrarlo',g:['img/boot0.jpg','img/boot1.jpg','img/boot2.jpg','img/boot3.jpg'],r:80.6},
{s:'modelado',t:'Tyler',d:'Busto, modelado y render. Fan art',v:'clip/bustob',r:52},
{s:'modelado',t:'Saturno',d:'Figura completa, modelado y render',i:'img/saturno.jpg'},
{s:'modelado',t:'MJ',d:'Busto con textura pintada. Fan art',i:'img/mj.jpg'},
{s:'modelado',t:'Cabeza muscular',d:'Render. El modelo es de terceros',v:'clip/bustoc',r:52},
{s:'modelado',sub:'props',t:'Cuphead',d:'Modelado y render. Fan art',i:'img/taza.jpg'},
{s:'modelado',sub:'props',t:'Chipote',d:'Modelado y render',i:'img/chipote.jpg'},
{s:'modelado',sub:'props',t:'Espada demonio',d:'Modelado y render',i:'img/espada1.jpg'},
{s:'modelado',sub:'props',t:'Espada dorada',d:'Modelado y render',i:'img/espada2.jpg'},
{s:'modelado',sub:'escenarios',t:'Summer Kamp',d:'Set y animación completos para DI + TV',i:'img/kamp.jpg'},
{s:'modelado',sub:'escenarios',t:'Rugrats',d:'Set virtual y personajes animados para DI + TV',i:'img/rugrats.jpg'},
{s:'modelado',sub:'escenarios',t:'Project Zomboid',d:'Set virtual y zombis animados para DI + TV',i:'img/zomboid.jpg'},
{s:'modelado',sub:'escenarios',t:'Medianoche en París',d:'Set virtual para la sección Radiografía de DI + TV',i:'img/paris.jpg'},
{s:'modelado',sub:'escenarios',t:'South of Midnight',d:'Set virtual, pez y animación para DI + TV',i:'img/midnight.jpg'},
{s:'modelado',sub:'escenarios',t:'Meccha Chameleon',d:'Set virtual para DI + TV',i:'img/meccha.jpg'},
{s:'modelado',sub:'escenarios',t:'La ladrona de libros',d:'Set virtual para DI + TV',i:'img/ladrona.jpg'},
{s:'modelado',sub:'escenarios',t:'El príncipe de Egipto',d:'Set virtual para la sección Radiografía de DI + TV',i:'img/egipto.jpg'},
{s:'modelado',sub:'escenarios',t:'Halo',d:'Set virtual para DI + TV',i:'img/halo.jpg'},
{s:'modelado',sub:'escenarios',t:'Botica Saurio',d:'Set virtual para la sección Radiografía de DI + TV',i:'img/botica.jpg'},
{s:'modelado',sub:'escenarios',t:'Zeitgeist',d:'Planetario con un mundo en forma de ojo que parpadea, para DI + TV',i:'img/zeitgeist.jpg'},
{s:'modelado',sub:'escenarios',t:'Doom: The Dark Ages',d:'Set virtual para DI + TV',i:'img/doom.jpg'},
{s:'modelado',sub:'escenarios',t:'Rayman Legends',d:'Parte de la naturaleza del set y dragón animado para DI + TV',i:'img/rayman.jpg'},
{s:'modelado',sub:'escenarios',t:'Coyote vs. Acme',d:'Set virtual para DI + TV. El personaje es un modelo de terceros',i:'img/coyote.jpg'},
{s:'modelado',sub:'escenarios',t:'El ángel exterminador',d:'Set virtual y oveja animada para DI + TV',i:'img/oveja.jpg'},

/* ---------- ANIMACION 3D ---------- (la primera sale en grande) */
{s:'animacion3d',t:'Tyler',d:'Personaje, animación 3D y post. Los assets de la calle son descargados',v:'clip/tyler',r:37},
{s:'animacion3d',t:'Lola Bunny',d:'Set virtual y animación 3D para DI + TV. Modelo de terceros',v:'clip/lola',r:41},
{s:'animacion3d',t:'Coyote y Correcaminos',d:'Animación de personaje 3D. Modelos de terceros',v:'clip/coyote',r:48},
{s:'animacion3d',t:'Torneo de Naciones',d:'Set virtual y personaje 3D para DI + TV',v:'clip/torneo',r:46},
{s:'animacion3d',t:'El Diablo está en los detalles',d:'Dirección, edición y VFX. Cortometraje de IBERO TV que mezcla 3D y acción real',v:'clip/diablo',r:9},
{s:'animacion3d',t:'Huevo Cartoon',d:'Modelado y animación de personajes: los tlacuaches bailarines, para DI + TV',i:'img/huevo.jpg'},
{s:'animacion3d',t:'Kingdom Hearts',d:'Goofy y Baymax animados para un set de DI + TV',i:'img/goofy.jpg'},

/* ---------- ANIMACION 2D ---------- */
{s:'animacion2d',sub:'dibujo',t:'Buffet',d:'Animación 2D de personaje',v:'clip/buffet',r:59},
{s:'animacion2d',sub:'dibujo',t:'El Piso',d:'Animación 2D',v:'clip/piso',r:57},
{s:'animacion2d',sub:'dibujo',t:'Ratón',d:'Animación 2D',v:'clip/raton',r:63},
{s:'animacion2d',sub:'dibujo',t:'Cuphead',d:'Pixel art y animación. Fan art',v:'clip/cuphead',r:65},
{s:'animacion2d',sub:'dibujo',t:'Papá, no soy de plastilina',d:'Dirección, animación y edición. Stop motion con Elisa Alonso y Ricardo Ramírez',v:'clip/papa',r:68},
{s:'animacion2d',sub:'motion',t:'Alianza de Maestros',d:'Motion graphics y edición del video institucional',v:'clip/alianza',r:19},
{s:'animacion2d',sub:'motion',t:'Neblux',d:'Producción, edición y logo. IBERO Puebla',v:'clip/neblux',r:25},
{s:'animacion2d',sub:'motion',t:'Vox pop',d:'Producción, edición y motion. IBERO Puebla',v:'clip/vox',r:31},
{s:'animacion2d',sub:'motion',t:'Jornadas de Deportes',d:'Gráficos animados de cada jornada para el set de Deportes de DI + TV',i:'img/deportes.jpg'},

/* ---------- ILUSTRACION 2D ---------- */
{s:'ilustracion',t:'Simio Punk',d:'Clip Studio Paint',i:'img/simio.jpg',r:71.6},
{s:'ilustracion',t:'Blue Demon',d:'Clip Studio Paint',i:'img/demon.jpg',r:71.6},
{s:'ilustracion',t:'Santa Luchador',d:'Ilustración digital',i:'img/santaclaus.jpg'},
{s:'ilustracion',t:'Me lleva el corto',d:'Ilustración digital',i:'img/lleva.jpg'},
{s:'ilustracion',t:'Deadpool y Wolverine luchadores',d:'Ilustración digital',i:'img/dead.jpg'},
{s:'ilustracion',t:'Mictlán',d:'Clip Studio Paint',i:'img/mictlan.jpg',r:71.6},
{s:'ilustracion',t:'Autorretrato verde',d:'Clip Studio Paint',i:'img/auto2.jpg',r:71.6},
{s:'ilustracion',t:'Sunset Punk Genesis',d:'Ilustración digital',i:'img/sunset.jpg'},
{s:'ilustracion',t:'Simi',d:'Ilustración digital',i:'img/simi.jpg'},
{s:'ilustracion',t:'Bojack',d:'Ilustración digital',i:'img/bojack.jpg'},
{s:'ilustracion',t:'El Oso',d:'MediBang Paint',i:'img/oso.jpg'},
{s:'ilustracion',t:'Luchador Astronauta',d:'MediBang Paint',i:'img/astro.jpg'},
{s:'ilustracion',t:'Retrato',d:'Ilustración digital',i:'img/retrato.jpg'},
{s:'ilustracion',t:'Banana Cowboy',d:'Clip Studio Paint',i:'img/banana.jpg'},
{s:'ilustracion',t:'El Santo y Blue Demon',d:'MediBang Paint',i:'img/santo.jpg'},
{s:'ilustracion',t:'Brócoli',d:'Clip Studio Paint',i:'img/brocoli.jpg'},
{s:'ilustracion',t:'Link',d:'Ilustración digital',i:'img/linki.jpg'},
{s:'ilustracion',t:'Luigi',d:'Ilustración digital',i:'img/luigi.jpg'},
{s:'ilustracion',t:'Mamá Lucha',d:'Ilustración digital',i:'img/mama.jpg'},
{s:'ilustracion',t:'Autorretrato con lentes',d:'Ilustración digital',i:'img/yo4.jpg'},
{s:'ilustracion',t:'Michigan',d:'Ilustración digital',i:'img/michigan.jpg'},
{s:'ilustracion',t:'Obi-Wan',d:'Ilustración digital',i:'img/obi.jpg'},
{s:'ilustracion',t:'Jim',d:'Ilustración digital',i:'img/jim.jpg'},

/* ---------- ARTES PLASTICAS ---------- (Bamorcito y Bootlem tienen su propio bloque) */
{s:'plasticas',t:'Bamorcito',d:'Art toy sobre la figura Barroquito: plastilina epóxica, aerosol y acrílico a mano. Design Week Puebla 2026',i:'img/b5.jpg',r:76.6,propio:1},
{s:'plasticas',t:'Bootlem',d:'Art toy original, modelado, esculpido y pintado a mano',i:'img/bootlem.webp',r:80.6,propio:1},

/* ---------- VIDEOJUEGOS ---------- (Varado tiene su propio bloque) */
{s:'videojuegos',t:'Varado',d:'Videojuego de aventura espacial en 3D para practicar el ahorro. Proyecto de UX/UI en equipo con Rodrigo Ramos y Víctor Cahuantzi',i:'img/v0.jpg',propio:1},
];
