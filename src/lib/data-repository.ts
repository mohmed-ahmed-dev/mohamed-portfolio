import { useEffect, useState, useSyncExternalStore } from "react";
import type { Project, Category, Experience, SkillGroup, ProfileData, SiteSettings } from "./types";
import { isSupabaseConfigured, supabase } from "./supabase";

// Initial seed data based on Mohamed's real portfolio
export const INITIAL_CATEGORIES: Category[] = [
  { id: "all", slug: "all", label: { en: "All work", ar: "جميع الأعمال" }, orderIndex: 0 },
  { id: "travel", slug: "travel", label: { en: "Travel & SaaS", ar: "السياحة والأنظمة" }, description: { en: "SaaS products and specialized systems for travel agencies", ar: "أنظمة سحابية متخصصة ومواقع لوكالات السفر والسياحة" }, orderIndex: 1 },
  { id: "business", slug: "business", label: { en: "Business platforms", ar: "منصات الأعمال" }, description: { en: "Commercial platforms and corporate websites", ar: "منصات تجارية ومواقع للشركات والمؤسسات" }, orderIndex: 2 },
  { id: "personal", slug: "personal", label: { en: "Products & Tools", ar: "منتجات وأدوات" }, description: { en: "Specialized utilities and personal products", ar: "أدوات مخصصة ومنتجات شخصية" }, orderIndex: 3 },
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: "travpro",
    slug: "travpro",
    featured: true,
    category: "travel",
    status: "published",
    orderIndex: 0,
    name: { en: "TravPro", ar: "تراف برو" },
    tagline: {
      en: "Operations & booking platform for travel agencies",
      ar: "منصة تشغيلية متكاملة لإدارة وكالات السفر والسياحة",
    },
    description: {
      en: "An end-to-end management platform engineered to centralize travel agency operations. It replaces disorganized WhatsApp threads and spreadsheets with a unified portal: clients submit structured flight, hotel, and visa requests online, while agency staff manage booking lifecycles, marketer commissions, customer classifications, and direct WhatsApp notifications from one comprehensive administrative dashboard.",
      ar: "نظام تشغيلي متكامل طوّرته لتنظيم أعمال وكالات السفر والسياحة. يحل مشكلة تشتت الحجوزات بين رسائل الواتساب والجداول اليدوية عبر بوابة موحدة: يقدم العملاء طلبات الطيران والفنادق والتأشيرات إلكترونياً، بينما يدير فريق الوكالة دورة الحجز، وعمولات المسوقين، وتصنيفات العملاء، مع إشعارات واتساب فورية من لوحة تحكم واحدة.",
    },
    role: {
      en: "Founder, Product Architect & Lead Developer",
      ar: "مؤسس النظام، مهندس المعمارية البرمجية والمطور الرئيسي",
    },
    problem: {
      en: "Travel agencies were losing bookings and hours every day managing requests across messy WhatsApp chats, lost spreadsheet rows, and uncoordinated staff members.",
      ar: "كانت وكالات السفر تفقد حجوزات وعشرات الساعات يومياً بسبب تشتت الطلبات عبر رسائل الواتساب والملفات اليدوية وغياب التنسيق بين الموظفين.",
    },
    solution: {
      en: "Built a centralized cloud portal with automated status tracking, direct customer classification, affiliate tracking, and instant WhatsApp notification routing.",
      ar: "بناء بوابة سحابية موحدة تتضمن مساراً آلياً لمتابعة الحجوزات، تصنيفاً دقيقاً للعملاء، نظام عمولات متكامل، وإشعارات واتساب فورية.",
    },
    features: {
      en: [
        "Structured multi-service booking forms for flights, hotels, visas, Umrah, and residency",
        "Centralized admin dashboard with visual request tracking and status pipeline",
        "Client directory with VIP tagging, service history, and feedback records",
        "Marketer affiliate system with dedicated tracking links and commission metrics",
        "Real-time analytics, daily operational reports, WhatsApp alerts, and PWA offline capability",
      ],
      ar: [
        "نماذج حجز منظمة لخدمات الطيران، الفنادق، التأشيرات، وباقات العمرة والحج والإقامات",
        "لوحة تحكم مركزية لمتابعة حالات الطلبات وإدارتها عبر مسار عمل واضح",
        "قاعدة بيانات للعملاء مع تصنيف كبار العملاء (VIP) وسجل المعاملات والتقييمات",
        "نظام عمولات للمسوقين يوفر رابطاً ولوحة إحصائيات مستقلة لكل مسوق",
        "تقارير تشغيلية، تحليلات فورية، تكامل مع تنبيهات واتساب، ودعم تطبيق الويب التقدمي (PWA)",
      ],
    },
    tech: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL", "PWA"],
    demo: "https://trav-pro.netlify.app",
    github: "https://github.com/mohmed-ahmed-dev",
    image: "/images/projects/travpro.jpg",
    createdAt: "2025-01-10T12:00:00Z",
  },
  {
    id: "abzufa",
    slug: "abzufa",
    featured: false,
    category: "travel",
    status: "published",
    orderIndex: 1,
    name: { en: "Abzufa Travel", ar: "أبزوفا للسفر والسياحة" },
    tagline: {
      en: "Full-service agency portal powered by TravPro",
      ar: "بوابة خدمات متكاملة لوكالة سفر تعمل بنظام TravPro",
    },
    description: {
      en: "A production Arabic-first website designed for Abzufa Travel & Tourism. It delivers a streamlined, multi-step booking experience for domestic and international flights, hotel reservations, and visa processing, directly feeding customer requests into the agency's back-office workflow.",
      ar: "موقع ويب نشط باللغة العربية لوكالة أبزوفا للسفر والسياحة. يتيح للعملاء تجربة حجز سلسة ومنظمة لتذاكر الطيران، الفنادق، واستخراج التأشيرات، مع ربط الطلبات مباشرة بالنظام الإداري للوكالة لتسريع المعالجة والمتابعة.",
    },
    role: {
      en: "Front-End Developer & UI Designer",
      ar: "مطوّر الواجهات ومصمم تجربة المستخدم",
    },
    tech: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
    demo: "https://abzufa.com/",
    github: "https://github.com/mohmed-ahmed-dev",
    image: "/images/projects/abzufa.jpg",
    createdAt: "2025-02-15T12:00:00Z",
  },
  {
    id: "waddina",
    slug: "waddina",
    featured: false,
    category: "travel",
    status: "published",
    orderIndex: 2,
    name: { en: "Waddina", ar: "ودّينا للسياحة" },
    tagline: {
      en: "Travel packages and Hajj & Umrah booking platform",
      ar: "منصة لتنظيم باقات السفر ورحلات الحج والعمرة",
    },
    description: {
      en: "A specialized agency web platform tailored for end-to-end trip planning. Features dedicated inquiry funnels for seasonal Hajj and Umrah packages, flight itineraries, and curated hotel stays, optimized for mobile booking with clear Arabic typography.",
      ar: "منصة ويب متخصصة مصممة لتيسير تخطيط الرحلات المتكاملة. تتضمن مسارات منظمة لطلب باقات الحج والعمرة الموسمية، وحجوزات الطيران والفنادق، مع تجربة استخدام متجاوبة ومريحة على شاشات الجوال.",
    },
    tech: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
    demo: "https://waddina.com/",
    github: "https://github.com/mohmed-ahmed-dev",
    image: "/images/projects/waddina.jpg",
    createdAt: "2025-03-01T12:00:00Z",
  },
  {
    id: "zuyorra",
    slug: "zuyorra",
    featured: false,
    category: "travel",
    status: "published",
    orderIndex: 3,
    name: { en: "Zuyorra", ar: "زيورا للسفر والسياحة" },
    tagline: {
      en: "Destination discovery & online booking inquiries",
      ar: "بوابة استكشاف الوجهات وتقديم طلبات الحجز الفوري",
    },
    description: {
      en: "A modern tourism website focused on immersive destination showcases and fast inquiry generation. Visitors can explore popular travel packages, inspect visa guidelines, and submit verified booking inquiries in a few intuitive steps.",
      ar: "موقع سياحي يركز على استعراض الوجهات السياحية وتسهيل التواصل. يتيح للمسافر استعراض تفاصيل البرامج السياحية ومتطلبات التأشيرات وإرسال طلب الحجز بخطوات واضحة وسريعة.",
    },
    tech: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
    demo: "https://zuyorra.com/",
    github: "https://github.com/mohmed-ahmed-dev",
    image: "/images/projects/zuyorra.jpg",
    createdAt: "2025-03-20T12:00:00Z",
  },
  {
    id: "tager",
    slug: "tager",
    featured: false,
    category: "travel",
    status: "published",
    orderIndex: 4,
    name: { en: "Tager Travel", ar: "تاجر للسفر والخدمات" },
    tagline: {
      en: "Digital agency presence with instant WhatsApp routing",
      ar: "واجهة سريعة لخدمات التذاكر والتأشيرات والتواصل الفوري",
    },
    description: {
      en: "A responsive corporate web presence for a busy travel office. Built to showcase flight schedules, hotel partner networks, and visa services with direct, friction-free WhatsApp inquiry routing for travelers.",
      ar: "واجهة ويب متجاوبة لوكالة سفر تقدم خدمات التذاكر، الفنادق، ومعاملات التأشيرات، مع توجيه مباشر وفوري لاستفسارات العملاء عبر واتساب لضمان سرعة الرد والإنجاز.",
    },
    tech: ["HTML5", "CSS3", "JavaScript"],
    demo: "https://tager-agency.com",
    github: "https://github.com/mohmed-ahmed-dev",
    image: "/images/projects/tager.jpg",
    createdAt: "2025-04-05T12:00:00Z",
  },
  {
    id: "alyamani",
    slug: "alyamani",
    featured: true,
    category: "business",
    status: "published",
    orderIndex: 5,
    name: { en: "Al-Yamani Contracting", ar: "مؤسسة اليماني للمقاولات" },
    tagline: {
      en: "Corporate portfolio for general contracting & civil works",
      ar: "الموقع التعريفي ومعرض الأعمال لقطاع المقاولات العامة",
    },
    description: {
      en: "A robust corporate website built for a construction and general contracting company. Presents civil engineering services, completed architectural projects, structural capability highlights, and direct quotation requests via WhatsApp.",
      ar: "موقع تعريفي احترافي لمؤسسة مقاولات عامة وأعمال إنشائية. يستعرض الخدمات الهندسية، ومعرض المشاريع المنفذة، والقدرات التشغيلية للمؤسسة، مع تمكين العملاء من طلب عروض الأسعار مباشرة عبر واتساب.",
    },
    role: {
      en: "Lead Front-End Developer",
      ar: "المطوّر الرئيسي للواجهات",
    },
    features: {
      en: [
        "Comprehensive civil engineering service catalog",
        "Interactive architectural project gallery with responsive filtering",
        "Direct quote estimation channel integrated with WhatsApp Business",
        "Optimized fast-loading mobile layout with RTL precision",
      ],
      ar: [
        "دليل متكامل لخدمات الهندسة المدنية والمقاولات الإنشائية",
        "معرض تفاعلي للمشاريع المعمارية المنفذة مع تصفية سريعة",
        "قناة مباشرة لطلب عروض الأسعار مرتبطة بواتساب الأعمال",
        "تصميم متجاوب فائق السرعة متوافق مع كافة مقاسات الشاشات",
      ],
    },
    tech: ["HTML5", "Tailwind CSS", "JavaScript"],
    demo: "https://al-yamani-architecture.vercel.app/",
    github: "https://github.com/mohmed-ahmed-dev",
    image: "/images/projects/alyamani.jpg",
    createdAt: "2025-04-18T12:00:00Z",
  },
  {
    id: "baytalwafi",
    slug: "baytalwafi",
    featured: false,
    category: "business",
    status: "published",
    orderIndex: 6,
    name: { en: "Bayt Al-Wafi Real Estate", ar: "بيت الوافي العقارية" },
    tagline: {
      en: "Real estate agency showcase & investment inquiries",
      ar: "موقع مكتب عقاري لعرض الوحدات والفرص الاستثمارية",
    },
    description: {
      en: "A tailored commercial website for a real estate agency, showcasing residential and commercial properties, investment advisory services, and structured inquiry forms to capture and qualify prospective buyer leads.",
      ar: "موقع ويب تجاري طُوّر لمكتب عقاري لعرض العقارات السكنية والتجارية والفرص الاستثمارية، مع نماذج استفسار محددة تساعد على فرز طلبات الشراء والاستثمار وتوجيهها للمستشارين العقاريين.",
    },
    tech: ["HTML5", "CSS3", "JavaScript"],
    demo: "https://bayt-alwafi.netlify.app/",
    github: "https://github.com/mohmed-ahmed-dev",
    image: "/images/projects/baytalwafi.jpg",
    createdAt: "2025-05-02T12:00:00Z",
  },
  {
    id: "bytak",
    slug: "bytak",
    featured: false,
    category: "business",
    status: "published",
    orderIndex: 7,
    name: { en: "Bytak Real Estate", ar: "بيتك العقارية" },
    tagline: {
      en: "Interactive property inquiry & listing prototype",
      ar: "نموذج تفاعلي لعرض العقارات وإدارة طلبات البيع والإيجار",
    },
    description: {
      en: "A responsive, Arabic-first web prototype featuring categorized listings for buying, selling, and renting properties. Includes location breakdowns, property detail modals, and instant WhatsApp inquiry triggers.",
      ar: "نموذج أولي متجاوب لواجهة عقارية عربية متكاملة، يتضمن تصنيفاً دقيقاً لخيارات البيع والشراء والإيجار، واستعراض تفاصيل العقار ومواقعه الجغرافية، مع ربط سريع للاستفسار المباشر عبر واتساب.",
    },
    tech: ["HTML5", "CSS3", "JavaScript"],
    demo: "https://bytak.netlify.app",
    github: "https://github.com/mohmed-ahmed-dev",
    image: "/images/projects/bytak.jpg",
    createdAt: "2025-05-15T12:00:00Z",
  },
  {
    id: "nurmahabba",
    slug: "nurmahabba",
    featured: true,
    category: "personal",
    status: "published",
    orderIndex: 8,
    name: { en: "Nur Mahabba", ar: "تدبّر ومحبة" },
    tagline: {
      en: "Digital reading platform for my published spiritual book",
      ar: "المنصة الرقمية والقارئ الإلكتروني لكتابي المنشور",
    },
    description: {
      en: "The dedicated digital home of my book on reflection and spiritual love in sending blessings upon the Prophet ﷺ. Offers an uninterrupted in-browser reading experience, direct PDF downloads, and a published updates feed for subsequent editions.",
      ar: "المنصة الرقمية الرسمية لكتابي «تدبّر ومحبة في الصلاة والسلام على النبي ﷺ». توفر تجربة قراءة إلكترونية هادئة ومريحة داخل المتصفح، مع إمكانية تنزيل النسخة الكاملة بصيغة PDF ومتابعة التحديثات والإصدارات الجديدة.",
    },
    tech: ["Web", "PDF Reader", "Responsive UI"],
    demo: "https://nurmahabba.vercel.app/",
    github: "https://github.com/mohmed-ahmed-dev",
    image: "/images/projects/nurmahabba.jpg",
    createdAt: "2025-06-01T12:00:00Z",
  },
  {
    id: "foodscan",
    slug: "foodscan",
    featured: false,
    category: "personal",
    status: "published",
    orderIndex: 9,
    name: { en: "Ghithai — Food Scan", ar: "غذائي — فحص الوجبات" },
    tagline: {
      en: "Automated meal analyzer for diabetics & nutrition monitoring",
      ar: "محلل وجبات ذكي لمرضى السكري والتغذية المتوازنة",
    },
    description: {
      en: "A health-tech tool designed to empower diabetic individuals: users upload a meal photo to receive an automated breakdown of estimated carbohydrates, sugars, an overall safety score out of 10, and health-conscious food alternatives.",
      ar: "تطبيق ويب صحي يساعد مرضى السكري على متابعة تغذيتهم: يحلل صور الوجبات لتقدير كميات الكربوهيدرات والسكريات، مع تقديم مؤشر أمان من 10 واقتراح بدائل غذائية متوازنة تحافظ على جودة الوجبة وصحة الجسم.",
    },
    tech: ["Image Processing", "Web Application", "REST API"],
    demo: "https://myfoodscan.netlify.app",
    github: "https://github.com/mohmed-ahmed-dev",
    image: "/images/projects/foodscan.jpg",
    createdAt: "2025-06-20T12:00:00Z",
  },
  {
    id: "digitalwill",
    slug: "digitalwill",
    featured: false,
    category: "personal",
    status: "published",
    orderIndex: 10,
    name: { en: "My Digital Will", ar: "وصيتي الرقمية" },
    tagline: {
      en: "Secure platform for recording & preserving personal wills",
      ar: "منصة آمنة لصياغة الوصايا الشخصية وحفظها رقمياً",
    },
    description: {
      en: "A guided digital platform built to assist individuals in writing, organizing, and securely preserving their personal and financial wills in compliance with Sharia principles, ensuring their wishes are clearly conveyed to their families.",
      ar: "منصة رقمية توفر بيئة إرشادية موثوقة لمساعدة الأفراد على كتابة وصاياهم وتنظيمها وحفظها بما يتوافق مع المعايير الشرعية، لتصل وصاياهم وتوجيهاتهم إلى ذويهم وأحبابهم بكل وضوح وأمانة.",
    },
    tech: ["Web App", "Client-Side Security"],
    demo: "https://my-digital-will.netlify.app/",
    github: "https://github.com/mohmed-ahmed-dev",
    image: "/images/projects/digitalwill.jpg",
    createdAt: "2025-07-05T12:00:00Z",
  },
];

