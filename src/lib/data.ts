export const CONTACT = {
  phoneDisplay: "+57 311 511 4867",
  phoneRaw: "573115114867",
  email: "contact@phihelix.co",
  website: "www.phihelix.co",
  websiteUrl: "https://phihelix.co",
  handle: "@PhiHelix",
  city: "Bogotá, Colombia",
};

export type Ingredient = {
  slug: string;
  name: string;
  en: string;
  note: string;
  benefit: string;
  tint: string;
};

// Orden y descripciones oficiales de phihelix.co/#ingredients (adaptados al español)
export const INGREDIENTS: Ingredient[] = [
  {
    slug: "maranon",
    name: "Marañón",
    en: "Cashew",
    note: "Grasas saludables y proteína vegetal",
    benefit: "Base cremosa natural rica en grasas buenas y proteína vegetal para nutrir tu cuerpo con suavidad.",
    tint: "#532D12",
  },
  {
    slug: "avena",
    name: "Avena",
    en: "Oats",
    note: "Fibra y energía para tu rutina",
    benefit: "Fibra soluble y carbohidratos complejos que entregan energía sostenida para tu rutina diaria.",
    tint: "#9C6D32",
  },
  {
    slug: "linaza",
    name: "Linaza",
    en: "Flaxseed",
    note: "Fibra y grasas esenciales",
    benefit: "Fuente natural de fibra dietaria y ácidos grasos esenciales que acompañan tu equilibrio digestivo.",
    tint: "#B85E2B",
  },
  {
    slug: "cacao",
    name: "Cacao",
    en: "Cacao",
    note: "Sabor profundo y antioxidantes",
    benefit: "Sabor profundo y antioxidantes presentes de forma natural que convierten lo saludable en placer.",
    tint: "#532D12",
  },
  {
    slug: "quinoa",
    name: "Quinoa",
    en: "Quinoa",
    note: "Proteína vegetal y nutrientes",
    benefit: "Grano andino milenario con proteína vegetal y nutrientes esenciales para la vida en movimiento.",
    tint: "#6D7F2A",
  },
  {
    slug: "chia",
    name: "Chía",
    en: "Chia",
    note: "Fibra y omega vegetal",
    benefit: "Fibra y ácidos grasos de origen vegetal que aportan saciedad real sin pesadez.",
    tint: "#4A5920",
  },
  {
    slug: "canela",
    name: "Canela",
    en: "Cinnamon",
    note: "Aroma natural y calidez",
    benefit: "Aroma natural y un sabor reconfortante que equilibra y redondea la mezcla.",
    tint: "#B85E2B",
  },
];

export type ProductVisual = "x7" | "x14" | "jar" | "combo";

export type Product = {
  id: "caja-x7" | "caja-x14" | "frasco-x21" | "combo-x28";
  name: string;
  /** Contenido en una línea: sobres/porciones de 30 g */
  content: string;
  portions: number;
  netWeight: string;
  /** Precio por porción en COP */
  unitPrice: number;
  /** Precio total del producto en COP */
  price: number;
  badge?: string;
  visual: ProductVisual;
  image?: string;
  alt: string;
};

