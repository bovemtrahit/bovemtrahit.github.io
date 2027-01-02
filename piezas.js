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
   i    imagen, ruta completa:  'img/archivo.jpg'
   d    texto corto de la tarjeta;  x  texto completo, sale al abrir la pieza (si falta, se usa d)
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
   an   1 para que la tarjeta salga ancha, para imagenes horizontales
   pos  que parte de la imagen se ve en la tarjeta:  '50% 17%'  (opcional)
   f    fila aparte dentro de la misma subseccion (opcional)
   r    segundo del demo reel donde sale (opcional)
   ============================================================ */
window.PIEZAS=[
/* ---------- MODELADO 3D ---------- */
{s:'modelado',sub:'propios',gr:1,fo:'#373737',t:'Ratón',w:['Blender'],d:'Del corto Mi mente en el camino',x:'Personaje del corto Mi mente en el camino. Lo hice completo: concept art, modelado, textura pintada, rig y animación.',a:'m3/raton',m:[['Render',0],['Malla',1],['Poses',[['m3/raton_q1.jpg','Corriendo'],['m3/raton_q2.jpg','De cabeza']]],['Elenco','m3/mente_elenco.jpg']]},
{s:'modelado',sub:'propios',t:'Rata vieja',w:['Blender'],d:'Del corto Mi mente en el camino',x:'Del corto Mi mente en el camino. La diseñé, la modelé, le pinté la textura, le hice el rig y la animé.',a:'m3/rata',m:[['Render',0],['Malla',1],['Elenco','m3/mente_elenco.jpg']]},
{s:'modelado',sub:'propios',t:'Cuervo',w:['Blender'],d:'Del corto Mi mente en el camino',x:'Del corto Mi mente en el camino. Lo diseñé, lo modelé, le pinté la textura, le hice el rig y lo animé.',a:'m3/cuervo',m:[['Render',0],['Malla',1],['Elenco','m3/mente_elenco.jpg']]},
{s:'modelado',sub:'propios',t:'Ratón búho',w:['Blender'],d:'Del corto Mi mente en el camino, con ojos en las alas',x:'También sale en Mi mente en el camino. Sus alas llevan pintados unos ojos.',a:'m3/buho',m:[['Render',0],['Malla',1],['Elenco','m3/mente_elenco.jpg']]},
{s:'modelado',sub:'propios',t:'Bovem',w:['Blender'],d:'La mascota de mi marca',x:'Es la mascota de mi marca, Bovem Trahit. Lo modelé, le puse pelo y lo animé.',a:'m3/bovem',m:[['Animación','m3/bovem_an.mp4'],['Malla',0],['Render','img/bovem.jpg']],r:52},
{s:'modelado',sub:'propios',t:'Bootlem en 3D',w:['Blender'],d:'El modelo del que salió el art toy',x:'De aquí salió el art toy. Lo modelé para ver cómo iba a quedar y para imprimirlo en 3D. Se gira al arrastrarlo.',g:['img/boot0.jpg','img/boot1.jpg','img/boot2.jpg','img/boot3.jpg'],r:80.6},
{s:'modelado',sub:'propios',t:'Lata Ansiosa',w:['Blender'],d:'Sale en El Diablo está en los detalles',x:'Sale en el corto El Diablo está en los detalles. Parece un títere, pero es un modelo 3D dentro de una escena con actores.',a:'m3/lata',m:[['Render',0],['Malla',1],['Clay',2]]},
{s:'modelado',sub:'propios',t:'Saturno',w:['Blender','Clip Studio Paint'],d:'Jefe del videojuego Racoonaisance',x:'Jefe de Racoonaisance, sacado de la pintura de Goya. Lo modelé, lo texturicé, le hice el rig y todas sus animaciones, y pinté el fondo y los objetos de su nivel.',a:'m3/saturno',m:[['Animación','m3/saturno_an.mp4'],['Malla',0],['Vistas',[['m3/saturno_p01.jpg','Modelo completo'],['m3/saturno_p02.jpg','En su escenario']]]]},
{s:'modelado',sub:'propios',t:'Autorretrato',w:['Blender'],d:'Mis rasgos, exagerados',x:'Una caricatura mía. Exageré mis rasgos y practiqué piel y ojos. En Proceso se ve cómo cambió desde la cabeza base.',a:'m3/yo',m:[['Render',0],['Malla',1],['Proceso',[['m3/yo_p01.jpg','Cabeza base'],['m3/yo_p02.jpg','Gesto y prueba de color'],['m3/yo_p03.jpg','Ojos, lentes y piel'],['m3/yo_p04.jpg','Render final']]]]},
{s:'modelado',sub:'propios',gr:1,fo:'#3e3e3e',t:'Diablito',w:['Blender'],d:'Sale en El Diablo está en los detalles. Parece títere, pero es 3D',x:'El Diablito del corto El Diablo está en los detalles. Parece un títere de fieltro, pero es un modelo 3D dentro de una escena con actores.',a:'m3/diablito',m:[['Render',0],['Malla',1],['Clay',2]]},
{s:'modelado',sub:'propios',gr:1,fo:'#b9b9b9',t:'JengToy',w:['Blender'],d:'El primer art toy que diseñé',x:'El primer art toy que diseñé, para la clase de Polímeros y compuestos en la IBERO Puebla. Sale del jenglot, una momia chiquita del folclor de Indonesia. La idea: un juguete de los 80 relleno de huesos y órganos. No se fabricó, se quedó en 3D.',m:[['Vistas',[['m3/jengtoy_v1.jpg','Frente'],['m3/jengtoy_v2.jpg','Perfil'],['m3/jengtoy_v3.jpg','Atrás'],['m3/jengtoy_v4.jpg','Otro perfil']]],['Pose',[['m3/jengtoy_q1.jpg','Frente'],['m3/jengtoy_q2.jpg','Perfil'],['m3/jengtoy_q3.jpg','Atrás'],['m3/jengtoy_q4.jpg','Otro perfil']]],['Bocetos',[['m3/jengtoy_b1.jpg','Ideas para poses'],['m3/jengtoy_b2.jpg','Hoja de giro']]]]},
{s:'modelado',sub:'propios',gr:1,fo:'#3c3c3c',t:'Beat ’em up',w:['Blender','Clip Studio Paint'],d:'Conceptos de personajes para un videojuego',x:'Conceptos de personajes para un videojuego de peleas callejeras, un beat ’em up: un campesino, un luchador, un perro y un charro.',m:[['Render','m3/beatemup.jpg']]},
{s:'modelado',sub:'propios',t:'Cráneo con vela',w:['Blender','Clip Studio Paint'],d:'Asset para videojuego, con textura pintada a mano',x:'Lo esculpí en digital y le pinté la textura a mano. Lo hice como asset para un videojuego.',a:'m3/craneo',m:[['Render','m3/craneo_p01.jpg'],['Malla',0],['Vistas',[['m3/craneo_p02.jpg','Frente'],['m3/craneo_p03.jpg','Tres cuartos'],['m3/craneo_p04.jpg','Lado'],['m3/craneo_p05.jpg','Arriba']]]]},
{s:'modelado',sub:'propios',t:'Mono mago',w:['Blender'],d:'Hecho por gusto, con rig',x:'Un mago con báculo de plátano. Lo hice por gusto: modelado, rig y un sombreado que lo hace ver de cómic. Es del mismo proyecto que Caballero y Skelly.',a:'m3/mono',m:[['Giro',0],['Grupo','m3/trio.jpg']]},
{s:'modelado',sub:'propios',t:'Caballero',w:['Blender'],d:'Hecho por gusto, con rig',x:'Un caballero con capa y armadura. Lo hice por gusto: modelado, rig y sombreado de cómic. Es del mismo proyecto que Mono mago y Skelly.',a:'m3/caballero',m:[['Giro',0],['Grupo','m3/trio.jpg']]},
{s:'modelado',sub:'propios',t:'Skelly',w:['Blender'],d:'Hecho por gusto, con rig',x:'Un esqueleto con camisa y fajín. Lo hice por gusto: modelado, rig y sombreado de cómic. Es del mismo proyecto que Caballero y Mono mago.',a:'m3/skelly',m:[['Giro',0],['Grupo','m3/trio.jpg']]},
/* fan art */
{s:'modelado',sub:'fanart',gr:1,fo:'#695c53',t:'Link',w:['Blender','Clip Studio Paint'],d:'Un busto 3D que parece ilustración',x:'Esculpí la cabeza desde cero y le pinté la textura a mano, porque quería que un modelo 3D se viera como ilustración. En Proceso están los 12 pasos.',a:'m3/link',m:[['Render',0],['Malla',1],['UV','m3/link_uv.jpg'],['Proceso',[['m3/link_p01.jpg','Cabeza base'],['m3/link_p02.jpg','Orejas y color'],['m3/link_p03.jpg','Pintura de la piel'],['m3/link_p04.jpg','Líneas y sombras'],['m3/link_p05.jpg','Ojos'],['m3/link_p06.jpg','Boceto del cabello'],['m3/link_p07.jpg','Primer cabello'],['m3/link_p08.jpg','Mechones'],['m3/link_p09.jpg','Coleta'],['m3/link_p10.jpg','Aretes y contorno'],['m3/link_p11.jpg','Cabello con textura'],['m3/link_p12.jpg','Render final']]]],r:52},
{s:'modelado',sub:'fanart',t:'Darth Maul',w:['Blender','Clip Studio Paint'],d:'Esculpido desde cero y pintado a mano',x:'Esculpí la cabeza desde cero y le pinté la textura a mano, con la misma idea que Link: que el 3D se viera como ilustración.',a:'m3/maul',m:[['Render',0],['Malla',1],['UV','m3/maul_uv.jpg'],['Proceso',[['m3/maul_p01.jpg','Escultura'],['m3/maul_p02.jpg','Textura pintada'],['m3/maul_p03.jpg','Contorno'],['m3/maul_p04.jpg','Ojos y render final']]]]},
{s:'modelado',sub:'fanart',t:'Tyler',w:['Blender','Clip Studio Paint'],d:'Un disco de Tyler, the Creator, en busto',x:'Quise representar los discos de Tyler, the Creator en un busto. Practiqué el parecido con una persona real, el pelo, la trama y la luz de color.',a:'m3/tyler',m:[['Render',0],['Malla',1],['Proceso',[['m3/tyler_p01.jpg','Cabeza base'],['m3/tyler_p02.jpg','Bigote'],['m3/tyler_p03.jpg','Máscara y peinado'],['m3/tyler_p04.jpg','Pelo y luces'],['m3/tyler_p05.jpg','Prueba de color'],['m3/tyler_p06.jpg','Trama'],['m3/tyler_p07.jpg','Render final']]]],r:52},
{s:'modelado',sub:'fanart',t:'Jinx',w:['Blender','Clip Studio Paint','ArmorPaint'],d:'Busto esculpido desde cero, con cabello',x:'Esculpí el busto desde cero, le pinté la textura a mano y le hice el cabello.',a:'m3/jinx',m:[['Render',0],['Vistas',[['m3/jinx_p01.jpg','Frente'],['m3/jinx_p02.jpg','Rostro'],['m3/jinx_p03.jpg','Detalle'],['m3/jinx_p04.jpg','Espalda'],['m3/jinx_p05.jpg','Trenzas'],['m3/jinx_p06.jpg','Tres cuartos']]]]},
{s:'modelado',sub:'fanart',t:'Tyler con gorra',w:['Blender','Clip Studio Paint'],d:'Otro disco, con gorra, lentes y luz de color',x:'El segundo busto de Tyler, the Creator, para otro de sus discos. Aquí le metí gorra, lentes y luz de dos colores.',a:'m3/glass',m:[['Render',0],['Malla',1],['Final','m3/glass_f.jpg']]},
{s:'modelado',sub:'fanart',t:'Superman',w:['Blender'],d:'Busto modelado desde cero, con trama de cómic',x:'Lo hice por gusto. Modelé el busto desde cero y le armé un sombreado con trama para que pareciera cómic impreso.',a:'m3/superman',m:[['Render',0],['Malla',1],['Vistas',[['m3/superman_p01.jpg','Frente'],['m3/superman_p02.jpg','Tres cuartos']]]]},
{s:'modelado',sub:'fanart',t:'Hellboy',w:['Blender'],d:'Modelado, rig y ciclo de caminado',x:'Lo modelé completo, le hice el rig y lo puse a caminar, con un sombreado de cómic en rojo y negro.',a:'m3/hellboy',m:[['Animación','m3/hellboy_an.mp4'],['Malla',0],['Render','m3/hellboy_p01.jpg']]},
{s:'modelado',sub:'fanart',t:'Stitch',w:['Blender'],d:'Modelado completo, con pelo',x:'Lo modelé completo y le hice el pelo.',a:'m3/stitch',m:[['Render',0],['Vistas',[['m3/stitch_p01.jpg','Frente'],['m3/stitch_p02.jpg','Tres cuartos'],['m3/stitch_p03.jpg','Espalda'],['m3/stitch_p04.jpg','Arriba'],['m3/stitch_p05.jpg','Detalle'],['m3/stitch_p06.jpg','Atrás']]]]},
{s:'modelado',sub:'fanart',t:'MJ',w:['Blender','Clip Studio Paint'],d:'Busto 3D con trama de cómic y pelo',x:'Todo es 3D. Esculpí la cabeza desde cero y le hice la textura, la trama y el pelo. Es de un proyecto que se quedó enlatado. En Dibujo está la versión ilustrada, en 2D.',m:[['Render','img/mj.jpg'],['Dibujo','img/retrato.jpg'],['Proceso',[['m3/mj_p1.jpg','Cabeza, textura y trama'],['img/mj.jpg','Con el pelo']]]]},
/* props */
{s:'modelado',sub:'props',t:'Cuphead',w:['Blender','Clip Studio Paint'],d:'De cuando empezaba en 3D',x:'La taza de Cuphead, con y sin humo. La hice para la universidad, cuando empezaba en Blender.',g:['img/taza.jpg','m3/tazah.jpg']},
{s:'modelado',sub:'props',t:'Chipote',w:['Blender'],d:'De cuando empezaba en 3D',x:'El Chipote Chillón. Lo hice para la universidad, cuando empezaba en Blender.',g:['img/chipote.jpg','m3/chipote2.jpg']},
{s:'modelado',sub:'props',t:'Espada demonio',w:['Blender'],d:'De cuando empezaba en 3D',x:'La modelé cuando empezaba en Blender, pensada como asset para videojuego.',g:['img/espada1.jpg','m3/espada1b.jpg']},
{s:'modelado',sub:'props',t:'Espada dorada',w:['Blender'],d:'De cuando empezaba en 3D',x:'La modelé cuando empezaba en Blender, pensada como asset para videojuego.',g:['img/espada2.jpg','m3/espada2b.jpg']},
{s:'modelado',sub:'props',t:'Casita de nieve',w:['Maya'],d:'Hecha en un curso',x:'Mi primer modelo en Maya, hecho en un curso.',i:'img/casita.jpg'},
/* personajes de Varado */
{s:'modelado',sub:'m-varado',t:'Astronauta',w:['Blender'],d:'Protagonista',x:'Protagonista. El diseño, el modelado low poly, el color y el rig son míos.',a:'m3/v_astronauta',m:[['Render',0],['Malla',1],['Clay',2],['Animación','clip/va_dia.mp4'],['Proceso',[['m3/v_astronauta_p01.jpg','Primer modelo'],['m3/v_astronauta_p02.jpg','Tres cuartos'],['m3/v_astronauta.jpg','Versión del juego']]]]},
{s:'modelado',sub:'m-varado',t:'IO',w:['Blender'],d:'La inteligencia artificial de la nave',x:'La inteligencia artificial de la nave. El diseño, el modelado low poly, el color y el rig son míos.',a:'m3/v_io',m:[['Render',0],['Malla',1],['Clay',2],['Proceso',[['m3/v_io_p01.jpg','Primer modelo'],['m3/v_io.jpg','Versión del juego']]]]},
{s:'modelado',sub:'m-varado',t:'Chef pulpo',w:['Blender'],d:'Cocinero del restaurante',x:'Cocinero del restaurante. El diseño, el modelado low poly, el color y el rig son míos.',a:'m3/v_chef',m:[['Render',0],['Malla',1],['Clay',2]]},
{s:'modelado',sub:'m-varado',t:'Banquero',w:['Blender'],d:'Atiende el banco',x:'Atiende el banco. El diseño, el modelado low poly, el color y el rig son míos.',a:'m3/v_banquero',m:[['Render',0],['Malla',1],['Clay',2]]},
{s:'modelado',sub:'m-varado',t:'Mercader',w:['Blender'],d:'Vende artículos',x:'Vende artículos. El diseño, el modelado low poly, el color y el rig son míos.',a:'m3/v_mercader',m:[['Render',0],['Malla',1],['Clay',2]]},
{s:'modelado',sub:'m-varado',t:'Topo de los domos',w:['Blender'],d:'Vende escudos',x:'Vende escudos. El diseño, el modelado low poly, el color y el rig son míos.',a:'m3/v_domos',m:[['Render',0],['Malla',1],['Clay',2]]},
{s:'modelado',sub:'m-varado',t:'Topo minero',w:['Blender'],d:'Vende herramientas',x:'Vende herramientas. El diseño, el modelado low poly, el color y el rig son míos.',a:'m3/v_minero',m:[['Render',0],['Malla',1],['Clay',2]]},
{s:'modelado',sub:'m-varado',t:'Mercader sospechoso',w:['Blender'],d:'Tratos dudosos en su carpa',x:'Tratos dudosos en su carpa. El diseño, el modelado low poly, el color y el rig son míos.',a:'m3/v_mercader_sospechoso',m:[['Render',0],['Malla',1],['Clay',2]]},
{s:'modelado',sub:'m-varado',t:'Rata pirata',w:['Blender'],d:'Asalta la nave de noche',x:'Asalta la nave de noche. El diseño, el modelado low poly, el color y el rig son míos.',a:'m3/v_pirata',m:[['Render',0],['Malla',1],['Clay',2],['Animación','clip/va_asalto.mp4']]},
{s:'modelado',sub:'m-varado',t:'Astronauta del spa',w:['Blender'],d:'Recepción del spa',x:'Recepción del spa. El diseño, el modelado low poly, el color y el rig son míos.',a:'m3/v_astronauta_spa',m:[['Render',0],['Malla',1],['Clay',2]]},
/* escenarios */
{s:'modelado',sub:'escenarios',t:'Lola Bunny',w:['Blender','Unreal Engine','Qimera'],d:'Hice el set completo y animé a Lola. Su modelo es de terceros',x:'Una cancha de basquetbol para hablar de Lola Bunny. Hice todo el set y animé a Lola para que entrara a escena con los conductores. El modelo del personaje es de terceros.',v:'clip/lola',r:41},
{s:'modelado',sub:'escenarios',t:'Torneo de Naciones',w:['Blender','Unreal Engine','Qimera'],d:'Modelé y animé al personaje',x:'Mi parte fue el personaje: lo modelé y lo animé para que acompañara al conductor.',v:'clip/torneo',r:46},
{s:'modelado',sub:'escenarios',t:'Huevo Cartoon',w:['Blender','Unreal Engine','Qimera'],d:'Modelé a los tlacuaches y animé su baile',x:'Mi parte fueron los tlacuaches: los modelé y animé su baile completo. El resto del set es trabajo del equipo.',v:'clip/set_huevo'},
{s:'modelado',sub:'escenarios',t:'Kingdom Hearts',w:['Blender','Unreal Engine','Qimera'],d:'Animé a Goofy y a Baymax',x:'Mi parte fue la animación de Goofy y de Baymax, que acompañan al conductor. El resto del set es trabajo del equipo.',v:'clip/set_kh'},
{s:'modelado',sub:'escenarios',t:'Summer Kamp',w:['Blender','Unreal Engine','Qimera'],d:'Set completo: la cascada, el puente y la selva',x:'Hice todo el set: la cascada, el puente colgante y la selva que rodea a los conductores.',v:'clip/set_kamp'},
{s:'modelado',sub:'escenarios',t:'Rugrats',w:['Blender','Unreal Engine','Qimera'],d:'Set completo, con los personajes animados',x:'Hice toda la sala y animé a los personajes, que dan vueltas en su carro mientras habla el conductor.',v:'clip/set_rugrats'},
{s:'modelado',sub:'escenarios',t:'Project Zomboid',w:['Blender','Unreal Engine','Qimera'],d:'Set completo, con los zombis animados',x:'Hice todo el set, un estacionamiento abandonado, y animé a los zombis que andan entre los coches.',v:'clip/set_zomboid'},
{s:'modelado',sub:'escenarios',t:'Medianoche en París',w:['Blender','Unreal Engine','Qimera'],d:'Set completo: París de noche, con coche de época',x:'Hice todo el set para la sección Radiografía: París de noche, la Torre Eiffel al fondo y el coche de época.',v:'clip/set_paris'},
{s:'modelado',sub:'escenarios',t:'South of Midnight',w:['Blender','Unreal Engine','Qimera'],d:'Set completo y pez gigante, modelado y animado',x:'Hice todo el set y el pez gigante: lo modelé y lo animé para que saliera junto al conductor.',v:'clip/set_midnight'},
{s:'modelado',sub:'escenarios',t:'Meccha Chameleon',w:['Blender','Unreal Engine','Qimera'],d:'Set completo: un museo con cuadros famosos',x:'Hice todo el set: un museo con cuadros famosos, de La última cena a La noche estrellada.',v:'clip/set_meccha'},
{s:'modelado',sub:'escenarios',t:'La ladrona de libros',w:['Blender','Unreal Engine','Qimera'],d:'Set completo: la quema de libros',x:'Hice todo el set: la quema de libros, con los muros llenos de palabras y la fogata detrás del conductor.',v:'clip/set_ladrona'},
{s:'modelado',sub:'escenarios',t:'El príncipe de Egipto',w:['Blender','Unreal Engine','Qimera'],d:'Set completo: el río, la arena y las ruinas',x:'Hice todo el set para la sección Radiografía: el río, la arena, las pirámides y las ruinas.',v:'clip/set_egipto'},
{s:'modelado',sub:'escenarios',t:'Halo',w:['Blender','Unreal Engine','Qimera'],d:'Set completo: la playa y el agua',x:'Hice todo el set: la playa, el agua y las estructuras que rodean al conductor.',v:'clip/set_halo'},
{s:'modelado',sub:'escenarios',t:'Botica Saurio',w:['Blender','Unreal Engine','Qimera'],d:'Set completo: una botica antigua',x:'Hice todo el set para la sección Radiografía: una botica antigua con sus estantes, lámparas y piso de mosaico.',v:'clip/set_botica'},
{s:'modelado',sub:'escenarios',t:'Zeitgeist',w:['Blender','Unreal Engine','Qimera'],d:'Set completo: un planetario con un ojo que parpadea',x:'Hice todo el set: un planetario donde el mundo es el iris de un ojo gigante, que gira y parpadea sobre los conductores.',v:'clip/set_zeitgeist'},
{s:'modelado',sub:'escenarios',t:'Doom: The Dark Ages',w:['Blender','Unreal Engine','Qimera'],d:'Hice los árboles y adapté al personaje a la escena',x:'Hice los árboles y adapté al Doom Slayer a la escena. El modelo del personaje es de terceros.',v:'clip/set_doom'},
{s:'modelado',sub:'escenarios',t:'Rayman Legends',w:['Blender','Unreal Engine','Qimera'],d:'Set completo y dragón, modelado y animado',x:'Hice el set, con sus árboles y plantas, y también el dragón: lo modelé y lo animé.',v:'clip/set_rayman'},
{s:'modelado',sub:'escenarios',t:'Coyote vs. Acme',w:['Blender','Unreal Engine','Qimera'],d:'Set completo y animación del Coyote. Su modelo es de terceros',x:'Hice el juzgado completo y animé al Coyote, que mueve su letrero durante el programa. El modelo del personaje es de terceros.',v:'clip/set_coyote'},
{s:'modelado',sub:'escenarios',t:'El ángel exterminador',w:['Blender','Unreal Engine','Qimera'],d:'Modelé y animé a la oveja',x:'Mi parte fue la oveja que está sobre la mesa: la modelé y la animé.',v:'clip/set_oveja'},

/* ---------- DISENO DE PERSONAJES ---------- (la pieza propia de cada uno sale en grande) */
{s:'personajes',sub:'gaten',t:'Gaten, giro completo',w:['Clip Studio Paint'],d:'Ocho vistas. Se gira al arrastrarlo',x:'Hoja de giro animada con ocho vistas, dibujadas a mano. Se gira al arrastrarlo.',g:['img/gag0.jpg','img/gag1.jpg','img/gag2.jpg','img/gag3.jpg','img/gag4.jpg','img/gag5.jpg','img/gag6.jpg','img/gag7.jpg'],propio:1},
{s:'personajes',sub:'gaten',f:'ancha',t:'Poses finales',w:['Clip Studio Paint'],d:'Cinco poses con su silueta',i:'img/ga_poses.jpg'},
{s:'personajes',sub:'gaten',f:'ancha',t:'Hoja de giro',w:['Clip Studio Paint'],d:'Vistas alineadas por proporción',i:'img/ga_giro.jpg'},
{s:'personajes',sub:'gaten',t:'Siluetas de cabeza',w:['Clip Studio Paint'],d:'Exploración de formas',i:'img/ga_cabezas.jpg'},
{s:'personajes',sub:'gaten',t:'Siluetas de cuerpo',w:['Clip Studio Paint'],d:'Pruebas de complexión',i:'img/ga_siluetas.jpg'},
{s:'personajes',sub:'gaten',t:'Bocetos',w:['Clip Studio Paint'],d:'Primeras versiones del personaje',i:'img/ga_bocetos.jpg'},
{s:'personajes',sub:'gaten',t:'Expresiones',w:['Clip Studio Paint'],d:'Cara y actitud',i:'img/ga_expresiones.jpg'},
{s:'personajes',sub:'gaten',t:'Formas básicas',w:['Clip Studio Paint'],d:'Construcción por cabezas',i:'img/ga_formas.jpg'},
{s:'personajes',sub:'gaten',t:'Proporciones',w:['Clip Studio Paint'],d:'Grande, mediano y chico',i:'img/ga_proporciones.jpg'},
{s:'personajes',sub:'gaten',t:'Línea y grises',w:['Clip Studio Paint'],d:'Pruebas de contorno y tono',i:'img/ga_valores.jpg'},
{s:'personajes',sub:'gaten',t:'Poses en boceto',w:['Clip Studio Paint'],d:'Líneas de acción antes del limpio',i:'img/ga_poses1.jpg'},
{s:'personajes',sub:'tiktok',t:'TikTok, versión final',w:['Clip Studio Paint'],d:'La app como depredador',x:'La app como depredador: una mantis mecánica con cara de calavera, algo adictivo y muerto por dentro.',i:'img/tk_final.jpg',propio:1},
{s:'personajes',sub:'tiktok',t:'Siluetas',w:['Clip Studio Paint'],d:'Mantis en distintas poses',i:'img/tk_siluetas.jpg'},
{s:'personajes',sub:'tiktok',t:'Bocetos',w:['Clip Studio Paint'],d:'Variantes del cuerpo',i:'img/tk_bocetos.jpg'},
{s:'personajes',sub:'tiktok',t:'Línea de acción',w:['Clip Studio Paint'],d:'Búsqueda de la pose',i:'img/tk_pose.jpg'},
{s:'personajes',sub:'tiktok',t:'Estructura',w:['Clip Studio Paint'],d:'Armado mecánico',i:'img/tk_estructura.jpg'},
{s:'personajes',sub:'tiktok',f:'estilo',t:'Al estilo Gravity Falls',w:['Clip Studio Paint'],d:'Ejercicio de estilo con el mismo personaje',i:'img/tk_falls.jpg'},
{s:'personajes',sub:'tiktok',f:'estilo',t:'Al estilo Hora de Aventura',w:['Clip Studio Paint'],d:'Ejercicio de estilo con el mismo personaje',i:'img/tk_aventura.jpg'},

/* ---------- ANIMACION 3D ---------- (la primera sale en grande) */
{s:'animacion3d',t:'Tyler',w:['Blender','Photoshop','After Effects','Premiere'],d:'Animación completa, hecha para la universidad',x:'Un trabajo de la universidad, de 3 minutos 23. Hice todo el personaje y su animación. El look de video viejo salió de sumar las luces y materiales en 3D, el compositor de Blender, After Effects y Premiere. Los assets de la calle son descargados.',v:'clip/tyler',c:'video/tyler.mp4',alto:1,dur:'3:23',r:37},
{s:'animacion3d',t:'Mi mente en el camino',w:['Blender','Premiere','Audition'],d:'Tráiler del corto 100% en 3D',x:'Tráiler de un corto hecho por completo en 3D, que dirigí con Víctor Cahuantzi. Diseñé a los personajes, los modelé, los texturicé, les hice el rig y los animé.',cr:'mente',v:'clip/mente',c:'video/mente.mp4',dur:'0:32'},
{s:'animacion3d',t:'Sí o no',w:['Blender'],d:'Actuación con el audio de un meme. Modelo de terceros',x:'Ejercicio de clase para practicar actuación: animé al personaje con el audio de un meme. El modelo es de terceros.',v:'clip/sino',c:'video/sino.mp4',dur:'0:14'},
{s:'animacion3d',t:'Coyote y Correcaminos',w:['Blender'],d:'Animación cartoon y comedia visual. Modelos de terceros',x:'Ejercicio de clase de animación cartoon: exageración, ritmo y comedia visual, desde el animatic y la cámara. Los modelos son de terceros.',v:'clip/coyote',r:48},
{s:'animacion3d',t:'El Diablo está en los detalles',w:['Blender','After Effects','Premiere','Audition'],d:'Cortometraje con personajes 3D en escenas con actores',x:'Cortometraje de IBERO TV. Lo escribí, lo dirigí y lo animé, e hice los VFX. El Diablito y la Lata Ansiosa son modelos 3D dentro de escenas con actores.',cr:'diablo',c:'video/diablo.mp4',dur:'3:53',v:'clip/diablo',r:9},
{s:'animacion3d',t:'Cabeza muscular',w:['Blender'],d:'Encargo: el nervio que se enciende. Modelo de terceros',x:'Un encargo. Animé el nervio que se enciende e hice los materiales y la iluminación. El modelo de la cabeza es de terceros.',v:'clip/bustoc',r:52},
{s:'animacion3d',t:'Coyote y la espada',w:['Blender'],d:'Animación cartoon y comedia visual. Modelo de terceros',x:'Otra escena del mismo ejercicio de clase: exagerar los movimientos y cuidar el ritmo para que el chiste funcione. El modelo es de terceros.',v:'clip/espada'},

/* ---------- ANIMACION 2D ---------- */
{s:'animacion2d',sub:'dibujo',t:'Buffet',w:['Toon Boom Harmony'],d:'Animación de personaje con rig',x:'Ejercicio de la universidad: animación 2D de personaje, hecha con rig.',v:'clip/buffet',r:59},
{s:'animacion2d',sub:'dibujo',t:'El Piso',w:['After Effects'],d:'Un encargo, animado con rig',x:'Un encargo de animación 2D, hecho con rig.',v:'clip/piso',r:57},
{s:'animacion2d',sub:'dibujo',t:'Ratón',w:['Toon Boom Harmony'],d:'Animación cuadro por cuadro',x:'Diseñé al personaje y el fondo, y lo animé cuadro por cuadro.',v:'clip/raton',r:63},
{s:'animacion2d',sub:'dibujo',t:'Cuphead',w:['Photoshop'],d:'Pixel art: personajes, fondos y sprites',x:'Fan art hecho para la universidad. Dibujé en pixel art los personajes, los fondos y todos los sprites de la animación. Son tres escenas de la pelea contra la flor.',v:'clip/cuphead_pelea',r:65},
{s:'animacion2d',sub:'motion',t:'Alianza de Maestros',w:['After Effects','Premiere','Illustrator','Audition'],d:'Motion graphics y edición del video institucional',x:'Video institucional de Alianza de Maestros. Hice todos los motion graphics y la edición completa.',v:'clip/alianza',r:19},
{s:'animacion2d',sub:'motion',t:'Neblux',w:['After Effects','Premiere','Audition','Blender'],d:'De la entrevista al corte final, para IBERO Puebla',x:'Cápsula para IBERO Puebla. Me encargué de la producción, la entrevista, la grabación, la edición y el color. También hice el logo y lo animé.',v:'clip/neblux',r:25},
{s:'animacion2d',sub:'motion',t:'Vox pop',w:['After Effects','Premiere','Audition'],d:'De las entrevistas al motion, para IBERO Puebla',x:'Vox pop para IBERO Puebla. Hice la producción, las entrevistas, la grabación, la edición y los motion graphics.',v:'clip/vox',r:31},

/* ---------- ILUSTRACION 2D ---------- */
{s:'ilustracion',t:'Simio Punk',w:['Clip Studio Paint'],d:'Personaje original',i:'img/simio.jpg',r:71.6},
{s:'ilustracion',t:'Vaca Punk',w:['Clip Studio Paint'],d:'De la misma serie que Simio Punk',x:'Serie de animales punk con Simio Punk, Vaca Punk y Mapache Punk.',i:'img/vaca.jpg'},
{s:'ilustracion',t:'Mapache Punk',w:['Clip Studio Paint'],d:'De la misma serie que Simio Punk',x:'Serie de animales punk con Simio Punk, Vaca Punk y Mapache Punk.',i:'img/mapache.jpg'},
{s:'ilustracion',t:'Blue Demon',w:['Clip Studio Paint'],d:'Lucha libre',i:'img/demon.jpg',r:71.6},
{s:'ilustracion',t:'Gorillaz',w:['Infinite Painter'],d:'Fan art',x:'Fan art de Gorillaz.',i:'img/gorillaz.jpg',pos:'50% 6%'},
{s:'ilustracion',t:'Supergirl',w:['Infinite Painter'],d:'Fan art',x:'Fan art de Supergirl, montada en una bestia que baja la colina.',i:'img/supergirl.jpg',pos:'50% 6%'},
{s:'ilustracion',t:'Autorretrato con calavera',w:['Clip Studio Paint'],d:'La muerte recargada en mi hombro',i:'img/auto_calavera.jpg'},
{s:'ilustracion',t:'Kendrick Lamar',w:['Clip Studio Paint'],d:'Retrato en blanco y negro',x:'Retrato de Kendrick Lamar en blanco y negro, con corona de espinas.',i:'img/kendrick.jpg'},
{s:'ilustracion',t:'Bovem Luchador',w:['Clip Studio Paint'],d:'La mascota de mi marca, en 2D',x:'Bovem, la mascota de mi marca, en ilustración.',i:'img/bovem_luchador.jpg'},
{s:'ilustracion',t:'Santa Luchador',w:['Clip Studio Paint'],d:'Santa Claus en versión lucha libre',i:'img/santaclaus.jpg'},
{s:'ilustracion',t:'Blue Demon gritando',w:['MediBang Paint'],d:'Lucha libre',i:'img/luchador_azul.jpg'},
{s:'ilustracion',t:'Bamorcito en dibujo',w:['Clip Studio Paint'],d:'El personaje de mi art toy',x:'Bamorcito en ilustración. El art toy está en Artes plásticas.',i:'img/bamorcito2d.jpg'},
{s:'ilustracion',t:'Me lleva el corto',w:['Clip Studio Paint'],d:'Cartel por encargo',i:'img/lleva.jpg',pos:'50% 8%'},
{s:'ilustracion',t:'Deadpool y Wolverine luchadores',w:['MediBang Paint'],d:'Los dos en versión lucha libre',i:'img/dead.jpg'},
{s:'ilustracion',t:'Mictlán',w:['Clip Studio Paint'],d:'El viaje de los muertos',i:'img/mictlan.jpg',pos:'50% 8%',r:71.6},
{s:'ilustracion',t:'Autorretrato verde',w:['Clip Studio Paint'],d:'Prueba de color y línea',i:'img/auto2.jpg',r:71.6},
{s:'ilustracion',t:'Año Nuevo 2026',w:['MediBang Paint'],d:'Autorretrato',x:'Autorretrato de Año Nuevo 2026.',i:'img/auto_2026.jpg'},
{s:'ilustracion',t:'Sunset Punk Genesis',w:['Clip Studio Paint','Photoshop'],d:'Portada alterna para el músico Tenma',i:'img/sunset.jpg',pos:'50% 38%'},
{s:'ilustracion',t:'Simi',w:['Clip Studio Paint'],d:'Humor y cultura pop mexicana',i:'img/simi.jpg'},
{s:'ilustracion',t:'Bojack',w:['Clip Studio Paint'],d:'Un personaje que me marcó',i:'img/bojack.jpg'},
{s:'ilustracion',t:'Rango',w:['Clip Studio Paint'],d:'Un personaje que me marcó',x:'Un personaje que me marcó. Con él practiqué línea y color.',i:'img/rango.jpg'},
{s:'ilustracion',t:'El Oso',w:['MediBang Paint'],d:'Retrato y expresión',i:'img/oso.jpg'},
{s:'ilustracion',t:'Luchador Astronauta',w:['MediBang Paint'],d:'Lucha libre en el espacio',i:'img/astro.jpg'},
{s:'ilustracion',t:'MJ en dibujo',w:['MediBang Paint'],d:'También lo hice en 3D',x:'MJ en ilustración, con trama de puntos y línea. La versión 3D está en Modelado 3D, en Fan art.',i:'img/retrato.jpg'},
{s:'ilustracion',t:'Fishman',w:['Clip Studio Paint'],d:'Fan art de The Umbrella Academy',x:'Fan art de The Umbrella Academy.',i:'img/pez.jpg'},
{s:'ilustracion',t:'Banana Cowboy',w:['Clip Studio Paint'],d:'Personaje original',i:'img/banana.jpg'},
{s:'ilustracion',t:'El Santo y Blue Demon',w:['MediBang Paint'],d:'Lucha libre',i:'img/santo.jpg'},
{s:'ilustracion',t:'Brócoli',w:['Clip Studio Paint'],d:'Personaje original',i:'img/brocoli.jpg'},
{s:'ilustracion',t:'Link',w:['Clip Studio Paint'],d:'Un personaje que me marcó',i:'img/linki.jpg'},
{s:'ilustracion',t:'Deadpool',w:['Clip Studio Paint'],d:'Práctica de línea y color',x:'Un personaje que me marcó. Con él practiqué línea y color.',i:'img/deadpool.jpg'},
{s:'ilustracion',t:'Luigi',w:['Clip Studio Paint'],d:'Probando otro estilo',i:'img/luigi.jpg'},
{s:'ilustracion',t:'Mamá Lucha',w:['Clip Studio Paint'],d:'Lo mexicano llevado a la fantasía',i:'img/mama.jpg'},
{s:'ilustracion',t:'Autorretrato con lentes',w:['Clip Studio Paint'],d:'Mis rasgos, exagerados',i:'img/yo4.jpg'},
{s:'ilustracion',t:'Retrato con corona',w:['Clip Studio Paint'],d:'Retrato con aureola dorada',x:'Retrato con corona y aureola dorada.',i:'img/retrato_corona.jpg',pos:'50% 17%'},
{s:'ilustracion',t:'Michigan',w:['Clip Studio Paint'],d:'Práctica de luz y color',i:'img/michigan.jpg'},
{s:'ilustracion',t:'Obi-Wan',w:['Clip Studio Paint'],d:'Práctica de retrato y luz',i:'img/obi.jpg'},
{s:'ilustracion',t:'Jim',w:['Clip Studio Paint'],d:'Práctica de retrato y expresión',i:'img/jim.jpg'},
{s:'ilustracion',t:'Una papota más',w:['Clip Studio Paint'],d:'Fan art con Mordecai y Rigby',i:'img/papota.jpg',an:1},

/* ---------- ARTES PLASTICAS ---------- (Bamorcito y Bootlem tienen su propio bloque) */
{s:'plasticas',t:'Bamorcito',d:'Art toy intervenido a mano. Design Week Puebla 2026',x:'Art toy sobre una figura Barroquito, intervenido a mano con plastilina epóxica, aerosol y acrílico. Se expuso en Design Week Puebla 2026.',i:'img/b5.jpg',r:76.6,propio:1},
{s:'plasticas',t:'Bootlem',w:['Blender'],d:'Art toy original en resina translúcida',x:'Art toy de un personaje original: impresión 3D, trabajo a mano, molde, resina translúcida y pintura.',i:'img/bootlem.webp',r:80.6,propio:1},

/* ---------- VIDEOJUEGOS ---------- (Varado tiene su propio bloque) */
{s:'videojuegos',t:'Varado',w:['Unity','Blender','Claude'],d:'Aventura espacial en 3D que enseña a ahorrar jugando',x:'Mi proyecto de titulación: una aventura espacial en 3D que enseña a ahorrar jugando.',cr:'varado',i:'img/v0.jpg',propio:1},
{s:'videojuegos',t:'Racoonaisance',w:['Unity','Blender','Clip Studio Paint'],d:'Un mapache restaurador entra a los cuadros de un museo y pelea contra cada obra',x:'Un mapache restaurador entra a los cuadros de un museo y pelea contra cada obra. Participé en la idea, los niveles y la programación. En el arte me tocó el nivel de Saturno: el jefe, sus animaciones, el fondo y los objetos. Las partes del museo van sin sonido.',cr:'racoon',v:'clip/racoon',c:'video/racoonaisance.mp4',dur:'4:52'},
{s:'videojuegos',t:'Mateo',w:['Unity','Blender'],d:'Juego serio sobre la perspectiva y la sensibilidad de un hombre no vidente',x:'Un juego serio pensado para mostrar la perspectiva y la sensibilidad de un hombre no vidente. Es una aventura isométrica en blanco y negro donde el mundo solo se ve alrededor de Mateo, que camina con bastón. Hice modelos, animaciones y programación, y participé en la idea y el diseño del juego. Es el gameplay completo.',e:'Víctor Hugo Cahuantzi González y Diego Huerta Hernández',v:'clip/mateo',c:'video/mateo.mp4',dur:'5:51'},
{s:'videojuegos',t:'Refugio de la Guerra',w:['Unity','Blender'],d:'Tienes 10 minutos para juntar comida, agua y medicinas antes de que todo explote',x:'Juego en primera persona: tienes 10 minutos para juntar comida, agua y medicinas antes de que todo explote. Yo hice la programación. Tráiler de Banana Cowboy.',e:'Emiliano Hernández Flores',v:'clip/refugio',c:'video/refugio.mp4',dur:'1:11'},
{s:'videojuegos',t:'Blue',w:['Unity','Clip Studio Paint'],d:'Carpeta de concepto interactiva de mi luchador',x:'Una carpeta de concepto que se recorre como videojuego, con flipbook y caminado. Diseñé al luchador y programé el recorrido.',v:'clip/blue',c:'video/blue.mp4',dur:'1:16'},

/* Varado: personajes, locaciones y escenas */
{s:'videojuegos',sub:'va-personajes',t:'Astronauta',w:['Blender'],d:'Protagonista',x:'Protagonista. El diseño, el modelado low poly, el color y el rig son míos.',v:'clip/va_astronauta'},
{s:'videojuegos',sub:'va-personajes',t:'IO',w:['Blender'],d:'La inteligencia artificial de la nave',x:'La inteligencia artificial de la nave. El diseño, el modelado low poly, el color y el rig son míos.',v:'clip/va_io'},
{s:'videojuegos',sub:'va-personajes',t:'Chef pulpo',w:['Blender'],d:'Cocinero del restaurante',x:'Cocinero del restaurante. El diseño, el modelado low poly, el color y el rig son míos.',v:'clip/va_chef'},
{s:'videojuegos',sub:'va-personajes',t:'Banquero',w:['Blender'],d:'Atiende el banco',x:'Atiende el banco. El diseño, el modelado low poly, el color y el rig son míos.',v:'clip/va_banquero'},
{s:'videojuegos',sub:'va-personajes',t:'Mercader',w:['Blender'],d:'Vende artículos',x:'Vende artículos. El diseño, el modelado low poly, el color y el rig son míos.',v:'clip/va_mercader'},
{s:'videojuegos',sub:'va-personajes',t:'Topo de los domos',w:['Blender'],d:'Vende escudos',x:'Vende escudos. El diseño, el modelado low poly, el color y el rig son míos.',v:'clip/va_domos'},
{s:'videojuegos',sub:'va-personajes',t:'Topo minero',w:['Blender'],d:'Vende herramientas',x:'Vende herramientas. El diseño, el modelado low poly, el color y el rig son míos.',v:'clip/va_minero'},
{s:'videojuegos',sub:'va-personajes',t:'Mercader sospechoso',w:['Blender'],d:'Tratos dudosos en su carpa',x:'Tratos dudosos en su carpa. El diseño, el modelado low poly, el color y el rig son míos.',v:'clip/va_mercader_sospechoso'},
{s:'videojuegos',sub:'va-personajes',t:'Rata pirata',w:['Blender'],d:'Asalta la nave de noche',x:'Asalta la nave de noche. El diseño, el modelado low poly, el color y el rig son míos.',v:'clip/va_pirata'},
{s:'videojuegos',sub:'va-personajes',t:'Astronauta del spa',w:['Blender'],d:'Recepción del spa',x:'Recepción del spa. El diseño, el modelado low poly, el color y el rig son míos.',v:'clip/va_astronauta_spa'},
{s:'videojuegos',sub:'va-locaciones',t:'Interior de la nave',w:['Unity','Blender'],d:'Interior de Varado',x:'Hice este interior, armé la escena y la iluminé. Algunos objetos son assets de la comunidad y están en los créditos de Varado.',i:'img/va_interior_nave.jpg',h:'img/rec_va_interior_nave.webp',col:'#43163a'},
{s:'videojuegos',sub:'va-locaciones',t:'Restaurante',w:['Unity','Blender'],d:'Interior de Varado',x:'Hice este interior, armé la escena y la iluminé. Algunos objetos son assets de la comunidad y están en los créditos de Varado.',i:'img/va_comida_interior.jpg',h:'img/rec_va_comida_interior.webp',col:'#f5c400'},
{s:'videojuegos',sub:'va-locaciones',t:'Domos',w:['Unity','Blender'],d:'Exterior de Varado',x:'Modelé el edificio, armé la escena y la iluminé. Algunos objetos son assets de la comunidad y están en los créditos de Varado.',i:'img/va_domos_base.jpg',h:'img/rec_va_domos_base.webp',col:'#f7c9c3'},
{s:'videojuegos',sub:'va-locaciones',t:'Domos por dentro',w:['Unity','Blender'],d:'Interior de Varado',x:'Hice este interior, armé la escena y la iluminé. Algunos objetos son assets de la comunidad y están en los créditos de Varado.',i:'img/va_domos_interior.jpg',h:'img/rec_va_domos_interior.webp',col:'#43163a'},
{s:'videojuegos',sub:'va-locaciones',t:'Taller de herramientas',w:['Unity','Blender'],d:'Exterior de Varado',x:'Modelé el edificio, armé la escena y la iluminé. Algunos objetos son assets de la comunidad y están en los créditos de Varado.',i:'img/va_herramientas_base.jpg',h:'img/rec_va_herramientas_base.webp',col:'#f5c400'},
{s:'videojuegos',sub:'va-locaciones',t:'Taller por dentro',w:['Unity','Blender'],d:'Interior de Varado',x:'Hice este interior, armé la escena y la iluminé. Algunos objetos son assets de la comunidad y están en los créditos de Varado.',i:'img/va_herramientas_interior.jpg',h:'img/rec_va_herramientas_interior.webp',col:'#43163a'},
{s:'videojuegos',sub:'va-locaciones',t:'Banco',w:['Unity','Blender'],d:'Exterior de Varado',x:'Modelé el edificio, armé la escena y la iluminé. Algunos objetos son assets de la comunidad y están en los créditos de Varado.',i:'img/va_banco_base.jpg',h:'img/rec_va_banco_base.webp',col:'#7a1f2c'},
{s:'videojuegos',sub:'va-locaciones',t:'Banco por dentro',w:['Unity','Blender'],d:'Interior de Varado',x:'Hice este interior, armé la escena y la iluminé. Algunos objetos son assets de la comunidad y están en los créditos de Varado.',i:'img/va_banco_interior.jpg',h:'img/rec_va_banco_interior.webp',col:'#f7c9c3'},
{s:'videojuegos',sub:'va-locaciones',t:'Carpa sospechosa',w:['Unity','Blender'],d:'Exterior de Varado',x:'Modelé el edificio, armé la escena y la iluminé. Algunos objetos son assets de la comunidad y están en los créditos de Varado.',i:'img/va_sospechoso_base.jpg',h:'img/rec_va_sospechoso_base.webp',col:'#f5c400'},
{s:'videojuegos',sub:'va-locaciones',t:'Carpa por dentro',w:['Unity','Blender'],d:'Interior de Varado',x:'Hice este interior, armé la escena y la iluminé. Algunos objetos son assets de la comunidad y están en los créditos de Varado.',i:'img/va_sospechoso_interior.jpg',h:'img/rec_va_sospechoso_interior.webp',col:'#f7c9c3'},
{s:'videojuegos',sub:'va-locaciones',t:'Spa',w:['Unity','Blender'],d:'Exterior de Varado',x:'Modelé el edificio, armé la escena y la iluminé. Algunos objetos son assets de la comunidad y están en los créditos de Varado.',i:'img/va_spa_base.jpg',h:'img/rec_va_spa_base.webp',col:'#7a1f2c'},
{s:'videojuegos',sub:'va-locaciones',t:'Spa por dentro',w:['Unity','Blender'],d:'Interior de Varado',x:'Hice este interior, armé la escena y la iluminé. Algunos objetos son assets de la comunidad y están en los créditos de Varado.',i:'img/va_spa_interior.jpg',h:'img/rec_va_spa_interior.webp',col:'#f5c400'},
{s:'videojuegos',sub:'va-escenas',t:'Aterrizaje',w:['Unity','Blender'],d:'Cinemática de entrada',v:'clip/va_intro'},
{s:'videojuegos',sub:'va-escenas',t:'Recorrido de día',w:['Unity','Blender'],d:'Caminata por el planeta',v:'clip/va_dia'},
{s:'videojuegos',sub:'va-escenas',t:'Asalto nocturno',w:['Unity','Blender'],d:'La rata pirata llega a la nave',v:'clip/va_asalto'},
{s:'videojuegos',sub:'va-escenas',t:'Astronauta, color y malla',w:['Blender'],d:'El mismo giro con sombreado y con geometría',v:'clip/va_malla'},

/* ---------- REPENTINAS ---------- */
{s:'repentinas',t:'24 Hours Animation Contest',w:['Blender','Clip Studio Paint'],d:'Corto animado en 24 horas con Los Batiburilloz',x:'Corto animado en 24 horas con Los Batiburilloz. Yo hice modelado y animación.',cr:'jam24h',v:'clip/jam24h',c:'video/jam24h.mp4',dur:'0:30'},
{s:'repentinas',t:'Global Game Jam 2026',w:['Unity'],d:'Plataformas 2D sobre un nadie que cambia de cuerpo para avanzar',x:'Plataformas 2D sobre un nadie sin nombre ni forma que cambia de cuerpo para avanzar. Con Los Batiburilloz. Hice la programación y participé en la idea y el diseño del juego.',v:'clip/jam2026',c:'video/jam2026.mp4',dur:'0:53'},
{s:'repentinas',t:'Global Game Jam 2024',w:['Clip Studio Paint'],d:'¡Dibúja-me esta!, un juego de cartas para inventar historias',x:'¡Dibúja-me esta!, un juego de cartas para inventar historias, con A Gato Estudios. Hice parte de las ilustraciones, el diseño de las cartas y la caja, y participé en las reglas.',v:'clip/jam2024',c:'video/jam2024.mp4',dur:'0:27'},
{s:'repentinas',sub:'cartas',t:'Vaquero',w:['Clip Studio Paint'],d:'Ilustración para ¡Dibúja-me esta!',i:'img/jam_vaquero.jpg'},
{s:'repentinas',sub:'cartas',t:'Mago',w:['Clip Studio Paint'],d:'Ilustración para ¡Dibúja-me esta!',i:'img/jam_mago.jpg'},
{s:'repentinas',sub:'cartas',t:'Metro',w:['Clip Studio Paint'],d:'Ilustración para ¡Dibúja-me esta!',i:'img/jam_metro.jpg'},
{s:'repentinas',sub:'cartas',t:'Estatua',w:['Clip Studio Paint'],d:'Ilustración para ¡Dibúja-me esta!',i:'img/jam_estatua.jpg'},
{s:'repentinas',sub:'cartas',t:'Inflable',w:['Clip Studio Paint'],d:'Ilustración para ¡Dibúja-me esta!',i:'img/jam_infrable.jpg'},
{s:'repentinas',sub:'cartas',t:'Casa del abuelo',w:['Clip Studio Paint'],d:'Ilustración para ¡Dibúja-me esta!',i:'img/jam_casaabuelo.jpg'},
{s:'repentinas',sub:'cartas',t:'Restaurante',w:['Clip Studio Paint'],d:'Ilustración para ¡Dibúja-me esta!',i:'img/jam_restaurante.jpg'},
{s:'repentinas',sub:'cartas',t:'Luchador',w:['Clip Studio Paint'],d:'Ilustración para ¡Dibúja-me esta!',i:'img/jam_luchador.jpg'},
{s:'repentinas',sub:'cartas',t:'Cuerno',w:['Clip Studio Paint'],d:'Ilustración para ¡Dibúja-me esta!',i:'img/jam_cuerno.jpg'},
{s:'repentinas',sub:'cartas',t:'Rusia',w:['Clip Studio Paint'],d:'Ilustración para ¡Dibúja-me esta!',i:'img/jam_rusia.jpg'},
{s:'repentinas',sub:'cartas',t:'Asia',w:['Clip Studio Paint'],d:'Ilustración para ¡Dibúja-me esta!',i:'img/jam_asia.jpg'},
{s:'repentinas',sub:'cartas',t:'Enano',w:['Clip Studio Paint'],d:'Ilustración para ¡Dibúja-me esta!',i:'img/jam_enano.jpg'},
{s:'repentinas',sub:'cartas',t:'Consultorio',w:['Clip Studio Paint'],d:'Ilustración para ¡Dibúja-me esta!',i:'img/jam_consultorio.jpg'},
{s:'repentinas',sub:'cartas',t:'Alien',w:['Clip Studio Paint'],d:'Ilustración para ¡Dibúja-me esta!',i:'img/jam_alien.jpg'},
{s:'repentinas',sub:'cartas',t:'Avión',w:['Clip Studio Paint'],d:'Ilustración para ¡Dibúja-me esta!',i:'img/jam_avion.jpg'},
{s:'repentinas',sub:'cartas',t:'Acapulco',w:['Clip Studio Paint'],d:'Ilustración para ¡Dibúja-me esta!',i:'img/jam_acapulco.jpg'},
{s:'repentinas',sub:'cartas',t:'Veracruz',w:['Clip Studio Paint'],d:'Ilustración para ¡Dibúja-me esta!',i:'img/jam_veracruz.jpg'},
{s:'repentinas',sub:'cartas',t:'Martillo',w:['Clip Studio Paint'],d:'Ilustración para ¡Dibúja-me esta!',i:'img/jam_martillo.jpg'},
{s:'repentinas',sub:'cartas',t:'Arma',w:['Clip Studio Paint'],d:'Ilustración para ¡Dibúja-me esta!',i:'img/jam_arma.jpg'},
{s:'repentinas',sub:'cartas',t:'Pastel',w:['Clip Studio Paint'],d:'Ilustración para ¡Dibúja-me esta!',i:'img/jam_pastel.jpg'},
{s:'repentinas',sub:'cartas',t:'Limpieza',w:['Clip Studio Paint'],d:'Ilustración para ¡Dibúja-me esta!',i:'img/jam_limpieza.jpg'},
{s:'repentinas',sub:'cartas',t:'Baño',w:['Clip Studio Paint'],d:'Ilustración para ¡Dibúja-me esta!',i:'img/jam_bano.jpg'},
{s:'repentinas',sub:'cartas',t:'Destapacaños',w:['Clip Studio Paint'],d:'Ilustración para ¡Dibúja-me esta!',i:'img/jam_destapacano.jpg'},
];

