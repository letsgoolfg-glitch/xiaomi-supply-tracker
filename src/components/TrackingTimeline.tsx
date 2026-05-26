"use client";

import { motion } from "framer-motion";
import { CheckCircle, Clock, AlertTriangle } from "lucide-react";
import type { Checkpoint } from "@/lib/mockData";

const stageIcons: Record<string, string> = {
  Factory: "🏭",
  Warehouse: "📦",
  Shipping: "🚢",
  Customs: "🛃",
  Delivery: "🚚",
};

export default function TrackingTimeline({ checkpoints }: { checkpoints: Checkpoint[] }) {
  return (
    <div className="relative">
      {checkpoints.map((cp, i) => {
        const isLast = i === checkpoints.length - 1;
        const statusColor =
          cp.status === "completed"
            ? "border-emerald-500 bg-emerald-500/10"
            : cp.status === "current"
            ? "border-teal-500 bg-teal-500/10 pulse-glow"
            : "border-gray-600 bg-gray-800/50";
        const lineColor =
          cp.status === "completed" ? "bg-emerald-500" : "bg-gray-700";

        return (
          <motion.div
            key={cp.stage}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.15 }}
            className="flex gap-4"
          >
            {/* Timeline column */}
            <div className="flex flex-col items-center">
              <div
                className={`w-12 h-12 rounded-full border-2 flex items-center justify-center text-xl ${statusColor}`}
              >
                {cp.status === "completed" ? (
                  <CheckCircle className="w-5 h-5 text-emerald-500" />
                ) : cp.status === "current" ? (
                  <Clock className="w-5 h-5 text-teal-500" />
                ) : (
                  <span className="text-lg">{stageIcons[cp.stage]}</span>
                )}
              </div>
              {!isLast && <div className={`w-0.5 h-16 ${lineColor}`} />}
            </div>

            {/* Content */}
            <div className="pb-8 flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className={`font-semibold ${
                  cp.status === "completed" ? "text-emerald-400" : cp.status === "current" ? "text-teal-400" : "text-gray-500"
                }`}>
                  {cp.stage}
                </h3>
                {cp.status === "current" && (
                  <span className="px-2 py-0.5 text-xs rounded-full bg-teal-500/20 text-teal-400 border border-teal-500/30">
                    In Progress
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-400 mb-2">{cp.location}</p>
              <p className="text-xs text-gray-500 mb-3">{cp.timestamp}</p>

              {/* Sensor data card */}
              <div className="bg-dark-card border border-dark-border rounded-lg p-3 inline-block">
                <p className="text-xs text-gray-500 mb-1.5 font-medium">Sensor Data</p>
                <div className="flex gap-4 text-xs">
                  <span className="text-gray-300">🌡 {cp.sensorData.temperature}</span>
                  <span className="text-gray-300">💧 {cp.sensorData.humidity}</span>
                  <span className="text-gray-300">📳 {cp.sensorData.vibration}</span>
                </div>
              </div>

              {cp.hash !== "—" && (
                <p className="text-xs text-gray-600 mt-2 font-mono">Block: {cp.hash}</p>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
