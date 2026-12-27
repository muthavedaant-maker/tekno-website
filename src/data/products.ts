export type Product = {
  slug: string;
  name: string;
  brand: string;
  brandName: string;
  category: string;
  part: string;
  line: string;
  image: string;
  imageAlt: string;
  featured: boolean;
  note?: string;
  specs: [string, string][];
  applications: string[];
  request: string;
  related: string[];
  source: { label: string; url: string };
};

/** Specifications come from the manufacturer pages in `source`. Recheck them before editing. */
export const products: Product[] = [
  {
    slug: "nvidia-hgx-h200",
    name: "NVIDIA HGX H200",
    brand: "nvidia",
    brandName: "NVIDIA",
    category: "ai-gpu-infrastructure",
    part: "Four-GPU and eight-GPU boards",
    line: "The baseboard inside eight-GPU H200 servers.",
    image: "/img/p-hgx.webp",
    imageAlt: "Illustration of an eight-GPU baseboard",
    featured: true,
    note: "HGX H200 is a multi-GPU board that ships inside a complete server from a system manufacturer. If you need individual accelerators, see NVIDIA H200.",
    specs: [
      ["Configurations", "Four or eight H200 SXM GPUs"],
      ["GPU memory, eight-GPU board", "1.1 TB total, HBM3e"],
      ["Memory per GPU", "141 GB HBM3e"],
      ["Bandwidth per GPU", "4.8 TB/s"],
      ["GPU interconnect", "NVLink, 900 GB/s per GPU"],
      ["Power per GPU", "Up to 700 W, configurable"],
    ],
    applications: ["Training and fine-tuning large models", "High-volume inference", "Scientific computing"],
    request: "Request pricing for a complete HGX H200 server. Include the server brand, CPU, memory, storage and network options you prefer, along with quantity and destination.",
    related: ["nvidia-h200", "nvidia-connectx-7", "samsung-pm9a3-15-36tb"],
    source: { label: "NVIDIA H200", url: "https://www.nvidia.com/en-us/data-center/h200/" },
  },
  {
    slug: "geforce-rtx-5090",
    name: "GeForce RTX 5090",
    brand: "nvidia",
    brandName: "NVIDIA",
    category: "ai-gpu-infrastructure",
    part: "Founders Edition and partner cards",
    line: "32 GB flagship card for creators, AI developers and system builders.",
    image: "/img/p-rtx5090.webp",
    imageAlt: "Illustration of a dual-fan graphics card",
    featured: true,
    specs: [
      ["Memory", "32 GB GDDR7"],
      ["Memory interface", "512-bit"],
      ["CUDA cores", "21,760"],
      ["Total graphics power", "575 W"],
      ["Interface", "PCI Express Gen 5"],
      ["Display outputs", "3 x DisplayPort, 1 x HDMI"],
    ],
    applications: ["Workstation builds", "Local AI development", "Rendering and video", "Retail and resale"],
    request: "Request pricing for RTX 5090 cards. Name the board partner if it matters, and tell us the quantity and destination.",
    related: ["nvidia-h200", "nvidia-hgx-h200", "gopro-hero13-black"],
    source: { label: "NVIDIA GeForce RTX 5090", url: "https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5090/" },
  },
  {
    slug: "dell-poweredge-r760",
    name: "Dell PowerEdge R760",
    brand: "dell",
    brandName: "Dell Technologies",
    category: "enterprise-servers",
    part: "Configured to order",
    line: "Two-socket 2U server for virtualization, databases and mixed workloads.",
    image: "/img/p-r760.webp",
    imageAlt: "Illustration of a 2U rack server with front drive bays",
    featured: true,
    specs: [
      ["Form factor", "2U rack"],
      ["Processors", "Up to two 4th or 5th Gen Intel Xeon Scalable"],
      ["Memory", "32 DDR5 RDIMM slots, up to 8 TB"],
      ["Front storage", "Up to 24 x 2.5-inch or 12 x 3.5-inch drives"],
      ["Expansion", "Up to 8 PCIe slots, Gen 4 and Gen 5"],
      ["GPU options", "Up to two double-wide or six single-wide"],
    ],
    applications: ["Virtualization", "Databases", "Software-defined storage", "Fleet expansion"],
    request: "Request pricing for PowerEdge R760 servers. Send a full configuration or a service tag to match, with quantity and destination.",
    related: ["samsung-pm9a3-15-36tb", "nvidia-connectx-7", "nvidia-hgx-h200"],
    source: { label: "Dell PowerEdge R760 spec sheet", url: "https://www.delltechnologies.com/asset/it-it/products/servers/technical-support/poweredge-r760-spec-sheet.pdf" },
  },
  {
    slug: "samsung-pm9a3-15-36tb",
    name: "Samsung PM9A3 15.36TB",
    brand: "samsung",
    brandName: "Samsung",
    category: "memory-storage",
    part: "MZQL215THBLA",
    line: "High-capacity U.2 NVMe drive for read-heavy servers.",
    image: "/img/p-pm9a3.webp",
    imageAlt: "Illustration of a 2.5-inch enterprise solid state drive",
    featured: true,
    specs: [
      ["Capacity", "15.36 TB"],
      ["Form factor", "U.2, 2.5-inch"],
      ["Interface", "PCIe 4.0 x4, NVMe"],
      ["Sequential read", "Up to 6,800 MB/s"],
      ["Sequential write", "Up to 4,000 MB/s"],
      ["Endurance", "1 drive write per day for 5 years"],
    ],
    applications: ["All-flash servers", "Content delivery", "AI data staging", "Replacement stock"],
    request: "Request pricing for PM9A3 drives. Include the full part number with suffix if you are matching existing stock, plus quantity and destination.",
    related: ["dell-poweredge-r760", "nvidia-connectx-7", "nvidia-hgx-h200"],
    source: { label: "StorageReview, Samsung PM9A3", url: "https://www.storagereview.com/review/samsung-pm9a3-ssd-review" },
  },
  {
    slug: "nvidia-connectx-7",
    name: "NVIDIA ConnectX-7",
    brand: "mellanox",
    brandName: "NVIDIA Mellanox",
    category: "networking",
    part: "Part number depends on ports",
    line: "Network adapters up to 400 Gb/s for InfiniBand and Ethernet clusters.",
    image: "/img/p-cx7.webp",
    imageAlt: "Illustration of a network adapter card with heatsink",
    featured: true,
    specs: [
      ["Throughput", "Up to 400 Gb/s"],
      ["Ports", "One, two or four, by model"],
      ["Connectors", "OSFP, QSFP112 or SFP56, by model"],
      ["Host interface", "PCIe Gen 5.0 x16"],
      ["Form factors", "PCIe HHHL and FHHL, OCP 3.0"],
    ],
    applications: ["GPU cluster fabrics", "Storage networks", "Low-latency compute"],
    request: "Request pricing for ConnectX-7 adapters. Tell us the port count, connector and protocol, and whether you need matching cables or optics.",
    related: ["nvidia-hgx-h200", "dell-poweredge-r760", "samsung-pm9a3-15-36tb"],
    source: { label: "NVIDIA ConnectX-7 user manual", url: "https://networking-docs.nvidia.com/connectx7hw/introduction" },
  },
  {
    slug: "gopro-hero13-black",
    name: "GoPro HERO13 Black",
    brand: "gopro",
    brandName: "GoPro",
    category: "consumer-electronics",
    part: "CHDHX-131",
    line: "Waterproof 5.3K action camera for retail and corporate orders.",
    image: "/img/p-hero13.webp",
    imageAlt: "Illustration of a black action camera",
    featured: true,
    specs: [
      ["Video", "Up to 5.3K at 60 fps"],
      ["Photo", "27 MP"],
      ["Battery", "1,900 mAh Enduro"],
      ["Waterproof", "To 33 ft (10 m)"],
      ["Lenses", "Detects HB-Series lenses, sold separately"],
    ],
    applications: ["Retail restocking", "Corporate programs", "Rental fleets"],
    request: "Request wholesale pricing for HERO13 Black. Tell us the quantity, destination and whether units must be factory sealed.",
    related: ["geforce-rtx-5090", "samsung-pm9a3-15-36tb", "dell-poweredge-r760"],
    source: { label: "GoPro HERO13 Black", url: "https://gopro.com/en/us/shop/cameras/buy/hero13black/CHDHX-131-master.html" },
  },
  {
    slug: "nvidia-h200",
    name: "NVIDIA H200",
    brand: "nvidia",
    brandName: "NVIDIA",
    category: "ai-gpu-infrastructure",
    part: "H200 SXM and H200 NVL",
    line: "141 GB data center accelerator, as a module or a PCIe card.",
    image: "/img/p-h200.webp",
    imageAlt: "Illustration of a single GPU module with a tall heatsink",
    featured: false,
    note: "H200 SXM modules install only in HGX servers. H200 NVL is a dual-slot PCIe card for standard servers. Tell us which one fits your system, or ask us for a complete server.",
    specs: [
      ["Memory", "141 GB HBM3e"],
      ["Memory bandwidth", "4.8 TB/s"],
      ["Form factors", "SXM module, or dual-slot PCIe (NVL)"],
      ["Power", "Up to 700 W (SXM) or 600 W (NVL)"],
      ["Interconnect", "NVLink 900 GB/s, PCIe Gen 5 128 GB/s"],
      ["Multi-Instance GPU", "Up to 7 instances"],
    ],
    applications: ["Large language model inference", "Training clusters", "Scientific computing"],
    request: "Request pricing for NVIDIA H200 accelerators or an integrated GPU server. Include the configuration, quantity and destination so our team can check availability and applicable export requirements.",
    related: ["nvidia-hgx-h200", "nvidia-connectx-7", "dell-poweredge-r760"],
    source: { label: "NVIDIA H200", url: "https://www.nvidia.com/en-us/data-center/h200/" },
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const featured = products.filter((p) => p.featured);
