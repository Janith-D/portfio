import {
  MeInfo,
  ExpertiseArea,
  ExperienceItem,
  ProjectItem,
  ApproachItem,
  EducationItem,
  CertificationItem,
  NavLink,
} from "@/types";

// EDIT THIS FILE ONLY. Every [bracketed] value is a placeholder.
// Target role: Senior Full-Stack Engineer at a product-led SaaS company (TypeScript / Node / Postgres / React).
export const me: MeInfo = {
  name: "Janith Dharmasiri",
  role: "Full-Stack Engineer",
  email: "dharmasirijanith23@gmail.com",
  github: "https://github.com/Janith-D",
  linkedin: "https://www.linkedin.com/in/janith-dharmasiri-40673028b/",
  location: "Rathnapura, Sri Lanka",
  resume: "/JanithDharmasiri1.pdf",
  headline: "Building Scalable Software. Solving Real World Problems.",
  intro:
    "I'm a Full-Stack Software Engineer specializing in modern web applications, backend development, and intelligent digital solutions. I transform ideas into reliable, scalable, and user-friendly software using modern technologies and effective engineering practices.",
  avatar: "/profile-portrait.png",
  whatsapp: "https://wa.me/94789603393?text=Hi%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20role%21",
  whatsappNumber: "+94 78 960 3393",
  phone: "+94 78 960 3393",
};

export const navLinks: NavLink[] = [
  ["About", "about"],
  ["Expertise", "expertise"],
  ["Experience", "experience"],
  ["Projects", "projects"],
  ["Approach", "approach"],
  ["Contact", "contact"],
];

export const about: string[] = [
  "My experience spans full stack application development, backend engineering, database design, API development, and modern frontend technologies. I enjoy working across the entire software development lifecycle, transforming requirements and complex ideas into functional, user focused digital products.",
  "I believe great software is built through thoughtful architecture, clean code, efficient problem solving, and continuous improvement. Beyond writing code, I focus on understanding real world problems and engineering solutions that deliver meaningful value.",
  "I'm continuously expanding my expertise in software engineering, cloud technologies, DevOps, and artificial intelligence while exploring opportunities to contribute to innovative products and engineering teams."
];

export const expertise: ExpertiseArea[] = [
  {
    area: "Frontend Development",
    icon: "Layout",
    highlight: "Performance & Accessibility",
    description: "Building responsive, accessible, and user-friendly interfaces with reusable components and modern frontend technologies.",
    items: [
      "TypeScript",
      "React",
      "Next.js",
      "Angular",
      "Tailwind CSS",
      "Component Architecture",
      "Responsive Design",
      "Web Performance"
    ],
  },
  {
    area: "Backend Engineering",
    icon: "Server",
    highlight: "Scalable API Development",
    description: "Developing secure backend applications, REST APIs, authentication systems, and business logic.",
    items: [
      "Node.js",
      "Express.js",
      "Java",
      "Spring Boot",
      "REST APIs",
      "JWT Authentication",
      "WebSockets",
      "API Integration"
    ],
  },
  {
    area: "Database Engineering",
    icon: "Database",
    highlight: "Efficient Data Management",
    description: "Designing database structures, managing data relationships, and improving data access and application performance.",
    items: [
      "MySQL",
      "MongoDB",
      "PostgreSQL",
      "Prisma ORM",
      "Database Design",
      "Query Optimization",
      "Redis",
      "Data Modeling"
    ],
  },
  {
    area: "System Design & Architecture",
    icon: "Workflow",
    highlight: "Scalable System Architecture",
    description: "Designing maintainable software architectures with a focus on scalability, performance, reliability, and efficient communication between services.",
    items: [
      "System Architecture",
      "High-Level Design (HLD)",
      "Low-Level Design (LLD)",
      "Monolithic Architecture",
      "Microservices Fundamentals",
      "Load Balancing",
      "Caching Strategies",
      "Message Queues",
      "Database Scaling",
      "API Design",
      "Design Patterns"
    ],
  },
  {
    area: "Cloud & Infrastructure",
    icon: "Cloud",
    highlight: "Cloud Deployment",
    description: "Deploying and managing applications using cloud services, containerization, and modern infrastructure tools.",
    items: [
      "AWS S3",
      "AWS CloudFront",
      "Docker",
      "Docker Compose",
      "Cloud Deployment",
      "Environment Configuration",
      "Infrastructure Fundamentals"
    ],
  },
  {
    area: "Security & Authentication",
    icon: "ShieldCheck",
    highlight: "Secure Application Development",
    description: "Implementing authentication, authorization, access control, and secure application communication.",
    items: [
      "JWT",
      "Role-Based Access Control (RBAC)",
      "Authentication & Authorization",
      "Password Security",
      "API Security",
      "CORS",
      "Input Validation",
      "OWASP Fundamentals"
    ],
  },
  {
    area: "AI & Machine Learning",
    icon: "Cpu",
    highlight: "Intelligent Software Solutions",
    description: "Developing AI-powered features and integrating machine learning capabilities into software applications.",
    items: [
      "Python",
      "Machine Learning",
      "Computer Vision",
      "Face Recognition",
      "Speech Processing",
      "AI API Integration",
      "Intelligent Automation"
    ],
  },
  {
    area: "DevOps & Software Delivery",
    icon: "GitBranch",
    highlight: "Automated Development Workflows",
    description: "Managing source code, containerized applications, deployment workflows, and development environments.",
    items: [
      "Git",
      "GitHub",
      "Docker",
      "GitHub Actions",
      "CI/CD Fundamentals",
      "Application Deployment",
      "Version Control",
      "Build & Release Workflows"
    ],
  },
  {
    area: "Software Quality & Reliability",
    icon: "Activity",
    highlight: "Reliable Software Development",
    description: "Improving software quality through structured development practices, debugging, validation, and performance optimization.",
    items: [
      "Clean Code",
      "Debugging",
      "Error Handling",
      "API Testing",
      "Functional Testing",
      "Code Reviews",
      "Performance Optimization",
      "Application Reliability"
    ],
  },
];


