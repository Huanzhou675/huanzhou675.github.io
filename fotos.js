/* =========================================================
   Fotos y categorías de la galería.
   ESTE ARCHIVO LO GENERA admin.html: no hace falta editarlo a mano.
   ========================================================= */

/* Categorías en el orden en que se muestran. "all" siempre primero. */
const CATEGORIES = [
  { id: "all", label: "Todo", desc: "Una mirada a todo el trabajo reciente." },
  { id: "motos", label: "Motos", desc: "Máquinas, carretera y la gente que las conduce." },
  { id: "coches", label: "Coches", desc: "Líneas, reflejos y luz de noche." },
  { id: "personas", label: "Personas", desc: "Retratos sin posado forzado." },
  { id: "atardeceres", label: "Atardeceres", desc: "La última hora de luz." },
  { id: "paisajes", label: "Paisajes", desc: "Carreteras, costa y niebla." }
];

const PHOTOS = [
  { src: "IMG/arbol-solo-my395onf23.jpg", cat: "paisajes", title: "Árbol navidad de Madrid" },
  { src: "IMG/yo-mwccoeby9.jpg", cat: "motos", title: "cf moto 675srr" },
  { src: "IMG/img-2218-1-mwcd3c0a21.jpg", cat: "motos", title: "cf moto 675srr" },
  { src: "IMG/img-1706-mwcd3c3322.jpg", cat: "motos", title: "cf moto 675srr" },
  { src: "IMG/img-1642-mwcd3c5923.jpg", cat: "atardeceres", title: "" },
  { src: "IMG/img-1826-mwccxpgd17.jpg", cat: "atardeceres", title: "" },
  { src: "IMG/img-1783-mwccxpdp16.jpg", cat: "paisajes", title: "Estrella fugaz" },
  { src: "IMG/img-1775-mwccxpap15.jpg", cat: "paisajes", title: "Lluvia de perseidas" },
  { src: "IMG/img-0471-mwccxovi10.jpg", cat: "personas", title: "" },
  { src: "IMG/img-1371-editada-mwcdgfz324.jpg", cat: "coches", title: "Lamborghini" },
  { src: "IMG/img-1373-mwcd3bum19.jpg", cat: "coches", title: "Ferrari" },
  { src: "IMG/coche-mviegaf116.jpg", cat: "coches", title: "Porsche 911 GT3 RS" }
];