export const INITIAL_EXPERIENCES: Experience[] = [
  {
    id: "exp-1",
    orderIndex: 0,
    date: { en: "Aug — Dec 2022", ar: "أغسطس — ديسمبر ٢٠٢٢" },
    role: { en: "Front-End Developer Intern", ar: "متدرب واجهات أمامية" },
    org: { en: "Smart Node Co. Ltd (Afrotech)", ar: "شركة سمارت نود المحدودة (أفروتك)" },
    text: {
      en: "Trained and contributed to production web and mobile solutions, practicing structured Git branch workflows, semantic markup, and responsive UI components.",
      ar: "تدريب عملي والمساهمة في بناء حلول الويب وتطبيقات الجوال، وتطبيق ممارسات Git المنظمة، وكتابة واجهات متجاوبة ومتوافقة مع المعايير الحديثة.",
    },
  },
  {
    id: "exp-2",
    orderIndex: 1,
    date: { en: "Jan 2023 — present", ar: "يناير ٢٠٢٣ — الآن" },
    role: { en: "Independent Front-End Developer", ar: "مطوّر واجهات مستقل" },
    org: { en: "Mostaqel & Direct Clients", ar: "منصة مستقل وعملاء مباشرون" },
    text: {
      en: "Architected custom web platforms for travel agencies, contracting firms, and real estate offices. Engineered tailored n8n automations including customer support chatbots, automated lead harvesting to Google Sheets, and transactional notification flows.",
      ar: "تطوير منصات ويب متخصصة لوكالات سفر وشركات مقاولات ومكاتب عقارية، وبناء مسارات أتمتة عبر n8n: شات بوت دعم منظم، وجمع بيانات العملاء آلياً، وأنظمة إشعارات ومتابعة فورية.",
    },
  },
  {
    id: "exp-3",
    orderIndex: 2,
    date: { en: "Apr — Dec 2024", ar: "أبريل — ديسمبر ٢٠٢٤" },
    role: { en: "Operations & Digital Data Coordinator", ar: "منسق بيانات وعمليات رقمية" },
    org: { en: "Travel & Tourism Agencies", ar: "وكالات سفر وسياحة وخدمات رقمية" },
    text: {
      en: "Supervised flight booking lifecycles, structured customer records, and built streamlined internal administrative views to eliminate recurring operational bottlenecks.",
      ar: "إدارة دورات الحجز وقواعد بيانات العملاء والتقارير الدورية، وتصميم واجهات داخلية لتبسيط العمليات الإدارية وسد ثغرات المتابعة اليومية.",
    },
  },
  {
    id: "exp-4",
    orderIndex: 3,
    date: { en: "Feb 2025 — present", ar: "فبراير ٢٠٢٥ — الآن" },
    role: { en: "Founder & Front-End Developer", ar: "مؤسس ومطوّر واجهات" },
    org: { en: "Varixo Technology", ar: "Varixo Technology" },
    text: {
      en: "Directing product development for business SaaS solutions, starting with TravPro for travel agencies. Architecting fast frontend experiences and deploying on modern cloud infrastructure (Netlify & Cloudflare).",
      ar: "تأسيس وإدارة تطوير منتجات سحابية متخصصة للأعمال، وفي طليعتها منصة TravPro لوكالات السفر. بناء واجهات حديثة ونشرها على بنية سحابية آمنة (Netlify وCloudflare).",
    },
    highlight: true,
  },
  {
    id: "exp-5",
    orderIndex: 4,
    date: { en: "2026", ar: "٢٠٢٦" },
    role: { en: "B.Sc. in Software Engineering", ar: "بكالوريوس هندسة البرمجيات" },
    org: { en: "Al-Neelain University", ar: "جامعة النيلين" },
    text: {
      en: "Completed formal degree with specialized coursework in software architecture, database management, algorithms, and interface usability.",
      ar: "إتمام درجة البكالوريوس بتركيز على معمارية البرمجيات، قواعد البيانات، الخوارزميات، وتصميم وتجربة واجهات المستخدم.",
    },
  },
];

