export const site = {
  name: "Tekno Sales Corp",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://teknoinc.com",
  description:
    "U.S.-based independent technology distributor. Source enterprise hardware, AI infrastructure and consumer electronics through one representative.",
  email: "sales@teknoinc.com",
  phone: "954-551-5389",
  phoneHref: "tel:+19545515389",
  /** City only. Never publish a street address for the office. */
  office: "Parkland, FL",
  warehouse: ["1915 N Orange Blossom Trl", "Orlando, FL 32804"],
  people: [
    { name: "Mahesh Mutha", phone: "954-551-5389", email: "maheshm@teknoinc.com" },
    { name: "Dhruv Mutha", phone: "954-803-8278", email: "dhruv@teknoinc.com" },
  ],
} as const;

/** True in the GitHub Pages build, which has no server to receive forms. */
export const staticSite = Boolean(process.env.NEXT_PUBLIC_STATIC_SITE);

/** Address of a file in public/, for hosts that serve the site from a subfolder. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

export const telHref = (phone: string) => `tel:+1${phone.replace(/\D/g, "")}`;
