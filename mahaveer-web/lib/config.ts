export const siteConfig = {
  name: "Mahaveer Papers",
  // Positioning per Aug 2026 revision brief: Mahaveer is a speciality-paper
  // merchant, stockist, curator and distributor — not a manufacturer.
  tagline: "Speciality-paper sourcing, stocking and distribution since 1992.",
  description:
    "Since 1992, Mahaveer Papers has helped printers, designers, packaging converters and brands choose the right paper for every idea — curated global ranges, ready stock and practical print guidance.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://mahaveerpapers.com",
  contact: {
    // Landlines removed: calls go to the head-office mobile
    phones: [] as string[],
    // Calls go to the head-office mobile; WhatsApp chats go to the WhatsApp Business number that runs kora
    phone: "+91 81052 09002",
    whatsapp: "+91 91876 34069",
    emails: ["sales@mahaveerpapers.com", "mppapier@yahoo.co.in"],
  },
  hours: "Mon–Sat, 10am–7pm",
  offices: [
    {
      name: "Mahaveer Papers Head Office (Bengaluru)",
      address: "Vasti Mall, No. 110, Cottonpet Main Road, Bengaluru 560053",
      phone: "+91 81052 09002",
      email: "mppapier@yahoo.co.in",
    },
    {
      name: "Mahaveer Papers Ahmedabad Branch",
      address: "D-11, Sumel Business Park 6, Dudheshwar, Ahmedabad 380004",
      phone: "+91 73595 65678",
      email: "bhavik@mahaveerpapers.com",
    },
  ],
  social: {
    facebook: "#",
    instagram: "#",
    linkedin: "#",
  },
  nav: [
    { label: "About", href: "/about" },
    { label: "Products", href: "/products" },
    { label: "DigiLux", href: "/digilux" },
    { label: "Sustainability", href: "/sustainability" },
    { label: "Blog", href: "/blog" },
  ],
  // Homepage proof facts — revision brief: static, not animated counters
  // (an animated count-up briefly rendered as "0" / "0+" before settling).
  stats: ["Since 1992", "30+ Years of Expertise", "2 Locations"],
} as const;
