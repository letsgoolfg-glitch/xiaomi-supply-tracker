"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import { Shield, ArrowRight, Scan, Keyboard } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [mode, setMode] = useState<"qr" | "code">("qr");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock auth — accept any code or just navigate
    router.push("/dashboard");
  };

  const handleQRScan = () => {
    // Simulate QR scan success
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-dark-bg flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        {/* Logo / Branding */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex items-center justify-center mx-auto mb-4"
          >
            <Shield className="w-8 h-8 text-emerald-500" />
          </motion.div>
          <h1 className="text-2xl font-bold text-white mb-1">Xiaomi Supply Chain</h1>
          <p className="text-sm text-gray-500">Blockchain-Verified Product Tracking</p>
        </div>

        {/* Card */}
        <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
          {/* Mode toggle */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setMode("qr")}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
                mode === "qr"
                  ? "bg-emerald-500/15 text-emerald-500 border border-emerald-500/30"
                  : "text-gray-500 border border-dark-border hover:border-gray-600"
              }`}
            >
              <Scan className="w-4 h-4" />
              QR Code
            </button>
            <button
              onClick={() => setMode("code")}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
                mode === "code"
                  ? "bg-emerald-500/15 text-emerald-500 border border-emerald-500/30"
                  : "text-gray-500 border border-dark-border hover:border-gray-600"
              }`}
            >
              <Keyboard className="w-4 h-4" />
              Enter Code
            </button>
          </div>

          {mode === "qr" ? (
            <motion.div
              key="qr"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col items-center"
            >
              <div className="bg-white p-4 rounded-xl mb-4 relative">
                <QRCodeSVG
                  value="https://xiaomi-chain.auth/verify/session-abc123"
                  size={200}
                  fgColor="#0A1512"
                  bgColor="#ffffff"
                />
                {/* Scan line animation */}
                <div className="absolute left-4 right-4 h-0.5 bg-emerald-500 shadow-lg shadow-emerald-500/50 scan-line" />
              </div>
              <p className="text-sm text-gray-400 mb-1">Scan with Xiaomi Authenticator</p>
              <p className="text-xs text-gray-600 mb-4">Point your camera at the QR code</p>
              <button
                onClick={handleQRScan}
                className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-black font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                Simulate Scan
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="code"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              onSubmit={handleLogin}
              className="flex flex-col gap-4"
            >
              <div>
                <label className="text-sm text-gray-400 mb-1.5 block">Access Code</label>
                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Enter your access code"
                  className="w-full px-4 py-3 bg-dark-bg border border-dark-border rounded-lg text-white placeholder:text-gray-600 focus:outline-none focus:border-emerald-500 transition-colors font-mono"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-black font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                Authenticate
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.form>
          )}
        </div>

        <p className="text-center text-xs text-gray-600 mt-6">
          Powered by blockchain • End-to-end encrypted
        </p>
      </motion.div>
    </div>
  );
}
