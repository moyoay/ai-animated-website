import { memo } from "react";

export const Navigation = memo(function Navigation() {
  return (
    <nav
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        padding: "1.5rem clamp(1.5rem, 5vw, 3rem)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        animation: "navFadeIn 0.8s ease-out 0.3s both",
      }}
    >
      <style>{`
        @keyframes navFadeIn {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <div style={{ width: "32px", height: "32px" }}>
          <svg viewBox="0 0 32 32" fill="none" style={{ width: "100%", height: "100%" }}>
            <path
              d="M16 2L2 9L16 16L30 9L16 2Z"
              stroke="url(#logo-gradient)"
              strokeWidth="1.5"
              fill="none"
            />
            <path
              d="M2 23L16 30L30 23"
              stroke="url(#logo-gradient)"
              strokeWidth="1.5"
              fill="none"
            />
            <path
              d="M2 16L16 23L30 16"
              stroke="url(#logo-gradient)"
              strokeWidth="1.5"
              fill="none"
            />
            <defs>
              <linearGradient id="logo-gradient" x1="2" y1="2" x2="30" y2="30">
                <stop stopColor="#00d4ff" />
                <stop offset="1" stopColor="#a855f7" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <span
          style={{
            color: "rgba(255,255,255,0.9)",
            fontWeight: 300,
            letterSpacing: "0.15em",
            fontSize: "0.875rem",
            textTransform: "uppercase",
          }}
        >
          Vision Arc
        </span>
      </div>

      {/* CTA Button */}
      <button
        style={{
          padding: "0.625rem 1.25rem",
          border: "1px solid rgba(255,255,255,0.2)",
          backgroundColor: "transparent",
          color: "white",
          fontSize: "0.75rem",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          cursor: "pointer",
          transition: "background-color 0.3s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.05)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "transparent";
        }}
      >
        Reserve
      </button>
    </nav>
  );
});
