"use client";

import AppShell from "@/components/AppShell";
import { mockProducts } from "@/lib/mockData";
import { motion } from "framer-motion";
import { ShieldCheck, ShieldAlert, ShieldQuestion, QrCode, Search, Filter } from "lucide-react";
import { useState } from "react";

const authConfig = {
  verified: { icon: ShieldCheck, color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500/30", label: "Verified" },
  suspicious: { icon: ShieldAlert, color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/30", label: "Suspicious" },
  unknown: { icon: ShieldQuestion, color: "text-gray-500", bg: "bg-gray-500/10", border: "border-gray-500/30", label: "Unknown" },
};

export default function ProductsPage() {
  const [filter, setFilter] = useState<string>("all");

  const filtered = filter === "all" ? mockProducts : mockProducts.filter((p) => p.authenticity === filter);

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Products</h1>
          <p className="text-sm text-gray-500 mt-1">Verify product authenticity via blockchain records</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-3 bg-dark-card border border-dark-border rounded-xl text-white placeholder:text-gray-600 focus:outline-none focus:border-emerald-500 transition-colors text-sm"
            />
          </div>
          <div className="flex gap-2">
            {["all", "verified", "suspicious", "unknown"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  filter === f
                    ? "bg-emerald-500/15 text-emerald-500 border border-emerald-500/30"
                    : "bg-dark-card border border-dark-border text-gray-400 hover:border-gray-600"
                }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((product, i) => {
            const cfg = authConfig[product.authenticity];
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="bg-dark-card border border-dark-border rounded-xl p-5 hover:border-emerald-500/20 transition-all group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-white">{product.name}</h3>
                    <p className="text-xs text-gray-500 font-mono">{product.model}</p>
                  </div>
                  <span className={`px-2.5 py-1 text-xs rounded-full border flex items-center gap-1 ${cfg.bg} ${cfg.border} ${cfg.color}`}>
                    <cfg.icon className="w-3 h-3" />
                    {cfg.label}
                  </span>
                </div>

                <div className="space-y-2 text-sm mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Batch ID</span>
                    <span className="text-gray-300 font-mono">{product.batchId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Manufactured</span>
                    <span className="text-gray-300">{product.manufactureDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">QR Code</span>
                    <span className="text-gray-300 font-mono text-xs">{product.qrCode}</span>
                  </div>
                </div>

                <button className="w-full py-2.5 bg-dark-bg border border-dark-border rounded-lg text-sm text-gray-400 hover:text-emerald-500 hover:border-emerald-500/30 transition-all flex items-center justify-center gap-2 group-hover:border-emerald-500/20">
                  <QrCode className="w-4 h-4" />
                  Scan to Verify
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