export const INITIAL_SKILLS: SkillGroup[] = [
  {
    id: "skill-1",
    orderIndex: 0,
    group: { en: "Front-end engineering", ar: "تطوير الواجهات" },
    items: [
      "JavaScript (ES6+) & TypeScript",
      "Vue.js & Nuxt.js ecosystem",
      "Modern Component Architecture & UI State",
      "HTML5 Semantics & CSS3",
      "Tailwind CSS & Responsive Design",
      "Arabic RTL Localization",
      "Progressive Web Apps (PWA)",
    ],
  },
  {
    id: "skill-2",
    orderIndex: 1,
    group: { en: "Back-end & integration", ar: "الخلفية والربط البرمجي" },
    items: [
      "PHP & MySQL Database Design",
      "RESTful API Integration",
      "JSON Data Pipelines",
      "Asynchronous State & Data Fetching",
      "Authentication & Role Permissions",
    ],
  },
  {
    id: "skill-3",
    orderIndex: 2,
    group: { en: "Automation & workflow engines", ar: "الأتمتة ومسارات العمل" },
    items: [
      "n8n Workflow Automation",
      "Knowledge-Base Support Bots",
      "Automated Lead Capture & Sheets Sync",
      "Custom Chrome Extensions",
      "Productivity Automation Scripts",
    ],
  },
  {
    id: "skill-4",
    orderIndex: 3,
    group: { en: "Tooling & deployment", ar: "أدوات التطوير والنشر" },
    items: [
      "Git Version Control & GitHub",
      "Vite & Modern Build Tooling",
      "Postman API Testing",
      "Netlify, Vercel & Cloudflare",
      "Performance & SEO Optimization",
    ],
  },
];

