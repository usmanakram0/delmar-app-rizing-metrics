export const site = {
  name: "Delmar Roofing and Siding",
  legalName: "Delmar Roofing and Siding, LLC",
  phone: "(410) 310-7072",
  phoneHref: "tel:+14103107072",
  email: "chip@del-marroofing.com",
  address: "68 Covenant Lane, Magnolia, DE 19962",
  hours: [
    { day: "Monday – Friday", time: "7:30 AM – 6:00 PM" },
    { day: "Saturday", time: "9:00 AM – 3:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],
} as const

export const serviceAreas = [
  "Magnolia",
  "Dover",
  "Camden",
  "Wyoming",
  "Smyrna",
  "Milford",
  "Lewes",
  "Rehoboth Beach",
] as const

export const nav = {
  services: [
    {
      label: "Roofing",
      href: "/services/roofing",
      children: [
        { label: "Roof Replacement", href: "/services/roofing/roof-replacement", ready: true },
        { label: "Roof Repair", href: "#", ready: false },
        { label: "Commercial Roofing", href: "#", ready: false },
        { label: "Emergency Roof Repair", href: "#", ready: false },
      ],
    },
    {
      label: "Siding",
      href: "/services/siding",
      children: [
        { label: "Siding Installation", href: "/services/siding/siding-installation", ready: true },
        { label: "Siding Repair", href: "#", ready: false },
        { label: "Siding Replacement", href: "#", ready: false },
      ],
    },
    {
      label: "Gutters",
      href: "/services/gutters",
      children: [
        { label: "Gutter Installation", href: "/services/gutters/gutter-installation", ready: true },
        { label: "Gutter Repair", href: "#", ready: false },
        { label: "Gutter Cleaning", href: "#", ready: false },
      ],
    },
    {
      label: "Decks",
      href: "/services/decks",
      children: [
        { label: "Deck Construction", href: "/services/decks/deck-construction", ready: true },
        { label: "Deck Repair", href: "#", ready: false },
        { label: "Deck Staining & Sealing", href: "#", ready: false },
      ],
    },
  ],
} as const

export const reviews = [
  {
    name: "William Sullivan",
    date: "November 2026",
    rating: 5,
    quote:
      "From the initial contact through the design process and installation of our deck, all aspects of working with Del Mar Roofing and Siding were excellent. We love our new deck and wouldn’t hesitate to recommend Chip and his team for any service.",
  },
  {
    name: "Judy Macey",
    date: "November 2026",
    rating: 5,
    quote:
      "After some storm damage, I am so grateful to have discovered this company. Chip was extremely helpful and professional in resolving the issue quickly and for a reasonable price. He replaced the parts that had blown off the very next day after I called!",
  },
  {
    name: "Gary Brooks",
    date: "October 2026",
    rating: 5,
    quote:
      "My experience with Chip was exceptional. He replaced two outdoor bathroom fan and dryer vent covers for a very reasonable price. When I noticed later on some issues with airflow out of the vents, he promptly came back to troubleshoot and fixed both issues on the spot. He goes above and beyond to make sure you are satisfied.",
  },
  {
    name: "Gail Wersten",
    date: "August 2026",
    rating: 5,
    quote:
      "Excellent experience from start to finish. Chip and his crew are professional, dependable and offer quality workmanship. They did a great job, communicated well and left everything clean when finished. We’re very pleased with our new roof.",
  },
  {
    name: "Sujin Xavier",
    date: "August 2025",
    rating: 5,
    quote:
      "From start to finish, Chip was absolutely fantastic to work with—friendly, professional, and extremely knowledgeable. He took the time to explain everything clearly and made sure I understood the entire process. His crew was polite, hardworking, and very professional throughout the project.",
  },
] as const
