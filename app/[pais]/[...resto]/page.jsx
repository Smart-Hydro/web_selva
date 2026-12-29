import { notFound } from 'next/navigation';
// Cualquier ruta que no existe dentro de un país muestra la página 404 del sitio (con menú y pie).
export const dynamicParams = true;
export default function Resto() { notFound(); }
