export interface Shipment {
  id: string;
  product: string;
  origin: string;
  destination: string;
  status: "in-transit" | "delivered" | "customs" | "pending";
  date: string;
  blockchainHash: string;
}

export interface Product {
  id: string;
  name: string;
  model: string;
  authenticity: "verified" | "suspicious" | "unknown";
  batchId: string;
  manufactureDate: string;
  qrCode: string;
}

export interface Checkpoint {
  stage: string;
  location: string;
  timestamp: string;
  status: "completed" | "current" | "pending";
  sensorData: { temperature: string; humidity: string; vibration: string };
  hash: string;
}

export interface AuditEntry {
  id: string;
  action: string;
  timestamp: string;
  user: string;
  status: "success" | "failed" | "warning";
  details: string;
}

export const mockShipments: Shipment[] = [
  { id: "SHP-2024-001", product: "Xiaomi 15 Ultra", origin: "Shenzhen, CN", destination: "Berlin, DE", status: "in-transit", date: "2026-05-20", blockchainHash: "0x7a3f...e8c1" },
  { id: "SHP-2024-002", product: "Mi Band 9 Pro", origin: "Dongguan, CN", destination: "Mumbai, IN", status: "delivered", date: "2026-05-18", blockchainHash: "0x4b2d...f9a3" },
  { id: "SHP-2024-003", product: "Xiaomi Pad 7", origin: "Shanghai, CN", destination: "São Paulo, BR", status: "customs", date: "2026-05-22", blockchainHash: "0x9e1c...d4b7" },
  { id: "SHP-2024-004", product: "Xiaomi SU7 Ultra", origin: "Beijing, CN", destination: "Los Angeles, US", status: "pending", date: "2026-05-25", blockchainHash: "0x2f8a...c6e2" },
  { id: "SHP-2024-005", product: "Redmi Note 14 Pro", origin: "Wuhan, CN", destination: "London, UK", status: "in-transit", date: "2026-05-21", blockchainHash: "0x5d7b...a1f5" },
  { id: "SHP-2024-006", product: "Mi TV Q2 75\"", origin: "Guangzhou, CN", destination: "Tokyo, JP", status: "delivered", date: "2026-05-15", blockchainHash: "0x8c4e...b3d9" },
];

export const mockProducts: Product[] = [
  { id: "PRD-001", name: "Xiaomi 15 Ultra", model: "MI15U-256-BLK", authenticity: "verified", batchId: "BTH-2024-A1", manufactureDate: "2026-04-10", qrCode: "XM-15U-VRF-001" },
  { id: "PRD-002", name: "Mi Band 9 Pro", model: "MB9P-BLK", authenticity: "verified", batchId: "BTH-2024-B3", manufactureDate: "2026-03-22", qrCode: "XM-MB9-VRF-002" },
  { id: "PRD-003", name: "Xiaomi Pad 7", model: "XP7-256-GRY", authenticity: "suspicious", batchId: "BTH-2024-C7", manufactureDate: "2026-04-05", qrCode: "XM-XP7-SUS-003" },
  { id: "PRD-004", name: "Redmi Note 14 Pro", model: "RN14P-128-BLU", authenticity: "unknown", batchId: "BTH-2024-D2", manufactureDate: "2026-04-18", qrCode: "XM-RN14-UNK-004" },
  { id: "PRD-005", name: "Xiaomi SU7 Ultra", model: "SU7U-BLK", authenticity: "verified", batchId: "BTH-2024-E5", manufactureDate: "2026-02-01", qrCode: "XM-SU7-VRF-005" },
  { id: "PRD-006", name: "Mi TV Q2 75\"", model: "MTVQ2-75", authenticity: "verified", batchId: "BTH-2024-F9", manufactureDate: "2026-01-15", qrCode: "XM-TV-VRF-006" },
];

export const mockCheckpoints: Checkpoint[] = [
  { stage: "Factory", location: "Shenzhen Manufacturing Plant", timestamp: "2026-05-15 08:00", status: "completed", sensorData: { temperature: "22°C", humidity: "45%", vibration: "0.02g" }, hash: "0x7a3f...e8c1" },
  { stage: "Warehouse", location: "Shenzhen Logistics Hub", timestamp: "2026-05-16 14:30", status: "completed", sensorData: { temperature: "20°C", humidity: "40%", vibration: "0.01g" }, hash: "0x4b2d...f9a3" },
  { stage: "Shipping", location: "South China Sea Route", timestamp: "2026-05-18 06:00", status: "current", sensorData: { temperature: "25°C", humidity: "65%", vibration: "0.15g" }, hash: "0x9e1c...d4b7" },
  { stage: "Customs", location: "Hamburg Port, Germany", timestamp: "—", status: "pending", sensorData: { temperature: "—", humidity: "—", vibration: "—" }, hash: "—" },
  { stage: "Delivery", location: "Berlin Distribution Center", timestamp: "—", status: "pending", sensorData: { temperature: "—", humidity: "—", vibration: "—" }, hash: "—" },
];

export const mockAuditLog: AuditEntry[] = [
  { id: "AUD-001", action: "Product Verified", timestamp: "2026-05-26 13:42", user: "system@xiaomi.com", status: "success", details: "Xiaomi 15 Ultra batch verification completed" },
  { id: "AUD-002", action: "Shipment Created", timestamp: "2026-05-26 12:15", user: "logistics@xiaomi.com", status: "success", details: "New shipment SHP-2024-007 registered" },
  { id: "AUD-003", action: "Auth Alert", timestamp: "2026-05-26 11:30", user: "security@xiaomi.com", status: "warning", details: "Suspicious product detected in batch BTH-2024-C7" },
  { id: "AUD-004", action: "Checkpoint Update", timestamp: "2026-05-26 10:00", user: "iot@xiaomi.com", status: "success", details: "Sensor data received from shipping vessel" },
  { id: "AUD-005", action: "Login Failed", timestamp: "2026-05-26 09:45", user: "unknown@external.com", status: "failed", details: "Invalid QR code presented" },
  { id: "AUD-006", action: "Export Report", timestamp: "2026-05-26 09:00", user: "admin@xiaomi.com", status: "success", details: "Monthly audit report exported" },
  { id: "AUD-007", action: "Blockchain Sync", timestamp: "2026-05-26 08:30", user: "system@xiaomi.com", status: "success", details: "Chain state synchronized — 1,247 blocks verified" },
  { id: "AUD-008", action: "Customs Hold", timestamp: "2026-05-25 16:20", user: "customs@xiaomi.com", status: "warning", details: "Shipment SHP-2024-003 held for inspection" },
];
