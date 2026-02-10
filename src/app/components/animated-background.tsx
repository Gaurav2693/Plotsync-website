import { motion } from "motion/react";

export function AnimatedBackground() {
  // Create diagonal lines with optimized count but preserved firing sequence
  const lines = Array.from({ length: 11 }, (_, i) => ({
    id: i,
    delay: i * 0.2,
    duration: 6 + (i % 3) * 1.5,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40">
      {/* Diagonal lines moving from top-left to bottom-right */}
      {lines.map((line) => (
        <motion.div
          key={`diagonal-${line.id}`}
          className="absolute h-[1px] bg-gradient-to-r from-transparent via-[#00b4d8] to-transparent"
          style={{
            width: "200%",
            left: "-50%",
            top: `${line.id * 10}%`,
            transform: "rotate(-15deg)",
          }}
          initial={{ x: "-100%", opacity: 0 }}
          animate={{
            x: "100%",
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: line.duration,
            delay: line.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}

      {/* Vertical lines with preserved pulse sequence */}
      {Array.from({ length: 7 }, (_, i) => (
        <motion.div
          key={`vertical-${i}`}
          className="absolute w-[1px] h-full bg-gradient-to-b from-transparent via-[#3ee6b0] to-transparent"
          style={{
            left: `${8 + i * 13}%`,
          }}
          initial={{ opacity: 0.5 }}
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 3 + i * 0.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Horizontal lines with preserved pulse sequence */}
      {Array.from({ length: 6 }, (_, i) => (
        <motion.div
          key={`horizontal-${i}`}
          className="absolute h-[1px] w-full bg-gradient-to-r from-transparent via-[#00b4d8] to-transparent"
          style={{
            top: `${15 + i * 15}%`,
          }}
          initial={{ opacity: 0.4 }}
          animate={{
            opacity: [0.4, 0.9, 0.4],
          }}
          transition={{
            duration: 4 + i * 0.25,
            delay: i * 0.3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* More visible grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 180, 216, 0.25) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 180, 216, 0.25) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />
    </div>
  );
}