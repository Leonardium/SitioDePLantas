# Raíces de Yucatán

Sitio estático (HTML, CSS y JS) sobre herbolaria y vegetación de Yucatán, enfocado en el ODS 15 de la ONU. No necesita instalación ni compilación.

## Estructura

```
index.html        Inicio
blog.html         Blog (filtros, búsqueda, likes y comentarios)
newsletter.html   Registro al newsletter
contacto.html     Formulario de contacto
css/style.css     Estilos y paleta
js/main.js        Menú, blog y formularios
```

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub (por ejemplo `raices-de-yucatan`).
2. Sube todos los archivos de esta carpeta a la raíz del repositorio.
3. Ve a **Settings → Pages**.
4. En **Source** elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`.
5. Guarda. En un par de minutos tu sitio estará en `https://TU-USUARIO.github.io/raices-de-yucatan/`.

## Activar los formularios (newsletter y contacto)

GitHub Pages solo sirve archivos estáticos, así que los formularios usan [Formspree](https://formspree.io) (plan gratuito).

1. Crea una cuenta en Formspree y un formulario nuevo para cada página (o usa el mismo).
2. Copia tu URL, parecida a `https://formspree.io/f/abcdwxyz`.
3. En `newsletter.html` y `contacto.html`, reemplaza `https://formspree.io/f/TU_ID_AQUI` en el atributo `data-endpoint` del `<form>`.

Mientras no lo hagas, los formularios funcionan en **modo demostración** y avisan que no se envía nada.

## Comentarios del blog

Ahora los comentarios y "me gusta" se guardan en el navegador de cada visitante (localStorage), así que no son públicos. Para comentarios reales entre lectores, puedes integrar [Giscus](https://giscus.app/es), que usa GitHub Discussions y es gratuito.

## Personalizar

- **Colores:** variables al inicio de `css/style.css` (`--verde`, `--cafe`, `--beige`…).
- **Nuevos artículos:** copia un bloque `<article class="entrada">` en `blog.html` y cambia su `data-id` por uno único.
- **Aviso:** el contenido es informativo; mantén la advertencia sobre uso medicinal de plantas.
