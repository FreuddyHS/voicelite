# VoiceLite PeerServer

Servidor de señalización PeerJS propio para la app **VoiceLite**, listo para desplegar en **Render.com**.

## Archivos incluidos
- `package.json`: Configuración de Node.js y dependencia `peer`.
- `server.js`: Servidor PeerJS configurado para Render (`proxied: true`, path `/voicelite`).
- `.gitignore`: Ignora `node_modules/` y archivos locales.

## Cómo subirlo a Render.com
1. Sube estos archivos a un repositorio nuevo en tu GitHub.
2. En [Render](https://render.com/), haz clic en **New +** > **Web Service** y conecta tu repositorio.
3. Configura:
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** `Free`
4. Haz clic en **Deploy Web Service**.

Cuando termine el despliegue, copia la URL que te da Render (por ejemplo, `tu-app.onrender.com`) y úsala como `host` en `voicelite.html` con `port: 443`, `path: '/voicelite'` y `secure: true`.
