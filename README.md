# Urban Steps – Rutinas de entrenamiento

Sitio estático hecho con HTML, CSS y JavaScript. No requiere instalación ni servidor.

## Archivos
- `index.html`: estructura de la página.
- `styles.css`: diseño adaptable a celulares y computadores.
- `data.js`: nombres, ejercicios, calentamiento, vuelta a la calma y enlaces de búsqueda de videos.
- `app.js`: buscador y renderizado de las rutinas.

## Probar en tu computador
1. Descarga y descomprime el proyecto.
2. Abre `index.html` en Chrome, Firefox u otro navegador.
3. Escribe un nombre de estudiante y pulsa **Buscar**.

## Publicar gratis con GitHub Pages
1. Entra a GitHub y crea un repositorio nuevo, por ejemplo `urban-steps`.
2. Sube los cuatro archivos (`index.html`, `styles.css`, `data.js`, `app.js`) a la raíz del repositorio.
3. Abre **Settings → Pages**.
4. En **Build and deployment**, elige **Deploy from a branch**.
5. Selecciona la rama `main` y la carpeta `/ (root)`, y guarda.
6. GitHub te mostrará la dirección pública del sitio cuando termine de publicarlo.

## Editar rutinas
Abre `data.js`. Cada estudiante tiene un objeto dentro del arreglo `students`. Cambia el nombre, grupo, frecuencia o los ejercicios allí. Conserva la estructura de las comillas, comas y corchetes.

Los enlaces **Ver demostración** abren una búsqueda de YouTube para ese ejercicio. No son videos propios ni una selección verificada; antes de compartirlos, revisa que el video enseñe una técnica apropiada.

## Privacidad
Esta primera versión es pública: cualquier persona que conozca la dirección puede consultar los nombres y rutinas. El buscador solo filtra la información en pantalla; no es una contraseña ni una barrera de seguridad. No agregues apellidos, teléfonos, fotos, datos médicos ni información privada de menores. Para acceso privado habría que integrar autenticación y una base de datos con reglas de acceso.
