# Musiccando

Aprende español con música: canciones de España y Latinoamérica por nivel, letras interactivas, karaoke, rachas, XP y ligas.

Versión web: https://musiccando-app.vercel.app/

## Contenido

- `src/`: código fuente de la app (React 19 + Vite + Tailwind CSS v4).
  - `data/`: canciones, niveles, países, instrumentos, diccionario, ligas y textos de bienvenida.
  - `lib/`: lógica (ejercicios, fechas, liga, voz, sonidos, compartir).
  - `store/`: estado con zustand (el progreso se guarda en el dispositivo).
  - `components/`: piezas de interfaz reutilizables.
  - `screens/`: pantallas (Inicio, Canciones, Mapa, Liga, Perfil, Tienda, lecciones…).
- `public/`: ícono y fuentes (DM Sans y Fredoka) incluidas en la app.
- `ios/`: proyecto de Xcode generado con Capacitor.
- `capacitor.config.json`: configuración de la app iOS (nombre e identificador).

## Desarrollo

Requisitos: Node.js; para iOS, macOS con Xcode.

```bash
npm install
npm run dev        # app en el navegador: http://localhost:5173
npm run build      # versión de producción en dist/
npm run ios        # compila, copia a iOS y abre el simulador
npm run ios:open   # abre el proyecto en Xcode
```

Después de cambiar el código, `npm run sync` copia la versión nueva al proyecto iOS.

## Idioma de la interfaz

La app se puede usar en español o en inglés. La primera vez usa el idioma del dispositivo; se cambia en la bienvenida o en Perfil › Ajustes.

- Los textos de la interfaz están en `src/data/ui.js`; en los componentes se leen con `const t = useT()` (`src/lib/i18n.js`).
- Para añadir un idioma: agregarlo en `src/store/useLanguage.js` y completar cada texto de `ui.js`.
- El contenido de las lecciones (traducciones, gramática y cultura) sigue solo en inglés.

## Lecciones con el método Musiccando

Una canción con ficha en `src/data/methods.js` usa la lección por fases (antes, escucha, cultura, gramática, pronunciación y después). Las demás usan la lección normal. Para pasar otra canción al método, basta con añadir su ficha con la misma estructura que `de-colores`.

Hay cinco vidas. Cada vez que sale un ejercicio hay dos intentos, con una pista tras el primer fallo. Si se fallan los dos, se pierde una vida y el ejercicio vuelve más adelante hasta acertarlo; la respuesta solo se enseña a partir de la tercera vez (`verdictAfterMiss` en `src/lib/exercises.js`). En «Escribe esto en español» los intentos no quitan vidas: se marcan las palabras correctas, se completan los huecos y, tras cinco fallos, se puede ver la respuesta a cambio de una vida. Las estrellas dependen de los aciertos a la primera. La práctica de palabras no quita vidas y recupera una.

Antes de cantar se puede elegir «Saltar», sin perder estrellas. En «¿Qué línea escuchas?» las opciones falsas de cada verso están en `similar` (`src/data/songs.js`).

## Adaptaciones para iPhone

La misma app funciona en la web y en iOS. Lo que cambia en el iPhone vive en `src/lib/native.js`:

- **Teclado:** sin barra de accesorios; la app se acorta mientras está abierto para que los botones sigan a la vista.
- **Barra de estado:** texto blanco sobre el rojo de la marca y oscuro en las pantallas claras.
- **Enlaces externos:** se abren en una hoja de Safari dentro de la app.
- **Vídeos:** YouTube no permite vídeos incrustados en apps iOS (error 153), así que el botón de reproducir abre el vídeo en esa hoja.
- **Karaoke:** usa el reconocimiento de voz de iOS (plugin `@capacitor-community/speech-recognition`). Se detiene solo tras 2,5 s de silencio.
- **Formato:** solo iPhone, en vertical. Se añadieron los textos de permiso de micrófono y de reconocimiento de voz.
