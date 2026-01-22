import { memo } from "react";
import { TextOverlay } from "../TextOverlay";
import { MinimalPanel } from "../MinimalPanel";
import type { SectionProps } from "../types";

export const NeuralSection = memo(function NeuralSection({ scrollProgress }: SectionProps) {
  return (
    <TextOverlay
      scrollProgress={scrollProgress}
      showRange={[0.65, 0.85]}
      position="bottom-left"
      blurIntensity={50}
    >
      <MinimalPanel style={{ maxWidth: "36rem" }}>
        {/* Number + Line + Category */}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
          <span style={{
            fontSize: "clamp(4rem, 8vw, 6rem)",
            fontWeight: 100,
            color: "rgba(1, 211, 254, 0.8)",
            lineHeight: 1,
          }}>03</span>
          <div style={{ height: "1px", width: "4rem", backgroundColor: "rgba(1, 211, 254, 0.3)" }} />
          <span style={{
            fontSize: "0.75rem",
            textTransform: "uppercase",
            letterSpacing: "0.3em",
            fontWeight: 500,
            color: "rgba(1, 211, 254, 0.8)",
          }}>Intelligence</span>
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
          }}
        >
          Neural{" "}
          <span style={{ fontWeight: 400, color: "rgba(255, 255, 255, 0.9)" }}>Interface</span>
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
          }}
        >
          Adaptive AI learns your preferences and anticipates
          your needs before you even ask.
        </p>

        {/* Specs row */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "3rem",
          borderTop: "1px solid rgba(1, 211, 254, 0.15)",
          paddingTop: "1.5rem"
        }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <span style={{ fontSize: "9px", textTransform: "uppercase", letterSpacing: "0.2em", color: "rgba(1, 211, 254, 0.6)" }}>Spec</span>
            <span style={{ fontSize: "1rem", fontWeight: 300 }}>Neural Engine</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <span style={{ fontSize: "9px", textTransform: "uppercase", letterSpacing: "0.2em", color: "rgba(1, 211, 254, 0.6)" }}>Feature</span>
            <span style={{ fontSize: "1rem", fontWeight: 300 }}>Adaptive AI</span>
          </div>
        </div>
      </MinimalPanel>
    </TextOverlay>
  );
});
