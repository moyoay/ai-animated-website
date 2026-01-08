// Minimal text container - simple wrapper with text shadow for legibility
export const MinimalPanel = ({
  children,
  style,
  className = "",
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}) => (
  <div
    className={className}
    style={{
      position: "relative",
      fontFamily: "'Outfit', sans-serif",
      textShadow: "0 4px 30px rgba(0,0,0,0.8), 0 2px 10px rgba(0,0,0,0.6)",
      padding: "2rem",
      ...style,
    }}
  >
    {children}
  </div>
);
