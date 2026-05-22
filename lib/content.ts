export const brand = {
  name: "PENUMBRA",
  year: "2026"
};

export const nav = {
  logo: "PENUMBRA",
  cartLabel: "CART",
  cta: "Buy passes"
};

export const hero = {
  sub: "Three nights in the shadow of what comes next — sound, light, and machines learning to dream.",
  word: "PENUMBRA",
  // source: Pexels (free commercial). next/image, correct ratios, lazy load, real alt text, grayscale filter applied.
  image: {
    src: "/images/hero/image.jpg",
    alt: "Dramatic snow mountain peak casting shadows in deep twilight",
    width: 1920,
    height: 1080
  }
};

export const location = {
  heading: "The Location",
  body: [
    "Penumbra lives in the half-light — the band between total dark and full sun, where the old rules quietly stop applying.",
    "The only place built for the conversation between everything that was and everything about to be."
  ],
  coords: "36° 10' 30\" N   115° 08' 11\" W",
  images: {
    // source: Pexels (free commercial). next/image, correct ratios, lazy load, real alt text, grayscale filter applied.
    rock: {
      src: "/images/loc-rock/image.jpg",
      alt: "Eroded desert rock formations rising from dry sands",
      width: 940,
      height: 1300
    },
    // source: Pexels (free commercial). next/image, correct ratios, lazy load, real alt text, grayscale filter applied.
    horizon: {
      src: "/images/loc-horizon/image.jpg",
      alt: "Stark and minimal desert dune meeting the flat horizon",
      width: 1400,
      height: 940
    },
    // source: Pexels (free commercial). next/image, correct ratios, lazy load, real alt text, grayscale filter applied.
    space: {
      src: "/images/loc-space/image.jpg",
      alt: "Deep-space cosmic nebula dusted with millions of stars",
      width: 940,
      height: 1300
    }
  }
};

export const passes = {
  heading: "Registration Passes",
  tiers: [
    {
      name: "GENERAL",
      price: "$189.00",
      perks: [
        "3-day festival pass",
        "Parking pass (Lots F–K)",
        "1 drink voucher",
        "1 tent site",
        "Commemorative cup",
        "1 app pass"
      ],
      cta: "Register"
    },
    {
      name: "GENERAL +",
      price: "$289.00",
      perks: [
        "3-day festival pass",
        "Parking pass (Lots A–E)",
        "2 drink vouchers",
        "Tent + sleeping kit",
        "Commemorative cup",
        "1 app pass"
      ],
      cta: "Register"
    },
    {
      name: "VOID VIP",
      price: "$479.00",
      perks: [
        "VIP 3-day pass",
        "VIP parking",
        "2 drink vouchers",
        "Tent + air mattress",
        "Commemorative cup",
        "2 app passes"
      ],
      cta: "Register"
    },
    {
      name: "VOID VIP +",
      price: "$589.00",
      perks: [
        "VIP 3-day pass",
        "VIP parking",
        "3 happy-hour vouchers",
        "Private cabin",
        "Commemorative cup",
        "Front-row at the closing light show"
      ],
      cta: "Register"
    }
  ]
};

export const shop = {
  heading: "Shop the Presale",
  product: {
    name: "MONOLITH TEE",
    price: "$77.77",
    sizes: ["S", "M", "L", "XL"],
    cta: "Add to cart"
  }
};

export const marquee = {
  text: "REGISTER",
  glyphsBetween: true
};

export const footer = {
  brand: "PENUMBRA",
  line: "PENUMBRA — 2026",
  socials: ["Instagram", "YouTube"]
};

export const metadataInfo = {
  title: "PENUMBRA 2026 | Stark Brutalist Festival",
  description: "Three nights in the shadow of what comes next — sound, light, and machines learning to dream. A stark, brutalist, and monochrome cosmic experience.",
  url: "https://psw-template-penumbra.vercel.app",
  ogImage: "/images/hero/image.jpg"
};
