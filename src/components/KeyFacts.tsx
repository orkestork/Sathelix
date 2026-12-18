import Icon from "./Icons";

// Segundo pliegue: los datos que ayudan a decidir, antes de la historia de marca
const FACTS = [
  {
    icon: "leaf",
    kicker: "Ingredientes",
    value: "7 vegetales",
    text: "Marañón, avena, linaza, cacao, quinoa, chía y canela.",
    href: "#ingredientes",
    cta: "Ver ingredientes",
  },
  {
    icon: "sachet",
    kicker: "Porción",
    value: "1 sobre · 30 g",
    text: "Una porción individual, lista para llevar.",
    href: "#nutricion",
    cta: "Ver tabla nutricional",
  },
  {
    icon: "glass",
    kicker: "Preparación",
    value: "250 ml",
    text: "Mezcla 1 sobre en agua o bebida vegetal, según las instrucciones del empaque.",
    href: "#preparacion",
    cta: "Cómo se prepara",
  },
  {
    icon: "boxes",
    kicker: "Formatos",
    value: "x7 · x14 · x21",
    text: "Cajas de 7 y 14 sobres, y frasco de vidrio de 21 porciones.",
    href: "#tienda",
    cta: "Ver precios",
  },
  {
    icon: "check",
    kicker: "Calidad verificable",
    value: "0 g azúcares añadidos",
    text: "Etiquetado nutricional completo y control microbiológico, fisicoquímico y sensorial.",
    href: "#calidad",
    cta: "Cómo lo controlamos",
  },
] as const;

export default function KeyFacts() {
  return (
    <section className="facts-strip" id="datos" aria-labelledby="datos-title">
      <div className="facts-strip__inner">
        <p className="eyebrow facts-strip__eyebrow">Lo esencial de Phi Hélix</p>
        <h2 id="datos-title" className="facts-strip__title">
          Siete ingredientes vegetales. Una porción individual. Preparación sencilla según las instrucciones del
          empaque.
        </h2>

        <ul className="facts-strip__grid">
          {FACTS.map((f) => (
            <li key={f.kicker} className="fact">
              <span className="fact__icon" aria-hidden="true">
                <Icon name={f.icon} />
              </span>
              <span className="fact__kicker">{f.kicker}</span>
              <strong className="fact__value">{f.value}</strong>
              <p>{f.text}</p>
              <a href={f.href} className="fact__link">
                {f.cta} <span aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
