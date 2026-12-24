# Portafolio — Lionel Huamani Levano

Portafolio web personal construido con **React + Vite**.

## Estructura

```
portafolio/
├── index.html
├── package.json
├── vite.config.js
├── public/          # imágenes (fotos y capturas de proyectos)
└── src/
    ├── data.js      # ⬅ EDITA AQUÍ: tu info, proyectos y enlaces
    ├── main.jsx
    ├── App.jsx
    ├── index.css    # estilos (tema oscuro, variables de color arriba)
    └── components/  # Navbar, Hero, SobreMi, Habilidades, Proyectos, Contacto, Footer
```

## Personalización

Todo el contenido se edita en un solo archivo: **`src/data.js`**.

1. **Datos personales**: nombre, rol, foto, CV y redes en `perfil` y `redes`.
2. **Sobre mí**: párrafos en `sobreMi`.
3. **Habilidades**: grupos y tecnologías en `habilidades`.
4. **Proyectos**: la sección se organiza por **año y semestre de la formación** en el arreglo `mallaProyectos`. Cada año (`anio`) tiene periodos (`periodos`) y cada periodo sus `proyectos`. En cada proyecto cambia:
   - `url`: el sitio web publicado (Netlify, Vercel, etc.). Con `'#'` el botón "Ver sitio en vivo" no se muestra; el reclutador lo abrirá cuando pongas el enlace real.
   - `repoUrl`: repositorio de GitHub (opcional, con `''` el enlace "Código" no aparece).
   - `imagen`: captura del sitio. Guarda el archivo en `public/` (por ejemplo `public/ferreteria.png`) y pon `/ferreteria.png`.
   - `tags`, `descripcion`, `titulo`: personalizables por proyecto.
5. **Foto personal**: guarda tu foto como `public/foto.jpg` y en `data.js` usa `foto: '/foto.jpg'`.
6. **Certificados e insignias**: en el arreglo `certificados` registra cada uno con título, emisor, fecha, enlace de verificación (`credencialUrl`, con `'#'` se oculta) e imagen. Las imágenes van en `public/certificados/` (por ejemplo `public/certificados/aws.png` y en `data.js` pones `'/certificados/aws.png'`).

### Dónde guardar las imágenes

Todas las imágenes del sitio viven en la carpeta **`public/`**: los archivos que pongas ahí se copian tal cual al build (`dist/`) y se referencian desde la raíz (`/foto.jpg`, `/certificados/aws.png`). Para capturas pesadas conviene optimizarlas antes (por ejemplo en [TinyPNG](https://tinypng.com/)).

### Navegación interna de proyectos

Las tarjetas de la sección Proyectos son resúmenes cortos. Al hacer clic ("Ver detalle →") la misma página cambia a la vista de detalle (`#/proyecto/<id>`), sin abrir pestañas nuevas; el botón "atrás" del navegador también vuelve al listado. La vista de detalle muestra más contenido (`detalles` y `logros` en `src/data.js`) y, al final, los botones **Ver sitio en vivo** (el enlace `url` del proyecto) y **Ver código en GitHub** (`repoUrl`) que sí abren en pestaña nueva, para que el reclutador vea el sitio publicado.


## Comandos

```bash
npm install     # instalar dependencias (solo la primera vez)
npm run dev     # servidor de desarrollo en http://localhost:5173
npm run build   # genera la carpeta dist/ lista para producción
npm run preview # previsualiza el build localmente
```

## Publicar en Netlify Drop

1. Ejecuta `npm run build`.
2. Abre https://app.netlify.com/drop
3. Arrastra la **carpeta `dist/`** (no el proyecto completo) a la página.
4. Netlify te dará una URL pública del tipo `https://algo.netlify.app`; luego puedes cambiarle el nombre en Site settings.

## Repositorio

Base del repositorio https://github.com/lionelhuamanilevano/Portafolio (rama `develop`).