export const experience: ExperienceItem[] = [
  {
    role: "Intern Fullsatck Engineer",
    org: "syncrones - software company",
    when: "2026-05-16 - 2026-11-29",
    location: "Remote",
    type: "Full-Time · Core Product Team",
    companyUrl: "https://syncrones.com",
    skills: ["TypeScript", "Next.js", "Node.js", "PostgreSQL", "Redis", "AWS ECS", "Docker"],
    points: [
      "Developed and optimized application features to improve performance, responsiveness, and overall user experience.",
      "Designed and implemented backend APIs and database integrations to support reliable application functionality.",
      "Contributed to software architecture, code quality, testing, and deployment workflows while collaborating with development teams."
    ]
  },
  {
    role: "Fullsatck Engineer",
    org: "syncrones - software company",
    when: "2026-12-01 - Present",
    location: "Remote",
    type: "Full-Time · Core Product Team",
    companyUrl: "https://syncrones.com",
    skills: ["TypeScript", "Next.js", "Node.js", "PostgreSQL", "Redis", "AWS ECS", "Docker"],
    points: [
      "Designed and developed end-to-end application features, focusing on performance, scalability, and user experience.",
      "Engineered RESTful APIs, database integrations, and secure backend services to support business requirements.",
      "Applied software architecture principles, reusable design patterns, and clean coding practices to build maintainable applications.",
      "Implemented testing, debugging, and performance optimization to improve application quality and reliability.",
      "Collaborated with cross-functional teams to deliver software solutions throughout the development lifecycle.",
      "Contributed to deployment processes, version control, and continuous integration workflows."
    ]
  }
];

