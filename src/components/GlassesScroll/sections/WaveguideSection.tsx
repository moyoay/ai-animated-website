import { memo } from "react";
import { TextOverlay } from "../TextOverlay";
import { MinimalPanel } from "../MinimalPanel";
import type { SectionProps } from "../types";

export const WaveguideSection = memo(function WaveguideSection({ scrollProgress }: SectionProps) {
  return (
    <TextOverlay
      scrollProgress={scrollProgress}
      showRange={[0.45, 0.65]}
      position="bottom-right"
      blurIntensity={50}
    >
      <MinimalPanel style={{ maxWidth: "36rem", display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
        {/* Number + Line + Category (right-aligned) */}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem", flexDirection: "row-reverse" }}>
          <span style={{
            fontSize: "clamp(4rem, 8vw, 6rem)",
            fontWeight: 100,
            color: "rgba(1, 211, 254, 0.8)",
            lineHeight: 1,
          }}>02</span>
          <div style={{ height: "1px", width: "4rem", backgroundColor: "rgba(1, 211, 254, 0.3)" }} />
          <span style={{
            fontSize: "0.75rem",
            textTransform: "uppercase",
            letterSpacing: "0.3em",
            fontWeight: 500,
            color: "rgba(1, 211, 254, 0.8)",
          }}>Vision</span>
        </div>

        {/* Title */}
        <h2
          style={{
            fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
            fontWeight: 100,
            color: "white",
            lineHeight: 1,
            margin: 0,
            marginBottom: "2rem",
            letterSpacing: "-0.02em",
            textAlign: "right",
          }}
        >
          Waveguide{" "}
          <span style={{ fontWeight: 400, color: "rgba(255, 255, 255, 0.9)" }}>Optics</span>
        </h2>

        {/* Description */}
        <p
          style={{
            fontSize: "1.25rem",
            fontWeight: 200,
            color: "white",
            lineHeight: 1.6,
            marginBottom: "3rem",
            maxWidth: "28rem",
            textAlign: "right",
          }}
        >
          Next-generation holographic waveguides project
          crystal-clear AR overlays directly into your field of view.
        </p>

        {/* Specs row (right-aligned) */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "3rem",
          borderTop: "1px solid rgba(1, 211, 254, 0.15)",
          paddingTop: "1.5rem",
          justifyContent: "flex-end"
        }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", alignItems: "flex-end" }}>
            <span style={{ fontSize: "9px", textTransform: "uppercase", letterSpacing: "0.2em", color: "rgba(1, 211, 254, 0.6)" }}>Spec</span>
            <span style={{ fontSize: "1rem", fontWeight: 300 }}>50° FOV</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", alignItems: "flex-end" }}>
            <span style={{ fontSize: "9px", textTransform: "uppercase", letterSpacing: "0.2em", color: "rgba(1, 211, 254, 0.6)" }}>Feature</span>
            <span style={{ fontSize: "1rem", fontWeight: 300 }}>Holographic</span>
          </div>
        </div>
      </MinimalPanel>
    </TextOverlay>
  );
});