export const INITIAL_PROFILE: ProfileData = {
  fullName: { en: "Mohamed Ahmed Badr Eldin", ar: "محمد أحمد بدر الدين" },
  roles: {
    en: ["Mohamed Ahmed", "Full-Stack Developer", "Software Engineer"],
    ar: ["محمد أحمد", "مطوّر Full-Stack", "مهندس برمجيات"],
  },
  greetingPrefix: { en: "Hi, I'm ", ar: "أهلاً، أنا " },
  line1: { en: "I turn the way", ar: "أحوّل طريقة" },
  line2: { en: "a business works", ar: "عمل أي نشاط تجاري" },
  line3: { en: "into software.", ar: "إلى برمجيات." },
  intro: {
    en: "Front-end developer and founder of Varixo Technology. I build fast, Arabic-first web applications, operations dashboards, and automated workflows that replace messy spreadsheets and manual follow-ups with reliable software — tested in production for clients across multiple regional and global markets (including Saudi Arabia, Sudan, Egypt, and beyond).",
    ar: "مطوّر واجهات أمامية ومؤسس Varixo Technology. أبني تطبيقات ويب عربية سريعة، ولوحات تحكم تشغيلية، ومسارات أتمتة تختصر فوضى الجداول والعمل اليدوي إلى برمجيات موثوقة — مُطبّقة عملياً لشركات ومكاتب عبر أسواق متعددة تشمل السعودية، السودان، مصر، وعالمياً.",
  },
  motto: { en: "Code · Build · Automate", ar: "برمجة · بناء · أتمتة" },
  location: { en: "Available worldwide · Remote & open to relocation/travel", ar: "متاح للعمل عن بُعد عالمياً والعمل الميداني والسفر" },
  storyTitle: {
    t1: { en: "I listen to how", ar: "أفهم كيف تُدار" },
    t2: { en: "people actually work,", ar: "العمليات على أرض الواقع،" },
    t3: { en: "then I build it.", ar: "ثم أحوّلها إلى نظام." },
  },
  storyParagraphs: {
    p1: {
      en: "Before writing a single line of code for travel agencies, I worked inside their daily operations. Managing bookings, tracking customer records, and juggling manual Excel reports inside busy travel operations gave me firsthand insight into how fragmented communication and unstructured spreadsheets drain a team's time and revenue.",
      ar: "قبل أن أكتب أول سطر برمجي لوكالات السفر، عملت في صميم إدارتها اليومية. متابعة الحجوزات، وتنظيم بيانات المسافرين، وتنسيق تقارير الإكسل في مكاتب ووكالات السفر والسياحة جعلتني أرى بنفسي كم تستهلك فوضى رسائل الواتساب والجداول اليدوية من وقت فريق العمل وتعيق نمو النشاط.",
    },
    p2: {
      en: "That experience shaped my focus: I completed my Software Engineering degree at Al-Neelain University, spent over three years building client solutions as an independent developer, and founded Varixo Technology to create TravPro — the operational management system those agencies truly needed.",
      ar: "كانت تلك التجربة منطلق رؤيتي المهنية: تخصصت في هندسة البرمجيات بجامعة النيلين، وعملت لأكثر من ثلاث سنوات مطوّراً مستقلاً بنيت خلالها حلولاً عملية لأصحاب الأعمال، ثم أطلقت Varixo Technology لأطوّر TravPro — النظام التشغيلي المتكامل الذي تمنيت لو كان متاحاً لتلك الوكالات حينها.",
    },
  },
  storyQuote: {
    en: "Real business needs in. Clean, reliable software out.",
    ar: "من فهم الاحتياج الحقيقي، إلى برمجيات تؤدي دورها بدقة.",
  },
  facts: [
    { k: { en: "3+", ar: "+٣" }, v: { en: "years engineering web applications", ar: "سنوات في هندسة وتطوير تطبيقات الويب" } },
    { k: { en: "11", ar: "١١" }, v: { en: "live production projects & tools", ar: "مشروعاً نشطاً ونظاماً برمجياً بالأسفل" } },
    { k: { en: "3+", ar: "+٣" }, v: { en: "countries of clients (Saudi Arabia, Sudan, Egypt & globally)", ar: "دول تضم عملاء ومشاريع نشطة (السعودية، السودان، مصر وعالمياً)" } },
  ],
  email: "mohmedkk04@gmail.com",
  phone: "+249 915 854 612",
  whatsapp: "https://wa.me/249915854612",
  github: "https://github.com/mohmed-ahmed-dev",
  linkedin: "https://www.linkedin.com/in/mohamed-ahmed-09422121a",
  portraitUrl: "/images/portrait.jpg",
  studioUrl: "/images/studio.jpg",
};

