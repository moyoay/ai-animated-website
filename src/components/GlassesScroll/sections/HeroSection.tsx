import { memo } from "react";
import { TextOverlay } from "../TextOverlay";
import { MinimalPanel } from "../MinimalPanel";
import type { SectionProps } from "../types";

export const HeroSection = memo(function HeroSection({ scrollProgress }: SectionProps) {
  return (
    <TextOverlay scrollProgress={scrollProgress} showRange={[0, 0.2]} position="top-center" skipFadeIn>
      <MinimalPanel style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <span
          style={{
            fontSize: "10px",
            textTransform: "uppercase",
            letterSpacing: "0.4em",
            marginBottom: "3rem",
            opacity: 0.4,
            color: "#01d3fe",
          }}
        >
          Next Generation AR
        </span>
        <h1
          style={{
            fontSize: "clamp(4rem, 12vw, 10rem)",
            fontWeight: 100,
            letterSpacing: "-0.05em",
            marginBottom: "1.5rem",
            textAlign: "center",
            lineHeight: 0.8,
            color: "white",
            margin: 0,
          }}
        >
          Vision Arc
        </h1>
      </MinimalPanel>
    </TextOverlay>
  );
});
