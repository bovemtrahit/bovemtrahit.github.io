/* ============================================================
   PIEZAS DEL PORTAFOLIO
   Para agregar algo nuevo:
   1. Sube el archivo a la carpeta img (imagenes) o clip (videos cortos).
   2. Copia una linea de abajo, cambia los datos y listo:
      la pieza aparece sola en su seccion, en el contador y en el visor.

   s    seccion: modelado | animacion3d | animacion2d | ilustracion | plasticas | videojuegos
        personajes | repentinas
   sub  subseccion: propios, fanart, props, m-varado o escenarios (en modelado) | dibujo o motion (en animacion2d)
        gaten o tiktok (en personajes) | cartas (en repentinas)
        va-personajes, va-locaciones o va-escenas (en videojuegos)
   t    titulo
   d    descripcion o creditos
   i    imagen, ruta completa:  'img/archivo.jpg'
   v    video en bucle, sin extension:  'clip/tyler'  (usa clip/tyler.mp4 y clip/tyler.jpg de portada)
   g    varias vistas para girar:  ['img/a.jpg','img/b.jpg']
   m    vistas de un modelo 3D, cada una es ['Nombre', que muestra]:
          un numero     lugar dentro del video de giro  a  (0 es el primero de arriba, 1 el que sigue)
          'algo.mp4'    una animacion     'algo.jpg'  una imagen
          [['foto.jpg','Paso']]  un proceso o varias vistas, pasan solas
   a    video de giro, sin extension:  'm3/raton'  (cuadrado; si trae malla o clay, van apilados hacia abajo)
   gr   1 para que salga en grande;  fo  color de fondo de esa tarjeta
   c    video completo con sonido y controles, se abre en el visor:  'video/mateo.mp4'
   dur  duracion que se ve en la tarjeta:  '5:51'
   alto 1 si el video completo es vertical
   e    credito corto, sale debajo de la descripcion
   cr   credito largo: pone el boton Creditos y abre el cajon (los textos estan al final, en CREDITOS)
   h    recorte con transparencia y  col  color de fondo, para las tarjetas con profundidad
   f    fila aparte dentro de la misma subseccion (opcional)
   r    segundo del demo reel donde sale (opcional)
   ============================================================ */