/* ============================================================
   LO MEJOR EN 1 MINUTO: seis piezas, 10 segundos cada una, en este orden.
   s y t  seccion y titulo de la pieza, igual que arriba;  d  una o dos frases
   v  otro clip (si falta, usa el de la pieza);  ir  a donde manda el boton;  con  1 para verla completa, sobre el color fo
   gi  fotos de un giro, en orden, para que la pieza de vueltas
   ============================================================ */
window.MEJOR=[
{s:'animacion3d',t:'Tyler',d:'Animación de 3 minutos 23. Hice todo el personaje y su animación.'},
{s:'animacion3d',t:'El Diablo está en los detalles',d:'Un corto que escribí y dirigí. El Diablito y la Lata Ansiosa son modelos 3D dentro de escenas con actores.'},
{s:'videojuegos',t:'Varado',v:'clip/va_dia',ir:'#videojuegos',d:'Un videojuego que enseña a ahorrar. Hice personajes, escenarios y programación, con Claude. En equipo con Rodrigo Ramos y Víctor Cahuantzi.'},
{s:'modelado',t:'Torneo de Naciones',d:'Set virtual para televisión, de mis prácticas en Concepto Post. Mi parte fue el personaje: lo modelé y lo animé.'},
{s:'plasticas',t:'Bamorcito',gi:[1,0,2,3,4,5,6].map(n=>'img/giro'+n+'.webp'),fo:'#f7c9c3',d:'Art toy sobre una figura Barroquito, intervenido a mano con plastilina epóxica, aerosol y acrílico. Se expuso en Design Week Puebla 2026.'},
{s:'ilustracion',t:'Me lleva el corto',con:1,fo:'#050308',d:'Cartel por encargo.'},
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
