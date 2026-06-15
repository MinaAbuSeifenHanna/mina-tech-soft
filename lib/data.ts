import {
  AppWindow,
  Blocks,
  BookOpen,
  Code2,
  Database,
  GraduationCap,
  Layers3,
  LineChart,
  MonitorSmartphone,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Trophy,
  UsersRound,
  Workflow
} from "lucide-react";

export const whatsappUrl =
  "https://wa.me/201020738214?text=Hello%20Mina%20Tech%2C%20I%20would%20like%20to%20inquire%20about%20your%20services.";

export const contactInfo = {
  phone: "01020738214",
  email: "eng.minaabuseifen@gmail.com",
  facebook: "https://www.facebook.com/share/1BSWGooJfR/",
  linkedin: "https://www.linkedin.com/in/mina-abuseifen-478b05296",
  github: "https://github.com/mina-abuseifen"
};


export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Our Work" },
  { href: "/courses", label: "Courses" },
  { href: "/about", label: "About Me" },
  { href: "/contact", label: "Contact" },
  { href: "/platform", label: "Platform" }
];

export const services = [
  {
    slug: "website-development",
    title: "Website Development",
    icon: AppWindow,
    description:
      "Fast, scalable, conversion-focused websites for companies, launches, commerce, bookings, and brand growth.",
    features: ["Company websites", "E-commerce", "Booking systems", "Landing pages", "SEO optimization"],
    technologies: ["Next.js", "React", "Tailwind CSS", "Node.js", "Stripe", "Headless CMS"],
    benefits: ["Premium first impression", "Search-ready architecture", "Faster lead generation", "Easy content updates"],
    process: ["Discovery", "UX architecture", "Interface design", "Development", "SEO launch"],
    packages: [
      { name: "Launch", price: "From $650", details: "Landing page or focused company website" },
      { name: "Growth", price: "From $1,400", details: "Multi-page website with CMS, SEO, and analytics" },
      { name: "Commerce", price: "Custom", details: "Stores, bookings, payments, dashboards, and integrations" }
    ],
    faqs: [
      ["Can you redesign an existing website?", "Yes. Mina Tech can rebuild an existing site with better UI, speed, SEO, and conversion flow."],
      ["Do you handle hosting?", "Yes. Deployment can be handled on Vercel, shared hosting, VPS, or a client-owned cloud account."]
    ]
  },
  {
    slug: "mobile-application-development",
    title: "Mobile Application Development",
    icon: Smartphone,
    description:
      "Cross-platform Flutter applications with reliable APIs, Firebase integration, real-time features, and polished UX.",
    features: ["Flutter Apps", "Android & iOS", "Firebase/API Integration", "Real-time systems"],
    technologies: ["Flutter", "Dart", "Firebase", "REST APIs", "Node.js", "Push Notifications"],
    benefits: ["Single codebase", "Native-grade performance", "Real-time experiences", "Clean release pipeline"],
    process: ["Product scope", "App flows", "UI kit", "API integration", "Store-ready builds"],
    packages: [
      { name: "MVP", price: "From $1,800", details: "Core mobile app with auth and primary flows" },
      { name: "Product", price: "From $3,200", details: "Production app with APIs, admin tools, and notifications" },
      { name: "Scale", price: "Custom", details: "Complex app, real-time systems, and long-term support" }
    ],
    faqs: [
      ["Do you build both Android and iOS?", "Yes. Flutter makes it possible to ship both platforms efficiently from one codebase."],
      ["Can you integrate an existing backend?", "Yes. The app can connect to existing APIs, Firebase, or a newly built backend."]
    ]
  },
  {
    slug: "management-systems",
    title: "Management Systems",
    icon: Blocks,
    description:
      "Operational platforms, dashboards, CRM, ERP, admin panels, and POS systems built around real business workflows.",
    features: ["CRM", "ERP", "Dashboard systems", "Admin panels", "POS systems"],
    technologies: ["Laravel", "Node.js", "PostgreSQL", "MySQL", "React", "Redis"],
    benefits: ["Better visibility", "Automated workflows", "Role-based access", "Auditable data"],
    process: ["Workflow mapping", "Data modeling", "Dashboard design", "Module delivery", "Training"],
    packages: [
      { name: "Admin", price: "From $1,600", details: "Admin panel and internal workflow dashboard" },
      { name: "Business", price: "From $3,500", details: "CRM, ERP, POS, reports, and integrations" },
      { name: "Enterprise", price: "Custom", details: "Multi-role, multi-branch, and complex automation systems" }
    ],
    faqs: [
      ["Can the system match our internal process?", "Yes. The first stage maps your workflow before any module is built."],
      ["Can users have different permissions?", "Yes. Role and permission design is included in management system projects."]
    ]
  },
  {
    slug: "courses-internship-programs",
    title: "Courses & Internship Programs",
    icon: GraduationCap,
    description:
      "Structured technical training, mentorship, and internships for students who want practical industry experience.",
    features: ["Flutter Diploma", "Web Development", "Backend Development", "Internship & mentorship"],
    technologies: ["Flutter", "React", "Next.js", "Laravel", "Node.js", "Git"],
    benefits: ["Project-based learning", "Mentorship", "Portfolio output", "Career-ready habits"],
    process: ["Skill assessment", "Learning path", "Weekly projects", "Code reviews", "Final portfolio"],
    packages: [
      { name: "Course", price: "Flexible", details: "Focused course with assignments and mentoring" },
      { name: "Diploma", price: "Flexible", details: "Deep track with capstone projects" },
      { name: "Internship", price: "Apply", details: "Team-based practical experience and supervision" }
    ],
    faqs: [
      ["Are the courses practical?", "Yes. Every path is centered around real projects and reviews."],
      ["Do students receive certificates?", "Yes. Certificates can be issued after completing the required projects."]
    ]
  }
];

