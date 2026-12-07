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

export type Presentation = {
  id: "x7" | "x14";
  label: string;
  title: string;
  format: string;
  sachets: number;
  netWeight: string;
  perSachet: string;
  badge: string;
  description: string;
  image: string;
  alt: string;
  whatsappText: string;
};

export const PRESENTATIONS: Presentation[] = [
  {
    id: "x7",
    label: "Programa 7 días",
    title: "Programa 7 días",
    format: "Caja Display Vertical · x 7",
    sachets: 7,
    netWeight: "210 g",
    perSachet: "7 sachets de 30 g c/u",
    badge: "Descubrimiento",
    description:
      "Siete porciones individuales para comenzar de forma simple. Empaque display vertical negro mate con brillo UV selectivo.",
    image: "/img/box-x7.png",
    alt: "Caja display vertical Phi Hélix x 7 sachets de 30 g, contenido neto 210 g",
    whatsappText: "Hola Phi Hélix, quiero pedir el Programa 7 días (Caja Display x 7 sachets · 210 g).",
  },
  {
    id: "x14",
    label: "Programa 14 días",
    title: "Programa 14 días",
    format: "Caja Display Horizontal · x 14",
    sachets: 14,
    netWeight: "420 g",
    perSachet: "14 sachets de 30 g c/u",
    badge: "Más popular",
    description:
      "Catorce porciones para convertir una mejor decisión en un hábito. Empaque display horizontal de mayor rendimiento.",
    image: "/img/box-x14.png",
    alt: "Caja display horizontal Phi Hélix x 14 sachets de 30 g, contenido neto 420 g",
    whatsappText: "Hola Phi Hélix, quiero pedir el Programa 14 días (Caja Display x 14 sachets · 420 g).",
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

export const CONTACT = {
  phoneDisplay: "+57 311 511 4867",
  phoneRaw: "573115114867",
  email: "contact@phihelix.co",
  website: "www.phihelix.co",
  websiteUrl: "https://phihelix.co",
  handle: "@PhiHelix",
  city: "Bogotá, Colombia",
};
