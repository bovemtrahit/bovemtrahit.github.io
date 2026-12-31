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
