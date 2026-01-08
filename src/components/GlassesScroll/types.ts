export interface TextOverlayProps {
  children: React.ReactNode;
  scrollProgress: number;
  showRange: [number, number];
  position?: "center" | "left" | "right" | "top-center" | "bottom-left" | "bottom-right";
  hasGlassPanel?: boolean;
  blurEnabled?: boolean;
  blurIntensity?: number;
  skipFadeIn?: boolean;
  skipFadeOut?: boolean;
}

export type PositionStyle = Record<string, React.CSSProperties>;

export interface SectionProps {
  scrollProgress: number;
}
