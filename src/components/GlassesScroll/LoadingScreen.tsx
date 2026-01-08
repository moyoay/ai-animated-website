import { motion } from "framer-motion";

interface LoadingScreenProps {
  progress: number;
}

export const LoadingScreen = ({ progress }: LoadingScreenProps) => {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 50,
        backgroundColor: "#0a0a0b",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "12rem",
          height: "4px",
          backgroundColor: "rgba(255,255,255,0.1)",
          borderRadius: "2px",
          overflow: "hidden",
        }}
      >
        <motion.div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "2px",
            background: "linear-gradient(to right, #00d4ff, #a855f7)",
          }}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>
      <p
        style={{
          marginTop: "1rem",
          color: "rgba(255,255,255,0.4)",
          fontSize: "0.75rem",
          fontWeight: 300,
          letterSpacing: "0.3em",
          textTransform: "uppercase",
        }}
      >
        Loading Experience
      </p>
      <p
        style={{
          marginTop: "0.5rem",
          color: "rgba(255,255,255,0.6)",
          fontSize: "0.75rem",
          fontFamily: "monospace",
        }}
      >
        {Math.round(progress)}%
      </p>
    </div>
  );
};
