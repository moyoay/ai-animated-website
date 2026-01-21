import { memo } from "react";

interface ScrollIndicatorProps {
  visible: boolean;
}

export const ScrollIndicator = memo(function ScrollIndicator({ visible }: ScrollIndicatorProps) {
  if (!visible) return null;

  return (
    <div
      style={{
        position: "absolute",
        bottom: "2rem",
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        zIndex: 20,
        animation: "fadeIn 1s ease-out 1.5s both",
      }}
    >
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scrollBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(8px); }
        }
        @keyframes borderPulse {
          0%, 100% { border-color: rgba(255,255,255,0.2); }
          50% { border-color: rgba(255,255,255,0.4); }
        }
      `}</style>
      <p
        style={{
          color: "rgba(255,255,255,0.3)",
          fontSize: "0.625rem",
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          marginBottom: "0.75rem",
        }}
      >
        Scroll to Explore
      </p>
      <div
        style={{
          width: "20px",
          height: "32px",
          border: "1px solid rgba(255,255,255,0.2)",
          borderRadius: "10px",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "4px",
          animation: "borderPulse 2s ease-in-out infinite",
        }}
      >
        <div
          style={{
            width: "4px",
            height: "8px",
            backgroundColor: "rgba(255,255,255,0.6)",
            borderRadius: "2px",
            animation: "scrollBounce 1.5s ease-in-out infinite",
          }}
        />
      </div>
    </div>
  );
});
