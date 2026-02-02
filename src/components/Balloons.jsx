"use client"

import { motion } from "framer-motion"

const BALLOONS = [
  { color: "#ff9ecd", size: 32, left: "8%", delay: 0, duration: 6 },
  { color: "#e84393", size: 28, left: "18%", delay: 1.2, duration: 7 },
  { color: "#fd79a8", size: 36, left: "28%", delay: 0.5, duration: 5.5 },
  { color: "#a29bfe", size: 24, left: "42%", delay: 2, duration: 6.5 },
  { color: "#ffccd3", size: 30, left: "55%", delay: 0.8, duration: 7.2 },
  { color: "#e84393", size: 26, left: "68%", delay: 1.5, duration: 5.8 },
  { color: "#ff9ecd", size: 34, left: "78%", delay: 0.3, duration: 6.8 },
  { color: "#a29bfe", size: 22, left: "88%", delay: 1.8, duration: 6 },
  { color: "#fd79a8", size: 28, left: "12%", delay: 2.2, duration: 7 },
  { color: "#ffccd3", size: 24, left: "72%", delay: 1, duration: 5.5 },
  { color: "#e84393", size: 30, left: "35%", delay: 0.6, duration: 6.2 },
  { color: "#a29bfe", size: 26, left: "62%", delay: 1.4, duration: 7.5 },
]

export default function Balloons() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden
    >
      {BALLOONS.map((b, i) => (
        <motion.div
          key={i}
          className="absolute bottom-0 rounded-full"
          style={{
            left: b.left,
            width: b.size,
            height: b.size * 1.15,
            background: `radial-gradient(circle at 30% 30%, ${b.color}, ${b.color}dd)`,
            boxShadow: `inset -4px -4px 8px rgba(0,0,0,0.1), 0 4px 12px rgba(0,0,0,0.1)`,
          }}
          initial={{ y: 0, x: 0, opacity: 0.9 }}
          animate={{
            y: [-20, -1100],
            x: [0, Math.sin(i) * 40, Math.sin(i + 1) * -30],
            opacity: [0.9, 0.9, 0],
          }}
          transition={{
            duration: b.duration,
            delay: b.delay,
            repeat: Infinity,
            repeatDelay: 2,
          }}
        >
          <div
            className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-gray-400/50"
            style={{ bottom: -4 }}
          />
        </motion.div>
      ))}
    </div>
  )
}
