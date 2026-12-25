# Claqueta Studio 3D
Juego en primera persona: heredas un estudio de cine y foto, atiendes clientes, ruedas encargos y descubres qué le pasó a tu familia. Dos finales.

- Un solo archivo (`index.html`) con three.js r128. Requiere computadora con teclado y mouse.
- La partida se guarda en el navegador y en la cuenta (`users/{uid}/h_claqueta/partida`); gana la más reciente.
- Personas, autos y fachadas se generan por código (`gente`, `carroceria`, `facadeMat`).
- Cinemáticas: `CINE.play({dur, prepara, tomas, marcas, textos, limpia})`. Se saltan con Espacio, Enter o Esc.
- Voces grabadas en `voz/es` y `voz/en`; el nombre sale de `vozId(texto en español)`. Lo que no tiene grabación usa la voz del sistema.
- Idioma: los textos viven en español y `voz/en.json` los traduce al mostrarse. Se elige en el menú.
- Misiones secundarias: `HIS` guarda quién pide cada una y qué dice; `acomoda` garantiza que todo caiga donde se llega caminando.