export const INITIAL_SETTINGS: SiteSettings = {
  siteTitle: "Mohamed Ahmed Badr Eldin | Front-End Developer & UI Specialist",
  seoDescription: "Front-end developer and founder of Varixo Technology. Building fast, Arabic-first web applications, operations dashboards, and automated workflows.",
  author: "Mohamed Ahmed Badr Eldin",
  themeColor: "#141620",
  adminPasscodeHash: "admin123", // Default local passcode, editable in settings
};

// STORAGE KEYS
const KEYS = {
  PROJECTS: "mf_projects_v2",
  CATEGORIES: "mf_categories_v2",
  EXPERIENCES: "mf_experiences_v2",
  SKILLS: "mf_skills_v2",
  PROFILE: "mf_profile_v2",
  SETTINGS: "mf_settings_v2",
};

// HELPER: Read JSON from localStorage with fallback
function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch (err) {
    console.error(`Failed to read ${key} from storage:`, err);
    return fallback;
  }
}

// HELPER: Write JSON to localStorage and notify listeners
function writeStorage<T>(key: string, data: T, entity: string): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(data));
    window.dispatchEvent(new CustomEvent("portfolio-data-changed", { detail: { entity } }));
  } catch (err) {
    console.error(`Failed to write ${key} to storage:`, err);
  }
}

