import React from "react";

interface BrandMarkProps {
  variant?: "dark" | "light";
  compact?: boolean;
  hideSubtitleBelow2xl?: boolean;
  className?: string;
}

/**
 * Componente isolado da marca ALVES ELÉTRICA.
 * Inspirado nas referências visuais locais enquanto o logotipo vetorial definitivo
 * não é finalizado. Pode ser substituído em um único arquivo quando o arquivo oficial existir.
 */
export function BrandMark({
  variant = "dark",
  compact = false,
  hideSubtitleBelow2xl = false,
  className = "",
}: BrandMarkProps) {
  const isDarkBg = variant === "dark";
  const primaryText = isDarkBg ? "text-white" : "text-navy-dark";
  const subText = isDarkBg ? "text-slate-300" : "text-ink-muted";
  const letterAFill = isDarkBg ? "#FFFFFF" : "#102B4E";
  const letterAShadow = isDarkBg ? "#CBD5E1" : "#071A30";

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div
        className={`relative flex shrink-0 items-center justify-center rounded-lg border ${
          isDarkBg
            ? "border-accent/40 bg-navy-deep/90 shadow-inner"
            : "border-navy/15 bg-navy-dark"
        } ${compact ? "h-9 w-9 p-1.5" : "h-9 w-9 p-1.5 sm:h-11 sm:w-11"}`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
        >
          {/* Arco dinamico em amarelo */}
          <path
            d="M41 9C51.5 7.5 58 13.5 54 24.5C50 35.5 34.5 48 18.5 54.5C10.5 57.5 6 54 8.5 46.5"
            stroke="#F8B500"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Letra A geometrica */}
          <path
            d="M27.5 11H36.5L51 49H40.5L37.6 40.5H26.4L23.5 49H13L27.5 11ZM32 21.5L28.8 32H35.2L32 21.5Z"
            fill={isDarkBg ? letterAFill : "#FFFFFF"}
          />
          <path
            d="M36.5 11L51 49H44.5L33 17.5L36.5 11Z"
            fill={isDarkBg ? letterAShadow : "#DCE4EE"}
            fillOpacity="0.45"
          />
          {/* Raio eletrico central em amarelo */}
          <path
            d="M45 17L24 35.5H33.5L20 55L44.5 33.5H34.5L45 17Z"
            fill="#F8B500"
            stroke="#061830"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`whitespace-nowrap font-display font-extrabold tracking-[0.05em] ${primaryText} ${
            compact ? "text-base" : "text-base sm:text-lg 2xl:text-xl"
          }`}
        >
          ALVES{" "}
          <span className="text-accent">ELÉTRICA</span>
        </span>
        {!compact && (
          <span
            className={`mt-1 hidden whitespace-nowrap font-mono text-[9px] font-medium uppercase tracking-[0.14em] sm:text-[10px] sm:tracking-[0.16em] ${subText} ${
              hideSubtitleBelow2xl ? "sm:block lg:hidden 2xl:block" : "sm:block"
            }`}
          >
            Soluções Elétricas Profissionais
          </span>
        )}
      </div>
    </div>
  );
}