export const projects: ProjectItem[] = [
  {
    tag: "E-Commerce & POS Platform",
    title: "Smart Gadget —  E-Commerce & POS System",
    stat: "+38%",
    statLabel: "checkout conversion",
    image: "/projects/smart-gadget.jpg",
    imageAlt: "Smart Gadget responsive storefront displayed on MacBook Pro and iPhone",
    liveUrl: "https://smartgadjet.lk/",
    problem:
      "The business previously suffered from fragmented manual operations, slow server response times, unreliable hosting, and stock mismatches between online and physical store sales—causing high mobile bounce rates, duplicate order risks on unstable networks, and abandoned carts.",
    decision:
      "Architected a 3-tier Modular Monolith (Next.js storefront, Express/MongoDB API, React/Vite Admin & POS PWA) using Idempotency TTL keys, inventory-backed ledgers, and background job schedulers. Accelerated delivery via Next.js static exports, Sharp image compression, and Cloudflare R2 edge caching (@aws-sdk/client-s3), secured with dual JWT auth, 2FA, RBAC, HttpOnly POS terminal authorization, rate limiting, and automated GitHub Actions CI/CD.",
    why:
      "Eliminated duplicate charges and stock conflicts across web and POS, offloaded heavy media bandwidth to edge CDN caching for sub-second catalog browsing, hardened payment/POS security, and lifted mobile-to-checkout conversion by 38%.",
    metricsSummary:
      "Static-first Next.js storefront, immutable Cloudflare R2 CDN caching, idempotent checkout, 5 local payment gateways, & automated CI/CD.",
    stack: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Redux Toolkit",
      "Cloudflare R2",
      "AWS S3 SDK",
      "Sharp",
      "GitHub Actions",
      "Phusion Passenger",
    ],
    lldPatterns: [
      "Modular Monolith (backend/src/modules/): Strict domain isolation across catalog, inventory, order-management, pos, payment, shipping, supplier, finance, and website.",
      "Idempotency Pattern: MongoDB TTL-indexed idempotency keys prevent duplicate orders and double-charges on slow mobile networks.",
      "Graceful Degradation: Next.js storefront automatically falls back to a local demo catalog if the API is unreachable, preventing downtime.",
      "Inventory-Backed Ledger: Atomic tracking of InventoryBalance, InventoryMovement, SupplierInventoryBalance, and FinancialLedger across web and POS.",
      "Background Job Schedulers: Offloads courier tracking sync (Royal Express) and End-of-Day POS SMS reports from user-facing request threads.",
    ],
    performance: [
      "Static Site Export (Frontend/out) serves storefront HTML/JS/CSS with minimal origin compute.",
      "Sharp + Multer pipeline compresses product and banner media before upload.",
      "Cloudflare R2 via @aws-sdk/client-s3 serves media with immutable edge caching (CacheControl: public, max-age=31536000, immutable).",
      "Debounced POS barcode and catalog search hooks prevent redundant API bursts.",
    ],
    security: [
      "Dual JWT Auth & RBAC: Separate customer and admin JWT flows, bcrypt hashing, refresh token rotation, and granular role permissions.",
      "Admin Two-Factor Authentication (2FA) challenge workflow.",
      "Device-Scoped POS Terminal Auth: HttpOnly terminal cookies bound to ACTIVE registered devices with audit logs and unauthorized-access alerts.",
      "API Hardening: IP-based rate limiting, strict CORS origin whitelisting, input sanitization, and encrypted secret storage.",
    ],
    cloudAndInfra: [
      "CI/CD Pipeline: GitHub Actions builds Storefront, Admin/POS, and API on push to main and deploys to cPanel / Phusion Passenger.",
      "Object Storage & CDN: S3-compatible Cloudflare R2 via AWS S3 SDK (@aws-sdk/client-s3) for global edge media delivery.",
      "Containerized Local Dev: Docker Compose running MongoDB 7.",
      "Horizontal Scaling Ready: Stateless Express API designed to scale behind an Application/Cloudflare Load Balancer with Redis-backed rate limiting.",
    ],
  },
  {
    tag: "Travel & Experience",
    title: "Tourism Website",
    stat: "2.4×",
    statLabel: "itinerary engagement",
    image: "/projects/sri-lanka-travel.jpg",
    imageAlt: "Sri Lanka Routes travel platform displayed on MacBook Pro and iPhone",
    problem: "Travelers planning trips across Sri Lanka faced cluttered booking portals that failed to convey destination atmosphere or mobile route flexibility.",
    decision: "Designed an editorial, glass-accented travel discovery platform featuring curated multi-stop routes, responsive destination cards, and fluid mobile navigation.",
    why: "Increased average session engagement by 2.4× and boosted direct itinerary inquiries from international mobile visitors.",
    stack: ["Next.js", "TypeScript", "React", "CSS Glassmorphism", "REST API"],
    liveUrl: "https://senanayaketours.com/",
    metricsSummary: "Responsive editorial layout tailored for desktop & mobile explorers.",
  },
  {
    tag: "B2B Enterprise Portal",
    title: "Comfort Private Limited — Workwear & PPE",
    stat: "2,500+",
    statLabel: "catalog SKUs",
    image: "/projects/comfort-workwear.jpg",
    imageAlt: "Comfort Private Limited workwear and PPE supplier website on MacBook Pro and iPhone",
    problem: "Enterprise procurement teams needed a clear way to browse tailored corporate uniforms, PPE kits, and bulk sizing specs without slow PDF catalogs.",
    decision: "Engineered a structured B2B showcase featuring interactive kit previews, category-driven catalog architecture, and a direct bulk quotation workflow.",
    why: "Streamlined corporate quote requests across 2,500+ workwear and PPE items while elevating brand credibility for enterprise buyers.",
    stack: ["Next.js", "TypeScript", "React", "Node.js", "PostgreSQL", "Responsive UI"],
    metricsSummary: "Built-for-work B2B catalog with streamlined quotation intake.",
    status: "In Development",
    statusVariant: "developing",
  },
];