// Formatos y precios oficiales — Revisión web Phi Hélix, 9 dic 2026 (lámina 06)
export const PRODUCTS: Product[] = [
  {
    id: "caja-x7",
    name: "Caja x7",
    content: "7 sobres de 30 g",
    portions: 7,
    netWeight: "210 g",
    unitPrice: 12000,
    price: 84000,
    badge: "Para empezar",
    visual: "x7",
    image: "/img/box-x7.png",
    alt: "Caja vertical Phi Hélix con 7 sobres de 30 g, contenido neto 210 g",
  },
  {
    id: "caja-x14",
    name: "Caja x14",
    content: "14 sobres de 30 g",
    portions: 14,
    netWeight: "420 g",
    unitPrice: 11000,
    price: 154000,
    visual: "x14",
    image: "/img/box-x14.png",
    alt: "Caja horizontal Phi Hélix con 14 sobres de 30 g, contenido neto 420 g",
  },
  {
    id: "frasco-x21",
    name: "Frasco de vidrio x21",
    content: "21 porciones de 30 g",
    portions: 21,
    netWeight: "630 g",
    unitPrice: 10000,
    price: 210000,
    visual: "jar",
    image: "/img/frasco-x21.png",
    alt: "Frasco de vidrio Phi Hélix con 21 porciones de 30 g, contenido neto 630 g",
  },
  {
    id: "combo-x28",
    name: "Frasco x21 + 7 sobres",
    content: "28 porciones: frasco de 21 + 7 sobres de 30 g",
    portions: 28,
    netWeight: "840 g",
    unitPrice: 9000,
    // POR CONFIRMAR: la revisión indica $279.000, pero 28 × $9.000 = $252.000.
    price: 252000,
    badge: "Mejor precio por porción",
    visual: "combo",
    alt: "Frasco de vidrio Phi Hélix de 21 porciones más 7 sobres de 30 g, contenido neto 840 g",
  },
];

export const formatCOP = (n: number) => `$${n.toLocaleString("es-CO")}`;

export const whatsappHref = (text: string) =>
  `https://wa.me/${CONTACT.phoneRaw}?text=${encodeURIComponent(text)}`;

export function orderMessage(p: Product, qty: number) {
  return [
    "Hola Phi Hélix, quiero hacer este pedido:",
    `• Producto: ${p.name} (${p.content} · ${p.netWeight})`,
    `• Cantidad: ${qty}`,
    `• Subtotal: ${formatCOP(p.price * qty)} COP + envío`,
    "Mi ciudad de entrega es: ",
  ].join("\n");
}

// Condiciones de compra visibles antes de salir a WhatsApp.
// POR CONFIRMAR con operaciones antes del lanzamiento: cobertura, costos, plazos y medios de pago.
export const PURCHASE = {
  channel: "Pedido por WhatsApp",
  availability: "Disponible",
  coverage: "Bogotá y envíos nacionales en Colombia",
  shippingCost: "Según tu ciudad; te lo confirmamos antes de pagar",
  leadTime: "Bogotá: 1 a 2 días hábiles · Otras ciudades: 3 a 5 días hábiles",
  payments: "Transferencia bancaria, Nequi y Daviplata",
  returns:
    "Si tu pedido llega incompleto o con el empaque dañado, escríbenos dentro de los 5 días siguientes a la entrega con una foto y lo reponemos. Por tratarse de un alimento, no aceptamos devoluciones de sobres abiertos.",
};

export const FAQ = [
  {
    id: "como-pedir",
    q: "¿Cómo hago mi pedido?",
    a: "Elige el formato y la cantidad en la tienda y pulsa «Pedir por WhatsApp». Se abrirá un mensaje con tu pedido listo; solo agrega tu ciudad. Te confirmamos el total con envío y los datos de pago.",
  },
  {
    id: "entregas",
    q: "Entregas: ¿a dónde envían y cuánto tarda?",
    a: `${PURCHASE.coverage}. Plazo estimado: ${PURCHASE.leadTime}. Costo de envío: ${PURCHASE.shippingCost}.`,
  },
  {
    id: "pagos",
    q: "Pagos: ¿cómo puedo pagar?",
    a: `${PURCHASE.payments}. Los precios están en pesos colombianos (COP) y el envío se suma según tu ciudad.`,
  },
  {
    id: "devoluciones",
    q: "Cambios y devoluciones",
    a: PURCHASE.returns,
  },
  {
    id: "preparacion-faq",
    q: "¿Cómo se prepara?",
    a: "Mezcla 1 sobre de 30 g en 250 ml de agua o bebida vegetal, agita o licúa y disfruta. Sigue siempre las instrucciones del empaque.",
  },
  {
    id: "alergenos",
    q: "¿Qué contiene? ¿Tiene azúcar añadida?",
    a: "Siete ingredientes vegetales: marañón, avena, linaza, cacao, quinoa, chía y canela. 0 g de azúcares añadidos. Contiene marañón (fruto seco) y avena; revisa la etiqueta si tienes alergias o intolerancias.",
  },
  {
    id: "privacidad",
    q: "Privacidad y tratamiento de datos",
    a: `Usamos los datos que nos compartes (nombre, correo, ciudad y WhatsApp) solo para gestionar tu pedido y, si lo autorizas, enviarte novedades de Phi Hélix. Puedes consultar, actualizar o pedir que eliminemos tus datos escribiendo a ${CONTACT.email}, conforme a la Ley 1581 de 2012.`,
  },
  {
    id: "terminos",
    q: "Términos de compra",
    a: "Los precios publicados están en COP y pueden cambiar sin previo aviso; el valor final de tu pedido (productos + envío) se confirma por WhatsApp antes del pago. El pedido se despacha una vez confirmado el pago.",
  },
];

