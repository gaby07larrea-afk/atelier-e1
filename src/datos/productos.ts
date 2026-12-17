/*
  Productos de la tienda (brief, sección 9, página Colecciones).
*/
export const productos: {
  id: string;
  nombre: string;
  color: "burdeos" | "tan" | "cream" | "grey";
  detalle: string;
  alt: string;
}[] = [
  {
    id: "bolso-burdeos",
    nombre: "Bolso Alma Morado",
    color: "burdeos",
    detalle: "Diseño editorial con contraste de color y cadena metálica.",
    alt: "Bolso de mano con franjas moradas y amarillas y cadena colgando",
  },
  {
    id: "bolso-tan",
    nombre: "Bolso Editorial Uno",
    color: "tan",
    detalle: "Silueta suave de piel con detalle de cadena y acabado limpio.",
    alt: "Bolso de piel sostenido con guantes marrones",
  },
  {
    id: "bolso-cream",
    nombre: "Bolso Editorial Dos",
    color: "cream",
    detalle: "Estructura compacta de líneas definidas para uso diario.",
    alt: "Bolso estructurado en tono verde lima sobre superficie estampada",
  },
  {
    id: "alma-caramelo-1",
    nombre: "Bolso Alma Caramelo",
    color: "grey",
    detalle:
      "Textura suave en tono caramelo con caída natural y estilo relajado.",
    alt: "Bolso tono caramelo sostenido entre manos con guantes",
  },
  {
    id: "mini-verde-1",
    nombre: "Bolso Mini Lima",
    color: "cream",
    detalle:
      "Formato compacto en tono lima vibrante para dar un acento fresco.",
    alt: "Bolso pequeño en tono verde lima sobre superficie estampada",
  },
  {
    id: "shoulder-oliva-1",
    nombre: "Bolso Shoulder Turquesa",
    color: "burdeos",
    detalle:
      "Silueta de hombro en tono turquesa con asa cómoda y presencia moderna.",
    alt: "Bolso de hombro color turquesa sobre fondo rojo",
  },
];
