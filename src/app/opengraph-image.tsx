import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";
export const alt =
  "ALVES ELÉTRICA — Soluções Elétricas Profissionais com 20 anos de experiência";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background:
            "linear-gradient(135deg, #041022 0%, #061830 55%, #0B2545 100%)",
          padding: "64px 72px",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
          borderBottom: "10px solid #F8B500",
        }}
      >
        {/* Topo: Marca + selo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "12px",
                background: "#041022",
                border: "2px solid #F8B500",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "34px",
                fontWeight: 800,
                color: "#F8B500",
              }}
            >
              ⚡
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  display: "flex",
                  fontSize: "34px",
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                }}
              >
                <span style={{ color: "#FFFFFF" }}>ALVES&nbsp;</span>
                <span style={{ color: "#F8B500" }}>ELÉTRICA</span>
              </div>
              <span
                style={{
                  fontSize: "14px",
                  letterSpacing: "0.2em",
                  color: "#CBD5E1",
                  textTransform: "uppercase",
                  marginTop: "4px",
                }}
              >
                Soluções Elétricas Profissionais
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              borderRadius: "999px",
              border: "2px solid #F8B500",
              background: "rgba(4, 16, 34, 0.7)",
              padding: "10px 22px",
              fontSize: "16px",
              fontWeight: 700,
              color: "#F8B500",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            20 Anos de Experiência
          </div>
        </div>

        {/* Centro: Headline */}
        <div style={{ display: "flex", flexDirection: "column", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: "56px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              color: "#FFFFFF",
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            <span>ENERGIA,&nbsp;</span>
            <span style={{ color: "#F8B500" }}>SEGURANÇA E CONFIANÇA</span>
            <span>&nbsp;PARA SEUS PROJETOS.</span>
          </div>
          <p
            style={{
              fontSize: "24px",
              color: "#E2E8F0",
              marginTop: "22px",
              lineHeight: 1.4,
            }}
          >
            Instalações e manutenção elétrica para indústrias, galpões,
            empresas comerciais, condomínios, contêineres e residências.
          </p>
        </div>

        {/* Rodape: Segmentos */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(248, 181, 0, 0.35)",
            paddingTop: "22px",
            fontSize: "16px",
            fontWeight: 700,
            letterSpacing: "0.14em",
            color: "#F8B500",
            textTransform: "uppercase",
          }}
        >
          <span>RESIDENCIAL</span>
          <span>•</span>
          <span>COMERCIAL</span>
          <span>•</span>
          <span>INDUSTRIAL</span>
          <span>•</span>
          <span>CONDOMÍNIOS</span>
          <span>•</span>
          <span>GALPÕES</span>
          <span>•</span>
          <span>CONTÊINERES</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