export const projects = [
  {
    title: "PMS System",
    category: "Systems",
    description: "Enterprise management platform for a German company with operational modules, dashboards, and secure workflows.",
    technologies: ["Laravel", "React", "MySQL", "REST API"],
    features: ["Role permissions", "Reports", "Workflow automation"],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80",
    live: "",
    github: "",
    accent: "from-cyan-400 to-blue-600"
  },
  {
    title: "World Spa Hurghada",
    category: "Web",
    description: "Premium spa website experience for bookings, services, local discovery, and brand presentation.",
    technologies: ["WordPress", "SEO", "Booking UX"],
    features: ["Service pages", "Contact flows", "Mobile optimization"],
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1400&q=80",
    live: "https://worldspahurghada.com/",
    github: "",
    accent: "from-mint to-cyan-400"
  },
  {
    title: "Egyptian Food In America",
    category: "Web",
    description: "Food brand web presence with clear product storytelling and responsive customer touchpoints.",
    technologies: ["Web", "SEO", "Responsive UI"],
    features: ["Menu showcase", "Brand content", "Lead capture"],
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=80",
    live: "https://egyptianfoodinamerican.com/",
    github: "",
    accent: "from-gold to-cyan-400"
  },
  {
    title: "Milad Boulis",
    category: "Web",
    description: "Professional personal website with services, profile content, and polished conversion paths.",
    technologies: ["React", "Next.js", "Tailwind CSS"],
    features: ["Personal brand", "SEO pages", "Contact CTA"],
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=80",
    live: "https://miladboulis.com/",
    github: "",
    accent: "from-blue-500 to-cyan-300"
  },
  {
    title: "Mobile Cash App",
    category: "Mobile",
    description: "Mobile financial workflow concept with secure account screens, transactions, and real-time state.",
    technologies: ["Flutter", "Firebase", "API"],
    features: ["Wallet UI", "Transactions", "Notifications"],
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1400&q=80",
    live: "",
    github: "",
    accent: "from-emerald-300 to-blue-500"
  },
  {
    title: "Real Estate App",
    category: "Mobile",
    description: "Property discovery app with listing flows, saved searches, and clean buyer experience.",
    technologies: ["Flutter", "Maps", "Firebase"],
    features: ["Listings", "Filters", "Favorites"],
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1400&q=80",
    live: "",
    github: "",
    accent: "from-cyan-300 to-indigo-500"
  },
  {
    title: "Aftqden App",
    category: "Mobile",
    description: "Mobile product with custom flows, API-backed content, and responsive interaction patterns.",
    technologies: ["Flutter", "REST API", "Firebase"],
    features: ["Auth", "Content flows", "Realtime updates"],
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1400&q=80",
    live: "",
    github: "",
    accent: "from-blue-400 to-mint"
  },
  {
    title: "Lawyer Agenda System",
    category: "Systems",
    description: "Agenda and legal workflow system for appointments, case tracking, and client organization.",
    technologies: ["JavaScript", "Vercel", "Dashboard UI"],
    features: ["Calendar", "Case records", "Landing page"],
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1400&q=80",
    live: "https://milad-lawer-agenda-system-v1.vercel.app/landing.html",
    github: "",
    accent: "from-cyan-400 to-slate-300"
  }
];

