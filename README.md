# La Oficina — sitio web

Sitio informativo estático para La Oficina, listo para publicarse con GitHub Pages. No necesita Node, base de datos, claves API ni servidor propio.

## Contenido

- `index.html`: contenido, SEO básico, horarios, precios, ubicación, preguntas frecuentes y enlaces.
- `styles.css`: identidad visual y adaptación para móvil.
- `script.js`: navegación móvil y selector de precios.
- `assets/favicon.svg`: ícono de pestaña.
- `docs/actualizar-contenido.md`: guía para editar horarios, precios y enlaces.

## Publicar con GitHub Pages

1. Descarga y descomprime el paquete del sitio.
2. Entra a [github.com](https://github.com/) e inicia sesión.
3. Crea un repositorio nuevo. Puedes llamarlo `la-oficina-web`. Para un sitio con URL corta bajo `usuario.github.io`, GitHub exige que el nombre del repositorio sea exactamente `USUARIO.github.io`.
4. Elige **Public repository** y crea el repositorio. No agregues un README si vas a subir estos archivos completos.
5. En el repositorio, selecciona **Add file → Upload files** y arrastra el contenido de esta carpeta (incluye `index.html`, `styles.css`, `script.js`, `assets/` y `docs/`). Sube los archivos y confirma con **Commit changes**.
6. Abre **Settings → Pages**. En **Build and deployment**, elige **Deploy from a branch**; selecciona la rama `main` y la carpeta `/ (root)`, y guarda.
7. Espera a que GitHub termine el despliegue. En **Settings → Pages** aparecerá la URL pública. Ábrela desde el teléfono y comprueba los botones, mapa, menú y precios.

Si tienes Git instalado y prefieres subir desde Terminal, ejecuta estos comandos desde la carpeta del proyecto, reemplazando `TU-USUARIO` por tu usuario de GitHub:

```bash
git init
git add .
git commit -m "Publica el sitio de La Oficina"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/la-oficina-web.git
git push -u origin main
```

Luego activa Pages en **Settings → Pages** siguiendo los pasos 6 y 7. Si nombraste el repositorio `USUARIO.github.io`, actualiza la URL de `origin` en el comando para que coincida.

## Antes de publicar

- Revisa que las tarifas y horarios sigan vigentes. La página muestra el valor mensual y los totales del tarifario para 3, 6 y 12 meses.
- El material compartido no trae una promoción concreta vigente; no se agregó una oferta temporal.
- WhatsApp es el contacto principal. El formulario de prueba no guarda información en el sitio: prepara un mensaje con nombre, tipo de clase y horario, y lo abre en WhatsApp.
- Los botones de compra abren el link compartido de Mercado Pago. La persona completa los datos del plan en el checkout; revisa que el formulario de Mercado Pago indique claramente qué información debe ingresar.
- La app NFIT se menciona como canal de reserva; no se inventó un enlace de descarga.
- La dirección está escrita como **Antonio Varas 265, Providencia** y se enlaza al perfil de Google compartido.
- No hay envío de formularios a un servidor, analítica ni almacenamiento propio de datos. El mapa y las tipografías los sirven servicios externos; al cargar o abrirlos, aplican sus propias políticas.

## Desarrollo local

Abre `index.html` en el navegador. Para una vista previa más parecida a una web publicada, puedes ejecutar un servidor estático local, por ejemplo `python3 -m http.server 8000`, y entrar a `http://localhost:8000` desde esta carpeta.

## Actualizaciones

Edita los archivos localmente y vuelve a subirlos al mismo repositorio con **Add file → Upload files**. También puedes modificar los archivos en GitHub y confirmar el cambio; Pages volverá a publicar el sitio automáticamente.