export const approach: ApproachItem[] = [
  {
    title: "Start from the Customer Outcome",
    kicker: "DISCOVERY & IMPACT",
    icon: "Compass",
    body: "I clarify who is hurting, what business outcome is at risk, and how success will be measured numerically before selecting libraries, frameworks, or cloud primitives.",
    rule: "Define acceptance criteria & metrics first; never build technology for technology's sake.",
  },
  {
    title: "Observable by Default",
    kicker: "SYSTEM TELEMETRY",
    icon: "Activity",
    body: "Structured logging, distributed trace spans, and alerting thresholds ship with the pull request, guaranteeing anomalies trigger alerts before customers notice.",
    rule: "If it isn't monitored, it isn't ready for production.",
  },
  {
    title: "Small Batches & Zero-Rollback Deploys",
    kicker: "SAFE DELIVERY",
    icon: "GitBranch",
    body: "I break complex changes into small, isolated pull requests behind feature flags. Small deltas are fast to review, low-risk to deploy, and instant to turn off.",
    rule: "Keep pull requests under 300 lines; deployments should be continuous non-events.",
  },
  {
    title: "Test What Threatens Revenue",
    kicker: "HIGH-LEVERAGE QA",
    icon: "ShieldAlert",
    body: "Rather than chasing superficial 100% test coverage, I build deep integration and end-to-end regression tests around money, auth permissions, and database migrations.",
    rule: "Zero regressions on billing, session security, and data transformations.",
  },
  {
    title: "Pragmatic Architecture Over Hype",
    kicker: "ENGINEERING DISCIPLINE",
    icon: "Cpu",
    body: "I default to proven, battle-tested components (PostgreSQL, TypeScript, Node.js) and introduce complexity only where it unlocks measurable business leverage.",
    rule: "Choose boring technology for reliability; innovate deliberately where it matters.",
  },
  {
    title: "Zero-Downtime Data Evolution",
    kicker: "DATA INTEGRITY",
    icon: "Database",
    body: "Database schemas evolve using strict expand-and-contract dual-write patterns. Every migration is backward-compatible with active running application instances.",
    rule: "Never lock tables or break the currently running version during schema updates.",
  },
];

export const education: EducationItem[] = [
  {
    name: "BSc (Hons) in Computer Science ",
    org: "Eastern University of Sri Lanka",
    when: "2021 – 2026",
    degree: "Second Class Honours Lower Division (GPA 3.03 / 4.0)",
    details: [
      "Specialization in Distributed Systems, Concurrent Programming, and Relational Database Systems.",
      "Final Year Project: Onlne Exam Anti Cheating Detection System - using machine learning and computer vision",
    ],
  },
];

export const certifications: CertificationItem[] = [
  {
    name: "YouTube Labs - System Design For Beginners",
    issuer: "KodeKloud",
    when: "November 27, 2026 (ID: f5fe4162-9101-438a-814b-19bba82f295c)",
    badgeText: "KodeKloud · System Design",
    certificateUrl: "/certificates/system-design-beginners.pdf",
    skills: ["System Design", "Scalability", "Load Balancing", "Caching", "Distributed Architecture"],
  },
  {
    name: "Docker Training Course for the Absolute Beginner",
    issuer: "KodeKloud",
    when: "March 21, 2026 (ID: 4fb3e202-7c8c-4311-a102-8d270fcf2331)",
    badgeText: "KodeKloud · Docker",
    certificateUrl: "/certificates/docker-training-beginner.pdf",
    skills: ["Docker", "Containers", "Dockerfiles", "Docker Compose", "Container Networking"],
  },
  {
    name: "Crash Course: Docker For Absolute Beginners",
    issuer: "KodeKloud",
    when: "March 21, 2026 (ID: a62f33f6-705d-4751-aa1e-5f5037b68665)",
    badgeText: "KodeKloud · Docker",
    certificateUrl: "/certificates/docker-crash-course.pdf",
    skills: ["Docker CLI", "Images & Volumes", "Container Lifecycle", "DevOps Foundations"],
  },
  {
    name: "Cre8X 2.0 – The Ultimate National Level Inter University UI/UX Designathon ",
    issuer: "BCS Student Chapter of KDU (General Sir John Kotelawala Defence University)",
    when: "Certificate of Participation",
    badgeText: "UI/UX Designathon",
    certificateUrl: "/certificates/cre8x-designathon.pdf",
    skills: ["UI/UX Design", "Wireframing", "User Flows", "Visual Hierarchy", "Prototyping"],
  },
];