window.PIEZAS=[
/* ---------- MODELADO 3D ---------- */
{s:'modelado',sub:'propios',gr:1,fo:'#373737',t:'Ratón',d:'Personaje del corto Mi mente en el camino. Concept art, modelado y textura',a:'m3/raton',m:[['Render',0],['Malla',1]]},
{s:'modelado',sub:'propios',t:'Rata vieja',d:'Personaje del corto Mi mente en el camino',a:'m3/rata',m:[['Render',0],['Malla',1]]},
{s:'modelado',sub:'propios',t:'Cuervo',d:'Personaje del corto Mi mente en el camino',a:'m3/cuervo',m:[['Render',0],['Malla',1]]},
{s:'modelado',sub:'propios',t:'Ratón búho',d:'Personaje original, con ojos pintados en las alas',a:'m3/buho',m:[['Render',0],['Malla',1]]},
{s:'modelado',sub:'propios',t:'Bovem',d:'Personaje original: modelado, pelo y animación',a:'m3/bovem',m:[['Animación','m3/bovem_an.mp4'],['Malla',0],['Render','img/bovem.jpg']],r:52},
{s:'modelado',sub:'propios',t:'Bootlem en 3D',d:'Personaje original. Se gira al arrastrarlo',g:['img/boot0.jpg','img/boot1.jpg','img/boot2.jpg','img/boot3.jpg'],r:80.6},
{s:'modelado',sub:'propios',t:'Lata Ansiosa',d:'Títere del corto El Diablo está en los detalles, llevado a 3D',a:'m3/lata',m:[['Render',0],['Malla',1],['Clay',2]]},
{s:'modelado',sub:'propios',gr:1,fo:'#3e3e3e',t:'Diablito',d:'Títere del corto El Diablo está en los detalles, llevado a 3D con todo y fieltro',a:'m3/diablito',m:[['Render',0],['Malla',1],['Clay',2]]},
{s:'modelado',sub:'propios',t:'Saturno',d:'Jefe del videojuego Racoonaisance, a partir de la pintura de Goya',a:'m3/saturno',m:[['Animación','m3/saturno_an.mp4'],['Malla',0],['Vistas',[['m3/saturno_p01.jpg','Modelo completo'],['m3/saturno_p02.jpg','En su escenario']]]]},
{s:'modelado',sub:'propios',t:'Autorretrato',d:'Caricatura mía, de la cabeza base al render',a:'m3/yo',m:[['Render',0],['Malla',1],['Proceso',[['m3/yo_p01.jpg','Cabeza base'],['m3/yo_p02.jpg','Gesto y prueba de color'],['m3/yo_p03.jpg','Ojos, lentes y piel'],['m3/yo_p04.jpg','Render final']]]]},
{s:'modelado',sub:'propios',t:'Cráneo con vela',d:'Modelado y textura pintada',a:'m3/craneo',m:[['Render','m3/craneo_p01.jpg'],['Malla',0],['Vistas',[['m3/craneo_p02.jpg','Frente'],['m3/craneo_p03.jpg','Tres cuartos'],['m3/craneo_p04.jpg','Lado'],['m3/craneo_p05.jpg','Arriba']]]]},
{s:'modelado',sub:'propios',t:'Mono mago',d:'Personaje con báculo de plátano y sombreado de cómic',a:'m3/mono',m:[['Giro',0]]},
{s:'modelado',sub:'propios',t:'Caballero',d:'Personaje con armadura, capa y sombreado de cómic',a:'m3/caballero',m:[['Giro',0]]},
{s:'modelado',sub:'propios',t:'Skelly',d:'Personaje esqueleto con sombreado de cómic',a:'m3/skelly',m:[['Giro',0]]},
/* fan art */
{s:'modelado',sub:'fanart',gr:1,fo:'#695c53',t:'Link',d:'Busto con textura pintada a mano, de la cabeza base al render',a:'m3/link',m:[['Render',0],['Malla',1],['UV','m3/link_uv.jpg'],['Proceso',[['m3/link_p01.jpg','Cabeza base'],['m3/link_p02.jpg','Orejas y color'],['m3/link_p03.jpg','Pintura de la piel'],['m3/link_p04.jpg','Líneas y sombras'],['m3/link_p05.jpg','Ojos'],['m3/link_p06.jpg','Boceto del cabello'],['m3/link_p07.jpg','Primer cabello'],['m3/link_p08.jpg','Mechones'],['m3/link_p09.jpg','Coleta'],['m3/link_p10.jpg','Aretes y contorno'],['m3/link_p11.jpg','Cabello con textura'],['m3/link_p12.jpg','Render final']]]],r:52},
{s:'modelado',sub:'fanart',t:'Darth Maul',d:'Busto con textura pintada a mano',a:'m3/maul',m:[['Render',0],['Malla',1],['UV','m3/maul_uv.jpg'],['Proceso',[['m3/maul_p01.jpg','Escultura'],['m3/maul_p02.jpg','Textura pintada'],['m3/maul_p03.jpg','Contorno'],['m3/maul_p04.jpg','Ojos y render final']]]]},
{s:'modelado',sub:'fanart',t:'Tyler',d:'Busto con pelo y sombreado de trama',a:'m3/tyler',m:[['Render',0],['Malla',1],['Proceso',[['m3/tyler_p01.jpg','Cabeza base'],['m3/tyler_p02.jpg','Bigote'],['m3/tyler_p03.jpg','Máscara y peinado'],['m3/tyler_p04.jpg','Pelo y luces'],['m3/tyler_p05.jpg','Prueba de color'],['m3/tyler_p06.jpg','Trama'],['m3/tyler_p07.jpg','Render final']]]],r:52},
{s:'modelado',sub:'fanart',t:'Jinx',d:'Busto con textura pintada y cabello',a:'m3/jinx',m:[['Render',0],['Vistas',[['m3/jinx_p01.jpg','Frente'],['m3/jinx_p02.jpg','Rostro'],['m3/jinx_p03.jpg','Detalle'],['m3/jinx_p04.jpg','Espalda'],['m3/jinx_p05.jpg','Trenzas'],['m3/jinx_p06.jpg','Tres cuartos']]]]},
{s:'modelado',sub:'fanart',t:'Tyler con gorra',d:'Busto con lentes, gorra y luz de dos colores',a:'m3/glass',m:[['Render',0],['Malla',1],['Final','m3/glass_f.jpg']]},
{s:'modelado',sub:'fanart',t:'Superman',d:'Busto con sombreado de cómic y trama',a:'m3/superman',m:[['Render',0],['Malla',1],['Vistas',[['m3/superman_p01.jpg','Frente'],['m3/superman_p02.jpg','Tres cuartos']]]]},
{s:'modelado',sub:'fanart',t:'Hellboy',d:'Cuerpo completo, con ciclo de caminado',a:'m3/hellboy',m:[['Animación','m3/hellboy_an.mp4'],['Malla',0],['Render','m3/hellboy_p01.jpg']]},
{s:'modelado',sub:'fanart',t:'Stitch',d:'Modelado con pelo, sobre una playa real',a:'m3/stitch',m:[['Render',0],['Vistas',[['m3/stitch_p01.jpg','Frente'],['m3/stitch_p02.jpg','Tres cuartos'],['m3/stitch_p03.jpg','Espalda'],['m3/stitch_p04.jpg','Arriba'],['m3/stitch_p05.jpg','Detalle'],['m3/stitch_p06.jpg','Atrás']]]]},
{s:'modelado',sub:'fanart',t:'MJ',d:'Busto con textura pintada y trama',i:'img/mj.jpg'},
/* props */
{s:'modelado',sub:'props',t:'Cuphead',d:'Fan art, con y sin humo',g:['img/taza.jpg','m3/tazah.jpg']},
{s:'modelado',sub:'props',t:'Chipote',d:'Modelado y render',g:['img/chipote.jpg','m3/chipote2.jpg']},
{s:'modelado',sub:'props',t:'Espada demonio',d:'Modelado y render',g:['img/espada1.jpg','m3/espada1b.jpg']},
{s:'modelado',sub:'props',t:'Espada dorada',d:'Modelado y render',g:['img/espada2.jpg','m3/espada2b.jpg']},
{s:'modelado',sub:'props',t:'Casita de nieve',d:'Modelado y render',i:'img/casita.jpg'},
{s:'modelado',sub:'props',t:'Primeros estudios',d:'Manos y plátano a partir de cubos',g:['m3/manos.jpg','m3/banana.jpg']},
/* personajes de Varado */
{s:'modelado',sub:'m-varado',t:'Astronauta',d:'Protagonista',a:'m3/v_astronauta',m:[['Render',0],['Malla',1],['Clay',2],['Animación','clip/va_dia.mp4'],['Proceso',[['m3/v_astronauta_p01.jpg','Primer modelo'],['m3/v_astronauta_p02.jpg','Tres cuartos'],['m3/v_astronauta.jpg','Versión del juego']]]]},
{s:'modelado',sub:'m-varado',t:'IO',d:'La inteligencia artificial de la nave',a:'m3/v_io',m:[['Render',0],['Malla',1],['Clay',2],['Proceso',[['m3/v_io_p01.jpg','Primer modelo'],['m3/v_io.jpg','Versión del juego']]]]},
{s:'modelado',sub:'m-varado',t:'Chef pulpo',d:'Cocinero del restaurante',a:'m3/v_chef',m:[['Render',0],['Malla',1],['Clay',2]]},
{s:'modelado',sub:'m-varado',t:'Banquero',d:'Atiende el banco',a:'m3/v_banquero',m:[['Render',0],['Malla',1],['Clay',2]]},
{s:'modelado',sub:'m-varado',t:'Mercader',d:'Vende artículos',a:'m3/v_mercader',m:[['Render',0],['Malla',1],['Clay',2]]},
{s:'modelado',sub:'m-varado',t:'Topo de los domos',d:'Vende escudos',a:'m3/v_domos',m:[['Render',0],['Malla',1],['Clay',2]]},
{s:'modelado',sub:'m-varado',t:'Topo minero',d:'Vende herramientas',a:'m3/v_minero',m:[['Render',0],['Malla',1],['Clay',2]]},
{s:'modelado',sub:'m-varado',t:'Mercader sospechoso',d:'Tratos dudosos en su carpa',a:'m3/v_mercader_sospechoso',m:[['Render',0],['Malla',1],['Clay',2]]},
{s:'modelado',sub:'m-varado',t:'Rata pirata',d:'Asalta la nave de noche',a:'m3/v_pirata',m:[['Render',0],['Malla',1],['Clay',2],['Animación','clip/va_asalto.mp4']]},
{s:'modelado',sub:'m-varado',t:'Astronauta del spa',d:'Recepción del spa',a:'m3/v_astronauta_spa',m:[['Render',0],['Malla',1],['Clay',2]]},
/* escenarios */
{s:'modelado',sub:'escenarios',t:'Lola Bunny',d:'Set virtual y animación 3D para DI + TV. Modelo de terceros',v:'clip/lola',r:41},
{s:'modelado',sub:'escenarios',t:'Torneo de Naciones',d:'Set virtual y personaje 3D para DI + TV',v:'clip/torneo',r:46},
{s:'modelado',sub:'escenarios',t:'Huevo Cartoon',d:'Modelado y animación de personajes: los tlacuaches bailarines, para DI + TV',v:'clip/set_huevo'},
{s:'modelado',sub:'escenarios',t:'Kingdom Hearts',d:'Goofy y Baymax animados para un set de DI + TV',v:'clip/set_kh'},
{s:'modelado',sub:'escenarios',t:'Summer Kamp',d:'Set y animación completos para DI + TV',v:'clip/set_kamp'},
{s:'modelado',sub:'escenarios',t:'Rugrats',d:'Set virtual y personajes animados para DI + TV',v:'clip/set_rugrats'},
{s:'modelado',sub:'escenarios',t:'Project Zomboid',d:'Set virtual y zombis animados para DI + TV',v:'clip/set_zomboid'},
{s:'modelado',sub:'escenarios',t:'Medianoche en París',d:'Set virtual para la sección Radiografía de DI + TV',v:'clip/set_paris'},
{s:'modelado',sub:'escenarios',t:'South of Midnight',d:'Set virtual, pez y animación para DI + TV',v:'clip/set_midnight'},
{s:'modelado',sub:'escenarios',t:'Meccha Chameleon',d:'Set virtual para DI + TV',v:'clip/set_meccha'},
{s:'modelado',sub:'escenarios',t:'La ladrona de libros',d:'Set virtual para DI + TV',v:'clip/set_ladrona'},
{s:'modelado',sub:'escenarios',t:'El príncipe de Egipto',d:'Set virtual para la sección Radiografía de DI + TV',v:'clip/set_egipto'},
{s:'modelado',sub:'escenarios',t:'Halo',d:'Set virtual para DI + TV',v:'clip/set_halo'},
{s:'modelado',sub:'escenarios',t:'Botica Saurio',d:'Set virtual para la sección Radiografía de DI + TV',v:'clip/set_botica'},
{s:'modelado',sub:'escenarios',t:'Zeitgeist',d:'Planetario con un mundo en forma de ojo que parpadea, para DI + TV',v:'clip/set_zeitgeist'},
{s:'modelado',sub:'escenarios',t:'Doom: The Dark Ages',d:'Set virtual para DI + TV',v:'clip/set_doom'},
{s:'modelado',sub:'escenarios',t:'Rayman Legends',d:'Parte de la naturaleza del set y dragón animado para DI + TV',v:'clip/set_rayman'},
{s:'modelado',sub:'escenarios',t:'Coyote vs. Acme',d:'Set virtual para DI + TV. El personaje es un modelo de terceros',v:'clip/set_coyote'},
{s:'modelado',sub:'escenarios',t:'El ángel exterminador',d:'Set virtual y oveja animada para DI + TV',v:'clip/set_oveja'},

/* ---------- DISENO DE PERSONAJES ---------- (la pieza propia de cada uno sale en grande) */
{s:'personajes',sub:'gaten',t:'Gaten, giro completo',d:'Hoja de giro animada, ocho vistas. Se gira al arrastrarlo',g:['img/gag0.jpg','img/gag1.jpg','img/gag2.jpg','img/gag3.jpg','img/gag4.jpg','img/gag5.jpg','img/gag6.jpg','img/gag7.jpg'],propio:1},
{s:'personajes',sub:'gaten',f:'ancha',t:'Poses finales',d:'Cinco poses con su silueta',i:'img/ga_poses.jpg'},
{s:'personajes',sub:'gaten',f:'ancha',t:'Hoja de giro',d:'Vistas alineadas por proporción',i:'img/ga_giro.jpg'},
{s:'personajes',sub:'gaten',t:'Siluetas de cabeza',d:'Exploración de formas',i:'img/ga_cabezas.jpg'},
{s:'personajes',sub:'gaten',t:'Siluetas de cuerpo',d:'Pruebas de complexión',i:'img/ga_siluetas.jpg'},
{s:'personajes',sub:'gaten',t:'Bocetos',d:'Primeras versiones del personaje',i:'img/ga_bocetos.jpg'},
{s:'personajes',sub:'gaten',t:'Expresiones',d:'Cara y actitud',i:'img/ga_expresiones.jpg'},
{s:'personajes',sub:'gaten',t:'Formas básicas',d:'Construcción por cabezas',i:'img/ga_formas.jpg'},
{s:'personajes',sub:'gaten',t:'Proporciones',d:'Grande, mediano y chico',i:'img/ga_proporciones.jpg'},
{s:'personajes',sub:'gaten',t:'Línea y grises',d:'Pruebas de contorno y tono',i:'img/ga_valores.jpg'},
{s:'personajes',sub:'gaten',t:'Poses en boceto',d:'Líneas de acción antes del limpio',i:'img/ga_poses1.jpg'},
{s:'personajes',sub:'tiktok',t:'TikTok, versión final',d:'Criatura original en escala de grises',i:'img/tk_final.jpg',propio:1},
{s:'personajes',sub:'tiktok',t:'Siluetas',d:'Mantis en distintas poses',i:'img/tk_siluetas.jpg'},
{s:'personajes',sub:'tiktok',t:'Bocetos',d:'Variantes del cuerpo',i:'img/tk_bocetos.jpg'},
{s:'personajes',sub:'tiktok',t:'Línea de acción',d:'Búsqueda de la pose',i:'img/tk_pose.jpg'},
{s:'personajes',sub:'tiktok',t:'Estructura',d:'Armado mecánico',i:'img/tk_estructura.jpg'},
{s:'personajes',sub:'tiktok',f:'estilo',t:'Al estilo Gravity Falls',d:'Ejercicio de estilo con el mismo personaje',i:'img/tk_falls.jpg'},
{s:'personajes',sub:'tiktok',f:'estilo',t:'Al estilo Hora de Aventura',d:'Ejercicio de estilo con el mismo personaje',i:'img/tk_aventura.jpg'},

/* ---------- ANIMACION 3D ---------- (la primera sale en grande) */
{s:'animacion3d',t:'Tyler',d:'Personaje, animación 3D y post. Los assets de la calle son descargados',v:'clip/tyler',c:'video/tyler.mp4',alto:1,dur:'3:23',r:37},
{s:'animacion3d',t:'Mi mente en el camino',d:'Tráiler del corto 100% en 3D. Codirección, concept art, diseño y modelado de personajes',cr:'mente',v:'clip/mente',c:'video/mente.mp4',dur:'0:32'},
{s:'animacion3d',t:'Sí o no',d:'Ejercicio de actuación y animación de personaje',v:'clip/sino',c:'video/sino.mp4',dur:'0:14'},
{s:'animacion3d',t:'Coyote y Correcaminos',d:'Animación y animatic. Modelos de terceros',v:'clip/coyote',r:48},
{s:'animacion3d',t:'El Diablo está en los detalles',d:'Dirección, guion, animación, VFX y edición. Cortometraje de IBERO TV que mezcla 3D y acción real',cr:'diablo',c:'video/diablo.mp4',dur:'3:53',v:'clip/diablo',r:9},
{s:'animacion3d',t:'Superman',d:'Animación y animatic. Modelo de terceros',v:'clip/superman'},
{s:'animacion3d',t:'Cabeza muscular',d:'Render y animación. Modelo de terceros',v:'clip/bustoc',r:52},
{s:'animacion3d',t:'Coyote y la espada',d:'Animación y animatic. Modelo de terceros',v:'clip/espada'},

/* ---------- ANIMACION 2D ---------- */
{s:'animacion2d',sub:'dibujo',t:'Buffet',d:'Animación 2D de personaje',v:'clip/buffet',r:59},
{s:'animacion2d',sub:'dibujo',t:'El Piso',d:'Animación 2D',v:'clip/piso',r:57},
{s:'animacion2d',sub:'dibujo',t:'Ratón',d:'Animación 2D',v:'clip/raton',r:63},
{s:'animacion2d',sub:'dibujo',t:'Cuphead',d:'Pixel art y animación. Fan art',v:'clip/cuphead',r:65},
{s:'animacion2d',sub:'motion',t:'Alianza de Maestros',d:'Motion graphics y edición del video institucional',v:'clip/alianza',r:19},
{s:'animacion2d',sub:'motion',t:'Neblux',d:'Producción, edición y logo. IBERO Puebla',v:'clip/neblux',r:25},
{s:'animacion2d',sub:'motion',t:'Vox pop',d:'Producción, edición y motion. IBERO Puebla',v:'clip/vox',r:31},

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
{s:'videojuegos',t:'Varado',d:'Videojuego de aventura espacial en 3D para practicar el ahorro. Programación con Claude y assets 3D',cr:'varado',i:'img/v0.jpg',propio:1},
{s:'videojuegos',t:'Racoonaisance',d:'Un mapache restaurador entra a los cuadros de un museo y pelea contra cada obra. Las partes del museo van sin sonido',cr:'racoon',v:'clip/racoon',c:'video/racoonaisance.mp4',dur:'4:52'},
{s:'videojuegos',t:'Mateo',d:'Aventura isométrica en blanco y negro: el mundo solo se ve alrededor de Mateo, que camina con bastón. Gameplay completo',e:'Víctor Hugo Cahuantzi González y Diego Huerta Hernández',v:'clip/mateo',c:'video/mateo.mp4',dur:'5:51'},
{s:'videojuegos',t:'Refugio de la Guerra',d:'Primera persona: tienes 10 minutos para juntar comida, agua y medicinas antes de que todo explote. Tráiler de Banana Cowboy',e:'Emiliano Hernández Flores',v:'clip/refugio',c:'video/refugio.mp4',dur:'1:11'},
{s:'videojuegos',t:'Blue',d:'Recorrido interactivo de mi personaje luchador: carpeta de concepto, flipbook y caminado',v:'clip/blue',c:'video/blue.mp4',dur:'1:16'},

/* Varado: personajes, locaciones y escenas */
{s:'videojuegos',sub:'va-personajes',t:'Astronauta',d:'Protagonista',v:'clip/va_astronauta'},
{s:'videojuegos',sub:'va-personajes',t:'IO',d:'La inteligencia artificial de la nave',v:'clip/va_io'},
{s:'videojuegos',sub:'va-personajes',t:'Chef pulpo',d:'Cocinero del restaurante',v:'clip/va_chef'},
{s:'videojuegos',sub:'va-personajes',t:'Banquero',d:'Atiende el banco',v:'clip/va_banquero'},
{s:'videojuegos',sub:'va-personajes',t:'Mercader',d:'Vende artículos',v:'clip/va_mercader'},
{s:'videojuegos',sub:'va-personajes',t:'Topo de los domos',d:'Vende escudos',v:'clip/va_domos'},
{s:'videojuegos',sub:'va-personajes',t:'Topo minero',d:'Vende herramientas',v:'clip/va_minero'},
{s:'videojuegos',sub:'va-personajes',t:'Mercader sospechoso',d:'Tratos dudosos en su carpa',v:'clip/va_mercader_sospechoso'},
{s:'videojuegos',sub:'va-personajes',t:'Rata pirata',d:'Asalta la nave de noche',v:'clip/va_pirata'},
{s:'videojuegos',sub:'va-personajes',t:'Astronauta del spa',d:'Recepción del spa',v:'clip/va_astronauta_spa'},
{s:'videojuegos',sub:'va-locaciones',t:'Interior de la nave',d:'Escenario 3D de Varado',i:'img/va_interior_nave.jpg',h:'img/rec_va_interior_nave.webp',col:'#43163a'},
{s:'videojuegos',sub:'va-locaciones',t:'Restaurante',d:'Escenario 3D de Varado',i:'img/va_comida_interior.jpg',h:'img/rec_va_comida_interior.webp',col:'#f5c400'},
{s:'videojuegos',sub:'va-locaciones',t:'Domos',d:'Escenario 3D de Varado',i:'img/va_domos_base.jpg',h:'img/rec_va_domos_base.webp',col:'#f7c9c3'},
{s:'videojuegos',sub:'va-locaciones',t:'Domos por dentro',d:'Escenario 3D de Varado',i:'img/va_domos_interior.jpg',h:'img/rec_va_domos_interior.webp',col:'#43163a'},
{s:'videojuegos',sub:'va-locaciones',t:'Taller de herramientas',d:'Escenario 3D de Varado',i:'img/va_herramientas_base.jpg',h:'img/rec_va_herramientas_base.webp',col:'#f5c400'},
{s:'videojuegos',sub:'va-locaciones',t:'Taller por dentro',d:'Escenario 3D de Varado',i:'img/va_herramientas_interior.jpg',h:'img/rec_va_herramientas_interior.webp',col:'#43163a'},
{s:'videojuegos',sub:'va-locaciones',t:'Banco',d:'Escenario 3D de Varado',i:'img/va_banco_base.jpg',h:'img/rec_va_banco_base.webp',col:'#7a1f2c'},
{s:'videojuegos',sub:'va-locaciones',t:'Banco por dentro',d:'Escenario 3D de Varado',i:'img/va_banco_interior.jpg',h:'img/rec_va_banco_interior.webp',col:'#f7c9c3'},
{s:'videojuegos',sub:'va-locaciones',t:'Carpa sospechosa',d:'Escenario 3D de Varado',i:'img/va_sospechoso_base.jpg',h:'img/rec_va_sospechoso_base.webp',col:'#f5c400'},
{s:'videojuegos',sub:'va-locaciones',t:'Carpa por dentro',d:'Escenario 3D de Varado',i:'img/va_sospechoso_interior.jpg',h:'img/rec_va_sospechoso_interior.webp',col:'#f7c9c3'},
{s:'videojuegos',sub:'va-locaciones',t:'Spa',d:'Escenario 3D de Varado',i:'img/va_spa_base.jpg',h:'img/rec_va_spa_base.webp',col:'#7a1f2c'},
{s:'videojuegos',sub:'va-locaciones',t:'Spa por dentro',d:'Escenario 3D de Varado',i:'img/va_spa_interior.jpg',h:'img/rec_va_spa_interior.webp',col:'#f5c400'},
{s:'videojuegos',sub:'va-escenas',t:'Aterrizaje',d:'Cinemática de entrada',v:'clip/va_intro'},
{s:'videojuegos',sub:'va-escenas',t:'Recorrido de día',d:'Caminata por el planeta',v:'clip/va_dia'},
{s:'videojuegos',sub:'va-escenas',t:'Asalto nocturno',d:'La rata pirata llega a la nave',v:'clip/va_asalto'},
{s:'videojuegos',sub:'va-escenas',t:'Astronauta, color y malla',d:'El mismo giro con sombreado y con geometría',v:'clip/va_malla'},

/* ---------- REPENTINAS ---------- */
{s:'repentinas',t:'24 Hours Animation Contest',d:'Corto animado en 24 horas con Los Batiburilloz',cr:'jam24h',v:'clip/jam24h',c:'video/jam24h.mp4',dur:'0:30'},
{s:'repentinas',t:'Global Game Jam 2026',d:'Plataformas 2D sobre un nadie sin nombre ni forma que cambia de cuerpo para avanzar. Con Los Batiburilloz',v:'clip/jam2026',c:'video/jam2026.mp4',dur:'0:53'},
{s:'repentinas',t:'Global Game Jam 2024',d:'¡Dibúja-me esta!, juego de cartas para inventar historias, con A Gato Estudios',v:'clip/jam2024',c:'video/jam2024.mp4',dur:'0:27'},
{s:'repentinas',sub:'cartas',t:'Vaquero',d:'Ilustración para ¡Dibúja-me esta!, Global Game Jam 2024',i:'img/jam_vaquero.jpg'},
{s:'repentinas',sub:'cartas',t:'Mago',d:'Ilustración para ¡Dibúja-me esta!, Global Game Jam 2024',i:'img/jam_mago.jpg'},
{s:'repentinas',sub:'cartas',t:'Metro',d:'Ilustración para ¡Dibúja-me esta!, Global Game Jam 2024',i:'img/jam_metro.jpg'},
{s:'repentinas',sub:'cartas',t:'Estatua',d:'Ilustración para ¡Dibúja-me esta!, Global Game Jam 2024',i:'img/jam_estatua.jpg'},
{s:'repentinas',sub:'cartas',t:'Inflable',d:'Ilustración para ¡Dibúja-me esta!, Global Game Jam 2024',i:'img/jam_infrable.jpg'},
{s:'repentinas',sub:'cartas',t:'Casa del abuelo',d:'Ilustración para ¡Dibúja-me esta!, Global Game Jam 2024',i:'img/jam_casaabuelo.jpg'},
{s:'repentinas',sub:'cartas',t:'Restaurante',d:'Ilustración para ¡Dibúja-me esta!, Global Game Jam 2024',i:'img/jam_restaurante.jpg'},
{s:'repentinas',sub:'cartas',t:'Luchador',d:'Ilustración para ¡Dibúja-me esta!, Global Game Jam 2024',i:'img/jam_luchador.jpg'},
{s:'repentinas',sub:'cartas',t:'Cuerno',d:'Ilustración para ¡Dibúja-me esta!, Global Game Jam 2024',i:'img/jam_cuerno.jpg'},
{s:'repentinas',sub:'cartas',t:'Rusia',d:'Ilustración para ¡Dibúja-me esta!, Global Game Jam 2024',i:'img/jam_rusia.jpg'},
{s:'repentinas',sub:'cartas',t:'Asia',d:'Ilustración para ¡Dibúja-me esta!, Global Game Jam 2024',i:'img/jam_asia.jpg'},
{s:'repentinas',sub:'cartas',t:'Enano',d:'Ilustración para ¡Dibúja-me esta!, Global Game Jam 2024',i:'img/jam_enano.jpg'},
{s:'repentinas',sub:'cartas',t:'Consultorio',d:'Ilustración para ¡Dibúja-me esta!, Global Game Jam 2024',i:'img/jam_consultorio.jpg'},
{s:'repentinas',sub:'cartas',t:'Alien',d:'Ilustración para ¡Dibúja-me esta!, Global Game Jam 2024',i:'img/jam_alien.jpg'},
{s:'repentinas',sub:'cartas',t:'Avión',d:'Ilustración para ¡Dibúja-me esta!, Global Game Jam 2024',i:'img/jam_avion.jpg'},
{s:'repentinas',sub:'cartas',t:'Acapulco',d:'Ilustración para ¡Dibúja-me esta!, Global Game Jam 2024',i:'img/jam_acapulco.jpg'},
{s:'repentinas',sub:'cartas',t:'Veracruz',d:'Ilustración para ¡Dibúja-me esta!, Global Game Jam 2024',i:'img/jam_veracruz.jpg'},
{s:'repentinas',sub:'cartas',t:'Martillo',d:'Ilustración para ¡Dibúja-me esta!, Global Game Jam 2024',i:'img/jam_martillo.jpg'},
{s:'repentinas',sub:'cartas',t:'Arma',d:'Ilustración para ¡Dibúja-me esta!, Global Game Jam 2024',i:'img/jam_arma.jpg'},
{s:'repentinas',sub:'cartas',t:'Pastel',d:'Ilustración para ¡Dibúja-me esta!, Global Game Jam 2024',i:'img/jam_pastel.jpg'},
{s:'repentinas',sub:'cartas',t:'Limpieza',d:'Ilustración para ¡Dibúja-me esta!, Global Game Jam 2024',i:'img/jam_limpieza.jpg'},
{s:'repentinas',sub:'cartas',t:'Baño',d:'Ilustración para ¡Dibúja-me esta!, Global Game Jam 2024',i:'img/jam_bano.jpg'},
{s:'repentinas',sub:'cartas',t:'Destapacaños',d:'Ilustración para ¡Dibúja-me esta!, Global Game Jam 2024',i:'img/jam_destapacano.jpg'},
];

