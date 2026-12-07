type Props = {
  className?: string;
  /** muestra un anillo orbital exterior sutil */
  ring?: boolean;
  /** monocromo / marca de agua */
  mono?: boolean;
  /** dibuja el isotipo oficial Phi Hélix® */
  sevens?: boolean;
};

/**
 * Isotipo oficial Phi Hélix® (archivo real en /img/logo-emblem.png):
 * espiral áurea φ (phi) que asciende y culmina en hoja en Oro Vital (#D7B36B).
 */
export default function Emblem({ className, ring = false, mono = false, sevens = true }: Props) {
  const imgW = ring ? 114 : 146;
  const imgH = (imgW * 260) / 197;

  return (
    <svg viewBox="-100 -100 200 200" className={className} aria-hidden="true">
      {ring && (
        <g className="emblem-ring" fill={mono ? "currentColor" : "#B85E2B"}>
          <circle
            r="94"
            fill="none"
            stroke={mono ? "currentColor" : "#532D12"}
            strokeOpacity=".22"
            strokeWidth=".9"
          />
          {Array.from({ length: 49 }, (_, i) => {
            const a = (i / 49) * Math.PI * 2;
            const big = i % 7 === 0;
            return (
              <circle
                key={i}
                cx={(Math.cos(a) * 86).toFixed(2)}
                cy={(Math.sin(a) * 86).toFixed(2)}
                r={big ? 2.0 : 0.8}
                opacity={big ? 0.9 : 0.4}
              />
            );
          })}
        </g>
      )}

      {sevens && (
        <image
          href="/img/logo-emblem.png"
          x={-imgW / 2}
          y={-imgH / 2}
          width={imgW}
          height={imgH}
          preserveAspectRatio="xMidYMid meet"
        />
      )}
    </svg>
  );
}
