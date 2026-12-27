export type Solution = {
  slug: string; name: string; line: string; intro: string; image: string; imageAlt: string;
  you: string[]; we: string[]; cta: { label: string; href: string };
};

const quote = { label: "Request a Quote", href: "/request-a-quote" };

export const solutions: Solution[] = [
  {
    slug: "global-sourcing",
    name: "Global sourcing",
    line: "Find parts your local suppliers cannot.",
    intro: "When local stock runs out, supplier representatives often still know where units are. We ask them directly and come back with real options.",
    image: "/img/cat-storage.webp",
    imageAlt: "Illustration of enterprise drives and memory modules",
    you: ["Part numbers or a description of the job", "Quantity and condition you will accept", "Destination and the date you need it"],
    we: ["Contact supplier representatives", "Confirm specifications, stock and lead time", "Negotiate cost and terms", "Send one quote you can act on"],
    cta: quote,
  },
  {
    slug: "bulk-procurement",
    name: "Bulk procurement",
    line: "One list, several brands, one order.",
    intro: "Large orders usually mean five vendors, five invoices and five delivery dates. Send us the whole list and deal with one representative instead.",
    image: "/img/cat-servers.webp",
    imageAlt: "Illustration of stacked rack servers",
    you: ["A spreadsheet or pasted list of parts", "Target prices, if you have them", "Delivery schedule and any substitutes you accept"],
    we: ["Match every line to a manufacturer part", "Negotiate volume pricing across suppliers", "Flag shortages early and suggest options", "Coordinate one delivery plan"],
    cta: quote,
  },
  {
    slug: "it-asset-recovery",
    name: "IT asset recovery",
    line: "Turn surplus hardware into a sale.",
    intro: "Decommissioned servers, canceled projects and overstock lose value every month they sit. Tell us what you have and we will look for a buyer.",
    image: "/img/quality.webp",
    imageAlt: "Illustration of rows of enterprise drives laid out for inspection",
    you: ["An inventory list with quantities and condition", "Photos and ownership documents where they apply", "Stock location and asking price, if you have one"],
    we: ["Review the list and ask any questions", "Assess demand and value", "Agree terms with you before anything moves", "Coordinate pickup and paperwork"],
    cta: { label: "Submit Your Inventory", href: "/sell-to-us" },
  },
  {
    slug: "international-fulfillment",
    name: "International fulfillment",
    line: "Freight, documents and export checks in one place.",
    intro: "Hardware that crosses a border needs the right paperwork before it leaves. We plan freight and documentation alongside the order, not after it.",
    image: "/img/warehouse.webp",
    imageAlt: "Illustration of palletized cartons in a warehouse aisle",
    you: ["Delivery address and importer details", "End user and end use, where required", "Preferred freight forwarder, if you have one"],
    we: ["Check applicable export requirements", "Prepare commercial documents", "Coordinate packing and freight", "Share tracking and delivery updates"],
    cta: quote,
  },
];

export type Industry = { slug: string; name: string; line: string; need: string; example: string[]; how: string; image: string; imageAlt: string };

export const industries: Industry[] = [
  {
    slug: "data-centers", name: "Data centers", line: "Capacity that has to land on a date.",
    need: "AI companies, cloud providers and colocation operators need exact specifications and delivery that fits a build schedule.",
    example: ["Eight-GPU H200 servers", "ConnectX-7 adapters", "15.36TB NVMe drives", "QSFP cables and optics"],
    how: "We quote compute, storage and networking together so the pieces are compatible and arrive in a useful order.",
    image: "/img/cat-ai.webp", imageAlt: "Illustration of an eight-GPU baseboard",
  },
  {
    slug: "system-integrators", name: "System integrators", line: "The same part, fifty times over.",
    need: "Builders need consistent components, volume pricing and the option to reorder the same configuration later.",
    example: ["100 GeForce RTX 5080 cards", "100 GeForce RTX 5070 Ti cards", "Matching power supplies", "DDR5 memory kits"],
    how: "We confirm revisions and packaging before you commit, and keep your list on file for the next build.",
    image: "/img/cat-components.webp", imageAlt: "Illustration of a workstation motherboard",
  },
  {
    slug: "resellers", name: "Resellers and retailers", line: "Stock your customers are asking for.",
    need: "Wholesalers, electronics retailers and resellers need sealed goods, regional versions and pricing that leaves room for margin.",
    example: ["250 GoPro HERO13 cameras", "300 Insta360 cameras", "Pixelsnap chargers", "Laptops and tablets"],
    how: "We check region, packaging and warranty scope up front so there are no surprises on the shelf.",
    image: "/img/cat-consumer.webp", imageAlt: "Illustration of cameras, phones and a smartwatch",
  },
  {
    slug: "enterprises", name: "Enterprises", line: "Refresh, expand or keep the old fleet running.",
    need: "IT and procurement teams, along with managed service providers, need matching hardware, clear terms and one person to call.",
    example: ["PowerEdge servers to match a fleet", "Replacement drives and memory", "Switches and optics", "Employee laptops"],
    how: "Send a service tag, a parts list or a rough requirement. One representative takes it from there.",
    image: "/img/cat-servers.webp", imageAlt: "Illustration of rack servers",
  },
];

export const getSolution = (s: string) => solutions.find((x) => x.slug === s);
export const getIndustry = (s: string) => industries.find((x) => x.slug === s);
