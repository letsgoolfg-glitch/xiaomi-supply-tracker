"use client";

import { useAppStore } from "@/store/appStore";
import Sidebar from "@/components/Sidebar";
import { motion } from "framer-motion";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const { sidebarOpen } = useAppStore();

  return (
    <div className="min-h-screen bg-dark-bg">
      <Sidebar />
      <motion.main
        animate={{ marginLeft: sidebarOpen ? 256 : 64 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="min-h-screen"
      >
        <div className="p-6 lg:p-8">{children}</div>
      </motion.main>
    </div>
  );
}
