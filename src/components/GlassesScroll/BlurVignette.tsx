import type { TextOverlayProps } from "./types";

type Position = NonNullable<TextOverlayProps["position"]>;

interface BlurVignetteProps {
  opacity: number;
  position: Position;
  maxBlur?: number;
}

const getVignetteStyles = (position: Position): React.CSSProperties => {
  const baseStyles: React.CSSProperties = {
    position: "absolute",
    pointerEvents: "none",
  };

  // Use a consistent large square size that scales with the viewport (vmin).
  // This ensures the circular gradient is always a perfect circle.
  const size = "100vmin";

  const positionMap: Record<Position, React.CSSProperties> = {
    center: {
      ...baseStyles,
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      width: size,
      height: size,
    },
    "top-center": {
      ...baseStyles,
      top: "20%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      width: size,
      height: size,
    },
    left: {
      ...baseStyles,
      top: "50%",
      left: "0%",
      // Shift center slightly left off-screen to align with left-aligned text
      transform: "translate(-25%, -50%)",
      width: size,
      height: size,
    },
    right: {
      ...baseStyles,
      top: "50%",
      right: "0%",
      // Shift center slightly right off-screen
      transform: "translate(25%, -50%)",
      width: size,
      height: size,
    },
    "bottom-left": {
      ...baseStyles,
      bottom: "0%",
      left: "0%",
      // Center the vignette in the bottom-left corner area
      transform: "translate(-20%, 20%)",
      width: size,
      height: size,
    },
    "bottom-right": {
      ...baseStyles,
      bottom: "0%",
      right: "0%",
      // Center the vignette in the bottom-right corner area
      transform: "translate(20%, 20%)",
      width: size,
      height: size,
    },
  };

  return positionMap[position];
};

const getMaskGradient = (): string => {
  // Use closest-side circle to guarantee the gradient is perfectly circular
  // and fades to 0 opacity exactly at the edges of the container, preventing hard edges.
  return `radial-gradient(
    closest-side circle at 50% 50%,
    rgba(0,0,0,1) 0%,
    rgba(0,0,0,0.9) 25%,
    rgba(0,0,0,0.6) 50%,
    rgba(0,0,0,0.3) 75%,
    rgba(0,0,0,0) 100%
  )`;
};

export const BlurVignette = ({
  opacity,
  position,
  maxBlur = 40,
}: BlurVignetteProps) => {
  const blurAmount = opacity * maxBlur;
  const maskGradient = getMaskGradient();

  return (
    <div
      style={{
        ...getVignetteStyles(position),
        zIndex: 5,
        // Reduced background opacity for better blending
        backgroundColor: `rgba(0,0,0,0.45)`,
        backdropFilter: `blur(${blurAmount}px)`,
        WebkitBackdropFilter: `blur(${blurAmount}px)`,
        opacity: opacity,
        mask: maskGradient,
        WebkitMask: maskGradient,
        willChange: "backdrop-filter, opacity, transform",
        transform: `${getVignetteStyles(position).transform || ""} translateZ(0)`.trim(),
        backfaceVisibility: "hidden",
      }}
    />
  );
};
