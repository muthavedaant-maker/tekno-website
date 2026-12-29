export type Brand = {
  slug: string;
  name: string;
  /** width divided by height of the file in /public/brands */
  ratio?: number;
  /** the file is a symbol, so print the name beside it */
  symbol?: boolean;
  /** General product types only. Models change too often to list. */
  types: string[];
  categories: string[];
};

const AI = "ai-gpu-infrastructure";
const SV = "enterprise-servers";
const MS = "memory-storage";
const NW = "networking";
const CC = "computer-components";
const CE = "consumer-electronics";

export const brands: Brand[] = [
  { slug: "nvidia", name: "NVIDIA", ratio: 5.42, types: ["Data center GPUs", "Professional graphics cards", "Gaming graphics cards", "AI systems"], categories: [AI, CC, NW] },
  { slug: "supermicro", name: "Supermicro", ratio: 1.95, types: ["GPU servers", "Rack servers", "Multi-node servers", "Server motherboards"], categories: [SV, AI, CC] },
  { slug: "dell", name: "Dell Technologies", ratio: 1, symbol: true, types: ["Servers", "Storage arrays", "Network switches", "Workstations and laptops"], categories: [SV, MS, AI] },
  { slug: "amd", name: "AMD", ratio: 4.19, types: ["Server processors", "Desktop and workstation processors", "AI accelerators", "Graphics cards"], categories: [CC, AI] },
  { slug: "intel", name: "Intel", ratio: 2.58, types: ["Server processors", "Desktop processors", "Network adapters", "Graphics cards"], categories: [CC, NW] },
  { slug: "samsung", name: "Samsung", ratio: 6.54, types: ["Enterprise SSDs", "Server memory", "Phones and tablets", "Consumer SSDs"], categories: [MS, CE] },
  { slug: "asus", name: "ASUS", ratio: 4.84, types: ["Graphics cards", "Motherboards", "GPU servers", "Laptops"], categories: [CC, AI, SV] },
  { slug: "msi", name: "MSI", ratio: 0.82, symbol: true, types: ["Graphics cards", "Motherboards", "Laptops", "Power supplies"], categories: [CC, AI] },
  { slug: "gigabyte", name: "Gigabyte", ratio: 1.21, symbol: true, types: ["GPU servers", "Graphics cards", "Motherboards"], categories: [CC, AI, SV] },
  { slug: "pny", name: "PNY", types: ["Professional graphics cards", "Gaming graphics cards", "Memory and flash"], categories: [AI, CC] },
  { slug: "kingston", name: "Kingston", ratio: 0.72, symbol: true, types: ["Server memory", "Desktop memory", "Data center SSDs"], categories: [MS, CC] },
  { slug: "hpe", name: "Hewlett Packard Enterprise", ratio: 3.48, symbol: true, types: ["Servers", "Blade and modular systems", "Storage arrays", "Networking"], categories: [SV, MS] },
  { slug: "lenovo", name: "Lenovo", ratio: 3, types: ["Servers", "Workstations", "Laptops"], categories: [SV, CE] },
  { slug: "micron", name: "Micron", ratio: 3.62, types: ["Data center SSDs", "Server memory", "Consumer memory and storage"], categories: [MS] },
  { slug: "western-digital", name: "Western Digital", ratio: 3.77, types: ["Data center hard drives", "Enterprise hard drives", "NAS hard drives"], categories: [MS] },
  { slug: "seagate", name: "Seagate", ratio: 1.12, symbol: true, types: ["Enterprise hard drives", "NAS hard drives", "Surveillance hard drives"], categories: [MS] },
  { slug: "cisco", name: "Cisco", ratio: 1.9, types: ["Data center switches", "Campus switches", "Servers", "Optics"], categories: [NW, SV] },
  { slug: "mellanox", name: "NVIDIA Mellanox", ratio: 1.31, types: ["Network adapters", "High-speed switches", "Cables and optics"], categories: [NW] },
  { slug: "ubiquiti", name: "Ubiquiti", ratio: 0.99, symbol: true, types: ["Wireless access points", "Switches", "Gateways and routers"], categories: [NW] },
  { slug: "juniper", name: "Juniper Networks", ratio: 3.66, types: ["Data center switches", "Campus switches", "Routers", "Firewalls"], categories: [NW] },
  { slug: "arista", name: "Arista Networks", ratio: 6.39, types: ["Data center switches", "Campus switches", "Routing platforms"], categories: [NW] },
  { slug: "tp-link", name: "TP-Link", ratio: 0.99, symbol: true, types: ["Business networking", "Home routers", "Switches"], categories: [NW] },
  { slug: "broadcom", name: "Broadcom", ratio: 1, symbol: true, types: ["Network adapters", "Storage controllers", "Host bus adapters"], categories: [NW] },
  { slug: "gopro", name: "GoPro", ratio: 1.78, types: ["Action cameras", "360-degree cameras", "Mounts and batteries"], categories: [CE] },
  { slug: "insta360", name: "Insta360", ratio: 0.98, symbol: true, types: ["360-degree cameras", "Action cameras", "Accessories"], categories: [CE] },
  { slug: "google", name: "Google", ratio: 3.04, types: ["Phones", "Smartwatches", "Chargers"], categories: [CE] },
  { slug: "logitech", name: "Logitech", ratio: 3.28, types: ["Mice and keyboards", "Webcams and headsets", "Video conferencing"], categories: [CE] },
  { slug: "sony", name: "Sony", ratio: 5.68, types: ["Cameras", "Headphones", "Game consoles"], categories: [CE] },
  { slug: "apple", name: "Apple", ratio: 0.81, symbol: true, types: ["Phones", "Tablets", "Laptops", "Smartwatches"], categories: [CE] },
  { slug: "dji", name: "DJI", ratio: 1.69, types: ["Drones", "Handheld cameras", "Stabilizers"], categories: [CE] },
];

export const getBrand = (slug: string) => brands.find((b) => b.slug === slug);