// Calidad, transparencia y beneficios reales (phihelix.co/#quality + #product + empaque)
export const PROMISES = [
  {
    title: "Ingredientes reconocibles",
    icon: "leaf",
    text: "Una fórmula 100% vegetal basada en siete alimentos reales derivados de plantas. Sin conservantes ni aditivos artificiales.",
  },
  {
    title: "0 g azúcares añadidos",
    icon: "drop",
    text: "Nutrición inteligente que vibra con la energía de la tierra: 0,0 g de azúcares añadidos y fuente natural de fibra.",
  },
  {
    title: "Empaque de alta barrera",
    icon: "flask",
    text: "Cada sobre individual de 30 g está diseñado para proteger la mezcla de la humedad y el oxígeno, conservando su frescura.",
  },
  {
    title: "Control de calidad riguroso",
    icon: "heart",
    text: "La simplicidad también debe ser rigurosa: evaluación microbiológica, fisicoquímica y sensorial en cada proceso.",
  },
  {
    title: "Etiquetado transparente",
    icon: "salt",
    text: "Información clara para apoyar decisiones conscientes. Porción exacta, lista en segundos y formato portátil para la vida en movimiento.",
  },
] as const;

// Tabla nutricional oficial del nuevo empaque Phi Hélix®
// (Por 100 ml preparado / Por porción de 30 g en 250 ml)
export const NUTRITION = [
  { label: "Calorías (kcal)", per100: "34", perServing: "85" },
  { label: "Grasa total (g)", per100: "1,3", perServing: "3,2" },
  { label: "Grasa saturada (g)", per100: "0,23", perServing: "0,58", sub: true },
  { label: "Grasa trans (mg)", per100: "0", perServing: "0", sub: true },
  { label: "Carbohidratos totales (g)", per100: "4,2", perServing: "10" },
  { label: "Fibra dietaria (g)", per100: "0,8", perServing: "2,0", sub: true },
  { label: "Azúcares totales (g)", per100: "1,2", perServing: "2,9", sub: true },
  { label: "Azúcares añadidos (g)", per100: "0,0", perServing: "0,0", sub: true },
  { label: "Proteína (g)", per100: "1,3", perServing: "3,4" },
  { label: "Sodio (mg)", per100: "11", perServing: "27" },
];

// Significado del nombre y origen (Manual de Identidad págs. 2 y 5 + phihelix.co/#origin)
export const NAME_PARTS = [
  {
    word: "Φ",
    tag: "Phi · Armonía",
    text: "Armonía y equilibrio natural. La proporción áurea presente en las hojas, el ADN y las galaxias.",
  },
  {
    word: "HÉLIX",
    tag: "ADN y Continuidad",
    text: "Vida, torsión y continuidad. El punto donde la ciencia se vuelve humana y la naturaleza se vuelve precisa.",
  },
  {
    word: "ORIGEN",
    tag: "Mezcla familiar",
    text: "No nació para seguir una tendencia, sino de una necesidad real de recuperar equilibrio y ligereza en una vida acelerada.",
  },
  {
    word: "RAÍZ",
    tag: "Hecho en Colombia",
    text: "Nutrición inteligente que vibra con la energía de la tierra. Desde la raíz, para tu bienestar diario.",
  },
];
