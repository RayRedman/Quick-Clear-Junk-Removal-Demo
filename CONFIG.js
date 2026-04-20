// ==========================================
// SITE CONFIGURATION
// Quick & Clear Junk Removal — Portland, OR
// ==========================================

const CONFIG = {
  brand: {
    name: "Quick & Clear Junk Removal",
    companySlug: "quick-clear-junk-removal",
    tagline: "Portland's Fast & Affordable Junk Removal",
    phone: "(971) 345-1399",
    phoneRaw: "9713451399",
    email: "info@quickclearjunk.com",
    domain: "quickclearjunk.com",
    trade: "Junk Removal",
    tradeType: "Junk Removal",
    city: "Portland",
    state: "OR",
    address: "Portland, OR",
    fullAddress: "Portland, OR",
    hours: "Open 24 Hours",
    license: "Licensed &#x2022; Insured",
    logo: "assets/clients/active/logo.svg",
    logoIcon: "truck",
    favicon: "/favicon.svg",
    yearEstablished: "",
    googleBusinessUrl: "",
    showAddress: false,
  },

  theme: {
    primaryColor: "#1B2838",
    primaryDark: "#111C28",
    primaryLight: "#2C3E50",
    accentColor: "#E67E22",
    accentDark: "#C96A1A",
    accentLight: "#F39C4D",
    gold: "#E67E22",
    green: "#28A745",
    gradientPrimary: "#1B2838",
    gradientAccent: "#E67E22",
    glassBg: "rgba(255, 255, 255, 1)",
    shadowSoft: "0 4px 20px rgba(0, 0, 0, 0.08)",
    shadowMedium: "0 8px 30px rgba(0, 0, 0, 0.12)",
    shadowStrong: "0 15px 50px rgba(0, 0, 0, 0.15)",
  },

  nav: [
    { label: "Home", href: "index.html" },
    { label: "Our Work", href: "our-work.html" },
    { label: "Services", type: "servicesDropdown" },
    { label: "Service Areas", type: "serviceAreasDropdown" },
    { label: "Contact", href: "contact.html" },
  ],

  topBar: {
    emergencyText: "24/7 Junk Removal &#x2022; Same-Day Service",
    showAddress: false,
    showHours: true,
    phoneLabel: "Call Now - Free Estimate",
  },

  promoBanner: {
    enabled: false,
    text: "",
    linkText: "",
    linkHref: "#quote",
  },

  trustLogos: {
    enabled: true,
    title: "Trusted & Certified",
    logos: [
      { name: "Google", rating: "5.0" },
      { name: "BBB", rating: "A+" },
      { name: "HomeAdvisor", rating: null },
      { name: "Angi", rating: null },
    ],
  },

  seo: {
    home: {
      title: "Quick & Clear Junk Removal | Fast Junk Removal in Portland, OR",
      description: "Portland's fast and affordable junk removal. Furniture, appliances, yard waste, hot tubs, construction debris & more. 5.0★ on Google. 24/7 service. Call (971) 345-1399.",
    },
    about: {
      title: "About Us | Quick & Clear Junk Removal — Portland, OR",
      description: "Meet Quick & Clear Junk Removal — Portland's trusted junk hauling service. Fast, affordable, and available 24/7. Licensed and insured.",
    },
    services: {
      title: "Services | Quick & Clear Junk Removal — Portland, OR",
      description: "Full-service junk removal: furniture, appliances, yard waste, hot tubs, construction debris, estate cleanouts & more in Portland, OR.",
    },
    contact: {
      title: "Contact | Quick & Clear Junk Removal — Portland, OR",
      description: "Need junk removed? Call (971) 345-1399 for same-day service. Free estimates. Available 24/7 in Portland and the surrounding area.",
    },
    serviceArea: {
      title: "Service Areas | Quick & Clear Junk Removal — Portland, OR",
      description: "Junk removal in Portland, Beaverton, Tigard, Lake Oswego, Hillsboro, Gresham, Milwaukie, and the greater Portland metro area.",
    },
    ourWork: {
      title: "Our Work | Quick & Clear Junk Removal — Portland, OR",
      description: "See before and after photos from recent junk removal jobs in Portland. Furniture, appliances, yard debris, and more.",
    },
  },

  images: {
    basePath: "/assets/clients/active/",
    hero: "/assets/clients/active/hero.webp",
    about: "/assets/clients/active/about.webp",
    whyUs: "/assets/clients/active/why-us.webp",
    contact: "/assets/clients/active/contact.webp",
    og: "/assets/clients/active/hero.webp",
    favicon: "/favicon.svg",

    services: {
      "residential-junk-removal": "/assets/clients/active/services/residential.webp",
      "furniture-removal": "/assets/clients/active/services/furniture-removal.webp",
      "appliance-mattress-removal": "/assets/clients/active/services/mattress-removal.webp",
      "yard-waste-debris": "/assets/clients/active/services/yard-debris.webp",
      "hot-tub-removal": "/assets/clients/active/services/hot-tub-removal.webp",
      "construction-debris": "/assets/clients/active/services/construction-debris.webp",
      "estate-cleanouts": "/assets/clients/active/services/estate-cleanout.webp",
      "commercial-junk-removal": "/assets/clients/active/services/commercial.webp",
    },

    gallery: {
      enabled: true,
      title: "Recent Jobs",
      subtitle: "Real junk removal jobs completed for Portland homeowners and businesses",
      items: [
        { src: "/assets/clients/active/projects/01.webp", alt: "Truck and dump trailer ready for junk hauling" },
        { src: "/assets/clients/active/projects/02.webp", alt: "Yard debris cleanup in progress" },
        { src: "/assets/clients/active/projects/03.webp", alt: "Property cleared after junk removal" },
        { src: "/assets/clients/active/projects/04.jpg", alt: "Debris hauling from property" },
        { src: "/assets/clients/active/projects/05.webp", alt: "Hot tub removal" },
        { src: "/assets/clients/active/projects/06.webp", alt: "Furniture loaded in dump trailer" },
        { src: "/assets/clients/active/projects/07.webp", alt: "Boat and bulky item hauling" },
        { src: "/assets/clients/active/projects/08.webp", alt: "Tree branch and yard waste removal" },
        { src: "/assets/clients/active/projects/09.webp", alt: "Construction debris removal" },
        { src: "/assets/clients/active/projects/10.webp", alt: "Couch removal from curb" },
        { src: "/assets/clients/active/projects/11.webp", alt: "Household items ready for removal" },
        { src: "/assets/clients/active/projects/12.webp", alt: "Mattress and foam hauling" },
        { src: "/assets/clients/active/projects/13.webp", alt: "Truck loaded with mattresses" },
      ],
    },
    fallback: "/assets/clients/active/fallback.webp",
  },

  hero: {
    label: "Portland's #1 Junk Removal Service",
    badge: "Licensed &#x2022; Insured &#x2022; 24/7",
    headline: "Junk Gone.",
    headlineAccent: "Fast & Affordable.",
    subhead: "We haul anything — furniture, appliances, yard waste, hot tubs, construction debris, and more. Same-day service available. Call us and we'll make it disappear.",
    features: [
      "Free Estimates",
      "Same-Day Service",
      "We Haul Anything"
    ],
    trustStrip: {
      enabled: true,
      items: [
        "Licensed & Insured",
        "5.0 ★ Google Rating",
        "24/7 Availability",
        "Same-Day Pickup",
        "Serving Greater Portland",
      ],
    },
    guaranteeBadge: {
      enabled: false,
      text: "",
      subtext: "",
    },
    ctaPrimary: {
      text: "Get a Free Quote",
      href: "#quote",
    },
  },

  form: {
    title: "Get a Free Junk Removal Quote",
    subtitle: "Tell us what you need hauled and we'll get back to you fast.",
    formTitle: "Get Your Free Quote",
    formSubtitle: "No spam, no hassle — just honest pricing",
    responseBadge: "Same-Day Service Available",
    phoneCtaLabel: "Prefer to talk? Call us now:",
    submitText: "Get My Free Quote",
    privacyText: "Your information is secure and never shared.",
    messagePlaceholder: "What do you need removed? (furniture, appliances, yard waste, hot tub, etc.)",
    consentText: "I agree to receive text messages and calls about my inquiry.",
    ghlWebhook: "https://services.leadconnectorhq.com/hooks/REPLACE_WITH_YOUR_WEBHOOK",
    successMessage: "Thanks — we got it. We'll be in touch shortly.",
    fields: [
      { name: "name", label: "Full Name", type: "text", placeholder: "Your Name", required: true },
      { name: "phone", label: "Phone Number", type: "tel", placeholder: "(971) 345-1399", required: true },
      { name: "email", label: "Email", type: "email", placeholder: "you@email.com", required: false },
    ],
    showServiceDropdown: true,
    features: [
      "Free Estimates",
      "Same-Day Service",
      "Affordable Pricing",
      "Licensed & Insured",
    ],
  },

  trustBadges: [
    { icon: "truck", text: "Same-Day Pickup" },
    { icon: "star", text: "5.0 Star Rated" },
    { icon: "clock", text: "24/7 Available" },
    { icon: "check", text: "Satisfaction Guaranteed" },
  ],

  services: {
    title: "Our Services",
    subtitle: "We haul it all — big or small, one item or a full cleanout",
    viewAllText: "View All Services",
    viewAllLink: "services.html",
    learnMoreText: "Learn More",
    items: [
      {
        id: "residential-junk-removal",
        title: "Residential Junk Removal",
        shortDesc: "Full-service junk removal for homes and apartments.",
        fullDesc: "Got stuff you need gone? We handle it all — from a single item to a full home cleanout. We show up, load it, and haul it away. Your space, cleared and clean.",
        icon: "home",
        image: "/assets/clients/active/services/residential.webp",
        features: [
          "Single Item to Full Cleanout",
          "Same-Day Service",
          "We Do All the Loading",
          "Donation & Recycling",
        ],
      },
      {
        id: "furniture-removal",
        title: "Furniture Removal",
        shortDesc: "Couches, tables, chairs, beds — we haul all furniture.",
        fullDesc: "Old couch? Broken table? Entire living room set? We pick up and haul away all types of furniture. No need to move it to the curb — we'll grab it from wherever it is.",
        icon: "package",
        image: "/assets/clients/active/services/furniture-removal.webp",
        features: [
          "Couches & Sofas",
          "Tables & Chairs",
          "Bed Frames & Dressers",
          "We Carry It Out",
        ],
      },
      {
        id: "appliance-mattress-removal",
        title: "Appliance & Mattress Removal",
        shortDesc: "Appliances, mattresses, and bulky items picked up and hauled away.",
        fullDesc: "Refrigerators, washers, dryers, mattresses, box springs — we haul all the heavy stuff you can't put at the curb. Fast pickup, responsible disposal.",
        icon: "box",
        image: "/assets/clients/active/services/mattress-removal.webp",
        features: [
          "All Appliances",
          "Mattresses & Box Springs",
          "Heavy Item Specialists",
          "Eco-Friendly Disposal",
        ],
      },
      {
        id: "yard-waste-debris",
        title: "Yard Waste & Debris",
        shortDesc: "Branches, stumps, dirt, leaves, and yard cleanup.",
        fullDesc: "Storm damage, landscaping cleanup, or just a messy yard — we haul away branches, stumps, dirt, leaves, and all types of yard waste. We load it, you relax.",
        icon: "sun",
        image: "/assets/clients/active/services/yard-debris.webp",
        features: [
          "Branches & Stumps",
          "Dirt & Gravel",
          "Storm Cleanup",
          "Landscaping Debris",
        ],
      },
      {
        id: "hot-tub-removal",
        title: "Hot Tub & Spa Removal",
        shortDesc: "We dismantle and haul away old hot tubs and spas.",
        fullDesc: "That old hot tub isn't going to move itself. We dismantle it, load it, and haul it away — leaving your yard clean and clear. No job too big.",
        icon: "droplet",
        image: "/assets/clients/active/services/hot-tub-removal.webp",
        features: [
          "Full Dismantle & Removal",
          "All Sizes",
          "Clean Yard Guaranteed",
          "Same-Day Available",
        ],
      },
      {
        id: "construction-debris",
        title: "Construction Debris",
        shortDesc: "Drywall, lumber, concrete, roofing — we haul construction waste.",
        fullDesc: "Remodeling or renovation debris piling up? We haul away drywall, lumber, concrete, roofing materials, and all types of construction waste. Keep your job site clean.",
        icon: "tool",
        image: "/assets/clients/active/services/construction-debris.webp",
        features: [
          "Drywall & Lumber",
          "Concrete & Brick",
          "Roofing Materials",
          "Job Site Cleanup",
        ],
      },
      {
        id: "estate-cleanouts",
        title: "Estate & Property Cleanouts",
        shortDesc: "Complete property cleanouts for estates, rentals, and foreclosures.",
        fullDesc: "We handle full property cleanouts — estates, rental turnovers, foreclosures, and hoarding situations. We clear everything, room by room, and leave the space ready.",
        icon: "layers",
        image: "/assets/clients/active/services/estate-cleanout.webp",
        features: [
          "Full Property Cleanout",
          "Estate & Rental Turnovers",
          "Foreclosure Cleanup",
          "Compassionate Service",
        ],
      },
      {
        id: "commercial-junk-removal",
        title: "Commercial Junk Removal",
        shortDesc: "Junk removal for offices, warehouses, and commercial properties.",
        fullDesc: "Office furniture, warehouse cleanouts, retail fixtures — we handle junk removal for businesses of all sizes. Flexible scheduling to minimize disruption to your operations.",
        icon: "briefcase",
        image: "/assets/clients/active/services/commercial.webp",
        features: [
          "Office Cleanouts",
          "Warehouse & Storage",
          "Retail Fixtures",
          "Flexible Scheduling",
        ],
      },
    ],
  },

  process: {
    label: "How It Works",
    title: "Simple & Easy Process",
    steps: [
      {
        number: "1",
        title: "Call or Text Us",
        desc: "Tell us what you need removed. We'll give you a free estimate over the phone or come take a look.",
      },
      {
        number: "2",
        title: "We Show Up & Load",
        desc: "Our crew arrives on time with a truck and trailer. We do all the heavy lifting — you don't touch a thing.",
      },
      {
        number: "3",
        title: "Junk Gone, Space Clear",
        desc: "We haul everything away, sweep up, and leave your space clean. It's that simple.",
      },
    ],
  },

  whyUs: {
    title: "Why Choose Quick & Clear",
    subtitle: "Fast, affordable, and hassle-free junk removal you can count on.",
    image: null,
    items: [
      {
        icon: "clock",
        title: "24/7 Availability",
        description: "We're available around the clock. Day, night, weekends — call us whenever you need junk gone.",
      },
      {
        icon: "star",
        title: "5-Star Rated",
        description: "Perfect 5.0-star rating on Google. Our customers love our speed, pricing, and service.",
      },
      {
        icon: "truck",
        title: "Same-Day Pickup",
        description: "Need it gone today? We offer same-day junk removal for most jobs. Just call and we're on our way.",
      },
      {
        icon: "check",
        title: "Affordable & Upfront Pricing",
        description: "No hidden fees, no surprises. We give you a price before we start and stick to it.",
      },
    ],
  },

  ourWork: {
    label: "Our Work",
    title: "Recent Jobs",
    subtitle: "See the messes we've cleared and the spaces we've transformed.",
  },

  stats: [
    { value: "5.0", label: "Google Rating" },
    { value: "24/7", label: "Availability" },
    { value: "Same", label: "Day Service" },
    { value: "100%", label: "Satisfaction Rate" },
  ],

  reviews: {
    title: "What Portland Homeowners Say",
    subtitle: "Real reviews from real customers",
    google: {
      enabled: true,
      rating: 5.0,
      reviewCount: 2,
      url: "",
    },
    items: [
      {
        text: "Called in the morning, they were here by the afternoon. Took everything in one load. Great price and super friendly crew.",
        author: "Google Reviewer",
        location: "Portland, OR",
        rating: 5,
        avatar: null,
      },
      {
        text: "Fast, affordable, and professional. They hauled away a ton of stuff from our garage cleanout. Will definitely use again.",
        author: "Google Reviewer",
        location: "Portland, OR",
        rating: 5,
        avatar: null,
      },
      {
        text: "These guys are the real deal. Showed up on time, loaded everything, and left the place spotless. Highly recommend.",
        author: "Google Reviewer",
        location: "Beaverton, OR",
        rating: 5,
        avatar: null,
      },
    ],
  },

  cta: {
    title: "Got Junk?",
    subtitle: "Call or text us — we'll make it disappear.",
    buttonText: "Get a Free Quote",
    buttonLink: "contact.html",
    showPhone: true,
  },

  faq: {
    title: "Frequently Asked Questions",
    subtitle: "Got questions? We've got answers.",
    items: [
      {
        question: "How fast can you pick up my junk?",
        answer: "We offer same-day service for most jobs. Call us and we can usually be there within a few hours.",
      },
      {
        question: "Do you give free estimates?",
        answer: "Yes. We'll give you a price before we start — no obligation, no hidden fees.",
      },
      {
        question: "What can you haul away?",
        answer: "Almost anything — furniture, appliances, mattresses, yard waste, hot tubs, construction debris, electronics, and more. If you're not sure, just ask.",
      },
      {
        question: "Do I need to move stuff to the curb?",
        answer: "Nope. We do all the heavy lifting. Just point to what needs to go and we'll handle the rest.",
      },
      {
        question: "What areas do you serve?",
        answer: "We serve Portland and the surrounding metro area including Beaverton, Tigard, Lake Oswego, Hillsboro, Gresham, Milwaukie, and Oregon City.",
      },
      {
        question: "Are you available on weekends?",
        answer: "Yes. We're available 24/7 including weekends and holidays.",
      },
      {
        question: "Do you recycle or donate items?",
        answer: "Whenever possible, we donate usable items and recycle materials to keep them out of the landfill.",
      },
    ],
  },

  footer: {
    description: "Portland's fast and affordable junk removal service. Furniture, appliances, yard waste, hot tubs, construction debris & more. Available 24/7 with same-day service.",
    copyrightYear: new Date().getFullYear(),
    quickLinksTitle: "Quick Links",
    quickLinks: [
      { label: "Home", href: "index.html" },
      { label: "Our Work", href: "our-work.html" },
      { label: "Contact", href: "contact.html" },
    ],
    contactTitle: "Contact Us",
    socialTitle: "Follow Us",
    socialLinks: [
      { platform: "facebook", url: "", icon: "facebook" },
      { platform: "instagram", url: "", icon: "instagram" },
      { platform: "google", url: "", icon: "google" },
    ],
  },

  about: {
    title: "About Quick & Clear Junk Removal",
    subtitle: "Portland's fast and affordable junk hauling service",
    story: {
      title: "Our Story",
      image: null,
      paragraphs: [
        "Quick & Clear Junk Removal is a Portland-based junk hauling company that makes getting rid of unwanted stuff fast, easy, and affordable. We haul furniture, appliances, yard waste, hot tubs, construction debris, and just about anything else.",
        "We know dealing with junk is stressful. That's why we make it simple — call us, we show up, we load it, and it's gone. No hassle, no headaches, no heavy lifting on your part.",
        "With a perfect 5.0-star rating on Google and 24/7 availability, we're the junk removal service Portland trusts. Licensed, insured, and always on time.",
      ],
    },
    values: {
      title: "Why We're Different",
      subtitle: "What sets Quick & Clear apart",
      items: [
        {
          icon: "clock",
          title: "Speed",
          description: "Same-day service available. When you want junk gone, you want it gone now — we get that.",
        },
        {
          icon: "star",
          title: "Service",
          description: "5.0 stars on Google. We show up on time, work fast, and leave your space spotless.",
        },
        {
          icon: "check",
          title: "Value",
          description: "Affordable, upfront pricing. No surprises, no hidden fees. Just honest pricing for honest work.",
        },
      ],
    },
    team: {
      title: "Meet Our Team",
      subtitle: "The crew behind Quick & Clear",
      showTeam: false,
      members: [],
    },
  },

  contact: {
    title: "Contact Us",
    subtitle: "Got junk? We're a call or text away.",
    showMap: true,
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d178838.07!2d-122.74!3d45.54!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x54950b0b7da97427%3A0x1c36b9e6f6d18591!2sPortland%2C%20OR!5e0!3m2!1sen!2sus",
    infoTitle: "Get In Touch",
    infoSubtitle: "Need junk removed? We'd love to help.",
    hoursTitle: "Business Hours",
    hours: [
      { days: "Monday - Sunday", time: "Open 24 Hours" },
    ],
    emergencyNote: "Available 24/7 — call anytime",
    formTitle: "Request a Quote",
    formSubtitle: "We'll get back to you as soon as possible",
    formFields: [
      { name: "name", type: "text", placeholder: "Your Name", required: true, halfWidth: true },
      { name: "phone", type: "tel", placeholder: "Phone Number", required: true, halfWidth: true },
      { name: "email", type: "email", placeholder: "Email Address", required: false, halfWidth: false },
      { name: "address", type: "text", placeholder: "Pickup Address", required: false, halfWidth: false },
      { name: "message", type: "textarea", placeholder: "What do you need removed?", required: false, halfWidth: false, rows: 4 },
    ],
    formSubmitText: "Request Quote",
  },

  serviceArea: {
    title: "Areas We Serve",
    subtitle: "Junk removal throughout Portland and the metro area",
    description: "We provide fast, affordable junk removal throughout the Portland metro area. If you don't see your area listed, give us a call — we may still be able to help!",
    showMap: true,
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d178838.07!2d-122.74!3d45.54!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x54950b0b7da97427%3A0x1c36b9e6f6d18591!2sPortland%2C%20OR!5e0!3m2!1sen!2sus",
    primaryAreas: {
      title: "Primary Service Areas",
      subtitle: "Same-day service typically available",
      areas: [
        "Portland",
        "Beaverton",
        "Tigard",
        "Lake Oswego",
      ],
    },
    secondaryAreas: {
      title: "Extended Service Areas",
      subtitle: "Service available throughout the metro area",
      areas: [
        "Hillsboro",
        "Gresham",
        "Milwaukie",
        "Oregon City",
      ],
    },
    ctaTitle: "Not Sure If We Service Your Area?",
    ctaSubtitle: "Give us a call and we'll let you know!",
  },

  serviceAreas: [
    {
      id: "portland",
      name: "Portland",
      slug: "portland",
      headline: "Junk Removal in Portland, OR",
      description: "Quick & Clear serves all of Portland with fast, affordable junk removal. Same-day pickup available. We haul furniture, appliances, yard waste, and more.",
      features: ["Free estimates", "Same-day service", "Licensed & insured", "24/7 availability"],
      neighborhoods: ["Downtown Portland", "NE Portland", "SE Portland", "SW Portland"],
      mapEmbedUrl: "https://www.google.com/maps?q=Portland,+OR&output=embed",
    },
    {
      id: "beaverton",
      name: "Beaverton",
      slug: "beaverton",
      headline: "Junk Removal in Beaverton, OR",
      description: "Fast, affordable junk removal in Beaverton. We haul away furniture, appliances, yard waste, and more. Same-day service available.",
      features: ["Free estimates", "Same-day pickup", "We do all the lifting", "Satisfaction guaranteed"],
      neighborhoods: ["Downtown Beaverton", "Cedar Hills", "Progress Ridge", "Murrayhill"],
      mapEmbedUrl: "https://www.google.com/maps?q=Beaverton,+OR&output=embed",
    },
    {
      id: "tigard",
      name: "Tigard",
      slug: "tigard",
      headline: "Junk Removal in Tigard, OR",
      description: "Professional junk removal in Tigard. Fast response, fair pricing, and hassle-free hauling.",
      features: ["Free estimates", "On-time arrival", "Affordable pricing", "Satisfaction guaranteed"],
      neighborhoods: ["Downtown Tigard", "Bull Mountain", "King City", "Durham"],
      mapEmbedUrl: "https://www.google.com/maps?q=Tigard,+OR&output=embed",
    },
    {
      id: "lake-oswego",
      name: "Lake Oswego",
      slug: "lake-oswego",
      headline: "Junk Removal in Lake Oswego, OR",
      description: "Reliable junk removal in Lake Oswego. We haul it all — furniture, appliances, yard waste, and more.",
      features: ["Free estimates", "Fast scheduling", "Licensed & insured", "Satisfaction guaranteed"],
      neighborhoods: ["Lake Grove", "Mountain Park", "First Addition", "Westlake"],
      mapEmbedUrl: "https://www.google.com/maps?q=Lake+Oswego,+OR&output=embed",
    },
    {
      id: "hillsboro",
      name: "Hillsboro",
      slug: "hillsboro",
      headline: "Junk Removal in Hillsboro, OR",
      description: "Quick & Clear serves Hillsboro with fast junk hauling. Residential and commercial junk removal at affordable prices.",
      features: ["Free estimates", "Same-day available", "Commercial & residential", "Satisfaction guaranteed"],
      neighborhoods: ["Downtown Hillsboro", "Orenco", "Tanasbourne", "Rock Creek"],
      mapEmbedUrl: "https://www.google.com/maps?q=Hillsboro,+OR&output=embed",
    },
    {
      id: "gresham",
      name: "Gresham",
      slug: "gresham",
      headline: "Junk Removal in Gresham, OR",
      description: "Affordable junk removal in Gresham. We haul furniture, appliances, yard waste, and construction debris.",
      features: ["Free estimates", "Fast response", "We do the heavy lifting", "Satisfaction guaranteed"],
      neighborhoods: ["Downtown Gresham", "Powell Valley", "Pleasant Valley", "Centennial"],
      mapEmbedUrl: "https://www.google.com/maps?q=Gresham,+OR&output=embed",
    },
    {
      id: "milwaukie",
      name: "Milwaukie",
      slug: "milwaukie",
      headline: "Junk Removal in Milwaukie, OR",
      description: "Fast and affordable junk removal in Milwaukie. Call us for same-day pickup of furniture, appliances, and more.",
      features: ["Free estimates", "Same-day pickup", "Affordable pricing", "Satisfaction guaranteed"],
      neighborhoods: ["Downtown Milwaukie", "Island Station", "Historic Milwaukie", "Ardenwald"],
      mapEmbedUrl: "https://www.google.com/maps?q=Milwaukie,+OR&output=embed",
    },
    {
      id: "oregon-city",
      name: "Oregon City",
      slug: "oregon-city",
      headline: "Junk Removal in Oregon City, OR",
      description: "Trusted junk removal in Oregon City. We haul it all and leave your space clean and clear.",
      features: ["Free estimates", "Fast scheduling", "Licensed & insured", "Satisfaction guaranteed"],
      neighborhoods: ["Downtown Oregon City", "Park Place", "Barclay Hills", "Canemah"],
      mapEmbedUrl: "https://www.google.com/maps?q=Oregon+City,+OR&output=embed",
    },
  ],

  ui: {
    callNow: "Call Now",
    callNowShort: "Call Now",
    freeQuoteShort: "Free Quote",
    phoneLabel: "Call Now - Free Estimate",
    getQuote: "Get Quote",
    learnMore: "Learn More",
    viewAll: "View All",
    readMore: "Read More",
    submitForm: "Submit",
    loading: "Loading...",
    success: "Success!",
    error: "Something went wrong. Please try again.",
    required: "Required",
    quickLinks: "Quick Links",
    contactUs: "Contact Us",
    followUs: "Follow Us",
    allRightsReserved: "All rights reserved.",
    emergencyService: "24/7 Service",
    freeEstimate: "Free Estimate",
    satisfactionGuarantee: "Satisfaction Guaranteed",
  },

  tracking: {
    gtm: "",
    ga4: "",
    fbPixel: "",
  },
};

if (typeof window !== 'undefined') {
  window.CONFIG = CONFIG;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
}
