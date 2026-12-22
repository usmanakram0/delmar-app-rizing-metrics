export type ServiceCard = {
  title: string
  copy: string
  href?: string
  ready?: boolean
}

export type FaqItem = {
  q: string
  a: string
}

export type ServiceHubContent = {
  eyebrow: string
  title: string
  copy: string
  image: string
  imageAlt: string
  introTitle: string
  intro: string
  services: ServiceCard[]
  faqs: FaqItem[]
}

export type ServiceDetailContent = {
  eyebrow: string
  title: string
  copy: string
  image: string
  imageAlt: string
  parentHref: string
  parentLabel: string
  body: string
  included: string[]
  faqs: FaqItem[]
}

export const roofingHub: ServiceHubContent = {
  eyebrow: "Roofing",
  title: "Roofing for Delaware homes and businesses",
  copy: "Residential and commercial roof installation, repair, and replacement built for wind, humidity, and coastal weather.",
  image: "/images/house-roof.jpg",
  imageAlt: "Finished roof on a Delaware home",
  introTitle: "Roofing that holds up to local weather",
  intro:
    "Delmar Roofing and Siding handles roofing for homes and businesses across Magnolia, Dover, and nearby Delaware communities. From a leaking section to a full replacement, the work is planned around the property, explained in plain language, and finished with a clean jobsite.",
  services: [
    {
      title: "Roof Replacement",
      copy: "Full roof replacement when patching is no longer the right answer.",
      href: "/services/roofing/roof-replacement",
      ready: true,
    },
    {
      title: "Roof Repair",
      copy: "Leak, shingle, and flashing repairs during business hours.",
    },
    {
      title: "Commercial Roofing",
      copy: "Roofing for businesses and property owners who need reliable scheduling.",
    },
    {
      title: "Emergency Roof Repair",
      copy: "Storm damage and urgent leak response during business hours.",
    },
  ],
  faqs: [
    {
      q: "Do you handle both residential and commercial roofing?",
      a: "Yes. Delmar Roofing and Siding works on homes and commercial properties across the local service area.",
    },
    {
      q: "What is included in a roof replacement?",
      a: "We inspect the existing roof, remove old material, evaluate the decking, install the new system, and clean up the site.",
    },
    {
      q: "Do you offer emergency roof repair?",
      a: "We respond to storm damage and urgent leaks during business hours. Call (410) 310-7072 for current availability.",
    },
  ],
}

export const sidingHub: ServiceHubContent = {
  eyebrow: "Siding",
  title: "Siding that seals and refreshes the exterior",
  copy: "Siding installation, repair, and replacement for homes and businesses that need better moisture protection and a cleaner finished look.",
  image: "/images/house-exterior.jpg",
  imageAlt: "Home exterior with finished siding",
  introTitle: "Siding built for humidity, rain, and freeze-thaw cycles",
  intro:
    "Worn, cracked, or failing siding lets moisture reach the walls behind it. We inspect the existing exterior, talk through material options, and install or repair siding so the home stays protected and looks finished.",
  services: [
    {
      title: "Siding Installation",
      copy: "New siding for homes that need a full exterior refresh.",
      href: "/services/siding/siding-installation",
      ready: true,
    },
    {
      title: "Siding Repair",
      copy: "Section repairs for storm damage, rot, and weather-worn panels.",
    },
    {
      title: "Siding Replacement",
      copy: "Full replacement when repairs can no longer keep the walls dry.",
    },
  ],
  faqs: [
    {
      q: "Can you repair damaged siding sections?",
      a: "Yes. If the damage is limited, a repair may be enough. Widespread cracking, warping, or moisture stains usually means replacement is the better choice.",
    },
    {
      q: "Do you inspect the wall surface before installing new siding?",
      a: "Yes. We look at the existing exterior first so moisture damage, soft sheathing, or loose trim can be addressed before new panels go up.",
    },
    {
      q: "Do you offer financing for siding work?",
      a: "Financing is available for qualifying projects. Ask during your estimate for current options.",
    },
  ],
}