// Global data store cache
let cache = {
  projects: null as Project[] | null,
  categories: null as Category[] | null,
  experiences: null as Experience[] | null,
  skills: null as SkillGroup[] | null,
  profile: null as ProfileData | null,
  settings: null as SiteSettings | null,
};

// Load initial state into cache
function getCachedProjects(): Project[] {
  if (!cache.projects) {
    cache.projects = readStorage<Project[]>(KEYS.PROJECTS, INITIAL_PROJECTS);
  }
  return cache.projects;
}

function getCachedCategories(): Category[] {
  if (!cache.categories) {
    cache.categories = readStorage<Category[]>(KEYS.CATEGORIES, INITIAL_CATEGORIES);
  }
  return cache.categories;
}

function getCachedExperiences(): Experience[] {
  if (!cache.experiences) {
    cache.experiences = readStorage<Experience[]>(KEYS.EXPERIENCES, INITIAL_EXPERIENCES);
  }
  return cache.experiences;
}

function getCachedSkills(): SkillGroup[] {
  if (!cache.skills) {
    cache.skills = readStorage<SkillGroup[]>(KEYS.SKILLS, INITIAL_SKILLS);
  }
  return cache.skills;
}

function getCachedProfile(): ProfileData {
  if (!cache.profile) {
    cache.profile = readStorage<ProfileData>(KEYS.PROFILE, INITIAL_PROFILE);
  }
  return cache.profile;
}

function getCachedSettings(): SiteSettings {
  if (!cache.settings) {
    cache.settings = readStorage<SiteSettings>(KEYS.SETTINGS, INITIAL_SETTINGS);
  }
  return cache.settings;
}

