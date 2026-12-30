/* ============================================================
   PIEZAS DEL PORTAFOLIO
   Para agregar algo nuevo:
   1. Sube el archivo a la carpeta img (imagenes) o clip (videos cortos).
   2. Copia una linea de abajo, cambia los datos y listo:
      la pieza aparece sola en su seccion, en el contador y en el visor.

   s    seccion: modelado | animacion3d | animacion2d | ilustracion | plasticas | videojuegos
        personajes | repentinas
   sub  subseccion: props o escenarios (en modelado) | dibujo o motion (en animacion2d)
        gaten o tiktok (en personajes) | cartas (en repentinas)
        va-personajes, va-locaciones o va-escenas (en videojuegos)
   t    titulo
   d    descripcion o creditos
   i    imagen, ruta completa:  'img/archivo.jpg'
   v    video en bucle, sin extension:  'clip/tyler'  (usa clip/tyler.mp4 y clip/tyler.jpg de portada)
   g    varias vistas para girar:  ['img/a.jpg','img/b.jpg']
   c    video completo con sonido y controles, se abre en el visor:  'video/mateo.mp4'
   dur  duracion que se ve en la tarjeta:  '5:51'
   e    creditos del equipo, salen debajo de la descripcion
   f    fila aparte dentro de la misma subseccion (opcional)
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
{s:'modelado',sub:'props',t:'Casita de nieve',d:'Modelado y render',i:'img/casita.jpg'},
{s:'modelado',sub:'escenarios',t:'Lola Bunny',d:'Set virtual y animación 3D para DI + TV. Modelo de terceros',v:'clip/lola',r:41},
{s:'modelado',sub:'escenarios',t:'Torneo de Naciones',d:'Set virtual y personaje 3D para DI + TV',v:'clip/torneo',r:46},
{s:'modelado',sub:'escenarios',t:'Huevo Cartoon',d:'Modelado y animación de personajes: los tlacuaches bailarines, para DI + TV',i:'img/huevo.jpg'},
{s:'modelado',sub:'escenarios',t:'Kingdom Hearts',d:'Goofy y Baymax animados para un set de DI + TV',i:'img/goofy.jpg'},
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
{s:'personajes',sub:'tiktok',f:'estilo',t:'Al estilo Disney Infinity',d:'Ejercicio de estilo con el mismo personaje',i:'img/tk_infinity.jpg'},
{s:'personajes',sub:'tiktok',f:'estilo',t:'Al estilo Gravity Falls',d:'Ejercicio de estilo con el mismo personaje',i:'img/tk_falls.jpg'},
{s:'personajes',sub:'tiktok',f:'estilo',t:'Al estilo Hora de Aventura',d:'Ejercicio de estilo con el mismo personaje',i:'img/tk_aventura.jpg'},

/* ---------- ANIMACION 3D ---------- (la primera sale en grande) */
{s:'animacion3d',t:'Tyler',d:'Personaje, animación 3D y post. Los assets de la calle son descargados',v:'clip/tyler',r:37},
{s:'animacion3d',t:'Mi mente en el camino',d:'Tráiler del corto 100% en 3D. Codirección, concept art, diseño y modelado de personajes',e:'Víctor Cahuantzi (codirección). Música original: Ricardo Camarillo y Tenma',v:'clip/mente',c:'video/mente.mp4',dur:'0:32'},
{s:'animacion3d',t:'Sí o no',d:'Ejercicio de actuación y animación de personaje',v:'clip/sino',c:'video/sino.mp4',dur:'0:14'},
{s:'animacion3d',t:'Coyote y Correcaminos',d:'Animación y animatic. Modelos de terceros',v:'clip/coyote',r:48},
{s:'animacion3d',t:'El Diablo está en los detalles',d:'Dirección, guion, animación, VFX y edición. Cortometraje de IBERO TV que mezcla 3D y acción real',e:'Valeria Vargas, Edgar David Pérez, Emiliano Hernández, Víctor Hugo Cahuantzi, Leonardo Salvador, Luis Felipe Vega, Byron Lechuga y Ricardo Camarillo (música)',c:'video/diablo.mp4',dur:'3:53',v:'clip/diablo',r:9},
{s:'animacion3d',t:'Superman',d:'Animación y animatic. Modelo de terceros',v:'clip/superman'},
{s:'animacion3d',t:'Coyote y la espada',d:'Animación y animatic. Modelo de terceros',v:'clip/espada'},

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
{s:'videojuegos',t:'Varado',d:'Videojuego de aventura espacial en 3D para practicar el ahorro. Programación con Claude y assets 3D',e:'Rodrigo Ramos, Víctor Cahuantzi, Ricardo Camarillo (música), Valentina Porras y Daniel Medellín (voces)',i:'img/v0.jpg',propio:1},
{s:'videojuegos',t:'Racoonaisance',d:'Un mapache restaurador entra a los cuadros de un museo y pelea contra cada obra. Las partes del museo van sin sonido',e:'Ximena Hernández Santana, Diego Huerta Hernández, Emiliano Hernández Flores y Víctor Hugo Cahuantzi González. Música de niveles: Erza (Ricardo Camarillo Ahuantzin)',v:'clip/racoon',c:'video/racoonaisance.mp4',dur:'4:52'},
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
{s:'videojuegos',sub:'va-locaciones',t:'Interior de la nave',d:'Escenario 3D de Varado',i:'img/va_interior_nave.jpg'},
{s:'videojuegos',sub:'va-locaciones',t:'Restaurante',d:'Escenario 3D de Varado',i:'img/va_comida_interior.jpg'},
{s:'videojuegos',sub:'va-locaciones',t:'Domos',d:'Escenario 3D de Varado',i:'img/va_domos_base.jpg'},
{s:'videojuegos',sub:'va-locaciones',t:'Domos por dentro',d:'Escenario 3D de Varado',i:'img/va_domos_interior.jpg'},
{s:'videojuegos',sub:'va-locaciones',t:'Taller de herramientas',d:'Escenario 3D de Varado',i:'img/va_herramientas_base.jpg'},
{s:'videojuegos',sub:'va-locaciones',t:'Taller por dentro',d:'Escenario 3D de Varado',i:'img/va_herramientas_interior.jpg'},
{s:'videojuegos',sub:'va-locaciones',t:'Banco',d:'Escenario 3D de Varado',i:'img/va_banco_base.jpg'},
{s:'videojuegos',sub:'va-locaciones',t:'Banco por dentro',d:'Escenario 3D de Varado',i:'img/va_banco_interior.jpg'},
{s:'videojuegos',sub:'va-locaciones',t:'Carpa sospechosa',d:'Escenario 3D de Varado',i:'img/va_sospechoso_base.jpg'},
{s:'videojuegos',sub:'va-locaciones',t:'Carpa por dentro',d:'Escenario 3D de Varado',i:'img/va_sospechoso_interior.jpg'},
{s:'videojuegos',sub:'va-locaciones',t:'Spa',d:'Escenario 3D de Varado',i:'img/va_spa_base.jpg'},
{s:'videojuegos',sub:'va-locaciones',t:'Spa por dentro',d:'Escenario 3D de Varado',i:'img/va_spa_interior.jpg'},
{s:'videojuegos',sub:'va-escenas',t:'Aterrizaje',d:'Cinemática de entrada',v:'clip/va_intro'},
{s:'videojuegos',sub:'va-escenas',t:'Recorrido de día',d:'Caminata por el planeta',v:'clip/va_dia'},
{s:'videojuegos',sub:'va-escenas',t:'Asalto nocturno',d:'La rata pirata llega a la nave',v:'clip/va_asalto'},
{s:'videojuegos',sub:'va-escenas',t:'Astronauta, color y malla',d:'El mismo giro con sombreado y con geometría',v:'clip/va_malla'},

/* ---------- REPENTINAS ---------- */
{s:'repentinas',t:'24 Hours Animation Contest',d:'Corto animado en 24 horas con Los Batiburilloz',e:'Emiliano Hernández Flores, Gael García Duran, Mateo López Cuspiner y Víctor Hugo Cahuantzi González',v:'clip/jam24h',c:'video/jam24h.mp4',dur:'0:30'},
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
