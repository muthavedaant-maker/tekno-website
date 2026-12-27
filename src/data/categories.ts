export type Category = {
  slug: string;
  name: string;
  short: string;
  line: string;
  intro: string;
  image: string;
  imageAlt: string;
  examples: { title: string; items: string[] }[];
  specify: string[];
  brands: string[];
};

export const categories: Category[] = [
  {
    slug: "ai-gpu-infrastructure",
    name: "AI & GPU infrastructure",
    short: "AI & GPUs",
    line: "Accelerators, GPU servers and workstations for training, inference and rendering.",
    intro:
      "From one workstation card to a rack of eight-GPU systems. Tell us the workload or the exact part number and we will ask suppliers what they can really deliver, and when.",
    image: "/img/cat-ai.webp",
    imageAlt: "Illustration of an eight-accelerator GPU baseboard with tall silver heatsinks",
    examples: [
      { title: "Data center accelerators", items: ["NVIDIA H100", "NVIDIA H200", "NVIDIA B200", "AMD Instinct"] },
      { title: "Graphics and workstation cards", items: ["GeForce RTX 50 Series", "NVIDIA RTX", "NVIDIA RTX PRO"] },
      { title: "Complete systems", items: ["Eight-GPU servers", "AI workstations", "High-performance computing systems"] },
    ],
    specify: ["Accelerator model, and whether you need cards or a complete server", "Quantity and preferred server brand", "Destination country and end use, for the export check"],
    brands: ["nvidia", "amd", "supermicro", "dell", "asus", "gigabyte", "pny", "msi"],
  },
  {
    slug: "enterprise-servers",
    name: "Enterprise servers",
    short: "Servers",
    line: "Rack, blade and GPU-ready servers, configured or bare, plus replacement parts.",
    intro:
      "New builds, matching units for an existing fleet or parts for a generation the manufacturer has moved on from. Send the configuration or the service tag and we will work from that.",
    image: "/img/cat-servers.webp",
    imageAlt: "Illustration of three stacked 2U rack servers with front drive bays",
    examples: [
      { title: "Rack servers", items: ["Dell PowerEdge", "HPE ProLiant", "Supermicro", "Lenovo ThinkSystem"] },
      { title: "Dense and GPU systems", items: ["Blade systems", "Multi-node servers", "GPU configurations"] },
      { title: "Replacement components", items: ["Power supplies", "Drive trays and backplanes", "Heatsinks and fans", "Riser cards"] },
    ],
    specify: ["Model and chassis type", "Processor, memory, storage and network options", "New, open box, used or refurbished"],
    brands: ["dell", "hpe", "supermicro", "lenovo", "cisco", "asus", "gigabyte"],
  },
  {
    slug: "memory-storage",
    name: "Memory & storage",
    short: "Memory & storage",
    line: "Enterprise SSDs, server memory, hard drives and storage arrays by the tray.",
    intro:
      "Storage orders often stall on one capacity or one firmware revision. Give us the part number and the quantity and we will look for a matching lot, not a loose substitute.",
    image: "/img/cat-storage.webp",
    imageAlt: "Illustration of stacked U.2 solid state drives beside a row of memory modules",
    examples: [
      { title: "Solid state", items: ["Enterprise NVMe SSDs", "SAS SSDs", "U.2, U.3, M.2 and E3.S"] },
      { title: "Memory", items: ["DDR5 RDIMM", "DDR4 RDIMM and LRDIMM", "ECC UDIMM"] },
      { title: "Capacity", items: ["Nearline hard drives", "Storage arrays", "Expansion shelves"] },
    ],
    specify: ["Exact part number, including suffix", "Interface and form factor", "Whether substitutes or mixed date codes are acceptable"],
    brands: ["samsung", "micron", "kingston", "western-digital", "seagate", "dell", "hpe"],
  },
  {
    slug: "networking",
    name: "Networking",
    short: "Networking",
    line: "Switches, adapters, optics and cabling from the access layer to InfiniBand.",
    intro:
      "Switches are only useful when the optics and cables arrive with them. We quote the whole link, port by port, so it works on the day it lands.",
    image: "/img/cat-networking.webp",
    imageAlt: "Illustration of stacked network switches with a ribbon of orange cables",
    examples: [
      { title: "Switches and routers", items: ["Data center switches", "Campus switches", "Routers", "InfiniBand switches"] },
      { title: "Optics and cables", items: ["SFP and QSFP modules", "DAC cables", "Breakout cables", "Active optical cables"] },
      { title: "Adapters", items: ["NVIDIA ConnectX", "Broadcom network cards", "Intel Ethernet"] },
    ],
    specify: ["Speed and port count", "Connector type at both ends of the cable", "Cable lengths and any coding requirement"],
    brands: ["cisco", "mellanox", "arista", "juniper", "ubiquiti", "tp-link", "broadcom", "intel"],
  },
  {
    slug: "computer-components",
    name: "Computer components",
    short: "Components",
    line: "Processors, boards, graphics cards, power and cooling for builders and resellers.",
    intro:
      "For system integrators building fifty identical machines and resellers restocking a shelf. One list, several brands, one quote to approve.",
    image: "/img/cat-components.webp",
    imageAlt: "Illustration of a motherboard with processor, memory and expansion slots",
    examples: [
      { title: "Core parts", items: ["AMD and Intel processors", "Motherboards", "Graphics cards"] },
      { title: "Power and cooling", items: ["Power supplies", "Air coolers", "Liquid cooling"] },
      { title: "Workstation parts", items: ["Professional graphics", "Workstation boards", "Chassis"] },
    ],
    specify: ["Tray or retail boxed", "Exact model and revision", "Quantity per model and any delivery schedule"],
    brands: ["amd", "intel", "asus", "msi", "gigabyte", "nvidia", "pny", "kingston"],
  },
  {
    slug: "consumer-electronics",
    name: "Consumer electronics",
    short: "Consumer electronics",
    line: "Cameras, phones, watches, chargers and laptops in retail and bulk quantities.",
    intro:
      "Wholesale quantities for retailers, distributors and corporate programs. Tell us the region, because plugs, bands and warranties change with it.",
    image: "/img/cat-consumer.webp",
    imageAlt: "Illustration of an action camera, two phones, a smartwatch and a wireless charger",
    examples: [
      { title: "Cameras", items: ["GoPro HERO", "Insta360", "DJI"] },
      { title: "Mobile", items: ["Smartphones", "Smartwatches", "Tablets", "Chargers"] },
      { title: "Computing", items: ["Laptops", "Keyboards and mice", "Webcams and headsets"] },
    ],
    specify: ["Model, color and storage size", "Region or plug type", "Factory sealed or open box"],
    brands: ["gopro", "insta360", "dji", "apple", "samsung", "google", "sony", "logitech"],
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
