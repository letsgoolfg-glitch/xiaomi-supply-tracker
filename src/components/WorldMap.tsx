"use client";

import { motion } from "framer-motion";

export default function WorldMap() {
  return (
    <div className="relative w-full h-64 bg-dark-card border border-dark-border rounded-xl overflow-hidden">
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(rgba(16,185,129,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.3) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Simplified world outline using CSS */}
      <svg viewBox="0 0 1000 500" className="w-full h-full opacity-20">
        {/* Simplified continent paths */}
        <path
          d="M150,120 Q200,80 280,100 Q320,90 350,120 Q380,140 340,180 Q300,200 250,190 Q200,180 170,160 Q140,140 150,120 Z"
          fill="none"
          stroke="#10B981"
          strokeWidth="1.5"
        />
        <path
          d="M350,100 Q420,60 500,80 Q580,70 650,90 Q700,100 680,140 Q660,180 600,200 Q540,210 480,190 Q420,170 380,150 Q350,130 350,100 Z"
          fill="none"
          stroke="#10B981"
          strokeWidth="1.5"
        />
        <path
          d="M700,80 Q780,60 850,90 Q900,110 880,160 Q860,200 800,220 Q740,230 700,200 Q680,170 690,130 Q700,100 700,80 Z"
          fill="none"
          stroke="#10B981"
          strokeWidth="1.5"
        />
        <path
          d="M200,240 Q250,220 300,250 Q330,280 310,330 Q280,370 230,360 Q180,340 170,300 Q165,270 200,240 Z"
          fill="none"
          stroke="#10B981"
          strokeWidth="1.5"
        />
        <path
          d="M780,280 Q830,260 880,290 Q910,320 890,360 Q860,390 810,380 Q770,360 760,320 Q765,295 780,280 Z"
          fill="none"
          stroke="#10B981"
          strokeWidth="1.5"
        />
      </svg>

      {/* Animated route dots */}
      <motion.div
        className="absolute w-2.5 h-2.5 bg-emerald-500 rounded-full shadow-lg shadow-emerald-500/50"
        style={{ left: "68%", top: "22%" }}
        animate={{ scale: [1, 1.5, 1], opacity: [1, 0.6, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-2 h-2 bg-teal-500 rounded-full shadow-lg shadow-teal-500/50"
        style={{ left: "55%", top: "35%" }}
        animate={{ scale: [1, 1.5, 1], opacity: [1, 0.6, 1] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
      />
      <motion.div
        className="absolute w-2 h-2 bg-emerald-400 rounded-full shadow-lg shadow-emerald-400/50"
        style={{ left: "25%", top: "45%" }}
        animate={{ scale: [1, 1.5, 1], opacity: [1, 0.6, 1] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
      />

      {/* Route lines */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <motion.path
          d="M68,22 Q60,30 55,35"
          fill="none"
          stroke="#10B981"
          strokeWidth="0.3"
          strokeDasharray="2,2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <motion.path
          d="M55,35 Q40,40 25,45"
          fill="none"
          stroke="#14B8A6"
          strokeWidth="0.3"
          strokeDasharray="2,2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, repeat: Infinity, delay: 1 }}
        />
      </svg>

      <div className="absolute bottom-3 right-3 text-xs text-gray-500">
        Live tracking • {new Date().toLocaleDateString()}
      </div>
    </div>
  );
}
