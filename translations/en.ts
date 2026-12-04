export const en = {
  nav: {
    projects: "Projects",
    experience: "Itinerary",
    stack: "Stack",
    interests: "Interests",
    contact: "Contact",
  },
  hero: {
    status: "Open to remote work",
    eyebrow: "Systems Engineer · Full Stack Developer",
    headline_1: "I used to sell flights.",
    headline_2: "Now I build the apps that sell them.",
    intro:
      "I'm a Systems Engineer with six years in the travel industry. I work on ticketing products in production with React Native, Next.js, TypeScript and Node.js, and I have a QA background that makes me care about the details. I know the business from the inside —GDS, airlines, ticketing and payments— and I want to keep growing into data, AI and product.",
    pass: {
      title: "Boarding pass",
      passenger: "Passenger",
      from: "From",
      to: "To",
      from_code: "TRAVEL",
      to_code: "CODE",
      from_city: "Travel Agent",
      to_city: "Full Stack Developer",
      since: "Since",
      gate: "Gate",
      gate_value: "Remote",
      seat: "Seat",
      seat_value: "Frontend",
      class: "Class",
      class_value: "Full Stack",
      base: "Base",
      base_value: "Lechería, VE",
      status: "Status",
      status_value: "Boarding",
    },
    cv_button: "Download CV",
    cv_es: "Spanish",
    cv_en: "English",
    contact_button: "Let's talk",
  },
  board: {
    title: "Departures",
    subtitle: "Real numbers from products I built and shipped to production.",
    col_value: "Metric",
    col_label: "Detail",
    col_status: "Status",
    rows: [
      { value: "USD 158.7K+", label: "Sales through the super app's channels (SDK + white label)", status: "ON TIME" },
      { value: "924", label: "Passengers booked through the super app", status: "LANDED" },
      { value: "657", label: "Bookings issued through the super app", status: "LANDED" },
      { value: "×9", label: "Web sales after my checkout redesign: 1 ticket every 3 days → 3 per day", status: "CLIMBING" },
      { value: "2 DAYS", label: "To launch a new white-label brand (up to 1 week)", status: "BOARDING" },
      { value: "+177%", label: "Device acquisitions on Google Play for the mobile app", status: "CLIMBING" },
    ],
  },
  projects: {
    kicker: "Selected work",
    title: "Projects that went to production",
    impact: "Impact",
    role: "Role",
    confidential: "Built for a client · screens confidential",
    sdk_steps: ["Search", "Book", "Pay", "Ticket"],
    items: {
      sdk: {
        title: "Flight-booking SDK",
        client: "Leading mobility & delivery super app · Venezuela",
        role: "Two-person dev team",
        description:
          "The full search, booking, payment and ticketing flow in React Native, packaged as a native library for Android (AAR) and iOS so it runs inside the super app. From discovery to deployment in about one month.",
        metrics: ["USD 90.8K+ in sales in 2 months", "433 bookings issued", "563 passengers"],
      },
      whitelabel: {
        title: "El Good Trip · White-label web",
        client: "Back 9 · Next.js platform",
        role: "Frontend & architecture",
        description:
          "Built on top of the El Good Trip website: each brand is configured from the database (colors, analytics, surveys and business rules). I also redesigned the purchase experience and built the search, booking and payment flows with Stripe, Zelle and local gateways.",
        metrics: ["New client live in 2 days to 1 week", "From 1 ticket every 3 days to 3 per day", "KIU & Sabre GDS"],
      },
      app: {
        title: "El Good Trip · Mobile app",
        client: "iOS & Android · App Store and Google Play",
        role: "Mobile developer",
        description:
          "Flight-booking app built with React Native and Expo, published on both stores, with Firebase Analytics tracking and an admin dashboard for sales, bookings, cancellations and users by channel.",
        metrics: ["USD 23.3K+ in sales (6 months)", "157 bookings issued", "+52% monthly active users"],
      },
      medical: {
        title: "Medical appointment system",
        client: "Degree project · Universidad de Oriente",
        role: "Full stack",
        description:
          "Web system to automate appointment scheduling and administrative records in a healthcare setting, from the data model to the interface.",
        metrics: ["−50% scheduling time in user testing"],
      },
    },
    links: {
      appstore: "App Store",
      playstore: "Google Play",
      web: "Visit site",
      github: "GitHub",
    },
  },
  itinerary: {
    kicker: "Itinerary",
    title: "The route so far",
    subtitle: "Every leg added something the next one needed.",
    now: "Now",
    legs: [
      {
        code: "BK9",
        role: "Full Stack Developer · Frontend & Mobile focus",
        company: "Back 9 · El Good Trip",
        date: "Aug 2025 — Present",
        points: [
          "Booking SDK for a leading Venezuelan super app, a white-label Next.js platform and the El Good Trip mobile app.",
          "Co-designed the product architecture and the KIU and Sabre GDS integration (Avior, Rutaca, Avianca, LATAM, American Airlines, Iberia, Turkish Airlines…).",
          "Admin dashboard for sales, bookings and passengers by channel; tracking with Firebase Analytics and Google Tag Manager.",
          "Functional testing on the Avior and Rutaca airline apps, fixing critical booking-logic errors and standardizing GDS validations.",
        ],
      },
      {
        code: "ORG",
        role: "QA Analyst",
        company: "Organytech Systems, C.A.",
        date: "Jun 2025 — Aug 2025",
        points: [
          "Executed manual test cases on new features and documented 50+ defects before they reached production.",
          "Tracked every defect from detection to closure with the dev team in ClickUp.",
        ],
      },
      {
        code: "VTR",
        role: "Travel Agent",
        company: "Vision Travel",
        date: "Jul 2017 — Jan 2024",
        points: [
          "Designed 300+ personalized itineraries with 95% client satisfaction.",
          "Managed flight bookings, changes and in-trip support: the business knowledge behind my ticketing products today.",
        ],
      },
      {
        code: "UDO",
        role: "B.S. in Systems Engineering",
        company: "Universidad de Oriente · Anzoátegui",
        date: "2016 — 2024",
        points: ["Degree project: full-stack medical appointment system in Python and Django."],
      },
    ],
  },
  stack: {
    kicker: "Carry-on",
    title: "Tools I travel with",
    groups: [
      { name: "Frontend & Mobile", items: ["React Native", "Expo", "React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS"] },
      { name: "Backend & Data", items: ["Node.js", "Python", "Django", "MongoDB", "SQL", "Power BI"] },
      { name: "Integrations", items: ["REST APIs", "Stripe", "Zelle", "Local payment gateways", "KIU", "Sabre"] },
      { name: "QA", items: ["Functional testing", "Regression testing", "Test cases", "Defect tracking", "ClickUp", "Notion"] },
      { name: "Tools", items: ["Git", "GitHub", "Postman", "MongoDB Compass", "Google Tag Manager", "Firebase Analytics", "Vercel", "Adobe Illustrator"] },
    ],
    languages_title: "Languages",
    languages: ["Spanish · Native", "English · B2 Upper Intermediate (EF SET)"],
  },
  interests: {
    kicker: "Interests",
    title: "Next stops",
    subtitle:
      "Not everything I'm interested in is experience. These are the areas I'd like to explore seriously, even if I haven't held a formal role in them yet.",
    badge: "On the radar",
    items: [
      {
        key: "data",
        code: "DAT",
        title: "Data & BI",
        description:
          "I'm drawn to turning data into decisions: dashboards people actually understand, metrics that tell a story and analysis that helps prioritize. I want to learn how to do it with Power BI, SQL and Python.",
        tags: ["Power BI", "SQL", "Python"],
      },
      {
        key: "ai",
        code: "AI",
        title: "AI in product",
        description:
          "I'm interested in bringing AI into real products with judgment: automating tasks, assisting people and measuring whether it actually helps — not just bolting on a chatbot.",
        tags: ["Applied AI", "Automation", "Product"],
      },
      {
        key: "design",
        code: "UX",
        title: "Design & UX",
        description:
          "I'm interested in caring about experience and visual detail: clear flows, interfaces that feel right and illustration as another way to communicate.",
        tags: ["UI", "UX", "Illustration"],
      },
      {
        key: "product",
        code: "PRD",
        title: "Product & business",
        description:
          "I'm interested in understanding why a product works: metrics, experiments and decisions that connect what users need with what the business needs.",
        tags: ["Metrics", "Strategy", "Experiments"],
      },
      {
        key: "social",
        code: "SOC",
        title: "Social impact & health",
        description:
          "I'm interested in technology that solves real problems. My medical appointment system was the first step; I want to keep building in health and social impact.",
        tags: ["Health", "Public good"],
      },
    ],
    note: "If your team works in any of these areas, I'd love to hear about it. I'm also open to bridge roles across development, QA, product and data.",
    cta: "Let's talk",
  },
  certs: {
    kicker: "Passport stamps",
    title: "Certifications",
    view: "View",
  },
  contact: {
    kicker: "Final call",
    title: "Got a product that needs to take off?",
    text: "I'm open to remote roles in full-stack, frontend/mobile and QA, and to positions where I can learn more about product or data. I like products where business logic matters as much as the interface.",
    email: "Send an email",
  },
  footer: {
    built: "Designed & built with Next.js",
  },
};

export type Translations = typeof en;