export const courses = [
  {
    title: "Flutter Diploma",
    duration: "14 weeks",
    level: "Beginner to Professional",
    topics: ["Dart", "Widgets", "State management", "Firebase", "APIs", "Deployment"],
    outcomes: ["Build production-ready apps", "Connect APIs", "Publish portfolio projects"]
  },
  {
    title: "Web Development",
    duration: "12 weeks",
    level: "Beginner to Intermediate",
    topics: ["HTML", "CSS", "JavaScript", "React", "Next.js", "SEO"],
    outcomes: ["Build responsive websites", "Understand frontend architecture", "Launch modern web apps"]
  },
  {
    title: "Backend Development",
    duration: "12 weeks",
    level: "Intermediate",
    topics: ["Databases", "APIs", "Authentication", "Laravel/Node.js", "Security", "Deployment"],
    outcomes: ["Build secure APIs", "Model data", "Deploy backend services"]
  },
  {
    title: "Internship Program",
    duration: "8-16 weeks",
    level: "Project-based",
    topics: ["Git workflow", "Team tasks", "Code reviews", "Agile delivery", "Client thinking"],
    outcomes: ["Real project experience", "Professional habits", "Portfolio-ready output"]
  }
];

export const techStack = [
  "React",
  "Next.js",
  "Flutter",
  "Laravel",
  "Node.js",
  "Firebase",
  "PostgreSQL",
  "MySQL",
  "Tailwind CSS",
  "REST APIs",
  "Vercel",
  "Git"
];

export const testimonials = [
  {
    quote: "Mina Tech turns vague product ideas into clear systems with excellent attention to both design and backend quality.",
    name: "Business Client",
    role: "Operations Lead"
  },
  {
    quote: "The training style is practical, organized, and focused on building projects that students can actually show.",
    name: "Training Student",
    role: "Flutter Track"
  },
  {
    quote: "Strong communication, clean delivery, and a professional mindset from planning through launch.",
    name: "Website Client",
    role: "Founder"
  }
];

export const stats = [
  { label: "Projects Delivered", value: "25+", icon: Rocket },
  { label: "Training Hours", value: "500+", icon: BookOpen },
  { label: "Core Services", value: "4", icon: Layers3 },
  { label: "Student & Client Impact", value: "200+", icon: UsersRound }
];

export const whyChooseUs = [
  { title: "Engineering Depth", description: "Backend, frontend, mobile, and system thinking in one delivery partner.", icon: Database },
  { title: "Premium UX", description: "Interfaces designed to feel clear, fast, and trustworthy from the first click.", icon: Sparkles },
  { title: "Business Workflow Focus", description: "Systems are mapped around real teams, roles, approvals, and reports.", icon: Workflow },
  { title: "Long-Term Support", description: "Launch is treated as the start of product growth, not the finish line.", icon: ShieldCheck }
];

export const aboutTimeline = [
  "Graduate of Faculty of Computers and Information",
  "ITI Graduate",
  "Instructor at ACM Team 2023-2024",
  "Participated in programming workshops for students in the My Precious Daughter project funded by Coptic Orphans",
  "Senior Backend Developer",
  "Flutter Developer at Tech Gear Solutions",
  "Founder of Tech Spot for Training & Courses",
  "Currently working on PMS project for a German company"
];

export const expertiseCards = [
  { title: "Senior Backend Developer", icon: Code2, text: "API architecture, database design, permissions, dashboards, and reliable system workflows." },
  { title: "Flutter Developer", icon: MonitorSmartphone, text: "Cross-platform mobile apps with elegant flows, Firebase, APIs, and production-ready patterns." },
  { title: "Founder & Instructor", icon: Trophy, text: "Training programs, mentorship, workshops, and student project guidance through Tech Spot." },
  { title: "Product Builder", icon: LineChart, text: "Combining business goals with design, delivery planning, and long-term maintainability." }
];
