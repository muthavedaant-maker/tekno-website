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
      "From a single workstation card to racks of GPU servers. Tell us the workload or the exact model number and we will ask suppliers what they can really deliver, and when.",
    image: "/img/cat-ai.webp",
    imageAlt: "Illustration of a GPU baseboard with tall silver heatsinks",
    examples: [
      { title: "Data center accelerators", items: ["AI accelerators", "Inference cards", "Multi-GPU boards"] },
      { title: "Graphics and workstation cards", items: ["Gaming graphics cards", "Professional graphics cards", "Rendering cards"] },
      { title: "Complete systems", items: ["GPU servers", "AI workstations", "High-performance computing systems"] },
    ],
    specify: ["Accelerator model, and whether you need cards or a complete server", "Preferred manufacturer", "Quantity and condition"],
    brands: ["nvidia", "amd", "supermicro", "dell", "asus", "gigabyte", "pny", "msi"],
  },
  {
    slug: "enterprise-servers",
    name: "Enterprise servers",
    short: "Servers",
    line: "Rack, blade and GPU-ready servers, configured or bare, plus replacement parts.",
    intro:
      "New builds, matching units for an existing fleet or parts for a generation the manufacturer has moved on from. Send the model or the full configuration and we will work from that.",
    image: "/img/cat-servers.webp",
    imageAlt: "Illustration of three stacked rack servers with front drive bays",
    examples: [
      { title: "Rack servers", items: ["General-purpose servers", "Storage servers", "Edge servers"] },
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
      "Storage orders often stall on one capacity or one firmware revision. Give us the model number and the quantity and we will look for a matching lot, not a loose substitute.",
    image: "/img/cat-storage.webp",
    imageAlt: "Illustration of stacked solid state drives beside a row of memory modules",
    examples: [
      { title: "Solid state", items: ["Enterprise SSDs", "Boot drives", "Client SSDs"] },
      { title: "Memory", items: ["Server memory", "Workstation memory", "Desktop and laptop memory"] },
      { title: "Capacity", items: ["Enterprise hard drives", "Storage arrays", "Expansion shelves"] },
    ],
    specify: ["Exact model number, including suffix", "Interface and form factor", "Quantity and condition"],
    brands: ["samsung", "micron", "kingston", "western-digital", "seagate", "dell", "hpe"],
  },
  {
    slug: "networking",
    name: "Networking",
    short: "Networking",
    line: "Switches, adapters, optics and cabling from the office to the data center.",
    intro:
      "Switches are only useful when the optics and cables arrive with them. We quote the whole link, port by port, so it works on the day it lands.",
    image: "/img/cat-networking.webp",
    imageAlt: "Illustration of stacked network switches with a ribbon of orange cables",
    examples: [
      { title: "Switches and routers", items: ["Data center switches", "Campus switches", "Routers"] },
      { title: "Optics and cables", items: ["Optical transceivers", "Direct attach cables", "Fiber cables"] },
      { title: "Adapters", items: ["Network adapters", "Storage adapters", "Wireless access points"] },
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
      { title: "Core parts", items: ["Processors", "Motherboards", "Graphics cards"] },
      { title: "Power and cooling", items: ["Power supplies", "Air coolers", "Liquid cooling"] },
      { title: "Workstation parts", items: ["Professional graphics", "Workstation boards", "Chassis"] },
    ],
    specify: ["Tray or retail boxed", "Exact model and revision", "Quantity per model"],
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
      { title: "Cameras", items: ["Action cameras", "360-degree cameras", "Drones and stabilizers"] },
      { title: "Mobile", items: ["Smartphones", "Smartwatches", "Tablets", "Chargers"] },
      { title: "Computing", items: ["Laptops", "Keyboards and mice", "Webcams and headsets"] },
    ],
    specify: ["Model, color and storage size", "Region or plug type", "Factory sealed or open box"],
    brands: ["gopro", "insta360", "dji", "apple", "samsung", "google", "sony", "logitech"],
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
