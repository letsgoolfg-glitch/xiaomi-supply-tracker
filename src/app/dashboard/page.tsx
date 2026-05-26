"use client";

import AppShell from "@/components/AppShell";
import WorldMap from "@/components/WorldMap";
import { motion } from "framer-motion";
import { Package, Truck, CheckCircle, AlertTriangle, TrendingUp, ArrowUpRight } from "lucide-react";
import { mockShipments } from "@/lib/mockData";

const stats = [
  { label: "Total Shipments", value: "1,247", icon: Package, change: "+12%", color: "emerald" },
  { label: "In Transit", value: "342", icon: Truck, change: "+5%", color: "teal" },
  { label: "Delivered", value: "856", icon: CheckCircle, change: "+18%", color: "emerald" },
  { label: "Alerts", value: "7", icon: AlertTriangle, change: "-3%", color: "amber" },
];

const statusBadge: Record<string, string> = {
  "in-transit": "bg-teal-500/15 text-teal-400 border-teal-500/30",
  delivered: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  customs: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  pending: "bg-gray-500/15 text-gray-400 border-gray-500/30",
};

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Supply chain overview & real-time monitoring</p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-dark-card border border-dark-border rounded-xl p-5 hover:border-emerald-500/20 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`p-2 rounded-lg ${
                  stat.color === "emerald" ? "bg-emerald-500/10" : stat.color === "teal" ? "bg-teal-500/10" : "bg-amber-500/10"
                }`}>
                  <stat.icon className={`w-5 h-5 ${
                    stat.color === "emerald" ? "text-emerald-500" : stat.color === "teal" ? "text-teal-500" : "text-amber-500"
                  }`} />
                </div>
                <span className={`text-xs flex items-center gap-0.5 ${
                  stat.change.startsWith("+") ? "text-emerald-400" : "text-amber-400"
                }`}>
                  <TrendingUp className="w-3 h-3" />
                  {stat.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-lg font-semibold text-white mb-3">Global Tracking</h2>
          <WorldMap />
        </motion.div>

        {/* Recent shipments */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold text-white">Recent Shipments</h2>
            <button className="text-xs text-emerald-500 hover:text-emerald-400 flex items-center gap-1">
              View all <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
          <div className="bg-dark-card border border-dark-border rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-dark-border">
                    <th className="text-left py-3 px-4 text-gray-500 font-medium">ID</th>
                    <th className="text-left py-3 px-4 text-gray-500 font-medium">Product</th>
                    <th className="text-left py-3 px-4 text-gray-500 font-medium">Origin</th>
                    <th className="text-left py-3 px-4 text-gray-500 font-medium">Destination</th>
                    <th className="text-left py-3 px-4 text-gray-500 font-medium">Status</th>
                    <th className="text-left py-3 px-4 text-gray-500 font-medium">Hash</th>
                  </tr>
                </thead>
                <tbody>
                  {mockShipments.map((s, i) => (
                    <motion.tr
                      key={s.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6 + i * 0.05 }}
                      className="border-b border-dark-border/50 hover:bg-dark-hover transition-colors"
                    >
                      <td className="py-3 px-4 font-mono text-gray-300">{s.id}</td>
                      <td className="py-3 px-4 text-white">{s.product}</td>
                      <td className="py-3 px-4 text-gray-400">{s.origin}</td>
                      <td className="py-3 px-4 text-gray-400">{s.destination}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 text-xs rounded-full border ${statusBadge[s.status]}`}>
                          {s.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-mono text-xs text-gray-500">{s.blockchainHash}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </div>
    </AppShell>
  );
}