// DATA REPOSITORY API
export const DataRepository = {
  isCloudConnected: (): boolean => isSupabaseConfigured(),

  // PROJECTS
  async getProjects(options: { includeDrafts?: boolean; category?: string } = {}): Promise<Project[]> {
    if (isSupabaseConfigured() && supabase) {
      try {
        let query = supabase.from("projects").select("*").order("order_index", { ascending: true });
        if (!options.includeDrafts) {
          query = query.eq("status", "published");
        }
        if (options.category && options.category !== "all") {
          query = query.eq("category", options.category);
        }
        const { data, error } = await query;
        if (!error && data) {
          return data as Project[];
        }
      } catch (err) {
        console.warn("Supabase fetch projects error, falling back to local storage:", err);
      }
    }

    let list = [...getCachedProjects()].sort((a, b) => a.orderIndex - b.orderIndex);
    if (!options.includeDrafts) {
      list = list.filter((p) => p.status === "published");
    }
    if (options.category && options.category !== "all") {
      list = list.filter((p) => p.category === options.category);
    }
    return list;
  },

  async getProjectBySlug(slugOrId: string): Promise<Project | null> {
    const list = await this.getProjects({ includeDrafts: true });
    return list.find((p) => p.slug === slugOrId || p.id === slugOrId) || null;
  },

  async saveProject(project: Partial<Project> & { name: { en: string; ar: string } }): Promise<Project> {
    const list = [...getCachedProjects()];
    const now = new Date().toISOString();
    
    // Auto-generate id/slug if missing
    const id = project.id || (project.slug ? project.slug.toLowerCase().replace(/[^a-z0-9_-]/g, "-") : `proj-${Date.now()}`);
    const slug = project.slug || id;

    const existingIndex = list.findIndex((p) => p.id === id || p.slug === slug);
    
    let updated: Project;
    if (existingIndex >= 0) {
      const existing = list[existingIndex]!;
      updated = {
        ...existing,
        ...project,
        id: existing.id,
        slug: slug,
        orderIndex: project.orderIndex ?? existing.orderIndex,
        updatedAt: now,
      };
      list[existingIndex] = updated;
    } else {
      updated = {
        id,
        slug,
        featured: project.featured ?? false,
        status: project.status ?? "published",
        orderIndex: project.orderIndex ?? list.length,
        category: project.category || "travel",
        tagline: project.tagline || { en: "", ar: "" },
        description: project.description || { en: "", ar: "" },
        tech: project.tech || ["JavaScript"],
        demo: project.demo || "#",
        github: project.github || "",
        image: project.image || "/images/projects/travpro.jpg",
        features: project.features,
        role: project.role,
        problem: project.problem,
        solution: project.solution,
        gallery: project.gallery || [],
        createdAt: now,
        updatedAt: now,
        ...project,
      };
      list.push(updated);
    }

    cache.projects = list;
    writeStorage(KEYS.PROJECTS, list, "projects");

    if (isSupabaseConfigured() && supabase) {
      try {
        await supabase.from("projects").upsert(updated);
      } catch (err) {
        console.warn("Supabase upsert project error:", err);
      }
    }

    return updated;
  },

  async deleteProject(id: string): Promise<boolean> {
    let list = [...getCachedProjects()];
    list = list.filter((p) => p.id !== id && p.slug !== id);
    cache.projects = list;
    writeStorage(KEYS.PROJECTS, list, "projects");

    if (isSupabaseConfigured() && supabase) {
      try {
        await supabase.from("projects").delete().eq("id", id);
      } catch (err) {
        console.warn("Supabase delete project error:", err);
      }
    }
    return true;
  },

  async reorderProjects(ids: string[]): Promise<boolean> {
    const list = [...getCachedProjects()];
    const map = new Map(list.map((p) => [p.id, p]));
    const reordered: Project[] = [];

    ids.forEach((id, index) => {
      const item = map.get(id);
      if (item) {
        reordered.push({ ...item, orderIndex: index });
        map.delete(id);
      }
    });

    // Append any not explicitly in ids
    map.forEach((item) => {
      reordered.push({ ...item, orderIndex: reordered.length });
    });

    cache.projects = reordered;
    writeStorage(KEYS.PROJECTS, reordered, "projects");
    return true;
  },

  // CATEGORIES
  async getCategories(): Promise<Category[]> {
    if (isSupabaseConfigured() && supabase) {
      try {
        const { data, error } = await supabase.from("categories").select("*").order("order_index", { ascending: true });
        if (!error && data) return data as Category[];
      } catch (err) {
        console.warn("Supabase categories error:", err);
      }
    }
    return [...getCachedCategories()].sort((a, b) => a.orderIndex - b.orderIndex);
  },

  async saveCategory(cat: Category): Promise<Category> {
    const list = [...getCachedCategories()];
    const index = list.findIndex((c) => c.id === cat.id);
    if (index >= 0) {
      list[index] = cat;
    } else {
      list.push(cat);
    }
    cache.categories = list;
    writeStorage(KEYS.CATEGORIES, list, "categories");

    if (isSupabaseConfigured() && supabase) {
      try {
        await supabase.from("categories").upsert(cat);
      } catch (err) {
        console.warn("Supabase upsert category error:", err);
      }
    }
    return cat;
  },

  async deleteCategory(id: string): Promise<boolean> {
    if (id === "all") return false; // Protected
    let list = [...getCachedCategories()];
    list = list.filter((c) => c.id !== id);
    cache.categories = list;
    writeStorage(KEYS.CATEGORIES, list, "categories");

    if (isSupabaseConfigured() && supabase) {
      try {
        await supabase.from("categories").delete().eq("id", id);
      } catch (err) {
        console.warn("Supabase delete category error:", err);
      }
    }
    return true;
  },

  // EXPERIENCES
  async getExperiences(): Promise<Experience[]> {
    return [...getCachedExperiences()].sort((a, b) => a.orderIndex - b.orderIndex);
  },

  async saveExperience(exp: Experience): Promise<Experience> {
    const list = [...getCachedExperiences()];
    const index = list.findIndex((e) => e.id === exp.id);
    if (index >= 0) {
      list[index] = exp;
    } else {
      list.push(exp);
    }
    cache.experiences = list;
    writeStorage(KEYS.EXPERIENCES, list, "experiences");
    return exp;
  },

  async deleteExperience(id: string): Promise<boolean> {
    let list = [...getCachedExperiences()];
    list = list.filter((e) => e.id !== id);
    cache.experiences = list;
    writeStorage(KEYS.EXPERIENCES, list, "experiences");
    return true;
  },

  // SKILLS
  async getSkills(): Promise<SkillGroup[]> {
    return [...getCachedSkills()].sort((a, b) => a.orderIndex - b.orderIndex);
  },

  async saveSkillGroup(group: SkillGroup): Promise<SkillGroup> {
    const list = [...getCachedSkills()];
    const index = list.findIndex((s) => s.id === group.id);
    if (index >= 0) {
      list[index] = group;
    } else {
      list.push(group);
    }
    cache.skills = list;
    writeStorage(KEYS.SKILLS, list, "skills");
    return group;
  },

  async deleteSkillGroup(id: string): Promise<boolean> {
    let list = [...getCachedSkills()];
    list = list.filter((s) => s.id !== id);
    cache.skills = list;
    writeStorage(KEYS.SKILLS, list, "skills");
    return true;
  },

  // PROFILE
  async getProfile(): Promise<ProfileData> {
    return { ...getCachedProfile() };
  },

  async saveProfile(profile: Partial<ProfileData>): Promise<ProfileData> {
    const updated = { ...getCachedProfile(), ...profile };
    cache.profile = updated;
    writeStorage(KEYS.PROFILE, updated, "profile");
    return updated;
  },

  // SETTINGS
  async getSettings(): Promise<SiteSettings> {
    return { ...getCachedSettings() };
  },

  async saveSettings(settings: Partial<SiteSettings>): Promise<SiteSettings> {
    const updated = { ...getCachedSettings(), ...settings };
    cache.settings = updated;
    writeStorage(KEYS.SETTINGS, updated, "settings");
    return updated;
  },

  // MEDIA UPLOADER
  async uploadImage(file: File): Promise<string> {
    // If Supabase Storage is configured, upload to 'portfolio-media'
    if (isSupabaseConfigured() && supabase) {
      try {
        const fileExt = file.name.split(".").pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`;
        const filePath = `uploads/${fileName}`;

        const { error: uploadError } = await supabase.storage.from("portfolio-media").upload(filePath, file);

        if (!uploadError) {
          const { data } = supabase.storage.from("portfolio-media").getPublicUrl(filePath);
          if (data?.publicUrl) return data.publicUrl;
        }
      } catch (err) {
        console.warn("Supabase upload failed, falling back to data URL:", err);
      }
    }

    // Local Persistence Fallback: Convert to Base64 Data URL
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (err) => reject(err);
      reader.readAsDataURL(file);
    });
  },

  // BACKUP & RESTORE
  exportBackup(): string {
    const data = {
      version: 2,
      exportedAt: new Date().toISOString(),
      projects: getCachedProjects(),
      categories: getCachedCategories(),
      experiences: getCachedExperiences(),
      skills: getCachedSkills(),
      profile: getCachedProfile(),
      settings: getCachedSettings(),
    };
    return JSON.stringify(data, null, 2);
  },

  importBackup(jsonString: string): boolean {
    try {
      const data = JSON.parse(jsonString);
      if (data.projects) writeStorage(KEYS.PROJECTS, data.projects, "projects");
      if (data.categories) writeStorage(KEYS.CATEGORIES, data.categories, "categories");
      if (data.experiences) writeStorage(KEYS.EXPERIENCES, data.experiences, "experiences");
      if (data.skills) writeStorage(KEYS.SKILLS, data.skills, "skills");
      if (data.profile) writeStorage(KEYS.PROFILE, data.profile, "profile");
      if (data.settings) writeStorage(KEYS.SETTINGS, data.settings, "settings");
      
      // Reset cache
      cache = { projects: null, categories: null, experiences: null, skills: null, profile: null, settings: null };
      return true;
    } catch (err) {
      console.error("Failed to import backup:", err);
      return false;
    }
  },

  // RESET TO DEFAULTS
  async resetToDefaults(): Promise<void> {
    if (typeof window === "undefined") return;
    localStorage.removeItem(KEYS.PROJECTS);
    localStorage.removeItem(KEYS.CATEGORIES);
    localStorage.removeItem(KEYS.EXPERIENCES);
    localStorage.removeItem(KEYS.SKILLS);
    localStorage.removeItem(KEYS.PROFILE);
    localStorage.removeItem(KEYS.SETTINGS);

    cache = {
      projects: [...INITIAL_PROJECTS],
      categories: [...INITIAL_CATEGORIES],
      experiences: [...INITIAL_EXPERIENCES],
      skills: [...INITIAL_SKILLS],
      profile: { ...INITIAL_PROFILE },
      settings: { ...INITIAL_SETTINGS },
    };

    window.dispatchEvent(new CustomEvent("portfolio-data-changed", { detail: { entity: "all" } }));
  },
};

// REACT HOOKS WITH REAL-TIME SYNCHRONIZATION
export function useProjects(options: { includeDrafts?: boolean; category?: string } = {}) {
  const [projects, setProjects] = useState<Project[]>(() => {
    let list = [...getCachedProjects()];
    if (!options.includeDrafts) list = list.filter((p) => p.status === "published");
    if (options.category && options.category !== "all") list = list.filter((p) => p.category === options.category);
    return list;
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let mounted = true;
    const fetch = async () => {
      setLoading(true);
      const data = await DataRepository.getProjects(options);
      if (mounted) {
        setProjects(data);
        setLoading(false);
      }
    };

    fetch();

    const handleUpdate = () => {
      fetch();
    };

    window.addEventListener("portfolio-data-changed", handleUpdate);
    return () => {
      mounted = false;
      window.removeEventListener("portfolio-data-changed", handleUpdate);
    };
  }, [options.includeDrafts, options.category]);

  return { projects, loading, refetch: () => DataRepository.getProjects(options).then(setProjects) };
}

export function useProject(slugOrId: string) {
  const [project, setProject] = useState<Project | null>(() => {
    const list = getCachedProjects();
    return list.find((p) => p.slug === slugOrId || p.id === slugOrId) || null;
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let mounted = true;
    const fetch = async () => {
      setLoading(true);
      const data = await DataRepository.getProjectBySlug(slugOrId);
      if (mounted) {
        setProject(data);
        setLoading(false);
      }
    };

    fetch();

    const handleUpdate = () => fetch();
    window.addEventListener("portfolio-data-changed", handleUpdate);
    return () => {
      mounted = false;
      window.removeEventListener("portfolio-data-changed", handleUpdate);
    };
  }, [slugOrId]);

  return { project, loading };
}

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>(() => getCachedCategories());

  useEffect(() => {
    let mounted = true;
    DataRepository.getCategories().then((data) => {
      if (mounted) setCategories(data);
    });

    const handleUpdate = () => {
      DataRepository.getCategories().then((data) => {
        if (mounted) setCategories(data);
      });
    };

    window.addEventListener("portfolio-data-changed", handleUpdate);
    return () => {
      mounted = false;
      window.removeEventListener("portfolio-data-changed", handleUpdate);
    };
  }, []);

  return categories;
}

export function useExperiences() {
  const [experiences, setExperiences] = useState<Experience[]>(() => getCachedExperiences());

  useEffect(() => {
    let mounted = true;
    DataRepository.getExperiences().then((data) => {
      if (mounted) setExperiences(data);
    });

    const handleUpdate = () => {
      DataRepository.getExperiences().then((data) => {
        if (mounted) setExperiences(data);
      });
    };

    window.addEventListener("portfolio-data-changed", handleUpdate);
    return () => {
      mounted = false;
      window.removeEventListener("portfolio-data-changed", handleUpdate);
    };
  }, []);

  return experiences;
}

export function useSkills() {
  const [skills, setSkills] = useState<SkillGroup[]>(() => getCachedSkills());

  useEffect(() => {
    let mounted = true;
    DataRepository.getSkills().then((data) => {
      if (mounted) setSkills(data);
    });

    const handleUpdate = () => {
      DataRepository.getSkills().then((data) => {
        if (mounted) setSkills(data);
      });
    };

    window.addEventListener("portfolio-data-changed", handleUpdate);
    return () => {
      mounted = false;
      window.removeEventListener("portfolio-data-changed", handleUpdate);
    };
  }, []);

  return skills;
}

export function useProfile() {
  const [profile, setProfile] = useState<ProfileData>(() => getCachedProfile());

  useEffect(() => {
    let mounted = true;
    DataRepository.getProfile().then((data) => {
      if (mounted) setProfile(data);
    });

    const handleUpdate = () => {
      DataRepository.getProfile().then((data) => {
        if (mounted) setProfile(data);
      });
    };

    window.addEventListener("portfolio-data-changed", handleUpdate);
    return () => {
      mounted = false;
      window.removeEventListener("portfolio-data-changed", handleUpdate);
    };
  }, []);

  return profile;
}

export function useSettings() {
  const [settings, setSettings] = useState<SiteSettings>(() => getCachedSettings());

  useEffect(() => {
    let mounted = true;
    DataRepository.getSettings().then((data) => {
      if (mounted) setSettings(data);
    });

    const handleUpdate = () => {
      DataRepository.getSettings().then((data) => {
        if (mounted) setSettings(data);
      });
    };

    window.addEventListener("portfolio-data-changed", handleUpdate);
    return () => {
      mounted = false;
      window.removeEventListener("portfolio-data-changed", handleUpdate);
    };
  }, []);

  return settings;
}

