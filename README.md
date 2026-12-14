# Isla Éter

Un juego incremental en español. Extrae éter de un cristal flotante, reúne a seis productores y enciende el faro cuando hayas acumulado 1000 millones de éter. Todo lo que gastas en la tienda sigue contando para los objetivos.

![La isla con sus seis productores durante el cuarto objetivo](assets/partida.png)

## Jugar

Abre `index.html` en un navegador moderno. El juego incluye los gráficos y las fuentes, y genera sus efectos de sonido con Web Audio. No requiere instalar paquetes, configurar claves ni compilar el proyecto.

- Toca el cristal o el botón **Extraer éter**. Mantén pulsado para repetir o usa la barra espaciadora.
- Compra el primer **Brote mágico** al reunir 10 de éter. Desde entonces produce por su cuenta.
- Invierte en productores y en las doce mejoras. Toca los cometas dorados para triplicar todos los ingresos durante doce segundos.
- Pulsa el objetivo bajo la isla para consultar las cinco etapas del camino al faro.
- Cuando enciendas el faro puedes seguir en tu isla o renacer. Con cada renacimiento sumas un 50 % de la producción base a la bonificación permanente y conservas tus logros y tu récord.

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub. Si usas GitHub Free, elige un repositorio público.
2. Descomprime el ZIP y sube su **contenido** al repositorio, incluida la carpeta `assets`. Comprueba que `index.html` quede en la raíz y que las carpetas conserven sus nombres.
3. En **Settings → Pages**, elige **Deploy from a branch**. Selecciona la rama a la que subiste el juego, normalmente `main`, elige `/ (root)` y pulsa **Save**.
4. Abre la dirección que aparece en esa misma sección al terminar la publicación. El proyecto utiliza rutas relativas y funciona dentro de la subcarpeta de un repositorio.

Consulta la documentación de GitHub sobre [la ubicación de index.html](https://docs.github.com/es/pages/getting-started-with-github-pages/creating-a-github-pages-site) y [la configuración de la rama de publicación](https://docs.github.com/es/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Guardar y trasladar una partida

El progreso se guarda cada cinco segundos y al salir de la pestaña. Los productores generan éter durante un máximo de ocho horas de ausencia. Si cierras el juego en mitad de un cometa, solo se aplica el multiplicador durante los segundos que le quedaban.

La partida queda en el almacenamiento local de ese navegador y esa dirección. Para pasar del archivo local a la web, usa **Ajustes → Exportar**, abre el sitio publicado y selecciona **Ajustes → Importar**. Elige el archivo JSON y confirma la sustitución. Si tu navegador restringe el almacenamiento local, conserva una copia exportada antes de salir.

## Personalización

| Archivo | Contenido |
| --- | --- |
| `index.html` | Estructura de la escena, tienda y menús |
| `estilo.css` | Colores, tipografías, animación y distribución en móvil y escritorio |
| `motor.js` | Precios, multiplicadores, producción, objetivos y renacimiento |
| `juego.js` | Interacción, sonido, logros y guardado |
| `assets/` | Ilustraciones, fuentes y sus licencias |

Las ilustraciones se crearon para el juego. En [Arte](ARTE.md) se documentan sus archivos y las instrucciones de generación. Las fuentes Nunito y Jersey 10 se distribuyen con sus respectivas licencias SIL Open Font License en `assets/`.
