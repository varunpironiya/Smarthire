(() => {
  "use strict";

  const SAVED_STORAGE_KEY = "smarthire_saved_jobs_v1";
  const USER_STORAGE_KEY = "smarthire_user_v1";
  const APPLIED_STORAGE_KEY = "smarthire_applied_jobs_v1";

  const COMPANY_PROFILES = {
    Swiggy: {
      hq: "Bengaluru, Karnataka",
      size: "5,500+ employees",
      stage: "Public (NSE: SWIGGY)",
      founded: "2014",
      about:
        "Swiggy is India’s pioneering on-demand convenience platform connecting millions of consumers across 600+ cities with food delivery, Instamart quick commerce, and Dineout experiences. Its AI & Applied Science group builds high-scale ranking, demand forecasting, and vernacular discovery systems."
    },
    Razorpay: {
      hq: "Bengaluru, Karnataka",
      size: "3,200+ employees",
      stage: "Series F • $7.5B Valuation",
      founded: "2014",
      about:
        "Razorpay powers digital payments, banking, and payroll infrastructure for over 8 million Indian businesses—from fast-scaling startups to Fortune 500 enterprises. Its engineering culture emphasizes design craft, sub-100ms checkout reliability, and developer-first APIs."
    },
    Zepto: {
      hq: "Mumbai, Maharashtra",
      size: "2,400+ employees",
      stage: "Series G • $5B Valuation",
      founded: "2021",
      about:
        "Zepto is India’s fastest-growing 10-minute quick-commerce company operating hundreds of hyper-optimized dark stores across major metros. Product and engineering teams work closely on real-time inventory routing, pricing, and consumer retention."
    },
    Zerodha: {
      hq: "Bengaluru, Karnataka",
      size: "1,200+ employees",
      stage: "Bootstrapped & Profitable",
      founded: "2010",
      about:
        "Zerodha is India’s largest retail stockbroker and wealth-tech platform serving 15M+ investors via Kite, Coin, and Varsity. Known for its minimalist FOSS-driven engineering philosophy, Zerodha builds resilient systems without bloat or aggressive growth hacks."
    },
    CRED: {
      hq: "Bengaluru, Karnataka",
      size: "1,500+ employees",
      stage: "Series F • $6.4B Valuation",
      founded: "2018",
      about:
        "CRED is a high-trust members-only financial lifestyle platform rewarding creditworthy Indians across bill payments, UPI, credit lines, and wealth management. Design craft and tactile interaction engineering sit at the core of every product."
    },
    Freshworks: {
      hq: "Chennai, Tamil Nadu",
      size: "4,900+ employees",
      stage: "Public (NASDAQ: FRSH)",
      founded: "2010",
      about:
        "Freshworks builds enterprise-grade SaaS products for customer support, IT service management, and CRM used by 65,000+ businesses globally, with flagship R&D engineering centers in Chennai, Bengaluru, and Hyderabad."
    },
    Postman: {
      hq: "Bengaluru & San Francisco",
      size: "1,100+ employees",
      stage: "Series D • $5.6B Valuation",
      founded: "2014",
      about:
        "Postman is the world’s leading API platform trusted by over 30 million developers and 500,000 organizations. Born in Bengaluru, its distributed engineering squads build real-time collaborative developer tooling at global scale."
    },
    Flipkart: {
      hq: "Bengaluru, Karnataka",
      size: "14,000+ employees",
      stage: "Enterprise (Walmart Group)",
      founded: "2007",
      about:
        "Flipkart is India’s homegrown e-commerce powerhouse transforming commerce for hundreds of millions of shoppers and 1.4M+ sellers through massive supply-chain technology, fintech, and AI personalization."
    },
    PhonePe: {
      hq: "Bengaluru & Pune",
      size: "6,000+ employees",
      stage: "Series D • $12B+ Valuation",
      founded: "2015",
      about:
        "PhonePe leads India’s UPI digital payments ecosystem with over 550 million registered users and 40 million offline merchants, spanning payments, insurance, lending, and wealth products."
    },
    Zomato: {
      hq: "Gurugram, Haryana",
      size: "4,500+ employees",
      stage: "Public (NSE: ETERNAL)",
      founded: "2008",
      about:
        "Zomato connects consumers, restaurant partners, and delivery fleets across India through food delivery, Blinkit quick commerce, Hyperpure B2B supply, and District live events."
    },
    "Ather Energy": {
      hq: "Bengaluru, Karnataka",
      size: "2,100+ employees",
      stage: "Public / Late-Stage EV",
      founded: "2013",
      about:
        "Ather Energy designs and manufactures India’s smartest electric two-wheelers alongside a nationwide Ather Grid fast-charging network, blending automotive hardware with connected Linux & cloud telemetry."
    },
    Groww: {
      hq: "Bengaluru, Karnataka",
      size: "1,800+ employees",
      stage: "Series E • $3B+ Valuation",
      founded: "2016",
      about:
        "Groww makes investing simple and transparent for over 10 million active Indian retail investors across mutual funds, equities, F&O, and fixed income."
    },
    BrowserStack: {
      hq: "Mumbai, Maharashtra",
      size: "1,300+ employees",
      stage: "Series B • $4B Valuation",
      founded: "2011",
      about:
        "BrowserStack is the world’s leading software testing platform powering 2M+ tests daily across 20,000+ real mobile devices and browsers for engineering teams worldwide."
    },
    Meesho: {
      hq: "Bengaluru, Karnataka",
      size: "2,000+ employees",
      stage: "Series F • $4.9B Valuation",
      founded: "2015",
      about:
        "Meesho is democratizing internet commerce across Bharat by enabling millions of small businesses and entrepreneurs to sell zero-commission products nationwide."
    }
  };

  const DEFAULT_BENEFITS = [
    {
      title: "Comprehensive Health & Term Cover",
      desc: "₹15L+ family floater medical insurance covering parents, spouse, and mental wellness."
    },
    {
      title: "Meaningful ESOP / Equity Grants",
      desc: "Transparent wealth-creation grants with structured annual buyback or vesting milestones."
    },
    {
      title: "Learning & Home-Office Stipend",
      desc: "Annual ₹75,000 budget for ergonomic gear, conferences, books, and cloud labs."
    },
    {
      title: "Flexible Work & Recharge Leaves",
      desc: "Generous paid time off, parental leave, and company-wide wellness recharge days."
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
      matchScore: 98,
      responseSla: "18 hrs avg. response",
      skills: ["LLMs", "PyTorch", "Semantic Search", "Python", "RAG", "Vector DBs"],
      logoBg: "#FFF4ED",
      logoSvg: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none"><path d="M12 2C7.8 2 5 5 5 9c0 5.5 7 13 7 13s7-7.5 7-13c0-4-2.8-7-7-7z" fill="#FC8019"/><circle cx="12" cy="9" r="2.6" fill="#FFFFFF"/></svg>`,
      description: [
        "Swiggy’s Search & Discovery AI team powers relevance for over 40 million monthly consumers across Food Delivery and Instamart. We are looking for an Applied Scientist to design multilingual LLM ranking, semantic retrieval, and conversational intent systems.",
        "You will take foundational research from prototype to production at sub-50ms p99 latency, directly impacting conversion, order accuracy, and regional language discovery across 600+ Indian cities."
      ],
      responsibilities: [
        "Design and fine-tune transformer & embedding models for Hinglish and vernacular food/grocery search queries.",
        "Architect scalable Retrieval-Augmented Generation (RAG) and hybrid dense-sparse retrieval pipelines.",
        "Partner with platform ML engineers to optimize quantized model serving on GPU clusters.",
        "Design rigorous online A/B experiments and offline human-evaluation harnesses for relevance metrics.",
        "Mentor junior scientists and publish internal best practices on LLM safety and hallucination guardrails."
      ],
      qualifications: [
        "5–8 years of industry experience shipping production NLP, search ranking, or deep learning systems.",
        "Deep mastery of Python, PyTorch, HuggingFace ecosystems, and distributed training workflows.",
        "Hands-on track record improving NDCG, recall@k, or conversion in high-traffic consumer apps.",
        "M.Tech/Ph.D. in Computer Science/ML or equivalent strong practical research portfolio."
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
      matchScore: 96,
      responseSla: "24 hrs avg. response",
      skills: ["React", "TypeScript", "Design Systems", "Web Performance", "Accessibility", "CSS"],
      logoBg: "#EEF6FF",
      logoSvg: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none"><path d="M14.5 3L6 21h4.2l8.3-18h-4z" fill="#3395FF"/><path d="M10.5 13L7 21h3.5l2.8-6.2L10.5 13z" fill="#072654"/></svg>`,
      description: [
        "As Staff Frontend Engineer on Razorpay’s Core UI & Design Systems group, you will define the architectural standards behind Blade (Razorpay’s open-source design system) and our high-conversion Checkout flows used by 8M+ Indian merchants.",
        "This is a high-leverage technical leadership role combining hands-on TypeScript/React architecture, WCAG accessibility compliance, and cross-org engineering enablement."
      ],
      responsibilities: [
        "Evolve Razorpay’s multi-brand token architecture and accessible component primitives across web and mobile-web.",
        "Drive bundle-size reduction, Core Web Vitals optimization, and resilient error boundaries on 3G/4G networks.",
        "Lead RFC reviews, frontend tooling standards, and automated visual regression pipelines.",
        "Collaborate closely with Principal Designers and Product Directors across Payments, RazorpayX, and POS."
      ],
      qualifications: [
        "8+ years building production web applications with deep expertise in React, TypeScript, and modern browser APIs.",
        "Proven experience building or scaling an enterprise design system or multi-app frontend platform.",
        "Strong grasp of WCAG 2.1 AA accessibility, CSS architecture, and performance profiling.",
        "Track record mentoring senior engineers and driving architectural consensus."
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
      matchScore: 94,
      responseSla: "36 hrs avg. response",
      skills: ["Consumer Product", "Growth", "Pricing", "SQL", "A/B Experimentation"],
      logoBg: "#F5F3FF",
      logoSvg: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" fill="#4C1D95"/><path d="M8 8.5h8L8.5 15.5H16" stroke="#FF3269" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      description: [
        "Zepto is redefining urban retail in India with 10-minute delivery across groceries, electronics, and daily essentials. As Lead PM for Consumer Monetization & Retention, you will own key P&L levers for millions of repeat buyers.",
        "Based at our Lower Parel HQ in Mumbai, you will work side-by-side with engineering, data science, and category leadership to ship rapid, metrics-driven improvements."
      ],
      responsibilities: [
        "Own conversion, average order value (AOV), and Zepto Pass membership retention funnels.",
        "Partner with ML teams on dynamic delivery-fee pricing and personalized cart upsells.",
        "Run structured weekly user research across Mumbai, Bengaluru, and Delhi NCR cohorts.",
        "Define crisp PRDs, success telemetry, and 6-month roadmap bets with executive leadership."
      ],
      qualifications: [
        "5–8 years in consumer product management at high-velocity B2C tech or e-commerce companies.",
        "Strong analytical fluency in SQL, funnel diagnostics, and randomized experimentation.",
        "Demonstrated ownership of revenue or retention metrics at multi-million user scale.",
        "High bias for action and comfort operating in fast-moving on-site collaboration."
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
      matchScore: 93,
      responseSla: "48 hrs avg. response",
      skills: ["Go", "PostgreSQL", "Distributed Systems", "Linux", "Redis"],
      logoBg: "#EFF6FF",
      logoSvg: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none"><path d="M4 6h16L8 18h12" stroke="#387ED1" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      description: [
        "Join Zerodha’s core systems team in Bengaluru to build high-throughput order-management, risk checks, and back-office reconciliation pipelines serving over 15 million Indian retail investors.",
        "We prize simplicity, deep computer-science fundamentals, open-source tooling, and reliable engineering over hype."
      ],
      responsibilities: [
        "Architect low-latency Go services capable of handling market-open bursts across NSE and BSE.",
        "Optimize complex PostgreSQL queries, partitioning, and transactional ledger consistency.",
        "Maintain observability, automated failover, and bare-metal Linux tuning.",
        "Contribute to internal open-source libraries and clean technical documentation."
      ],
      qualifications: [
        "5+ years building backend systems in Go (or C/Rust/Java transitioning to Go).",
        "Deep practical expertise in PostgreSQL internals, indexing, and concurrency control.",
        "Strong understanding of Linux networking, profiling, and fault-tolerant architecture."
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
      matchScore: 92,
      responseSla: "24 hrs avg. response",
      skills: ["Motion UI", "Design Craft", "Figma", "Prototyping", "Visual Systems"],
      logoBg: "#F1F5F9",
      logoSvg: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none"><path d="M5 4h14v9c0 4.2-3 7.5-7 8.8C8 20.5 5 17.2 5 13V4z" stroke="#0F172A" stroke-width="2.2"/><path d="M9 10.5L12 13l4-4" stroke="#0F172A" stroke-width="2" stroke-linecap="round"/></svg>`,
      description: [
        "CRED is built on the belief that financial software can feel iconic, tactile, and deeply rewarding. As Principal Product Designer, you will define next-generation consumer journeys across CRED Pay, Wealth, and Credit.",
        "You will work directly in our Indiranagar design studio alongside motion designers, sound engineers, and product leaders."
      ],
      responsibilities: [
        "Lead end-to-end product craft from conceptual exploration to pixel-accurate interaction specs.",
        "Partner with iOS/Android motion engineers to build signature tactile transitions.",
        "Establish design critique standards and elevate visual coherence across product lines."
      ],
      qualifications: [
        "8+ years of consumer product design experience with a standout portfolio of shipped mobile apps.",
        "Mastery of Figma, interactive prototyping, typography, and motion choreography.",
        "Ability to balance aesthetic ambition with crisp usability and financial clarity."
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
      matchScore: 91,
      responseSla: "48 hrs avg. response",
      skills: ["Kubernetes", "AWS", "Terraform", "Zero Trust", "Go"],
      logoBg: "#ECFDF5",
      logoSvg: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none"><path d="M12 3a9 9 0 1 0 9 9V3h-9z" fill="#10B981"/><circle cx="12" cy="12" r="3.2" fill="#FFFFFF"/></svg>`,
      description: [
        "Lead multi-region Kubernetes reliability and zero-trust security infrastructure powering Freshworks’ global SaaS suite from our Chennai engineering hub.",
        "You will establish guardrails, automated policy-as-code, and 99.99% availability practices across hundreds of microservices."
      ],
      responsibilities: [
        "Architect multi-region EKS cluster federation, service mesh security, and automated disaster recovery.",
        "Drive cloud FinOps efficiency and Terraform infrastructure-as-code governance.",
        "Lead blameless post-mortems and reliability SLOs across global product teams."
      ],
      qualifications: [
        "8+ years in SRE, Cloud Infrastructure, or Platform Security at SaaS scale.",
        "Expert knowledge of AWS, Kubernetes, Terraform, and service-mesh networking.",
        "Experience with SOC2 / ISO27001 automated compliance workflows."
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
      matchScore: 95,
      responseSla: "24 hrs avg. response",
      skills: ["Node.js", "TypeScript", "Kafka", "AWS", "APIs"],
      logoBg: "#FFF7ED",
      logoSvg: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#FF6C37"/><path d="M8 14l7-5-2 7-2-2-3 0z" fill="#FFFFFF"/></svg>`,
      description: [
        "Join Postman’s API Sync & Collaboration platform team to engineer real-time conflict-free replication and event-driven API workflows for 30M+ developers worldwide.",
        "Enjoy remote-first flexibility across India with generous home-office setup and engineering autonomy."
      ],
      responsibilities: [
        "Build low-latency WebSocket and Kafka-backed synchronization services.",
        "Design resilient multi-tenant APIs with strict backward compatibility.",
        "Collaborate with distributed teams across Bengaluru and San Francisco."
      ],
      qualifications: [
        "5+ years building distributed backend systems in Node.js/TypeScript or Go.",
        "Strong grasp of event-driven architecture, Kafka, Redis, and cloud observability."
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
      matchScore: 90,
      responseSla: "48 hrs avg. response",
      skills: ["Java", "Spring Boot", "Kafka", "MySQL", "Microservices"],
      logoBg: "#EFF6FF",
      logoSvg: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="4" fill="#2874F0"/><path d="M9 16V8h6M9 12h4.5" stroke="#FFE500" stroke-width="2.2" stroke-linecap="round"/></svg>`,
      description: [
        "Design mission-critical warehouse inventory and last-mile routing microservices that power millions of daily deliveries during Big Billion Days and beyond."
      ],
      responsibilities: [
        "Build high-concurrency Java/Spring Boot services with sub-100ms SLAs.",
        "Optimize Kafka event streams and sharded MySQL storage tiers.",
        "Participate in on-call reliability rotations and design reviews."
      ],
      qualifications: [
        "2–5 years of backend software engineering experience at scale.",
        "Strong Java, data structures, concurrency, and relational database skills."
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
      matchScore: 88,
      responseSla: "48 hrs avg. response",
      skills: ["Operations", "SQL", "Analytics", "Merchant Growth"],
      logoBg: "#F5F3FF",
      logoSvg: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#5F259F"/><path d="M10 17V7.5h3.2a2.8 2.8 0 0 1 0 5.6H10" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/></svg>`,
      description: [
        "Scale merchant onboarding, SmartSpeaker logistics, and activation funnels across 40M+ offline retail partners across Bharat."
      ],
      responsibilities: [
        "Analyze regional onboarding bottlenecks using SQL and operational telemetry.",
        "Partner with product and risk teams to improve same-day merchant KYC turnaround.",
        "Lead vendor SLAs and quarterly regional expansion playbooks."
      ],
      qualifications: [
        "2–5 years in marketplace operations, fintech strategy, or management consulting.",
        "Strong SQL/Excel modeling and cross-functional stakeholder execution."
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
      matchScore: 89,
      responseSla: "36 hrs avg. response",
      skills: ["SQL", "Python", "dbt", "Experimentation", "Tableau"],
      logoBg: "#FFF1F2",
      logoSvg: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" fill="#E23744"/><path d="M7.5 8.5h9l-9 7h9" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      description: [
        "Unlock real-time marketplace demand-supply insights and dynamic pricing models across Zomato’s food delivery and District platforms."
      ],
      responsibilities: [
        "Build modular dbt data models and executive KPI dashboards in Tableau.",
        "Design and evaluate city-level surge and Gold membership experiments.",
        "Collaborate with regional operations and product managers in Gurugram."
      ],
      qualifications: [
        "2–5 years in product analytics or marketplace data analysis.",
        "Proficiency in SQL, Python, statistical testing, and BI visualization."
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
      matchScore: 87,
      responseSla: "48 hrs avg. response",
      skills: ["Embedded C", "RTOS", "CAN Bus", "Linux", "IoT"],
      logoBg: "#ECFDF5",
      logoSvg: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none"><path d="M13 2L4 14h7l-1 8 10-12h-7l0-8z" fill="#059669"/></svg>`,
      description: [
        "Engineer real-time battery management telemetry and connected vehicle firmware powering Ather’s electric scooters across India."
      ],
      responsibilities: [
        "Develop deterministic firmware in Embedded C / RTOS over CAN Bus interfaces.",
        "Validate OTA software updates and diagnostics on hardware-in-loop benches.",
        "Collaborate with cloud telemetry teams on predictive battery health analytics."
      ],
      qualifications: [
        "2–5 years building production embedded systems or automotive firmware.",
        "Strong proficiency in C, RTOS, CAN protocols, and embedded Linux debugging."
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
      matchScore: 86,
      responseSla: "24 hrs avg. response",
      skills: ["Python", "PyTorch", "Pandas", "NLP", "SQL"],
      logoBg: "#ECFDF5",
      logoSvg: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#00D09C"/><path d="M7 14l4-4 3 3 4-5" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      description: [
        "Join Groww’s Applied AI & Quant group for a 6-month high-impact internship building investor intent classifiers and portfolio intelligence models, with strong PPO conversion potential."
      ],
      responsibilities: [
        "Prototype NLP pipelines and retrieval workflows on anonymized financial queries.",
        "Analyze time-series mutual fund & equity telemetry using Python and SQL.",
        "Present weekly experiment evaluations to senior ML engineers."
      ],
      qualifications: [
        "Final-year B.Tech/M.Tech students or recent grads (0–2 yrs) with strong Python & ML fundamentals.",
        "Prior projects or internships in NLP, PyTorch, or quantitative data science."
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
      matchScore: 91,
      responseSla: "48 hrs avg. response",
      skills: ["React", "JavaScript", "TypeScript", "WebSockets", "CSS"],
      logoBg: "#FFF7ED",
      logoSvg: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" fill="#F97316"/><circle cx="12" cy="12" r="4.5" fill="#FFFFFF"/><circle cx="12" cy="12" r="2" fill="#0F172A"/></svg>`,
      description: [
        "Build ultra-responsive live device streaming consoles and developer test observability dashboards used by 50,000+ engineering organizations globally."
      ],
      responsibilities: [
        "Implement low-latency WebSocket and WebRTC media UI controls in React + TypeScript.",
        "Write automated Playwright/Jest coverage and optimize browser rendering performance.",
        "Collaborate with UX designers and backend infrastructure engineers."
      ],
      qualifications: [
        "0–2 years of strong frontend engineering experience with modern JavaScript/TypeScript and React.",
        "Curiosity about browser internals, networking, and developer tooling."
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
      matchScore: 85,
      responseSla: "48 hrs avg. response",
      skills: ["Figma", "Mobile UX", "Vernacular UI", "User Research"],
      logoBg: "#FDF2F8",
      logoSvg: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" fill="#F43397"/><path d="M7 16V8l5 5 5-5v8" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      description: [
        "Simplify vernacular catalog listing, order fulfillment, and payout tracking workflows for 1.5M+ small-business sellers across Tier-2 and Tier-3 India."
      ],
      responsibilities: [
        "Design intuitive mobile-first Android workflows tested with vernacular seller cohorts.",
        "Partner with product and UX research teams to reduce seller onboarding drop-offs.",
        "Deliver clean Figma component specs and edge-case flows."
      ],
      qualifications: [
        "2–5 years of mobile product design experience, ideally in commerce or Bharat-focused apps.",
        "Strong portfolio showcasing clarity, accessibility, and user empathy."
      ]
    }
  ];

  // Storage Helpers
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

  function saveSet(key, set) {
    try {
      localStorage.setItem(key, JSON.stringify(Array.from(set)));
    } catch (_) {}
  }

  function loadUser() {
    try {
      const raw = localStorage.getItem(USER_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function saveUser(user) {
    try {
      if (user) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    } catch (_) {}
  }

  const state = {
    savedIds: loadSet(SAVED_STORAGE_KEY, ["swiggy-genai"]),
    appliedIds: loadSet(APPLIED_STORAGE_KEY, []),
    user: loadUser(),
    pendingApplyAfterAuth: false
  };

  // Resolve current job from ?id=...
  const urlParams = new URLSearchParams(window.location.search);
  const requestedId = urlParams.get("id");
  const currentJob = JOBS_DATA.find((j) => j.id === requestedId) || JOBS_DATA[0];
  const companyProfile = COMPANY_PROFILES[currentJob.company] || {
    hq: currentJob.location,
    size: "1,000+ employees",
    stage: "High-Growth Tech",
    founded: "2015",
    about: `${currentJob.company} is an innovative technology leader building modern products in India.`
  };

  document.title = `${currentJob.title} at ${currentJob.company} — SmartHire`;

  // DOM References
  const headerEl = document.getElementById("site-header");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const headerAuthActions = document.getElementById("header-auth-actions");
  const mobileAuthActions = document.getElementById("mobile-auth-actions");

  const breadcrumbCompany = document.getElementById("breadcrumb-company");
  const breadcrumbTitle = document.getElementById("breadcrumb-title");
  const jobHeroCard = document.getElementById("job-hero-card");
  const detailsArticle = document.getElementById("details-article");
  const detailsSidebar = document.getElementById("details-sidebar");
  const similarJobsGrid = document.getElementById("similar-jobs-grid");

  const authModal = document.getElementById("auth-modal");
  const authModalEyebrow = document.getElementById("auth-modal-eyebrow");
  const authTitle = document.getElementById("auth-modal-title");
  const authSubtitle = document.getElementById("auth-modal-subtitle");
  const authNameGroup = document.getElementById("auth-name-group");
  const authSubmitBtn = document.getElementById("auth-submit-btn");
  const authForm = document.getElementById("auth-form");

  const applyModal = document.getElementById("apply-modal");
  const applyModalSubtitle = document.getElementById("apply-modal-subtitle");
  const applyCandidateEmail = document.getElementById("apply-candidate-email");
  const applyForm = document.getElementById("apply-form");

  const reportModal = document.getElementById("report-modal");
  const reportForm = document.getElementById("report-form");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  // Scroll header elevation
  window.addEventListener(
    "scroll",
    () => {
      headerEl.classList.toggle("scrolled", window.scrollY > 12);
    },
    { passive: true }
  );

  // Mobile menu toggle
  mobileMenuBtn.addEventListener("click", () => {
    const expanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
    mobileMenuBtn.setAttribute("aria-expanded", String(!expanded));
    mobileDrawer.hidden = expanded;
  });

  // Render Header Auth Controls
  function renderAuthControls() {
    if (state.user) {
      headerAuthActions.innerHTML = `
        <div class="user-session-pill">
          <span>${state.user.email}</span>
          <button type="button" class="signout-btn" data-signout>Sign Out</button>
        </div>
      `;
      mobileAuthActions.innerHTML = `
        <div class="user-session-pill" style="grid-column: span 2; justify-content: space-between;">
          <span>${state.user.email}</span>
          <button type="button" class="signout-btn" data-signout>Sign Out</button>
        </div>
      `;
    } else {
      headerAuthActions.innerHTML = `
        <button type="button" class="btn btn-ghost" data-open-auth="login">Login</button>
        <button type="button" class="btn btn-primary" data-open-auth="signup">Sign Up</button>
      `;
      mobileAuthActions.innerHTML = `
        <button type="button" class="btn btn-outline btn-full" data-open-auth="login">Login</button>
        <button type="button" class="btn btn-primary btn-full" data-open-auth="signup">Sign Up</button>
      `;
    }
  }

  // Render Job Hero & Sidebar & Body
  function renderJobPage() {
    const isSaved = state.savedIds.has(currentJob.id);
    const isApplied = state.appliedIds.has(currentJob.id);

    breadcrumbCompany.textContent = currentJob.company;
    breadcrumbTitle.textContent = currentJob.title;

    // 1. Hero Card
    jobHeroCard.innerHTML = `
      <div class="job-hero-left">
        <div class="hero-company-logo" style="background:${currentJob.logoBg}" aria-hidden="true">
          ${currentJob.logoSvg}
        </div>
        <div>
          <div class="hero-company-line">
            <span class="hero-company-name">${currentJob.company}</span>
            <span class="verified-employer-badge">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
              Verified Company
            </span>
            <span class="ai-match-badge">${currentJob.matchScore}% AI Match</span>
          </div>

          <h1 class="hero-job-title">${currentJob.title}</h1>

          <div class="hero-meta-pills">
            <span class="detail-pill detail-pill-salary">${currentJob.salaryDisplay}</span>
            <span class="detail-pill">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              ${currentJob.location} (${currentJob.workMode})
            </span>
            <span class="detail-pill">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              ${currentJob.experience}
            </span>
            <span class="detail-pill">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
              ${currentJob.jobType}
            </span>
          </div>
        </div>
      </div>

      <div class="job-hero-actions">
        <button
          type="button"
          class="btn btn-primary btn-lg"
          id="hero-apply-btn"
          ${isApplied ? "disabled" : ""}
        >
          ${isApplied ? "Applied ✓" : "Apply Now"}
        </button>

        <div class="hero-secondary-actions">
          <button
            type="button"
            class="btn btn-outline btn-sm save-job-btn ${isSaved ? "saved" : ""}"
            data-toggle-save
            aria-pressed="${isSaved}"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>
            </svg>
            <span>${isSaved ? "Saved" : "Save Job"}</span>
          </button>

          <button type="button" class="btn btn-outline btn-sm" id="copy-link-btn">
            Share
          </button>
        </div>

        <button type="button" class="report-inline-btn" data-open-report>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/>
            <line x1="4" y1="22" x2="4" y2="15"/>
          </svg>
          Report Job
        </button>
      </div>
    `;

    // 2. Left Primary Article
    detailsArticle.innerHTML = `
      <section class="details-card">
        <h2>Job Description</h2>
        <div class="details-prose">
          ${currentJob.description.map((p) => `<p>${p}</p>`).join("")}
        </div>
      </section>

      <section class="details-card">
        <h2>Key Responsibilities</h2>
        <ul class="details-list">
          ${currentJob.responsibilities.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </section>

      <section class="details-card">
        <h2>Required Qualifications</h2>
        <ul class="details-list details-list-check">
          ${currentJob.qualifications.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </section>

      <section class="details-card">
        <h2>Required Skills</h2>
        <div class="skills-tag-cloud">
          ${currentJob.skills.map((skill) => `<span class="skill-pill-lg">${skill}</span>`).join("")}
        </div>
      </section>

      <section class="details-card">
        <h2>Benefits &amp; Perks</h2>
        <div class="benefits-grid">
          ${DEFAULT_BENEFITS.map(
            (b) => `
            <div class="benefit-item">
              <div class="benefit-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
              <div>
                <h3>${b.title}</h3>
                <p>${b.desc}</p>
              </div>
            </div>
          `
          ).join("")}
        </div>
      </section>

      <section class="details-card">
        <div class="about-company-header">
          <div class="about-company-identity">
            <div class="company-logo-box" style="background:${currentJob.logoBg}" aria-hidden="true">
              ${currentJob.logoSvg}
            </div>
            <div>
              <h2 style="margin-bottom: 2px;">About ${currentJob.company}</h2>
              <span style="font-size: 13.5px; color: var(--ink-muted);">${currentJob.industry} • Verified SmartHire Partner</span>
            </div>
          </div>
          <a href="jobs.html?q=${encodeURIComponent(currentJob.company)}" class="btn btn-outline btn-sm">
            View Roles at ${currentJob.company} →
          </a>
        </div>

        <p style="font-size: 15px; line-height: 1.7; color: var(--ink-secondary);">
          ${companyProfile.about}
        </p>

        <div class="company-facts-grid">
          <div>
            <span class="fact-label">Headquarters</span>
            <span class="fact-value">${companyProfile.hq}</span>
          </div>
          <div>
            <span class="fact-label">Company Size</span>
            <span class="fact-value">${companyProfile.size}</span>
          </div>
          <div>
            <span class="fact-label">Stage</span>
            <span class="fact-value">${companyProfile.stage}</span>
          </div>
          <div>
            <span class="fact-label">Founded</span>
            <span class="fact-value">${companyProfile.founded}</span>
          </div>
        </div>
      </section>
    `;

    // 3. Right Sticky Sidebar
    detailsSidebar.innerHTML = `
      <div class="sidebar-card">
        <h3>Application Summary</h3>
        <div class="sidebar-salary-highlight">
          <span class="sidebar-salary-label">Annual Compensation (INR)</span>
          <span class="sidebar-salary-value">${currentJob.salaryDisplay}</span>
        </div>

        <div class="sidebar-summary-rows">
          <div class="summary-row">
            <span>Location</span>
            <strong>${currentJob.location} (${currentJob.workMode})</strong>
          </div>
          <div class="summary-row">
            <span>Experience</span>
            <strong>${currentJob.experience}</strong>
          </div>
          <div class="summary-row">
            <span>Employment Type</span>
            <strong>${currentJob.jobType}</strong>
          </div>
          <div class="summary-row">
            <span>Posted</span>
            <strong>${currentJob.postedLabel}</strong>
          </div>
          <div class="summary-row">
            <span>Recruiter SLA</span>
            <strong>${currentJob.responseSla}</strong>
          </div>
        </div>

        <div class="sidebar-cta-stack">
          <button
            type="button"
            class="btn btn-primary btn-full"
            id="sidebar-apply-btn"
            ${isApplied ? "disabled" : ""}
          >
            ${isApplied ? "Applied ✓" : "Apply Now"}
          </button>
          <button
            type="button"
            class="btn btn-outline btn-full save-job-btn ${isSaved ? "saved" : ""}"
            data-toggle-save
            aria-pressed="${isSaved}"
          >
            ${isSaved ? "Saved to Shortlist ✓" : "Save Job"}
          </button>
        </div>

        <p class="auth-hint-note">
          ${
            state.user
              ? `Signed in as <strong>${state.user.email}</strong>`
              : "You’ll be prompted to sign in before submitting your application."
          }
        </p>

        <div class="report-card-footer">
          <span>See an issue with this listing?</span>
          <button type="button" class="report-link-btn" data-open-report>
            Report Job
          </button>
        </div>
      </div>
    `;

    // Attach dynamic button listeners
    document.getElementById("hero-apply-btn").addEventListener("click", handleApplyNow);
    document.getElementById("sidebar-apply-btn").addEventListener("click", handleApplyNow);

    document.getElementById("copy-link-btn").addEventListener("click", () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(window.location.href).catch(() => {});
      }
      showToast("Job link copied to clipboard!");
    });
  }

  // Render Similar Job Recommendations
  function renderSimilarJobs() {
    const currentSkills = new Set(currentJob.skills.map((s) => s.toLowerCase()));

    const ranked = JOBS_DATA.filter((j) => j.id !== currentJob.id)
      .map((j) => {
        let score = 0;
        if (j.industry === currentJob.industry) score += 3;
        if (j.workMode === currentJob.workMode) score += 1;
        j.skills.forEach((s) => {
          if (currentSkills.has(s.toLowerCase())) score += 2;
        });
        return { job: j, score };
      })
      .sort((a, b) => b.score - a.score || b.job.matchScore - a.job.matchScore)
      .slice(0, 3);

    similarJobsGrid.innerHTML = "";
    ranked.forEach(({ job }) => {
      const card = document.createElement("article");
      card.className = "similar-card";
      card.innerHTML = `
        <div>
          <div class="job-card-top">
            <div class="job-company-group">
              <div class="company-logo-box" style="background:${job.logoBg}" aria-hidden="true">
                ${job.logoSvg}
              </div>
              <div>
                <h3 class="job-title" style="font-size: 1.02rem;">${job.title}</h3>
                <p class="job-company-name">${job.company}</p>
              </div>
            </div>
            <span class="ai-match-badge">${job.matchScore}%</span>
          </div>

          <div class="job-meta-row" style="margin-top: 14px;">
            <span class="meta-chip meta-salary">${job.salaryDisplay}</span>
            <span class="meta-chip">${job.location} • ${job.workMode}</span>
            <span class="meta-chip">${job.experience} • ${job.jobType}</span>
          </div>

          <div class="job-tags" style="margin-top: 14px;">
            ${job.skills
              .slice(0, 3)
              .map((s) => `<span class="skill-tag">${s}</span>`)
              .join("")}
          </div>
        </div>

        <div class="job-card-footer">
          <span class="posted-time">${job.postedLabel}</span>
          <a href="job-details.html?id=${encodeURIComponent(job.id)}" class="btn btn-outline btn-sm">
            View Details →
          </a>
        </div>
      `;
      similarJobsGrid.appendChild(card);
    });
  }

  // Apply Now Gating (Authentication required when logged out)
  function handleApplyNow() {
    if (state.appliedIds.has(currentJob.id)) {
      showToast(`You have already applied to ${currentJob.company}.`);
      return;
    }

    if (!state.user) {
      state.pendingApplyAfterAuth = true;
      authModalEyebrow.textContent = "Authentication Required to Apply";
      openAuthModal(
        "login",
        "Sign In to Apply",
        `Sign in or create a free SmartHire account to apply for ${currentJob.title} at ${currentJob.company}.`
      );
      return;
    }

    openApplyModal();
  }

  function openApplyModal() {
    applyModalSubtitle.textContent = `${currentJob.title} • ${currentJob.company} (${currentJob.salaryDisplay})`;
    applyCandidateEmail.value = state.user.email;
    applyModal.hidden = false;
  }

  applyForm.addEventListener("submit", (e) => {
    e.preventDefault();
    state.appliedIds.add(currentJob.id);
    saveSet(APPLIED_STORAGE_KEY, state.appliedIds);
    applyModal.hidden = true;
    renderJobPage();
    showToast(`Application submitted to ${currentJob.company}! Hiring team SLA: ${currentJob.responseSla}.`);
  });

  // Auth Modal Logic
  function setAuthMode(mode, customTitle, customSubtitle) {
    const isSignup = mode === "signup";
    document.querySelectorAll(".auth-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.authMode === mode);
    });
    authTitle.textContent =
      customTitle || (isSignup ? "Create Your SmartHire Profile" : "Welcome Back");
    authSubtitle.textContent =
      customSubtitle ||
      (isSignup
        ? "Create a free SmartHire account to apply and track recruiter responses."
        : "Sign in to your SmartHire account to continue.");
    authNameGroup.hidden = !isSignup;
    authSubmitBtn.textContent = state.pendingApplyAfterAuth
      ? isSignup
        ? "Create Account & Continue to Apply"
        : "Sign In & Continue to Apply"
      : isSignup
      ? "Create Free Account"
      : "Sign In to SmartHire";
  }

  function openAuthModal(mode = "login", customTitle = "", customSubtitle = "") {
    setAuthMode(mode, customTitle, customSubtitle);
    authModal.hidden = false;
  }

  document.querySelectorAll(".auth-tab").forEach((tab) => {
    tab.addEventListener("click", () => setAuthMode(tab.dataset.authMode));
  });

  authForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("auth-email").value.trim();
    const name = document.getElementById("auth-name").value.trim();
    state.user = { email, name: name || email.split("@")[0] };
    saveUser(state.user);

    authModal.hidden = true;
    authForm.reset();
    renderAuthControls();
    renderJobPage();

    if (state.pendingApplyAfterAuth) {
      state.pendingApplyAfterAuth = false;
      openApplyModal();
      showToast(`Signed in as ${email}. Complete your application below.`);
    } else {
      showToast(`Signed in as ${email}.`);
    }
  });

  // Report Job Modal
  reportForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const reason = document.getElementById("report-reason").value;
    reportModal.hidden = true;
    reportForm.reset();
    showToast(`Report submitted (“${reason}”). Thank you for keeping SmartHire verified.`);
  });

  // Global Delegated Clicks (Save Job, Open Report, Open Auth, Sign Out, Close Modals)
  document.addEventListener("click", (event) => {
    if (event.target.closest("[data-toggle-save]")) {
      if (state.savedIds.has(currentJob.id)) {
        state.savedIds.delete(currentJob.id);
        showToast("Removed from saved jobs.");
      } else {
        state.savedIds.add(currentJob.id);
        showToast("Saved role to your SmartHire shortlist.");
      }
      saveSet(SAVED_STORAGE_KEY, state.savedIds);
      renderJobPage();
      return;
    }

    if (event.target.closest("[data-open-report]")) {
      reportModal.hidden = false;
      return;
    }

    const authTrigger = event.target.closest("[data-open-auth]");
    if (authTrigger) {
      state.pendingApplyAfterAuth = false;
      authModalEyebrow.textContent = "SmartHire Account";
      openAuthModal(authTrigger.dataset.openAuth);
      return;
    }

    if (event.target.closest("[data-signout]")) {
      state.user = null;
      saveUser(null);
      renderAuthControls();
      renderJobPage();
      showToast("Signed out of SmartHire.");
      return;
    }

    const toastTrigger = event.target.closest("[data-toast]");
    if (toastTrigger) {
      event.preventDefault();
      showToast(toastTrigger.dataset.toast);
      return;
    }

    if (
      event.target.matches("[data-close-modal]") ||
      event.target === authModal ||
      event.target === applyModal ||
      event.target === reportModal
    ) {
      authModal.hidden = true;
      applyModal.hidden = true;
      reportModal.hidden = true;
      state.pendingApplyAfterAuth = false;
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      authModal.hidden = true;
      applyModal.hidden = true;
      reportModal.hidden = true;
      state.pendingApplyAfterAuth = false;
    }
  });

  // Initial Render
  renderAuthControls();
  renderJobPage();
  renderSimilarJobs();
})();
