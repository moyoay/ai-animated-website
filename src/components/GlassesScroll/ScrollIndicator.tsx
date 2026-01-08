import { motion } from "framer-motion";

interface ScrollIndicatorProps {
  visible: boolean;
}

export const ScrollIndicator = ({ visible }: ScrollIndicatorProps) => {
  if (!visible) return null;

  return (
    <motion.div
      style={{
        position: "absolute",
        bottom: "2rem",
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        zIndex: 20,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.5, duration: 1 }}
    >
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
      <motion.div
        style={{
          width: "20px",
          height: "32px",
          border: "1px solid rgba(255,255,255,0.2)",
          borderRadius: "10px",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "4px",
        }}
        animate={{
          borderColor: [
            "rgba(255,255,255,0.2)",
            "rgba(255,255,255,0.4)",
            "rgba(255,255,255,0.2)",
          ],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <motion.div
          style={{
            width: "4px",
            height: "8px",
            backgroundColor: "rgba(255,255,255,0.6)",
            borderRadius: "2px",
          }}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </motion.div>
  );
};