export const guttersHub: ServiceHubContent = {
  eyebrow: "Gutters",
  title: "Gutters that move water away from the house",
  copy: "Gutter installation, repair, cleaning, and maintenance that protect the roof, siding, landscaping, and foundation.",
  image: "/images/gutter.jpg",
  imageAlt: "Gutter installation on a home",
  introTitle: "Drainage sized for Delaware rain",
  intro:
    "Gutters only work when they are sized, pitched, and cleared well enough to carry storm water away from the house. We install new systems, repair failing ones, and keep existing gutters moving water instead of dumping it against the foundation.",
  services: [
    {
      title: "Gutter Installation",
      copy: "New gutter systems sized for the roof and local rainfall.",
      href: "/services/gutters/gutter-installation",
      ready: true,
    },
    {
      title: "Gutter Repair",
      copy: "Leak, sag, and storm-damage repairs for existing systems.",
    },
    {
      title: "Gutter Cleaning",
      copy: "Clearing debris so water can keep moving through the system.",
    },
  ],
  faqs: [
    {
      q: "Can you install new gutters on my home?",
      a: "Yes. We install new gutter systems sized for the roof, slope, and drainage needs of the property.",
    },
    {
      q: "What causes gutter damage?",
      a: "Heavy storms, debris buildup, age, and failing fasteners can all leave gutters leaking, sagging, or pulling away from the fascia.",
    },
    {
      q: "How often should gutters be maintained?",
      a: "Regular cleaning and inspection help prevent clogs and water damage. The right schedule depends on nearby trees and how quickly debris collects.",
    },
  ],
}

export const decksHub: ServiceHubContent = {
  eyebrow: "Decks",
  title: "Decks built for everyday outdoor living",
  copy: "Deck construction, repair, and finishing work with a clean structure, safe railings, and a finished look.",
  image: "/images/house-deck.jpg",
  imageAlt: "Home with a finished outdoor deck",
  introTitle: "Outdoor space that stays solid through the seasons",
  intro:
    "A deck has to handle humidity, freeze-thaw cycles, and daily use. We build new decks, repair worn structures, and help homeowners keep outdoor living space safe and presentable.",
  services: [
    {
      title: "Deck Construction",
      copy: "Custom deck builds matched to the home and yard.",
      href: "/services/decks/deck-construction",
      ready: true,
    },
    {
      title: "Deck Repair",
      copy: "Board, railing, stair, and structural repairs.",
    },
    {
      title: "Deck Staining & Sealing",
      copy: "Finish work that helps protect wood from moisture and sun.",
    },
  ],
  faqs: [
    {
      q: "Do you build custom decks?",
      a: "Yes. We design and build decks matched to the home, yard grade, and how the space will be used.",
    },
    {
      q: "Can you repair a damaged deck?",
      a: "Yes. We repair worn boards, railings, stairs, and structural issues when the frame can still be saved.",
    },
    {
      q: "Do decks need regular maintenance?",
      a: "Yes. Inspection, cleaning, and finish work help extend the life of a wood deck in Delaware weather.",
    },
  ],
}

export const roofReplacement: ServiceDetailContent = {
  eyebrow: "Roofing",
  title: "Roof Replacement",
  copy: "Full roof replacement for homes that need more than another patch.",
  image: "/images/roofer.jpg",
  imageAlt: "Roofer working on a residential roof",
  parentHref: "/services/roofing",
  parentLabel: "Roofing",
  body: "When a roof is leaking in more than one place, losing shingles, or showing widespread wear, replacement is usually the clearer path. We inspect the existing roof and decking, remove the old material, install a new system selected for Delaware wind and moisture, and walk the finished work with you.",
  included: [
    "Stops active leaks and protects the decking and interior from further water damage.",
    "New roofing selected for nor’easters, heavy rain, and humid summer conditions.",
    "Decking evaluation during tear-off so hidden rot can be addressed before it spreads.",
    "One family-run point of contact from the first inspection through final cleanup.",
  ],
  faqs: [
    {
      q: "How do I know if I need a replacement instead of a repair?",
      a: "A replacement is usually the right call when damage is widespread: missing or curling shingles, granule loss, ceiling stains, or repeated leaks after earlier patches.",
    },
    {
      q: "What does the replacement process look like?",
      a: "We inspect the roof and decking, remove the old material, repair damaged decking if needed, install the new system, and complete a final walkthrough.",
    },
    {
      q: "Will a new roof hold up to nor’easters?",
      a: "Roofing installed for Delaware conditions is selected and detailed to handle wind and wind-driven rain. Edges, valleys, and flashing are where that protection is built.",
    },
  ],
}

