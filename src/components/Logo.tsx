type Props = {
  className?: string;
  /** muestra el descriptor debajo del logotipo */
  tagline?: boolean;
  /** texto opcional del descriptor */
  taglineText?: string;
  /** color monocromo */
  mono?: boolean;
  /** versión sobre fondo oscuro (blanco + hoja dorada) o fondo claro (Tierra Profunda oficial) */
  inverted?: boolean;
};

/**
 * Logotipo tipográfico oficial Phi Hélix® (asset real recortado del PNG oficial).
 */
export default function Logo({
  className,
  tagline = false,
  taglineText = "Alimentación Milenaria",
  inverted = false,
}: Props) {
  const src = inverted ? "/img/logo-wordmark-light.png" : "/img/logo-wordmark-dark.png";

  if (!tagline) {
    return (
      <img
        src={src}
        alt="Phi Hélix®"
        width={983}
        height={200}
        className={className}
        draggable={false}
      />
    );
  }

  return (
    <span className={`logo-lockup ${className ?? ""}`}>
      <img
        src={src}
        alt={`Phi Hélix® — ${taglineText}`}
        width={983}
        height={200}
        className="logo-lockup__img"
        draggable={false}
      />
      <span className={`logo-lockup__tag ${inverted ? "is-inverted" : ""}`}>{taglineText}</span>
    </span>
  );
}
