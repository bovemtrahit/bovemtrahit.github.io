# Portafolio de Fernando del Río

Sitio: https://bovemtrahit.github.io

Para subir una pieza nueva, agrega su archivo a `img` o `clip` y una línea en `piezas.js`. Ahí mismo están las instrucciones y la lista de secciones: modelado (propios, fanart, props, m-varado o escenarios), personajes (gaten o tiktok), animacion3d, animacion2d (dibujo o motion), ilustracion, plasticas, videojuegos y repentinas (cartas).

Los videos completos van en `video` y se enlazan con `c`. El juego Varado está en la carpeta `varado`, que se sube completa y sin cambios: https://bovemtrahit.github.io/varado/

## Movimiento

`efectos.js` y `efectos.css` llevan el parallax, las transiciones y el cajón de créditos. Los créditos largos se editan al final de `piezas.js`, en `CREDITOS`. Los recortes con transparencia son los archivos `rec_` y `viv_` de `img`. El scroll suave usa Lenis (`lenis.min.js`, licencia MIT).

## Modelos 3D

Los giros, procesos y vistas de los modelos están en `m3`. Cada video de giro es cuadrado y trae sus vistas apiladas (render, malla, clay), para que siempre vayan en el mismo ángulo. `mesas.js` y `mesas.css` los hacen girar, arrastrar y mostrar la malla con el cursor. Qué botones trae cada modelo se define con `m` en su línea de `piezas.js`.

## Modo luminoso y obscuro

`tema.css` tiene los colores de los dos modos. La página usa el que tenga configurado el celular, la computadora o el navegador (`prefers-color-scheme`).

## Inglés, "Lo mejor en 1 minuto" y extras

- `en.js` tiene las traducciones: a la izquierda el texto en español, tal como sale en la página, y a la derecha en inglés. Si cambias un texto, cambia también su línea ahí. `idioma.js` elige el idioma según el navegador; `?lang=es` o `?lang=en` lo fuerza.
- Las seis piezas de "Lo mejor en 1 minuto" se eligen en `MEJOR`, casi al final de `piezas.js`.
- `extras.js` y `extras.css` llevan los sonidos (apagados al entrar), "Lo mejor en 1 minuto" y el secreto: cinco toques a la firma o escribir bovem.

## CV

Los botones "Descargar mi CV" bajan los archivos de `cv`: el español o, si la página está en inglés, el que termina en `_EN`. El único CV de la página es el de Diseñador Multimedia, en Sobre mí y Contacto. Para actualizarlos, reemplaza el PDF con el mismo nombre. Son copias públicas: van sin teléfono y sin los contactos de las referencias, que no deben subirse aquí.

## La Lata Ansiosa que se agita

Está en Modelado 3D, antes de Los de Varado. La hace `lata.js` con los 25 renders de la carpeta `lata` (de -35 a 35 grados, sin pupilas ni manecillas) y `ceja.webp`, que va encima para que las pupilas pasen por debajo. Las pupilas, el brillo del domo, las manecillas y el perno se dibujan en el momento. El reloj usa la hora del aparato de quien la ve. Con el dedo: de lado o sosteniéndola se agita; un deslizón hacia arriba sigue bajando la página.
