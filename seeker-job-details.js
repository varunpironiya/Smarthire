(() => {
  "use strict";

  const USER_STORAGE_KEY = "smarthire_user_v1";
  const SAVED_STORAGE_KEY = "smarthire_saved_jobs_v1";
  const APPLIED_STORAGE_KEY = "smarthire_applied_jobs_v1";

  // Auth Session Guard
  let user = null;
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    if (raw) user = JSON.parse(raw);
  } catch (_) {}

  if (!user || user.accountType !== "seeker") {
    window.location.href = "login.html";
    return;
  }

  const COMPANY_PROFILES = {
    Swiggy: {
      hq: "Bengaluru, Karnataka",
      size: "5,500+ employees",
      stage: "Public (NSE: SWIGGY)",
      founded: "2014",
      about:
        "Swiggy is India’s leading on-demand convenience platform serving consumers across 600+ cities through food delivery, Instamart quick commerce, and Dineout."
    },
    Razorpay: {
      hq: "Bengaluru, Karnataka",
      size: "3,200+ employees",
      stage: "Series F • $7.5B Valuation",
      founded: "2014",
      about:
        "Razorpay powers digital payments and business banking infrastructure for over 8 million Indian businesses, emphasizing design craft and sub-100ms checkout reliability."
    },
    Postman: {
      hq: "Bengaluru & San Francisco",
      size: "1,100+ employees",
      stage: "Series D • $5.6B Valuation",
      founded: "2014",
      about:
        "Postman is the world’s leading API collaboration platform trusted by over 30 million developers worldwide, with core engineering hubs in Bengaluru."
    },
    Zepto: {
      hq: "Mumbai, Maharashtra",
      size: "2,400+ employees",
      stage: "Series G • $5B Valuation",
      founded: "2021",
      about:
        "Zepto is India’s fastest-growing 10-minute quick-commerce platform operating hyper-optimized dark stores across major Indian metros."
    },
    Zerodha: {
      hq: "Bengaluru, Karnataka",
      size: "1,200+ employees",
      stage: "Bootstrapped & Profitable",
      founded: "2010",
      about:
        "Zerodha is India’s largest retail stockbroker serving 15M+ investors via Kite, Coin, and Varsity with a minimalist FOSS-driven engineering culture."
    },
    CRED: {
      hq: "Bengaluru, Karnataka",
      size: "1,500+ employees",
      stage: "Series F • $6.4B Valuation",
      founded: "2018",
      about:
        "CRED builds high-trust financial and lifestyle experiences for creditworthy Indians across bill payments, UPI, credit, and wealth management."
    },
    Freshworks: {
      hq: "Chennai, Tamil Nadu",
      size: "4,900+ employees",
      stage: "Public (NASDAQ: FRSH)",
      founded: "2010",
      about:
        "Freshworks builds enterprise-grade SaaS products for customer support, ITSM, and CRM used by 65,000+ businesses globally."
    },
    BrowserStack: {
      hq: "Mumbai, Maharashtra",
      size: "1,300+ employees",
      stage: "Series B • $4B Valuation",
      founded: "2011",
      about:
        "BrowserStack powers over 2 million software tests daily across 20,000+ real mobile devices and browsers for engineering teams worldwide."
    },
    Flipkart: {
      hq: "Bengaluru, Karnataka",
      size: "14,000+ employees",
      stage: "Enterprise (Walmart Group)",
      founded: "2007",
      about:
        "Flipkart is India’s homegrown e-commerce powerhouse driving supply-chain technology, fintech, and AI personalization at nationwide scale."
    },
    Zomato: {
      hq: "Gurugram, Haryana",
      size: "4,500+ employees",
      stage: "Public (NSE: ETERNAL)",
      founded: "2008",
      about:
        "Zomato connects consumers, restaurant partners, and delivery fleets across India through food delivery, Blinkit, Hyperpure, and District."
    },
    PhonePe: {
      hq: "Bengaluru & Pune",
      size: "6,000+ employees",
      stage: "Series D • $12B+ Valuation",
      founded: "2015",
      about:
        "PhonePe leads India’s UPI digital payments ecosystem with over 550 million users and 40 million offline merchant partners."
    },
    "Ather Energy": {
      hq: "Bengaluru, Karnataka",
      size: "2,100+ employees",
      stage: "Public / Late-Stage EV",
      founded: "2013",
      about:
        "Ather Energy designs and manufactures smart electric two-wheelers alongside the Ather Grid fast-charging network across India."
    },
    Groww: {
      hq: "Bengaluru, Karnataka",
      size: "1,800+ employees",
      stage: "Series E • $3B+ Valuation",
      founded: "2016",
      about:
        "Groww makes investing simple and transparent for over 10 million active Indian retail investors across mutual funds, equities, and F&O."
    },
    Meesho: {
      hq: "Bengaluru, Karnataka",
      size: "2,000+ employees",
      stage: "Series F • $4.9B Valuation",
      founded: "2015",
      about:
        "Meesho enables millions of small-business sellers across Bharat to sell zero-commission products nationwide."
    }
  };

  const DEFAULT_BENEFITS = [
    {
      title: "Health & Term Insurance",
      desc: "₹15L+ family floater medical cover including parents, spouse, and mental wellness."
    },
    {
      title: "Equity / ESOP Participation",
      desc: "Structured wealth-creation grants with transparent annual vesting milestones."
    },
    {
      title: "Learning & Setup Stipend",
      desc: "Annual ₹75,000 allowance for home-office gear, books, and technical conferences."
    },
    {
      title: "Flexible Recharge Leaves",
      desc: "Generous paid time off, parental benefits, and company-wide recharge days."
    }
  ];

  const JOBS_DATA = [
    {
      id: "swiggy-genai",
      title: "Applied Scientist – GenAI & Search",
      company: "Swiggy",
      industry: "AI & Data",
      location: "Bengaluru",
      workMode: "Remote",
      jobType: "Full-time",
      experience: "5-8 yrs",
      salaryDisplay: "₹45L – ₹64L / yr",
      postedLabel: "Today",
      responseSla: "18 hrs avg. response",
      skills: ["LLMs", "PyTorch", "Semantic Search", "Python", "RAG", "Vector DBs"],
      logoBg: "#FFF4ED",
      logoSvg: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none"><path d="M12 2C7.8 2 5 5 5 9c0 5.5 7 13 7 13s7-7.5 7-13c0-4-2.8-7-7-7z" fill="#FC8019"/><circle cx="12" cy="9" r="2.6" fill="#FFFFFF"/></svg>`,
      description: [
        "Swiggy’s Search & Discovery AI group powers relevance for over 40 million monthly active consumers across Food Delivery and Instamart. We are looking for an Applied Scientist to architect multilingual LLM ranking and semantic retrieval pipelines.",
        "You will bring applied research from prototype into low-latency production serving 600+ Indian cities."
      ],
      responsibilities: [
        "Fine-tune transformer and embedding models for Hinglish and regional-language food & grocery queries.",
        "Build hybrid dense-sparse Retrieval-Augmented Generation (RAG) and vector ranking pipelines.",
        "Partner with ML platform engineers to optimize quantized GPU inference under sub-50ms SLAs.",
        "Design rigorous online A/B experiments and offline human evaluation benchmarks."
      ],
      requirements: [
        "5–8 years of industry experience shipping NLP, search ranking, or deep learning systems.",
        "Proficiency in Python, PyTorch, HuggingFace ecosystems, and distributed training.",
        "Demonstrated impact improving NDCG, recall@k, or conversion in high-traffic consumer apps."
      ]
    },
    {
      id: "razorpay-frontend",
      title: "Staff Frontend Engineer – Design Systems",
      company: "Razorpay",
      industry: "FinTech",
      location: "Bengaluru",
      workMode: "Hybrid",
      jobType: "Full-time",
      experience: "8+ yrs",
      salaryDisplay: "₹38L – ₹52L / yr",
      postedLabel: "1 day ago",
      responseSla: "24 hrs avg. response",
      skills: ["React", "TypeScript", "Design Systems", "Web Perf", "Accessibility", "CSS"],
      logoBg: "#EEF6FF",
      logoSvg: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none"><path d="M14.5 3L6 21h4.2l8.3-18h-4z" fill="#3395FF"/><path d="M10.5 13L7 21h3.5l2.8-6.2L10.5 13z" fill="#072654"/></svg>`,
      description: [
        "Lead the architectural direction for Razorpay’s Core UI & Blade Design System powering merchant dashboards and high-conversion UPI/card checkouts across 8M+ Indian businesses.",
        "Combine hands-on TypeScript/React craft with cross-org frontend platform leadership."
      ],
      responsibilities: [
        "Evolve multi-brand design tokens and accessible React component primitives across 14 squads.",
        "Drive bundle-size optimization and Core Web Vitals reliability across 3G/4G mobile networks.",
        "Lead frontend RFC reviews, automated visual regression, and developer tooling standards."
      ],
      requirements: [
        "8+ years building production web applications with deep mastery of React, TypeScript, and CSS.",
        "Proven experience scaling an enterprise design system or multi-app frontend architecture.",
        "Strong command of WCAG 2.1 AA accessibility and browser performance profiling."
      ]
    },
    {
      id: "postman-backend",
      title: "Senior Distributed Systems Engineer",
      company: "Postman",
      industry: "SaaS & Cloud",
      location: "Bengaluru",
      workMode: "Remote",
      jobType: "Full-time",
      experience: "5-8 yrs",
      salaryDisplay: "₹40L – ₹56L / yr",
      postedLabel: "2 days ago",
      responseSla: "24 hrs avg. response",
      skills: ["Node.js", "TypeScript", "Kafka", "AWS", "APIs"],
      logoBg: "#FFF7ED",
      logoSvg: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#FF6C37"/><path d="M8 14l7-5-2 7-2-2-3 0z" fill="#FFFFFF"/></svg>`,
      description: [
        "Engineer real-time API collaboration sync and high-throughput telemetry pipelines used by 30M+ developers globally."
      ],
      responsibilities: [
        "Design low-latency WebSocket and Kafka-backed state synchronization services.",
        "Build resilient multi-tenant REST & GraphQL APIs with strict backward compatibility.",
        "Collaborate across Bengaluru and San Francisco platform squads."
      ],
      requirements: [
        "5–8 years building distributed backend services in Node.js, TypeScript, or Go.",
        "Production expertise with Kafka, Redis, AWS, and distributed observability."
      ]
    },
    {
      id: "zepto-pm",
      title: "Lead Product Manager – Quick Commerce",
      company: "Zepto",
      industry: "Consumer Tech",
      location: "Mumbai",
      workMode: "On-site",
      jobType: "Full-time",
      experience: "5-8 yrs",
      salaryDisplay: "₹42L – ₹58L / yr",
      postedLabel: "1 day ago",
      responseSla: "36 hrs avg. response",
      skills: ["Consumer Product", "Growth", "Pricing", "SQL"],
      logoBg: "#F5F3FF",
      logoSvg: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" fill="#4C1D95"/><path d="M8 8.5h8L8.5 15.5H16" stroke="#FF3269" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      description: [
        "Own conversion, basket-size optimization, and Zepto Pass membership retention across India’s fastest 10-minute delivery network."
      ],
      responsibilities: [
        "Drive P&L metrics for high-frequency repeat buyer journeys in Mumbai, Bengaluru, and NCR.",
        "Partner with ML teams on dynamic pricing and personalized cart recommendations.",
        "Lead cross-functional execution with engineering, design, and dark-store ops."
      ],
      requirements: [
        "5–8 years of consumer product management experience at high-velocity B2C tech firms.",
        "Strong fluency in SQL, funnel experimentation, and unit economics."
      ]
    },
    {
      id: "zerodha-go",
      title: "Senior Systems Engineer (Go & Postgres)",
      company: "Zerodha",
      industry: "FinTech",
      location: "Bengaluru",
      workMode: "Hybrid",
      jobType: "Full-time",
      experience: "5-8 yrs",
      salaryDisplay: "₹28L – ₹42L / yr",
      postedLabel: "2 days ago",
      responseSla: "48 hrs avg. response",
      skills: ["Go", "PostgreSQL", "Distributed Systems", "Linux", "Redis"],
      logoBg: "#EFF6FF",
      logoSvg: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none"><path d="M4 6h16L8 18h12" stroke="#387ED1" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      description: [
        "Build ultra-reliable order-routing and ledger reconciliation services handling peak NSE/BSE market opens for 15M+ retail investors."
      ],
      responsibilities: [
        "Write clean, low-latency Go services with deterministic failure handling.",
        "Optimize PostgreSQL partitioning, indexing, and transactional integrity.",
        "Contribute to Zerodha’s open-source tooling and bare-metal Linux observability."
      ],
      requirements: [
        "5+ years building backend systems in Go or C/Rust.",
        "Deep practical expertise in PostgreSQL internals and Linux networking."
      ]
    },
    {
      id: "cred-design",
      title: "Principal Product Designer",
      company: "CRED",
      industry: "FinTech",
      location: "Bengaluru",
      workMode: "On-site",
      jobType: "Full-time",
      experience: "8+ yrs",
      salaryDisplay: "₹36L – ₹48L / yr",
      postedLabel: "Today",
      responseSla: "24 hrs avg. response",
      skills: ["Motion UI", "Design Craft", "Figma", "Prototyping"],
      logoBg: "#F1F5F9",
      logoSvg: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none"><path d="M5 4h14v9c0 4.2-3 7.5-7 8.8C8 20.5 5 17.2 5 13V4z" stroke="#0F172A" stroke-width="2.2"/><path d="M9 10.5L12 13l4-4" stroke="#0F172A" stroke-width="2" stroke-linecap="round"/></svg>`,
      description: [
        "Shape tactile financial interfaces and signature motion interactions across CRED Pay, Credit, and Wealth experiences."
      ],
      responsibilities: [
        "Lead end-to-end product craft and motion choreography from concept to production.",
        "Collaborate closely with mobile motion engineers in Indiranagar, Bengaluru."
      ],
      requirements: [
        "8+ years of consumer product design with shipped mobile apps.",
        "Mastery of Figma, prototyping, typography, and micro-interactions."
      ]
    },
    {
      id: "freshworks-sre",
      title: "Staff Platform & Cloud Security Engineer",
      company: "Freshworks",
      industry: "SaaS & Cloud",
      location: "Chennai",
      workMode: "Hybrid",
      jobType: "Full-time",
      experience: "8+ yrs",
      salaryDisplay: "₹34L – ₹49L / yr",
      postedLabel: "3 days ago",
      responseSla: "48 hrs avg. response",
      skills: ["Kubernetes", "AWS", "Terraform", "Zero Trust"],
      logoBg: "#ECFDF5",
      logoSvg: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none"><path d="M12 3a9 9 0 1 0 9 9V3h-9z" fill="#10B981"/><circle cx="12" cy="12" r="3.2" fill="#FFFFFF"/></svg>`,
      description: [
        "Scale multi-region Kubernetes clusters and zero-trust compliance guardrails supporting 65,000+ global SaaS customers."
      ],
      responsibilities: [
        "Architect multi-region EKS federation and automated disaster recovery.",
        "Drive FinOps cloud efficiency and Terraform policy-as-code."
      ],
      requirements: [
        "8+ years in SRE, Cloud Infrastructure, or Platform Security.",
        "Expertise with AWS, Kubernetes, Terraform, and service meshes."
      ]
    },
    {
      id: "browserstack-fe",
      title: "Software Engineer – Frontend Platform",
      company: "BrowserStack",
      industry: "SaaS & Cloud",
      location: "Mumbai",
      workMode: "Remote",
      jobType: "Full-time",
      experience: "0-2 yrs",
      salaryDisplay: "₹16L – ₹24L / yr",
      postedLabel: "14 days ago",
      responseSla: "48 hrs avg. response",
      skills: ["React", "JavaScript", "TypeScript", "WebSockets", "CSS"],
      logoBg: "#FFF7ED",
      logoSvg: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" fill="#F97316"/><circle cx="12" cy="12" r="4.5" fill="#FFFFFF"/><circle cx="12" cy="12" r="2" fill="#0F172A"/></svg>`,
      description: [
        "Build low-latency live device streaming consoles and real-time test observability dashboards used by 50,000+ teams."
      ],
      responsibilities: [
        "Implement responsive WebSocket & WebRTC media UI controls in React + TypeScript.",
        "Optimize browser rendering performance and automated Playwright coverage."
      ],
      requirements: [
        "0–2 years of strong frontend engineering experience with React and JavaScript/TypeScript.",
        "Strong grasp of browser fundamentals and asynchronous state."
      ]
    },
    {
      id: "flipkart-sde2",
      title: "Software Development Engineer II – Supply Chain",
      company: "Flipkart",
      industry: "Consumer Tech",
      location: "Bengaluru",
      workMode: "Hybrid",
      jobType: "Full-time",
      experience: "2-5 yrs",
      salaryDisplay: "₹26L – ₹36L / yr",
      postedLabel: "5 days ago",
      responseSla: "48 hrs avg. response",
      skills: ["Java", "Spring Boot", "Kafka", "MySQL"],
      logoBg: "#EFF6FF",
      logoSvg: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="4" fill="#2874F0"/><path d="M9 16V8h6M9 12h4.5" stroke="#FFE500" stroke-width="2.2" stroke-linecap="round"/></svg>`,
      description: [
        "Design resilient warehouse routing and Big Billion Days inventory microservices delivering millions of daily shipments."
      ],
      responsibilities: [
        "Build high-concurrency Java/Spring Boot services and Kafka event consumers.",
        "Participate in system architecture reviews and reliability engineering."
      ],
      requirements: [
        "2–5 years of backend software engineering experience at scale.",
        "Strong Java, concurrency, data structures, and SQL skills."
      ]
    },
    {
      id: "zomato-analyst",
      title: "Data Analyst – Marketplace Intelligence",
      company: "Zomato",
      industry: "Consumer Tech",
      location: "Gurugram",
      workMode: "Hybrid",
      jobType: "Full-time",
      experience: "2-5 yrs",
      salaryDisplay: "₹19L – ₹28L / yr",
      postedLabel: "6 days ago",
      responseSla: "36 hrs avg. response",
      skills: ["SQL", "Python", "dbt", "Experimentation"],
      logoBg: "#FFF1F2",
      logoSvg: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" fill="#E23744"/><path d="M7.5 8.5h9l-9 7h9" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      description: [
        "Build marketplace demand-supply forecasting models and A/B pricing experiments across Zomato and District."
      ],
      responsibilities: [
        "Author modular dbt pipelines and city-level marketplace KPI dashboards.",
        "Evaluate Gold membership and surge pricing experiments."
      ],
      requirements: [
        "2–5 years in product analytics or marketplace data science.",
        "Proficiency in SQL, Python, and statistical experimentation."
      ]
    },
    {
      id: "phonepe-ops",
      title: "Lead Merchant Operations & Strategy",
      company: "PhonePe",
      industry: "FinTech",
      location: "Pune",
      workMode: "Remote",
      jobType: "Contract",
      experience: "2-5 yrs",
      salaryDisplay: "₹18L – ₹26L / yr",
      postedLabel: "4 days ago",
      responseSla: "48 hrs avg. response",
      skills: ["Operations", "SQL", "Analytics", "Merchant Growth"],
      logoBg: "#F5F3FF",
      logoSvg: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#5F259F"/><path d="M10 17V7.5h3.2a2.8 2.8 0 0 1 0 5.6H10" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/></svg>`,
      description: [
        "Scale offline merchant onboarding and SmartSpeaker logistics across 40M+ retail partners nationwide."
      ],
      responsibilities: [
        "Analyze regional onboarding bottlenecks via SQL and ops telemetry.",
        "Drive same-day merchant KYC turnaround with product and risk teams."
      ],
      requirements: [
        "2–5 years in marketplace operations or fintech strategy.",
        "Strong SQL modeling and cross-functional execution."
      ]
    },
    {
      id: "ather-embedded",
      title: "Firmware & Embedded Systems Engineer",
      company: "Ather Energy",
      industry: "EV & Mobility",
      location: "Bengaluru",
      workMode: "On-site",
      jobType: "Full-time",
      experience: "2-5 yrs",
      salaryDisplay: "₹20L – ₹30L / yr",
      postedLabel: "10 days ago",
      responseSla: "48 hrs avg. response",
      skills: ["Embedded C", "RTOS", "CAN Bus", "Linux"],
      logoBg: "#ECFDF5",
      logoSvg: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none"><path d="M13 2L4 14h7l-1 8 10-12h-7l0-8z" fill="#059669"/></svg>`,
      description: [
        "Develop real-time battery management telemetry and OTA dashboard firmware for Ather’s connected electric scooters."
      ],
      responsibilities: [
        "Write deterministic firmware in Embedded C / RTOS over CAN Bus interfaces.",
        "Validate OTA software updates on hardware-in-loop benches."
      ],
      requirements: [
        "2–5 years building production embedded firmware.",
        "Strong C, RTOS, CAN protocols, and embedded Linux skills."
      ]
    },
    {
      id: "groww-ml-intern",
      title: "AI & Quantitative Engineering Intern",
      company: "Groww",
      industry: "AI & Data",
      location: "Bengaluru",
      workMode: "On-site",
      jobType: "Internship",
      experience: "0-2 yrs",
      salaryDisplay: "₹6L – ₹10L / yr (₹65k/mo)",
      postedLabel: "3 days ago",
      responseSla: "24 hrs avg. response",
      skills: ["Python", "PyTorch", "Pandas", "NLP", "SQL"],
      logoBg: "#ECFDF5",
      logoSvg: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#00D09C"/><path d="M7 14l4-4 3 3 4-5" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      description: [
        "6-month internship building investor-intent NLP classifiers and financial intelligence pipelines for 10M+ active investors."
      ],
      responsibilities: [
        "Prototype NLP classifiers and retrieval pipelines using Python and PyTorch.",
        "Analyze mutual fund & equity telemetry with SQL and Pandas."
      ],
      requirements: [
        "Final-year students or recent grads (0–2 yrs) with strong Python & ML skills.",
        "Prior projects in NLP, PyTorch, or quantitative modeling."
      ]
    },
    {
      id: "meesho-contract-ui",
      title: "Contract Product Designer – Seller App",
      company: "Meesho",
      industry: "Consumer Tech",
      location: "Hyderabad",
      workMode: "Remote",
      jobType: "Contract",
      experience: "2-5 yrs",
      salaryDisplay: "₹15L – ₹22L / yr",
      postedLabel: "21 days ago",
      responseSla: "48 hrs avg. response",
      skills: ["Figma", "Mobile UX", "Vernacular UI", "Research"],
      logoBg: "#FDF2F8",
      logoSvg: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" fill="#F43397"/><path d="M7 16V8l5 5 5-5v8" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      description: [
        "Simplify vernacular catalog listing and payout workflows for 1.5M+ small-business entrepreneurs across Bharat."
      ],
      responsibilities: [
        "Design intuitive Android-first workflows validated with vernacular seller cohorts.",
        "Deliver crisp Figma specs and component guidelines."
      ],
      requirements: [
        "2–5 years of mobile UX/UI product design experience.",
        "Portfolio showcasing clarity and user empathy."
      ]
    }
  ];

  function loadSet(key, fallback = []) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return new Set(parsed);
      }
    } catch (_) {}
    return new Set(fallback);
  }

  function persistSet(key, set) {
    try {
      localStorage.setItem(key, JSON.stringify(Array.from(set)));
    } catch (_) {}
  }

  const state = {
    savedIds: loadSet(SAVED_STORAGE_KEY, ["swiggy-genai"]),
    appliedIds: loadSet(APPLIED_STORAGE_KEY, ["razorpay-frontend"])
  };

  const urlParams = new URLSearchParams(window.location.search);
  const requestedId = urlParams.get("id");
  const currentJob = JOBS_DATA.find((j) => j.id === requestedId) || JOBS_DATA[0];
  const companyProfile = COMPANY_PROFILES[currentJob.company] || {
    hq: currentJob.location,
    size: "1,000+ employees",
    stage: "High-Growth Tech",
    founded: "2015",
    about: `${currentJob.company} builds modern software and consumer products across India.`
  };

  document.title = `${currentJob.title} — ${currentJob.company} | SmartHire`;

  // DOM Elements
  const sidebar = document.getElementById("dash-sidebar");
  const backdrop = document.getElementById("dash-backdrop");
  const mobileMenuBtn = document.getElementById("dash-mobile-menu-btn");
  const sidebarCloseBtn = document.getElementById("dash-sidebar-close");

  const heroEl = document.getElementById("auth-job-hero");
  const mainColEl = document.getElementById("auth-details-main");
  const sideColEl = document.getElementById("auth-details-sidebar");
  const similarGridEl = document.getElementById("similar-opps-grid");

  const mobileApplyBtn = document.getElementById("mobile-apply-btn");
  const applyModal = document.getElementById("apply-modal");
  const applyModalSubtitle = document.getElementById("apply-modal-subtitle");
  const applyEmailInput = document.getElementById("apply-email");
  const applyResumeInput = document.getElementById("apply-resume-summary");
  const applyForm = document.getElementById("apply-form");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3000);
  }

  // Hydrate Sidebar Candidate Info
  function computeInitials(name) {
    const parts = (name || "SH").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  const displayName = user.name || user.email.split("@")[0];
  document.getElementById("sidebar-user-name").textContent = displayName;
  document.getElementById("sidebar-user-email").textContent = user.email;
  const sidebarAvatar = document.getElementById("sidebar-avatar");
  if (user.photoDataUrl) {
    sidebarAvatar.innerHTML = `<img src="${user.photoDataUrl}" alt="${displayName}" />`;
  } else {
    sidebarAvatar.textContent = computeInitials(displayName);
  }

  // Mobile sidebar drawer
  function closeSidebar() {
    sidebar.classList.remove("open");
    backdrop.hidden = true;
  }

  mobileMenuBtn.addEventListener("click", () => {
    sidebar.classList.add("open");
    backdrop.hidden = false;
  });
  sidebarCloseBtn.addEventListener("click", closeSidebar);
  backdrop.addEventListener("click", closeSidebar);

  document.getElementById("signout-btn").addEventListener("click", () => {
    localStorage.removeItem(USER_STORAGE_KEY);
    window.location.href = "login.html";
  });

  // Compute AI Compatibility from Processed Resume
  function getResumeCompatibility() {
    const hasResume = Boolean(user.resumeFileName);
    if (!hasResume) return null;

    const rawSkills =
      user.skills ||
      "React, TypeScript, Design Systems, JavaScript, Python, SQL, CSS";
    const candidateSkills = rawSkills
      .split(",")
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean);

    const matchingSkills = [];
    const missingSkills = [];

    currentJob.skills.forEach((reqSkill) => {
      const lowerReq = reqSkill.toLowerCase();
      const matched = candidateSkills.some(
        (cs) => cs === lowerReq || cs.includes(lowerReq) || lowerReq.includes(cs)
      );
      if (matched) matchingSkills.push(reqSkill);
      else missingSkills.push(reqSkill);
    });

    const ratio = currentJob.skills.length > 0 ? matchingSkills.length / currentJob.skills.length : 0.6;
    const illustrativeScore = Math.min(96, Math.max(42, Math.round(38 + ratio * 58)));

    return {
      resumeFile: user.resumeFileName,
      score: illustrativeScore,
      matchingSkills,
      missingSkills
    };
  }

  function renderPage() {
    const isSaved = state.savedIds.has(currentJob.id);
    const isApplied = state.appliedIds.has(currentJob.id);
    const compat = getResumeCompatibility();

    document.getElementById("crumb-path").textContent = `${currentJob.company} / ${currentJob.title}`;
    document.getElementById("sticky-salary").textContent = currentJob.salaryDisplay;
    document.getElementById("sticky-company").textContent = `${currentJob.company} • ${currentJob.location}`;

    mobileApplyBtn.textContent = isApplied ? "Applied ✓" : "Apply Now";
    mobileApplyBtn.disabled = isApplied;

    // 1. Role Hero Header
    heroEl.innerHTML = `
      <div class="auth-hero-left">
        <div class="auth-hero-logo" style="background:${currentJob.logoBg}" aria-hidden="true">
          ${currentJob.logoSvg}
        </div>
        <div>
          <div class="auth-company-row">
            <span class="auth-company-name">${currentJob.company}</span>
            <span class="verified-badge">✓ Verified Company</span>
            <span class="sjc-industry-tag" style="padding:3px 9px;border-radius:999px;background:var(--bg-subtle);font-size:12px;font-weight:600;color:var(--ink-muted);">${currentJob.industry}</span>
          </div>
          <h1 class="auth-job-title">${currentJob.title}</h1>
          <div class="auth-meta-pills">
            <span class="meta-pill-box meta-pill-salary">${currentJob.salaryDisplay}</span>
            <span class="meta-pill-box">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              ${currentJob.experience}
            </span>
            <span class="meta-pill-box">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              ${currentJob.location}
            </span>
            <span class="meta-pill-box">${currentJob.workMode}</span>
            <span class="meta-pill-box">${currentJob.jobType}</span>
          </div>
        </div>
      </div>

      <div class="auth-hero-cta-col">
        <button
          type="button"
          class="btn btn-primary btn-lg"
          data-open-apply
          ${isApplied ? "disabled" : ""}
        >
          ${isApplied ? "Applied ✓" : "Apply Now"}
        </button>
        <button
          type="button"
          class="btn btn-outline save-job-toggle ${isSaved ? "saved" : ""}"
          data-toggle-save
          aria-pressed="${isSaved}"
        >
          ${isSaved ? "Saved Job ✓" : "Save Job"}
        </button>
      </div>
    `;

    // 2. AI Compatibility Section (rendered if resume processed; otherwise clear prompt)
    const compatHtml = compat
      ? `
      <section class="ai-compat-card" id="ai-compat-section" aria-label="AI Compatibility Breakdown">
        <div class="ai-compat-top">
          <div>
            <span class="ai-compat-eyebrow">AI Compatibility • Illustrative Signal</span>
            <h2>Resume Match Overview</h2>
            <p class="ai-compat-sub">Based on processed resume: <strong>${compat.resumeFile}</strong></p>
          </div>
          <div class="compat-score-box">
            <span class="compat-score-num">${compat.score}%</span>
            <span class="compat-score-label">Illustrative Match</span>
          </div>
        </div>

        <div class="compat-skills-grid">
          <div class="compat-group">
            <span class="compat-group-title title-matching">Matching Skills (${compat.matchingSkills.length})</span>
            <div class="compat-tag-list">
              ${
                compat.matchingSkills.length > 0
                  ? compat.matchingSkills.map((s) => `<span class="compat-tag-match">✓ ${s}</span>`).join("")
                  : `<span class="compat-note" style="margin-top:0;">No direct keyword overlap detected yet.</span>`
              }
            </div>
          </div>

          <div class="compat-group">
            <span class="compat-group-title title-missing">Missing / Unconfirmed Skills (${compat.missingSkills.length})</span>
            <div class="compat-tag-list">
              ${
                compat.missingSkills.length > 0
                  ? compat.missingSkills.map((s) => `<span class="compat-tag-missing">○ ${s}</span>`).join("")
                  : `<span class="compat-tag-match">✓ All listed skills covered</span>`
              }
            </div>
          </div>
        </div>

        <p class="compat-note">
          Advisory note: Illustrative score compares listed job skills with extracted resume text and does not restrict your ability to apply.
        </p>
      </section>
    `
      : `
      <section class="content-card" id="ai-compat-section" style="border-style:dashed;background:#fafbff;">
        <div class="dash-card-header" style="margin-bottom:8px;">
          <h2>Unlock Resume Compatibility Insights</h2>
          <span class="flow-role-badge badge-seeker">Resume Not Processed</span>
        </div>
        <p style="font-size:14.5px;color:var(--ink-secondary);margin-bottom:16px;">
          Upload and process your PDF or DOCX resume to view an illustrative match score, matching skills, and missing skills for this role.
        </p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <a href="job-seeker-onboarding.html" class="btn btn-primary btn-sm">Upload Resume in Onboarding</a>
          <button type="button" class="btn btn-outline btn-sm" id="process-sample-resume-btn">
            Preview With Sample Processed Resume
          </button>
        </div>
      </section>
    `;

    // 3. Main Details Column
    mainColEl.innerHTML = `
      ${compatHtml}

      <section class="content-card">
        <h2>Job Description</h2>
        <div class="prose-stack">
          ${currentJob.description.map((p) => `<p>${p}</p>`).join("")}
        </div>
      </section>

      <section class="content-card">
        <h2>Responsibilities</h2>
        <ul class="bullet-list">
          ${currentJob.responsibilities.map((r) => `<li>${r}</li>`).join("")}
        </ul>
      </section>

      <section class="content-card">
        <h2>Requirements</h2>
        <ul class="bullet-list bullet-list-check">
          ${currentJob.requirements.map((q) => `<li>${q}</li>`).join("")}
        </ul>
      </section>

      <section class="content-card">
        <h2>Skills</h2>
        <div class="skills-cloud">
          ${currentJob.skills.map((s) => `<span class="skill-pill">${s}</span>`).join("")}
        </div>
      </section>

      <section class="content-card">
        <h2>Benefits</h2>
        <div class="benefits-grid-2">
          ${DEFAULT_BENEFITS.map(
            (b) => `
            <div class="benefit-box">
              <span class="benefit-check" aria-hidden="true">✓</span>
              <div>
                <h3>${b.title}</h3>
                <p>${b.desc}</p>
              </div>
            </div>
          `
          ).join("")}
        </div>
      </section>

      <section class="content-card">
        <div class="about-comp-head">
          <div class="about-comp-id">
            <div class="company-logo-box" style="background:${currentJob.logoBg}" aria-hidden="true">${currentJob.logoSvg}</div>
            <div>
              <h2 style="margin-bottom:2px;">About ${currentJob.company}</h2>
              <span style="font-size:13px;color:var(--ink-muted);">${currentJob.industry} • Verified Partner</span>
            </div>
          </div>
          <a href="seeker-jobs.html" class="btn btn-outline btn-sm">Explore All Jobs →</a>
        </div>
        <p style="font-size:14.5px;line-height:1.65;color:var(--ink-secondary);">${companyProfile.about}</p>
        <div class="comp-facts-4">
          <div><span class="comp-fact-label">HQ</span><span class="comp-fact-val">${companyProfile.hq}</span></div>
          <div><span class="comp-fact-label">Size</span><span class="comp-fact-val">${companyProfile.size}</span></div>
          <div><span class="comp-fact-label">Stage</span><span class="comp-fact-val">${companyProfile.stage}</span></div>
          <div><span class="comp-fact-label">Founded</span><span class="comp-fact-val">${companyProfile.founded}</span></div>
        </div>
      </section>
    `;

    // 4. Sticky Right Application Sidebar
    sideColEl.innerHTML = `
      <div class="summary-cta-card">
        <h3>Application Summary</h3>
        <div class="salary-banner-box">
          <span>Annual Compensation (INR)</span>
          <strong>${currentJob.salaryDisplay}</strong>
        </div>
        <div class="summary-kv-list">
          <div class="summary-kv-row"><span>Location</span><strong>${currentJob.location}</strong></div>
          <div class="summary-kv-row"><span>Work Mode</span><strong>${currentJob.workMode}</strong></div>
          <div class="summary-kv-row"><span>Experience</span><strong>${currentJob.experience}</strong></div>
          <div class="summary-kv-row"><span>Job Type</span><strong>${currentJob.jobType}</strong></div>
          <div class="summary-kv-row"><span>Posted</span><strong>${currentJob.postedLabel}</strong></div>
          <div class="summary-kv-row"><span>Recruiter SLA</span><strong>${currentJob.responseSla}</strong></div>
        </div>
        <div class="cta-stack">
          <button
            type="button"
            class="btn btn-primary btn-lg btn-full"
            data-open-apply
            ${isApplied ? "disabled" : ""}
          >
            ${isApplied ? "Applied ✓" : "Apply Now"}
          </button>
          <button
            type="button"
            class="btn btn-outline btn-full save-job-toggle ${isSaved ? "saved" : ""}"
            data-toggle-save
            aria-pressed="${isSaved}"
          >
            ${isSaved ? "Saved to Shortlist ✓" : "Save Job"}
          </button>
        </div>
      </div>
    `;

    // Sample Resume Processor hook (if resume not yet uploaded)
    const sampleBtn = document.getElementById("process-sample-resume-btn");
    if (sampleBtn) {
      sampleBtn.addEventListener("click", () => {
        user.resumeFileName = "Candidate_Resume_2026.pdf";
        user.resumeFileSize = "390 KB";
        if (!user.skills) {
          user.skills = "React, TypeScript, Design Systems, Python, SQL, Node.js";
        }
        try {
          localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
        } catch (_) {}
        renderPage();
        showToast("Sample resume processed—AI compatibility insights unlocked.");
      });
    }
  }

  function renderSimilarOpportunities() {
    const currentSkills = new Set(currentJob.skills.map((s) => s.toLowerCase()));
    const ranked = JOBS_DATA.filter((j) => j.id !== currentJob.id)
      .map((j) => {
        let score = j.industry === currentJob.industry ? 3 : 0;
        j.skills.forEach((s) => {
          if (currentSkills.has(s.toLowerCase())) score += 2;
        });
        return { job: j, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    similarGridEl.innerHTML = "";
    ranked.forEach(({ job }) => {
      const card = document.createElement("article");
      card.className = "similar-opp-card";
      card.innerHTML = `
        <div>
          <div class="job-card-top">
            <div class="job-company-group">
              <div class="company-logo-box" style="background:${job.logoBg}" aria-hidden="true">${job.logoSvg}</div>
              <div>
                <h3 class="job-title" style="font-size:1rem;">${job.title}</h3>
                <p class="job-company-name">${job.company}</p>
              </div>
            </div>
          </div>
          <div class="job-meta-row" style="margin-top:12px;">
            <span class="meta-chip meta-salary">${job.salaryDisplay}</span>
            <span class="meta-chip">${job.location} (${job.workMode})</span>
            <span class="meta-chip">${job.experience}</span>
          </div>
          <div class="job-tags" style="margin-top:12px;">
            ${job.skills.slice(0, 3).map((s) => `<span class="skill-tag">${s}</span>`).join("")}
          </div>
        </div>
        <div class="job-card-footer">
          <span class="posted-time">${job.postedLabel}</span>
          <a href="seeker-job-details.html?id=${encodeURIComponent(job.id)}" class="btn btn-outline btn-sm">
            View Details →
          </a>
        </div>
      `;
      similarGridEl.appendChild(card);
    });
  }

  // Navigate to Job Application Submission Page
  function openApplyModal() {
    if (state.appliedIds.has(currentJob.id)) return;
    window.location.href = `apply.html?id=${encodeURIComponent(currentJob.id)}`;
  }

  mobileApplyBtn.addEventListener("click", openApplyModal);

  applyForm.addEventListener("submit", (e) => {
    e.preventDefault();
    state.appliedIds.add(currentJob.id);
    persistSet(APPLIED_STORAGE_KEY, state.appliedIds);
    applyModal.hidden = true;
    renderPage();
    showToast(`Application submitted to ${currentJob.company}!`);
  });

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-open-apply]")) {
      openApplyModal();
      return;
    }

    if (e.target.closest("[data-toggle-save]")) {
      if (state.savedIds.has(currentJob.id)) {
        state.savedIds.delete(currentJob.id);
        showToast("Removed from saved jobs.");
      } else {
        state.savedIds.add(currentJob.id);
        showToast("Saved job to your shortlist.");
      }
      persistSet(SAVED_STORAGE_KEY, state.savedIds);
      renderPage();
      return;
    }

    if (e.target.matches("[data-close-modal]") || e.target === applyModal) {
      applyModal.hidden = true;
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") applyModal.hidden = true;
  });

  renderPage();
  renderSimilarOpportunities();
})();