/* ============================================================
   CREDITOS LARGOS: salen en el cajon. l = [rol, nombres]; m = modelos de terceros [titulo, autor, enlace]
   ============================================================ */
window.CREDITOS={
 "varado": {
  "t": "Varado",
  "n": "Videojuego",
  "l": [
   ["Programación", "Fernando del Río, con Claude"],
   ["Assets 3D: personajes y escenarios", "Fernando del Río"],
   ["Animación", "Víctor Cahuantzi y Fernando del Río"],
   ["Diseño de juego", "Fernando del Río y Rodrigo Ramos"],
   ["Dirección, arte y producción", "Fernando del Río, Rodrigo Ramos y Víctor Cahuantzi"],
   ["Diseño de niveles", "Víctor Cahuantzi y Rodrigo Ramos"],
   ["Historia y guion", "Rodrigo Ramos"],
   ["Interfaz, efectos de sonido y marketing", "Víctor Cahuantzi"],
   ["Música", "Ricardo Camarillo"],
   ["Voces", "Fernando del Río (narrador), Valentina Porras, Daniel Medellín y Víctor Cahuantzi"]
  ],
  "m": {
   "t": "Modelos de la comunidad",
   "p": "Sketchfab, licencia <a href=\"https://creativecommons.org/licenses/by/4.0/deed.es\">CC BY 4.0</a>, con escala, materiales y geometría adaptados al estilo del juego. Low poly dog y Cartoon low poly wooden crate son de BlenderKit. También hay piezas de <a href=\"https://kenney.nl\">Kenney</a> (CC0).",
   "l": [
    ["Low Poly Kitchen", "EdwiixGG", "https://sketchfab.com/3d-models/low-poly-kitchen-48cd3fab906a4665b5c8a7ba5ce6df9b"],
    ["Avali cabinet", "TeaX3", "https://sketchfab.com/3d-models/avali-cabinet-8f9ac4839c4f4ae28eb06224db69e936"],
    ["Low Poly Control Console", "Anaïs3Dcraft", "https://sketchfab.com/3d-models/low-poly-control-console-40caf9969e8244d49803666eaef9fc0c"],
    ["PS1 style low poly asteroids", "albert_buscio", "https://sketchfab.com/3d-models/ps1-style-low-poly-asteroids-994740be63754d76ad4988f05f9cd6f1"],
    ["Super low poly stage speaker", "photon (that one larry)", "https://sketchfab.com/3d-models/super-low-poly-stage-speaker-b55c77bdb98646cb8b5ea80bc8d88681"],
    ["Nightclub", "MozillaHubs", "https://sketchfab.com/3d-models/nightclub-a6f7bef664274cb498963177c48e7e96"],
    ["SKVOT Lesson / Low-Poly Futuristic Building", "jsandorblendercourse", "https://sketchfab.com/3d-models/skvot-lesson-low-poly-futuristic-building-38440b9950304dfd99f92d5eb4f04d8c"],
    ["Low poly bar table and booths set", "anDDDres", "https://sketchfab.com/3d-models/low-poly-bar-table-and-booths-set-c2509f5213f84197ae00ab058877e5fc"],
    ["Beer_Bar", "Viktor_", "https://sketchfab.com/3d-models/beer-bar-e4d0a82b0d6e47e09697276f3e62a246"],
    ["Low-Poly Barstool", "TepidGames", "https://sketchfab.com/3d-models/low-poly-barstool-a86e0fdcb5ea4ddabbea879df4e3bbf6"],
    ["Forest Mine || Simple low poly pack", "Ragamaffin", "https://sketchfab.com/3d-models/forest-mine-simple-low-poly-pack-e2b9f0bd3ba945d798f1877270604994"],
    ["Stylized Crystal", "LowlyPoly", "https://sketchfab.com/3d-models/stylized-crystal-0a0c75dab0844e7fa5b299d4af858bec"],
    ["Burger Fast Food - Galactic Delivery", "Vanessa Celine", "https://sketchfab.com/3d-models/burger-fast-food-galactic-delivery-621437291f7f40e6b565281b5439f577"],
    ["copper gold and diamond ingots", "UniqueUsername123", "https://sketchfab.com/3d-models/copper-gold-and-diamond-ingots-74d6912c5027416bade098da177ae982"],
    ["Shield Generator", "anthwolf", "https://sketchfab.com/3d-models/shield-generator-69bde44d6abe41f58240687a5f25a441"],
    ["Low Poly Canned Soups", "Wardster", "https://sketchfab.com/3d-models/low-poly-canned-soups-e092a0d1109449ccbb7290d81a3dc210"],
    ["Canned Food Pack (+Opened) – Low Poly Game Asset", "My Name Is This", "https://sketchfab.com/3d-models/canned-food-pack-opened-low-poly-game-asset-5a79aaab043b43d184e27c5d32372f1c"],
    ["Low-poly chocolate bar", "biocherryblossommtf", "https://sketchfab.com/3d-models/low-poly-chocolate-bar-d19ec5c3f9f2420a8f634ad018bd6b42"],
    ["Energydrink - PSX", "ZwiebelGames", "https://sketchfab.com/3d-models/energydrink-psx-c172f9ba8e5d4d788e568b821dc4f588"],
    ["Low Poly Cat", "volkanongun", "https://sketchfab.com/3d-models/low-poly-cat-1e7143dfafd04ff4891efcb06949a0b4"],
    ["Ice Pickaxe (FREE DOWNLOAD)", "NZFawkes", "https://sketchfab.com/3d-models/ice-pickaxe-free-download-bfdf534561004ca8a35974d1772ca93f"],
    ["NeoOrbit Smart Bed", "IGH7021.", "https://sketchfab.com/3d-models/neoorbit-smart-bed-2d683cf2dc5d4414af4884aa420b9d87"],
    ["Low poly dog", "Fasolka 3D", "https://www.blenderkit.com/asset-gallery-detail/637b7ffb-582d-4369-b76b-a42549804d5d/"],
    ["Cartoon low poly wooden crate", "Aiden zhou", "https://www.blenderkit.com/asset-gallery-detail/46f84490-a8c7-422b-a800-15bc669c7d2f/"],
    ["Low Poly Solar Panel", "Jason_Phillips", "https://sketchfab.com/3d-models/024f1279b2434e779706c85d4e39dbdb"],
    ["Spa chair Low poly", "sarmadsid", "https://sketchfab.com/3d-models/a9bc924509014faa8e9ca13a122eb5eb"],
    ["sci_fi_bed", "AlexVitaen", "https://sketchfab.com/3d-models/f6d34efece074a9984b541b57e00c029"],
    ["Lowpoly Avali Drawers", "BloodTea", "https://sketchfab.com/3d-models/aea4a86ed9ae4dc9acf657081cbca421"],
    ["Medieval Stall", "andrea.chierchia", "https://sketchfab.com/3d-models/73ddb36968284216b0fa435b649702bb"],
    ["Low poly animated Robot", "Solzo", "https://sketchfab.com/3d-models/6d7db10979134cc0804eab084fc9225b"]
   ]
  }
 },
 "diablo": {
  "t": "El Diablo está en los detalles",
  "n": "Cortometraje, IBERO TV",
  "l": [
   ["Dirección y guion", "Fernando del Río"],
   ["Animación y VFX", "Fernando del Río"],
   ["Composición sonora", "Fernando del Río"],
   ["Edición", "Fernando del Río y Edgar David Pérez Rodríguez"],
   ["Diablito", "Fernando del Río y Valeria Lorena Vargas Espinosa"],
   ["Actuación principal", "Valeria Lorena Vargas Espinosa"],
   ["Lata Ansiosa", "Edgar David Pérez Rodríguez y Valeria Lorena Vargas Espinosa"],
   ["Cámara", "Emiliano Hernández Flores y Víctor Hugo Cahuantzi González"],
   ["Tramoya", "Leonardo Gilberto Salvador Reyes y Luis Felipe Vega Cruz"],
   ["Supervisión técnica", "Edgar David Pérez Rodríguez y Byron Eduardo Lechuga Arriaga"],
   ["Música", "Ricardo Camarillo Ahuantzin"],
   ["Producción", "IBERO TV"]
  ]
 },
 "papa": {
  "t": "Papá, no soy de plastilina",
  "n": "Corto en stop motion",
  "l": [
   ["Dirección", "Fernando del Río Camacho"],
   ["Producción", "Elisa Alonso Segura"],
   ["Dirección de arte", "Ricardo Ramírez Rojas"],
   ["Animación", "Fernando del Río Camacho, Elisa Alonso Segura y Ricardo Ramírez Rojas"],
   ["Edición", "Fernando del Río Camacho"]
  ]
 },
 "mente": {
  "t": "Mi mente en el camino",
  "n": "Corto 3D, otoño de 2025",
  "l": [
   ["Dirección", "Fernando del Río y Víctor Cahuantzi"],
   ["Concept art, diseño y modelado de personajes", "Fernando del Río"],
   ["Música original", "Ricardo Camarillo y Tenma"],
   ["Producción", "Bovem Trahit y Unshaken Productions"]
  ]
 },
 "racoon": {
  "t": "Racoonaisance",
  "n": "Videojuego",
  "l": [
   ["Juego realizado por", "Fernando del Río Camacho, Ximena Hernández Santana, Diego Huerta Hernández, Emiliano Hernández Flores y Víctor Hugo Cahuantzi González"],
   ["Música de niveles", "Erza (Ricardo Camarillo Ahuantzin)"],
   ["Música del museo", "Banda sonora de la saga Persona. En este video va sin sonido"]
  ]
 },
 "jam24h": {
  "t": "24 Hours Animation Contest",
  "n": "Corto en 24 horas, Los Batiburilloz",
  "l": [
   ["Producción y dirección", "Fernando del Río Camacho, Emiliano Hernández Flores, Gael García Duran, Mateo López Cuspiner y Víctor Hugo Cahuantzi González"]
  ]
 }
};
