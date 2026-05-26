"use client";

import AppShell from "@/components/AppShell";
import { mockAuditLog } from "@/lib/mockData";
import { motion } from "framer-motion";
import { Download, CheckCircle, XCircle, AlertTriangle, Search } from "lucide-react";
import { useState } from "react";

const statusConfig = {
  success: { icon: CheckCircle, color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500/30" },
  failed: { icon: XCircle, color: "text-red-500", bg: "bg-red-500/10", border: "border-red-500/30" },
  warning: { icon: AlertTriangle, color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/30" },
};

export default function AuditPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const handleExport = () => {
    const csv = [
      "ID,Action,Timestamp,User,Status,Details",
      ...mockAuditLog.map(
        (e) => `${e.id},"${e.action}",${e.timestamp},${e.user},${e.status},"${e.details}"`
      ),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `audit-log-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filtered = searchQuery
    ? mockAuditLog.filter(
        (e) =>
          e.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
          e.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
          e.details.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : mockAuditLog;

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Audit Log</h1>
            <p className="text-sm text-gray-500 mt-1">Blockchain-verified activity trail</p>
          </div>
          <button
            onClick={handleExport}
            className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-black font-semibold rounded-xl transition-colors flex items-center gap-2 text-sm"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search audit log..."
            className="w-full pl-10 pr-4 py-3 bg-dark-card border border-dark-border rounded-xl text-white placeholder:text-gray-600 focus:outline-none focus:border-emerald-500 transition-colors text-sm"
          />
        </div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-dark-card border border-dark-border rounded-xl overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-dark-border">
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">ID</th>
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">Action</th>
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">Timestamp</th>
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">User</th>
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">Status</th>
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">Details</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((entry, i) => {
                  const cfg = statusConfig[entry.status];
                  return (
                    <motion.tr
                      key={entry.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.04 }}
                      className="border-b border-dark-border/50 hover:bg-dark-hover transition-colors"
                    >
                      <td className="py-3 px-4 font-mono text-gray-300">{entry.id}</td>
                      <td className="py-3 px-4 text-white font-medium">{entry.action}</td>
                      <td className="py-3 px-4 text-gray-400 font-mono text-xs">{entry.timestamp}</td>
                      <td className="py-3 px-4 text-gray-400 text-xs">{entry.user}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 text-xs rounded-full border inline-flex items-center gap-1 ${cfg.bg} ${cfg.border} ${cfg.color}`}>
                          <cfg.icon className="w-3 h-3" />
                          {entry.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-500 text-xs max-w-xs truncate">{entry.details}</td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>

        <div className="text-xs text-gray-600 text-center">
          {filtered.length} entries • All records immutably stored on blockchain
        </div>
      </div>
    </AppShell>
  );
}