export const sidingInstallation: ServiceDetailContent = {
  eyebrow: "Siding",
  title: "Siding Installation",
  copy: "New siding for homes with worn, cracked, or failing exteriors.",
  image: "/images/house-exterior.jpg",
  imageAlt: "Home with newly finished siding",
  parentHref: "/services/siding",
  parentLabel: "Siding",
  body: "New siding is both protection and appearance. We inspect the existing exterior, help you choose a material that fits the house and local weather, then handle removal, prep, and installation. Hidden issues such as deteriorated trim or loose seams are addressed before the new siding goes on.",
  included: [
    "A tighter exterior that helps keep moisture away from the walls.",
    "Materials selected to handle humidity, storms, and seasonal temperature swings.",
    "A cleaner, more finished look that improves curb appeal.",
    "Jobsite cleanup after the installation is complete.",
  ],
  faqs: [
    {
      q: "How do I know if I need new siding or a repair?",
      a: "If damage is limited to one or two areas, a repair may be enough. Widespread cracking, warping, or moisture stains across multiple walls usually points to replacement.",
    },
    {
      q: "Will you inspect the wall surface first?",
      a: "Yes. We inspect the existing exterior before installation so moisture damage or structural issues can be addressed before new siding goes up.",
    },
    {
      q: "Can siding be combined with other exterior work?",
      a: "Yes. Many homeowners schedule siding with roofing, gutters, or trim work so the exterior can be finished together.",
    },
  ],
}

export const gutterInstallation: ServiceDetailContent = {
  eyebrow: "Gutters",
  title: "Gutter Installation",
  copy: "New gutter systems that carry rain away from the roof, siding, and foundation.",
  image: "/images/gutter.jpg",
  imageAlt: "Worker installing a gutter",
  parentHref: "/services/gutters",
  parentLabel: "Gutters",
  body: "A gutter system has to match the roof. We look at roof area, slope, and where water wants to go, then install gutters and downspouts sized for heavy summer storms and nor’easter rain. The goal is simple: keep water moving away from the fascia, siding, landscaping, and foundation.",
  included: [
    "Water directed away from the foundation instead of pooling at the base of the house.",
    "Protection for fascia boards and siding from overflow and standing water.",
    "Downspouts placed and sized for heavy rainfall, not only light showers.",
    "A properly pitched install that reduces standing water and sagging over time.",
  ],
  faqs: [
    {
      q: "Do I need new gutters or just a repair?",
      a: "We inspect the current system first. Pulling fascia, cracked seams, and overflow after storms are common signs that replacement is the better call.",
    },
    {
      q: "What gutter size is right for my home?",
      a: "The right size depends on roof area, pitch, and how much rain the property sees. Undersized gutters overflow in heavy storms.",
    },
    {
      q: "Will new gutters help protect the foundation?",
      a: "Yes. A properly installed system moves water away from the foundation instead of letting it collect along the base of the house.",
    },
  ],
}

export const deckConstruction: ServiceDetailContent = {
  eyebrow: "Decks",
  title: "Deck Construction",
  copy: "Custom deck builds that add usable outdoor living space.",
  image: "/images/house-deck.jpg",
  imageAlt: "Finished deck on a home",
  parentHref: "/services/decks",
  parentLabel: "Decks",
  body: "A new deck adds living space to the house. We review the yard, how you want to use the space, and whether an attached or freestanding build fits better. Then we handle framing, decking, railings, and stairs through to a finished, usable outdoor area.",
  included: [
    "Layout and sizing matched to the home and yard.",
    "Structural framing built for humidity and seasonal temperature shifts.",
    "Footing and ledger details that reduce long-term moisture problems.",
    "Railings and stairs finished for safe everyday use.",
  ],
  faqs: [
    {
      q: "Do you build both attached and freestanding decks?",
      a: "Yes. The right approach depends on the yard, the house, and how you plan to use the space.",
    },
    {
      q: "Why does footing depth matter?",
      a: "Footings that are too shallow can shift during freeze and thaw cycles. Getting the foundation right protects the whole deck.",
    },
    {
      q: "How do I get a deck estimate?",
      a: "Call (410) 310-7072 or send a request through the contact page. We look at the property in person before preparing a proposal.",
    },
  ],
}

export const projectItems = [
  {
    title: "Roof replacement",
    category: "Roofing",
    image: "/images/house-roof.jpg",
    alt: "Completed roof on a home",
  },
  {
    title: "Roofing crew work",
    category: "Roofing",
    image: "/images/roofer.jpg",
    alt: "Roofer installing shingles",
  },
  {
    title: "Siding and exterior",
    category: "Siding",
    image: "/images/house-exterior.jpg",
    alt: "Finished home exterior",
  },
  {
    title: "Gutter installation",
    category: "Gutters",
    image: "/images/gutter.jpg",
    alt: "Gutter installation in progress",
  },
  {
    title: "Deck construction",
    category: "Decks",
    image: "/images/house-deck.jpg",
    alt: "Home with a finished deck",
  },
] as const
