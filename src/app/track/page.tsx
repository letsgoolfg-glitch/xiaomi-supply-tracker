"use client";

import AppShell from "@/components/AppShell";
import TrackingTimeline from "@/components/TrackingTimeline";
import { mockCheckpoints } from "@/lib/mockData";
import { motion } from "framer-motion";
import { Search, QrCode, MapPin, Clock } from "lucide-react";
import { useState } from "react";

export default function TrackPage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-white">Product Tracking</h1>
          <p className="text-sm text-gray-500 mt-1">Track products through the entire supply chain</p>
        </div>

        {/* Search bar */}
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Enter shipment ID, product name, or blockchain hash..."
              className="w-full pl-10 pr-4 py-3 bg-dark-card border border-dark-border rounded-xl text-white placeholder:text-gray-600 focus:outline-none focus:border-emerald-500 transition-colors text-sm"
            />
          </div>
          <button className="px-4 py-3 bg-emerald-500 hover:bg-emerald-600 text-black font-semibold rounded-xl transition-colors flex items-center gap-2 text-sm">
            <QrCode className="w-4 h-4" />
            Scan QR
          </button>
        </div>

        {/* Active tracking card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-dark-card border border-dark-border rounded-xl p-6"
        >
          <div className="flex flex-col lg:flex-row lg:items-start gap-6">
            {/* Info panel */}
            <div className="lg:w-72 flex-shrink-0">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 bg-teal-500 rounded-full animate-pulse" />
                <span className="text-xs text-teal-400 font-medium">LIVE TRACKING</span>
              </div>
              <h2 className="text-lg font-bold text-white mb-1">Xiaomi 15 Ultra</h2>
              <p className="text-sm text-gray-400 font-mono mb-4">SHP-2024-001</p>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-emerald-500" />
                  <span className="text-gray-400">Origin:</span>
                  <span className="text-white">Shenzhen, CN</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-teal-500" />
                  <span className="text-gray-400">Dest:</span>
                  <span className="text-white">Berlin, DE</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-gray-500" />
                  <span className="text-gray-400">ETA:</span>
                  <span className="text-white">May 30, 2026</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-dark-border">
                <p className="text-xs text-gray-500 mb-1">Blockchain Hash</p>
                <p className="text-xs font-mono text-emerald-500">0x7a3f8b2e1d4c6a9f5e8b3c7d2a1f4e6b8c9d0e8c1</p>
              </div>
            </div>

            {/* Timeline */}
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-gray-300 mb-4">Supply Chain Timeline</h3>
              <TrackingTimeline checkpoints={mockCheckpoints} />
            </div>
          </div>
        </motion.div>
      </div>
    </AppShell>
  );
}
