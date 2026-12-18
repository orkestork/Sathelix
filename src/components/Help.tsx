import { CONTACT, FAQ, whatsappHref } from "@/lib/data";

export default function Help() {
  return (
    <section className="help" id="ayuda" aria-labelledby="ayuda-title">
      <div className="help__inner">
        <div className="help__head">
          <p className="eyebrow eyebrow--ink">Ayuda</p>
          <h2 id="ayuda-title" className="display">
            Preguntas <span style={{ color: "var(--olive)" }}>frecuentes</span>
          </h2>
          <p>Entregas, pagos, cambios y todo lo que necesitas saber antes de pedir.</p>
          <a
            className="btn btn--ghost"
            href={whatsappHref("Hola Phi Hélix, tengo una pregunta:")}
            target="_blank"
            rel="noreferrer"
          >
            Escríbenos por WhatsApp
          </a>
          <a className="help__mail" href={`mailto:${CONTACT.email}`}>
            {CONTACT.email}
          </a>
        </div>

        <div className="help__list">
          {FAQ.map((f) => (
            <details key={f.id} id={f.id} className="faq">
              <summary>
                <span>{f.q}</span>
                <span className="faq__icon" aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
