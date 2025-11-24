# Tienda de Cursos · React JS 81700

## Datos del proyecto
- Estudiante: **Jehsua Romero Guadarrama**
- Curso / Comisión: **React JS 81700**
- Proyecto: **CreaTuLanding1+Romero**

## Estructura solicitada
- Componentes en `src/componentes/`: `NavBar`, `CartWidget`, `ItemListContainer`.
- `NavBar` y `ItemListContainer` se renderizan en `src/App.jsx`.
- `CartWidget` se renderiza dentro de `NavBar`.
- `ItemListContainer` recibe un `mensajeBienvenida` por props.

## Funcionalidad
- Catálogo de cursos reales orientados a datos.
- Carrito funcional: agrega, aumenta/disminuye cantidad, elimina ítems, total en MXN.
- Secciones con anclas: Inicio, Catálogo, Carrito y Contacto (con tu nombre visible).

## Cómo correr
1. Instala dependencias: `npm install`.
2. Ejecuta en modo desarrollo: `npm run dev`.
3. Navega a `http://localhost:5173` (o puerto que indique Vite).

## Notas
- El estilo usa Tailwind CDN desde `index.html`.
- Si cambias la comisión o los precios, edítalos directamente en `src/App.jsx`.
