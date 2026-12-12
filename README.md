# Bingo musical

Cartones de 4 × 4 para jugar desde el móvil. El catálogo incluye 120 canciones de pop y rock español y éxitos internacionales de los 90 hasta 2026.

## Preparar una partida

1. En esta carpeta ejecuta `node server.mjs` y abre el [panel del anfitrión](http://127.0.0.1:4173/host/).
2. Descarga el CSV de las 48 canciones sorteadas. En [Soundiiz](https://soundiiz.com/webapp), entra en **Playlists → Import Playlist**, sube el CSV y elige Spotify como destino. También puedes buscar las canciones en Spotify y añadirlas a la lista manualmente. [Ayuda para importar un CSV](https://support.soundiiz.com/hc/en-us/articles/37958924057234-How-to-Import-a-Playlist-from-a-URL-CSV-File-or-Plain-Text)
3. Revisa la playlist en Spotify. En el panel, desmarca las canciones que no se hayan transferido o tengan una versión equivocada. Los cartones se generan a partir de las canciones que dejes seleccionadas. Haz los ajustes antes de copiar el enlace.
4. Copia el enlace de la partida y pásaselo a los jugadores. Reproduce la playlist en la app de Spotify con el modo aleatorio normal. El modo aleatorio inteligente puede añadir canciones ajenas a la partida. [Ayuda de Spotify](https://support.spotify.com/es/article/shuffle-play/)

## Usar una playlist que ya tienes

1. Exporta una sola playlist de Spotify como CSV con [Tune My Music](https://www.tunemymusic.com/transfer/spotify-to-file) o usa un CSV con columnas de título y artista.
2. Selecciona el archivo en el panel y haz clic en **Cargar canciones**. El panel admite de 16 a 500 canciones distintas. El nuevo enlace de la partida lleva la selección importada a los cartones móviles. Comprueba que se copia completo si la lista es larga.
3. Usa el campo del enlace de Spotify para abrir y reproducir esa playlist. El CSV es lo que determina qué canciones aparecen en los cartones.

La música se reproduce desde la app de Spotify. El bingo funciona con los títulos y artistas que importes. [Política de Spotify para desarrolladores](https://developer.spotify.com/policy)

## Jugar

Abre el enlace que te envíe el anfitrión. Toca una canción para marcarla y tócala otra vez para desmarcarla. El cartón y las marcas se guardan en ese navegador. Puedes probar la interfaz con el [cartón de muestra](https://xaviza16-sys.github.io/bingo-musical/).

## Publicación

GitHub Pages sirve la carpeta `docs/` de la rama `main`. El panel del anfitrión se ejecuta en el ordenador local. Si publicas en otro repositorio, actualiza la URL de los cartones en `host/app.mjs`. La versión y el orden del catálogo se conservan para que los enlaces existentes sigan dando los mismos cartones.
