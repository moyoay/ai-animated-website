import { memo } from "react";
import { TextOverlay } from "../TextOverlay";
import { MinimalPanel } from "../MinimalPanel";
import type { SectionProps } from "../types";

export const CTASection = memo(function CTASection({ scrollProgress }: SectionProps) {
  return (
    <TextOverlay scrollProgress={scrollProgress} showRange={[0.85, 1]} blurIntensity={50} skipFadeOut>
      <MinimalPanel style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
        {/* Label */}
        <span
          style={{
            fontSize: "10px",
            textTransform: "uppercase",
            letterSpacing: "0.5em",
            marginBottom: "2rem",
            color: "rgba(0, 212, 255, 0.6)",
          }}
        >
          Limited Batch
        </span>

        {/* Title */}
        <h2
          style={{
            fontSize: "clamp(4rem, 12vw, 10rem)",
            fontWeight: 100,
            letterSpacing: "-0.05em",
            lineHeight: 0.8,
            color: "white",
            margin: 0,
            marginBottom: "4rem",
            textAlign: "center",
          }}
        >
          Reality,
          <br />
          <span>
            <span style={{ color: "#e8f4ff" }}>A</span>
            <span style={{ color: "#e0f0ff" }}>u</span>
            <span style={{ color: "#e0f0ff" }}>g</span>
            <span style={{ color: "#e8f4ff" }}>m</span>
            <span style={{ color: "#d8ecff" }}>e</span>
            <span style={{ color: "#d8ecff" }}>n</span>
            <span style={{ color: "#e8f4ff" }}>t</span>
            <span style={{ color: "#e0f0ff" }}>e</span>
            <span style={{ color: "#e0f0ff" }}>d</span>
          </span>
        </h2>

        {/* Button */}
        <button
          style={{
            position: "relative",
            padding: "1.25rem 3rem",
            overflow: "hidden",
            borderRadius: "100px",
            background: `linear-gradient(
              180deg,
              rgba(255, 255, 255, 1) 0%,
              rgba(250, 250, 252, 1) 40%,
              rgba(240, 242, 245, 1) 100%
            )`,
            color: "black",
            transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            cursor: "pointer",
            border: "none",
            fontFamily: "'Outfit', sans-serif",
            boxShadow: `
              0 1px 0 0 rgba(255, 255, 255, 0.9) inset,
              0 -1px 0 0 rgba(0, 0, 0, 0.05) inset,
              0 4px 12px -2px rgba(0, 0, 0, 0.25),
              0 2px 4px -1px rgba(0, 0, 0, 0.15),
              0 8px 24px -4px rgba(0, 0, 0, 0.12)
            `,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.03) translateY(-1px)";
            e.currentTarget.style.boxShadow = `
              0 1px 0 0 rgba(255, 255, 255, 1) inset,
              0 -1px 0 0 rgba(0, 0, 0, 0.03) inset,
              0 6px 16px -2px rgba(0, 0, 0, 0.3),
              0 3px 6px -1px rgba(0, 0, 0, 0.18),
              0 12px 32px -4px rgba(0, 0, 0, 0.15)
            `;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1) translateY(0)";
            e.currentTarget.style.boxShadow = `
              0 1px 0 0 rgba(255, 255, 255, 0.9) inset,
              0 -1px 0 0 rgba(0, 0, 0, 0.05) inset,
              0 4px 12px -2px rgba(0, 0, 0, 0.25),
              0 2px 4px -1px rgba(0, 0, 0, 0.15),
              0 8px 24px -4px rgba(0, 0, 0, 0.12)
            `;
          }}
        >
          {/* Top highlight edge */}
          <span
            style={{
              position: "absolute",
              top: 0,
              left: "10%",
              right: "10%",
              height: "1px",
              background: "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.8), transparent)",
              borderRadius: "100px",
            }}
          />
          <span
            style={{
              position: "relative",
              fontSize: "0.75rem",
              textTransform: "uppercase",
              letterSpacing: "0.25em",
              fontWeight: 500,
            }}
          >
            Reserve Now
          </span>
        </button>

        {/* Pricing info */}
        <p
          style={{
            marginTop: "2rem",
            color: "white",
            fontSize: "0.75rem",
            letterSpacing: "0.1em",
          }}
        >
          Starting at $1,299 · Ships Q2 2026
        </p>
      </MinimalPanel>
    </TextOverlay>
  );
});
