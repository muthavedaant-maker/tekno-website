export const site = {
  name: "Tekno Sales Corp",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://teknoinc.com",
  description:
    "U.S.-based independent technology distributor. Source enterprise hardware, AI infrastructure and consumer electronics through one representative.",
  email: "sales@teknoinc.com",
  phone: "954-903-7811",
  phoneHref: "tel:+19549037811",
  office: ["9370 Meridian Dr E", "Parkland, FL 33076"],
  warehouse: ["1915 N Orange Blossom Trl", "Orlando, FL 32804"],
  people: [
    { name: "Mahesh Mutha", phone: "954-551-5389", email: "maheshm@teknoinc.com" },
    { name: "Dhruv Mutha", phone: "954-803-8278", email: "dhruv@teknoinc.com" },
  ],
} as const;

export const telHref = (phone: string) => `tel:+1${phone.replace(/\D/g, "")}`;
