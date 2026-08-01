# MiRestaurante
 
Sitio web para un restaurante con menú filtrable, sistema de reservas y formulario de contacto. Construido con React + Vite y Tailwind CSS.
 
## Stack técnico
 
- **React** + **Vite** — SPA con enrutado en `react-router-dom`
- **Tailwind CSS** — sistema de diseño con tokens propios (paleta tinta/crema/ladrillo/oro)
- **Framer Motion** — animaciones de entrada, transiciones de navbar y estados de éxito
- **React Hook Form** + **Yup** — validación de formularios (reserva y contacto)
- **React Icons** — iconografía
## Características
 
 
- Menú filtrable por categoría (Entrantes, Pizza, Pasta, Postres) con animaciones de reordenado
- Navbar con fondo dependiente del scroll y subrayado animado según la ruta activa
- Formulario de reserva con selector de comensales tipo stepper y validación en tiempo real
- Formulario de contacto con contador de caracteres y estado de confirmación animado
- Totalmente responsive, con menú móvil independiente
## Cómo correrlo en local
 
```bash
npm install
npm run dev
```
 
Abre `http://localhost:5173` en el navegador.
 
Para generar el build de producción:
 
```bash
npm run build
```
 
## Estructura del proyecto
 
```
src/
  ├─ assets/images/     # Imágenes del sitio
  ├─ components/        # Navbar, Footer, Hero, MenuCard, ReservationForm, ContactForm
  ├─ pages/              # Home, Menu, Reservation, Contact
  ├─ App.jsx             # Enrutado principal
  └─ main.jsx
```
 
## Notas de desarrollo
 
- Las imágenes de fondo deben importarse desde `src/assets` (no referenciarse como string plano) para que Vite las optimice correctamente en el build de producción.
- La navbar usa `position: fixed`; si el layout se ve descuadrado al arrancar, revisa el padding-top del contenedor `<main>` antes que los estilos de color.