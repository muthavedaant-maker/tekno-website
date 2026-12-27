export type Brand = {
  slug: string;
  name: string;
  /** width divided by height of the file in /public/brands */
  ratio?: number;
  /** the file is a symbol, so print the name beside it */
  symbol?: boolean;
  families: string[];
  categories: string[];
};

const AI = "ai-gpu-infrastructure";
const SV = "enterprise-servers";
const MS = "memory-storage";
const NW = "networking";
const CC = "computer-components";
const CE = "consumer-electronics";

export const brands: Brand[] = [
  { slug: "nvidia", name: "NVIDIA", ratio: 5.42, families: ["HGX and DGX systems", "H100, H200 and B200", "RTX PRO", "GeForce RTX"], categories: [AI, CC, NW] },
  { slug: "supermicro", name: "Supermicro", ratio: 1.95, families: ["GPU SuperServer", "Hyper", "BigTwin", "Server motherboards"], categories: [SV, AI, CC] },
  { slug: "dell", name: "Dell Technologies", ratio: 1, symbol: true, families: ["PowerEdge", "PowerVault", "PowerSwitch", "Precision and Latitude"], categories: [SV, MS, AI] },
  { slug: "amd", name: "AMD", ratio: 4.19, families: ["EPYC", "Instinct", "Ryzen and Threadripper", "Radeon"], categories: [CC, AI] },
  { slug: "intel", name: "Intel", ratio: 2.58, families: ["Xeon", "Core", "Ethernet adapters", "Arc"], categories: [CC, NW] },
  { slug: "samsung", name: "Samsung", ratio: 6.54, families: ["Enterprise SSDs", "Server memory", "Galaxy phones and tablets", "Consumer SSDs"], categories: [MS, CE] },
  { slug: "asus", name: "ASUS", ratio: 4.84, families: ["ROG and TUF graphics cards", "Motherboards", "GPU servers", "Laptops"], categories: [CC, AI, SV] },
  { slug: "msi", name: "MSI", ratio: 0.82, symbol: true, families: ["Graphics cards", "Motherboards", "Laptops", "Power supplies"], categories: [CC, AI] },
  { slug: "gigabyte", name: "Gigabyte", ratio: 1.21, symbol: true, families: ["GPU servers", "AORUS graphics cards", "Motherboards"], categories: [CC, AI, SV] },
  { slug: "pny", name: "PNY", families: ["NVIDIA RTX professional cards", "GeForce graphics cards", "Memory and flash"], categories: [AI, CC] },
  { slug: "kingston", name: "Kingston", ratio: 0.72, symbol: true, families: ["Server Premier memory", "FURY memory", "Data center SSDs"], categories: [MS, CC] },
  { slug: "hpe", name: "Hewlett Packard Enterprise", ratio: 3.48, symbol: true, families: ["ProLiant", "Synergy", "Alletra storage", "Aruba networking"], categories: [SV, MS] },
  { slug: "lenovo", name: "Lenovo", ratio: 3, families: ["ThinkSystem", "ThinkStation", "ThinkPad"], categories: [SV, CE] },
  { slug: "micron", name: "Micron", ratio: 3.62, families: ["Data center SSDs", "Server DDR5 and DDR4", "Crucial memory"], categories: [MS] },
  { slug: "western-digital", name: "Western Digital", ratio: 3.77, families: ["Ultrastar", "WD Gold", "WD Red"], categories: [MS] },
  { slug: "seagate", name: "Seagate", ratio: 1.12, symbol: true, families: ["Exos", "IronWolf", "SkyHawk"], categories: [MS] },
  { slug: "cisco", name: "Cisco", ratio: 1.9, families: ["Nexus", "Catalyst", "UCS servers", "Optics"], categories: [NW, SV] },
  { slug: "mellanox", name: "NVIDIA Mellanox", ratio: 1.31, families: ["ConnectX adapters", "Quantum InfiniBand switches", "Spectrum Ethernet switches", "LinkX cables"], categories: [NW] },
  { slug: "ubiquiti", name: "Ubiquiti", ratio: 0.99, symbol: true, families: ["UniFi", "airMAX", "EdgeMAX"], categories: [NW] },
  { slug: "juniper", name: "Juniper Networks", ratio: 3.66, families: ["QFX switches", "EX switches", "MX routers", "SRX firewalls"], categories: [NW] },
  { slug: "arista", name: "Arista Networks", ratio: 6.39, families: ["7050X", "7060X", "7280R", "7800R"], categories: [NW] },
  { slug: "tp-link", name: "TP-Link", ratio: 0.99, symbol: true, families: ["Omada", "Archer routers", "Switches"], categories: [NW] },
  { slug: "broadcom", name: "Broadcom", ratio: 1, symbol: true, families: ["Ethernet adapters", "MegaRAID controllers", "Host bus adapters"], categories: [NW] },
  { slug: "gopro", name: "GoPro", ratio: 1.78, families: ["HERO cameras", "MAX", "Mounts and batteries"], categories: [CE] },
  { slug: "insta360", name: "Insta360", ratio: 0.98, symbol: true, families: ["X series", "Ace Pro", "GO series"], categories: [CE] },
  { slug: "google", name: "Google", ratio: 3.04, families: ["Pixel phones", "Pixel Watch", "Pixelsnap chargers"], categories: [CE] },
  { slug: "logitech", name: "Logitech", ratio: 3.28, families: ["MX mice and keyboards", "Webcams and headsets", "Rally conferencing"], categories: [CE] },
  { slug: "sony", name: "Sony", ratio: 5.68, families: ["Alpha cameras", "Headphones", "PlayStation"], categories: [CE] },
  { slug: "apple", name: "Apple", ratio: 0.81, symbol: true, families: ["iPhone", "iPad", "MacBook", "Apple Watch"], categories: [CE] },
  { slug: "dji", name: "DJI", ratio: 1.69, families: ["Osmo", "Mini and Air drones", "RS stabilizers"], categories: [CE] },
];

export const getBrand = (slug: string) => brands.find((b) => b.slug === slug);
