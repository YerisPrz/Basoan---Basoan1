<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Basoan

## Run Locally

**Requisitos:** Node.js

1. Instala dependencias con `npm install`.
2. Copia `.env.example` a `.env` y define `ADMIN_PASSWORD` con una contraseña única de al menos 12 caracteres.
3. Ejecuta `npm run dev` y abre `http://localhost:3000/Basoan---Basoan1/`.
4. Para entrar al panel privado, abre `http://localhost:3000/Basoan---Basoan1/#admin` e inicia sesión.

El panel no tiene un botón público. La contraseña y los cambios de inventario se validan en el servidor; el inventario se guarda en `data/mushrooms.json`. Las especies marcadas como descontinuadas no aparecen en el catálogo público.

## Publicación

El panel requiere un servidor Node.js que mantenga disponibles la API y el directorio de datos. Un hosting estático como GitHub Pages no puede ejecutar el panel ni guardar cambios. En producción, compila con `npm run build`, configura `NODE_ENV=production` y `ADMIN_PASSWORD`, y publica el servidor con almacenamiento persistente para `DATA_DIRECTORY`.

### GitHub Pages

El workflow de GitHub Actions compila `dist` y lo publica al hacer push a `master`. En **Settings → Pages → Build and deployment**, selecciona **GitHub Actions** como fuente para que GitHub sirva ese resultado compilado. Si cambias la fuente después de una compilación, vuelve a ejecutar **Deploy to GitHub Pages** desde la pestaña Actions. GitHub Pages muestra el catálogo incluido en el sitio, pero no ofrece la API ni el panel administrativo del servidor.
