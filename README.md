# Landing Romántica para Valeria

Proyecto creado con **React + Vite + Tailwind CSS + Framer Motion** para una carta de amor en forma de página web.

## Requisitos previos

- Node.js instalado (versión recomendada 18 o superior).

## Instalación

```bash
npm install
```

## Ejecutar en modo desarrollo

```bash
npm run dev
```

Después abre en tu navegador la URL que te muestre la terminal (normalmente `http://localhost:5173`).

## Dónde cambiar fotos, textos y video

- **Tus fotos**  
  1. Crea la carpeta `public/images/` si no existe.  
  2. Copia dentro tus fotos (por ejemplo `valeria-playa.jpg`).  
  3. Edita el array `galleryImages` en `src/App.jsx` y pon las rutas, por ejemplo:

  ```js
  const galleryImages = [
    "/images/valeria-playa.jpg",
    "/images/valeria-cafe.jpg"
  ];
  ```

- **Tus mensajes de amor**  
  Edita el array `loveNotes` en `src/App.jsx` y escribe tus frases.

- **Enlace del video**  
  Cambia la constante `videoUrl` en `src/App.jsx` por el enlace real de tu video (YouTube, Drive, etc.).

