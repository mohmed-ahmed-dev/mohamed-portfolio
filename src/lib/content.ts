import abzufa from "@/assets/projects/abzufa.jpg.asset.json";
import alyamani from "@/assets/projects/alyamani.jpg.asset.json";
import baytalwafi from "@/assets/projects/baytalwafi.jpg.asset.json";
import bytak from "@/assets/projects/bytak.jpg.asset.json";
import digitalwill from "@/assets/projects/digitalwill.jpg.asset.json";
import foodscan from "@/assets/projects/foodscan.jpg.asset.json";
import nurmahabba from "@/assets/projects/nurmahabba.jpg.asset.json";
import tager from "@/assets/projects/tager.jpg.asset.json";
import travpro from "@/assets/projects/travpro.jpg.asset.json";
import waddina from "@/assets/projects/waddina.jpg.asset.json";
import zuyorra from "@/assets/projects/zuyorra.jpg.asset.json";

export type Lang = "en" | "ar";
export type T = { en: string; ar: string };

export const CONTACT = {
  email: "mohmedkk04@gmail.com",
  phone: "+249 915 854 612",
  whatsapp: "https://wa.me/249915854612",
  github: "https://github.com/mohmed-ahmed-dev",
  linkedin: "https://www.linkedin.com/in/mohamed-ahmed-09422121a",
};

export type Category = "travel" | "business" | "personal";

export type Project = {
  id: string;
  name: T;
  category: Category;
  tagline: T;
  description: T;
  features?: { en: string[]; ar: string[] };
  tech: string[];
  demo: string;
  image?: string;
  featured?: boolean;
};

export const CATEGORIES: { id: "all" | Category; label: T }[] = [
  { id: "all", label: { en: "All work", ar: "جميع الأعمال" } },
  { id: "travel", label: { en: "Travel & SaaS", ar: "السياحة والأنظمة" } },
  { id: "business", label: { en: "Business platforms", ar: "منصات الأعمال" } },
  { id: "personal", label: { en: "Products & Tools", ar: "منتجات وأدوات" } },
];

export const PROJECTS: Project[] = [
  {
    id: "travpro",
    featured: true,
    category: "travel",
    name: { en: "TravPro", ar: "تراف برو" },
    tagline: {
      en: "Operations & booking platform for travel agencies",
      ar: "منصة تشغيلية متكاملة لإدارة وكالات السفر والسياحة",
    },
    description: {
      en: "An end-to-end management platform engineered to centralize travel agency operations. It replaces disorganized WhatsApp threads and spreadsheets with a unified portal: clients submit structured flight, hotel, and visa requests online, while agency staff manage booking lifecycles, marketer commissions, customer classifications, and direct WhatsApp notifications from one comprehensive administrative dashboard.",
      ar: "نظام تشغيلي متكامل طوّرته لتنظيم أعمال وكالات السفر والسياحة. يحل مشكلة تشتت الحجوزات بين رسائل الواتساب والجداول اليدوية عبر بوابة موحدة: يقدم العملاء طلبات الطيران والفنادق والتأشيرات إلكترونياً، بينما يدير فريق الوكالة دورة الحجز، وعمولات المسوقين، وتصنيفات العملاء، مع إشعارات واتساب فورية من لوحة تحكم واحدة.",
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
    image: travpro.url,
  },
  {
    id: "abzufa",
    category: "travel",
    name: { en: "Abzufa Travel", ar: "أبزوفا للسفر والسياحة" },
    tagline: {
      en: "Full-service agency portal powered by TravPro",
      ar: "بوابة خدمات متكاملة لوكالة سفر تعمل بنظام TravPro",
    },
    description: {
      en: "A production Arabic-first website designed for Abzufa Travel & Tourism. It delivers a streamlined, multi-step booking experience for domestic and international flights, hotel reservations, and visa processing, directly feeding customer requests into the agency's back-office workflow.",
      ar: "موقع ويب نشط باللغة العربية لوكالة أبزوفا للسفر والسياحة. يتيح للعملاء تجربة حجز سلسة ومنظمة لتذاكر الطيران، الفنادق، واستخراج التأشيرات، مع ربط الطلبات مباشرة بالنظام الإداري للوكالة لتسريع المعالجة والمتابعة.",
    },
    tech: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
    demo: "https://abzufa.com/",
    image: abzufa.url,
  },
  {
    id: "waddina",
    category: "travel",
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
    image: waddina.url,
  },
  {
    id: "zuyorra",
    category: "travel",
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
    image: zuyorra.url,
  },
  {
    id: "tager",
    category: "travel",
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
    image: tager.url,
  },
  {
    id: "alyamani",
    featured: true,
    category: "business",
    name: { en: "Al-Yamani Contracting", ar: "مؤسسة اليماني للمقاولات" },
    tagline: {
      en: "Corporate portfolio for general contracting & civil works",
      ar: "الموقع التعريفي ومعرض الأعمال لقطاع المقاولات العامة",
    },
    description: {
      en: "A robust corporate website built for a construction and general contracting company. Presents civil engineering services, completed architectural projects, structural capability highlights, and direct quotation requests via WhatsApp.",
      ar: "موقع تعريفي احترافي لمؤسسة مقاولات عامة وأعمال إنشائية. يستعرض الخدمات الهندسية، ومعرض المشاريع المنفذة، والقدرات التشغيلية للمؤسسة، مع تمكين العملاء من طلب عروض الأسعار مباشرة عبر واتساب.",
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
    image: alyamani.url,
  },
  {
    id: "baytalwafi",
    category: "business",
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
    image: baytalwafi.url,
  },
  {
    id: "bytak",
    category: "business",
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
    image: bytak.url,
  },
  {
    id: "nurmahabba",
    featured: true,
    category: "personal",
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
    image: nurmahabba.url,
  },
  {
    id: "foodscan",
    category: "personal",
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
    image: foodscan.url,
  },
  {
    id: "digitalwill",
    category: "personal",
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
    image: digitalwill.url,
  },
];

export const STACK: { group: T; items: string[] }[] = [
  {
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

export const t = {
  nav: {
    story: { en: "Story", ar: "القصة" },
    journey: { en: "Journey", ar: "المسيرة" },
    work: { en: "Work", ar: "الأعمال" },
    capabilities: { en: "Capabilities", ar: "القدرات" },
    contact: { en: "Contact", ar: "تواصل" },
    menu: { en: "Menu", ar: "القائمة" },
    close: { en: "Close", ar: "إغلاق" },
  },
  hero: {
    hello: { en: "Hi, I'm Mohamed —", ar: "أهلاً، أنا محمد —" },
    greetingPrefix: { en: "Hi, I'm ", ar: "أهلاً، أنا " },
    roles: {
      en: ["Mohamed Ahmed", "Full-Stack Developer", "Software Engineer"],
      ar: ["محمد أحمد", "مطوّر Full-Stack", "مهندس برمجيات"],
    },
    line1: { en: "I turn the way", ar: "أحوّل طريقة" },
    line2: { en: "a business works", ar: "عمل أي نشاط تجاري" },
    line3: { en: "into software.", ar: "إلى برمجيات." },
    intro: {
      en: "Front-end developer and founder of Varixo Technology. I build fast, Arabic-first web applications, operations dashboards, and automated workflows that replace messy spreadsheets and manual follow-ups with reliable software — tested in production for clients across multiple regional and global markets (including Saudi Arabia, Sudan, Egypt, and beyond).",
      ar: "مطوّر واجهات أمامية ومؤسس Varixo Technology. أبني تطبيقات ويب عربية سريعة، ولوحات تحكم تشغيلية، ومسارات أتمتة تختصر فوضى الجداول والعمل اليدوي إلى برمجيات موثوقة — مُطبّقة عملياً لشركات ومكاتب عبر أسواق متعددة تشمل السعودية، السودان، مصر، وعالمياً.",
    },
    cta1: { en: "Let's work together", ar: "لنعمل معاً" },
    cta2: { en: "Explore my work", ar: "استكشف أعمالي" },
    motto: { en: "Code · Build · Automate", ar: "برمجة · بناء · أتمتة" },
    location: { en: "Available worldwide · Remote & open to relocation/travel", ar: "متاح للعمل عن بُعد عالمياً والعمل الميداني والسفر" },
  },
  story: {
    eyebrow: { en: "01 — The Background", ar: "٠١ — الخلفية والرؤية" },
    title1: { en: "I listen to how", ar: "أفهم كيف تُدار" },
    title2: { en: "people actually work,", ar: "العمليات على أرض الواقع،" },
    title3: { en: "then I build it.", ar: "ثم أحوّلها إلى نظام." },
    p1: {
      en: "Before writing a single line of code for travel agencies, I worked inside their daily operations. Managing bookings, tracking customer records, and juggling manual Excel reports inside busy travel operations gave me firsthand insight into how fragmented communication and unstructured spreadsheets drain a team's time and revenue.",
      ar: "قبل أن أكتب أول سطر برمجي لوكالات السفر، عملت في صميم إدارتها اليومية. متابعة الحجوزات، وتنظيم بيانات المسافرين، وتنسيق تقارير الإكسل في مكاتب ووكالات السفر والسياحة جعلتني أرى بنفسي كم تستهلك فوضى رسائل الواتساب والجداول اليدوية من وقت فريق العمل وتعيق نمو النشاط.",
    },
    p2: {
      en: "That experience shaped my focus: I completed my Software Engineering degree at Al-Neelain University, spent over three years building client solutions as an independent developer, and founded Varixo Technology to create TravPro — the operational management system those agencies truly needed.",
      ar: "كانت تلك التجربة منطلق رؤيتي المهنية: تخصصت في هندسة البرمجيات بجامعة النيلين، وعملت لأكثر من ثلاث سنوات مطوّراً مستقلاً بنيت خلالها حلولاً عملية لأصحاب الأعمال، ثم أطلقت Varixo Technology لأطوّر TravPro — النظام التشغيلي المتكامل الذي تمنيت لو كان متاحاً لتلك الوكالات حينها.",
    },
    quote: {
      en: "Real business needs in. Clean, reliable software out.",
      ar: "من فهم الاحتياج الحقيقي، إلى برمجيات تؤدي دورها بدقة.",
    },
    facts: [
      { k: { en: "3+", ar: "+٣" }, v: { en: "years engineering web applications", ar: "سنوات في هندسة وتطوير تطبيقات الويب" } },
      { k: { en: "11", ar: "١١" }, v: { en: "live production projects & tools", ar: "مشروعاً نشطاً ونظاماً برمجياً بالأسفل" } },
      { k: { en: "3+", ar: "+٣" }, v: { en: "countries of clients (Saudi Arabia, Sudan, Egypt & globally)", ar: "دول تضم عملاء ومشاريع نشطة (السعودية، السودان، مصر وعالمياً)" } },
    ],
  },
  journey: {
    eyebrow: { en: "02 — Career Journey", ar: "٠٢ — المسيرة المهنية" },
    title: { en: "The road that", ar: "المحطات التي" },
    titleEm: { en: "shaped my craft.", ar: "صقلت خبرتي." },
    steps: [
      {
        date: { en: "Aug — Dec 2022", ar: "أغسطس — ديسمبر ٢٠٢٢" },
        role: { en: "Front-End Developer Intern", ar: "متدرب واجهات أمامية" },
        org: { en: "Smart Node Co. Ltd (Afrotech)", ar: "شركة سمارت نود المحدودة (أفروتك)" },
        text: {
          en: "Trained and contributed to production web and mobile solutions, practicing structured Git branch workflows, semantic markup, and responsive UI components.",
          ar: "تدريب عملي والمساهمة في بناء حلول الويب وتطبيقات الجوال، وتطبيق ممارسات Git المنظمة، وكتابة واجهات متجاوبة ومتوافقة مع المعايير الحديثة.",
        },
      },
      {
        date: { en: "Jan 2023 — present", ar: "يناير ٢٠٢٣ — الآن" },
        role: { en: "Independent Front-End Developer", ar: "مطوّر واجهات مستقل" },
        org: { en: "Mostaqel & Direct Clients", ar: "منصة مستقل وعملاء مباشرون" },
        text: {
          en: "Architected custom web platforms for travel agencies, contracting firms, and real estate offices. Engineered tailored n8n automations including customer support chatbots, automated lead harvesting to Google Sheets, and transactional notification flows.",
          ar: "تطوير منصات ويب متخصصة لوكالات سفر وشركات مقاولات ومكاتب عقارية، وبناء مسارات أتمتة عبر n8n: شات بوت دعم منظم، وجمع بيانات العملاء آلياً، وأنظمة إشعارات ومتابعة فورية.",
        },
      },
      {
        date: { en: "Apr — Dec 2024", ar: "أبريل — ديسمبر ٢٠٢٤" },
        role: { en: "Operations & Digital Data Coordinator", ar: "منسق بيانات وعمليات رقمية" },
        org: { en: "Travel & Tourism Agencies", ar: "وكالات سفر وسياحة وخدمات رقمية" },
        text: {
          en: "Supervised flight booking lifecycles, structured customer records, and built streamlined internal administrative views to eliminate recurring operational bottlenecks.",
          ar: "إدارة دورات الحجز وقواعد بيانات العملاء والتقارير الدورية، وتصميم واجهات داخلية لتبسيط العمليات الإدارية وسد ثغرات المتابعة اليومية.",
        },
      },
      {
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
        date: { en: "2026", ar: "٢٠٢٦" },
        role: { en: "B.Sc. in Software Engineering", ar: "بكالوريوس هندسة البرمجيات" },
        org: { en: "Al-Neelain University", ar: "جامعة النيلين" },
        text: {
          en: "Academic foundation across core software engineering disciplines: algorithms, data structures, object-oriented programming, database management, and software project workflows.",
          ar: "دراسة وتأهيل أكاديمي شامل في علوم وهندسة البرمجيات: الخوارزميات وهياكل البيانات، البرمجة كائنية التوجه (OOP)، قواعد البيانات، وإدارة المشاريع البرمجية.",
        },
      },
    ],
  },
  work: {
    eyebrow: { en: "03 — Selected Projects", ar: "٠٣ — سابقة الأعمال" },
    title: { en: "Production work,", ar: "مشاريع تعمل على أرض الواقع،" },
    titleEm: { en: "not conceptual mockups.", ar: "وليست مجرد تصاميم تجريبية." },
    sub: {
      en: "Every project below is a functional, deployed website or system. Click any project to inspect its problem statement, technical stack, and live demo.",
      ar: "كل مشروع في هذا المعرض هو موقع أو نظام فعلي منشور وقيد الاستخدام. اضغط على أي بطاقة للاطلاع على تفاصيل البناء، التقنيات المستخدمة، ورابط المعاينة المباشرة.",
    },
    view: { en: "View project details", ar: "تفاصيل المشروع" },
    demo: { en: "Launch live project", ar: "زيارة الموقع" },
    github: { en: "GitHub profile", ar: "الملف الشخصي على GitHub" },
    featured: { en: "Featured system", ar: "مشروع مميز" },
    features: { en: "Key capabilities & features", ar: "أبرز الخصائص والمزايا" },
    tech: { en: "Technologies utilized", ar: "التقنيات المستخدمة" },
  },
  capabilities: {
    eyebrow: { en: "04 — Core Competencies", ar: "٠٤ — القدرات والمهارات" },
    title: { en: "How I help businesses build software", ar: "كيف أساعد أصحاب الأعمال في بناء حلولهم" },
    items: [
      {
        n: "A",
        title: { en: "Arabic-first UI & RTL perfection", ar: "واجهات عربية أصيلة متقنة" },
        text: {
          en: "Deep understanding of RTL typography, visual hierarchy, and fluid responsive layouts that feel natural and polished to Arabic-speaking users across every screen size.",
          ar: "إتقان كامل لخصائص اتجاه RTL، والتناسب التيبوغرافي للخطوط العربية، وتصميم واجهات متجاوبة وسريعة القراءة تبدو طبيعية ومتقنة للمستخدم العربي.",
        },
      },
      {
        n: "B",
        title: { en: "Business systems & admin portals", ar: "لوحات تحكم وأنظمة تشغيلية" },
        text: {
          en: "Transforming day-to-day administrative chaos into intuitive web dashboards: order tracking, approval pipelines, customer records, and commission accounting.",
          ar: "تحويل المهام التشغيلية اليومية إلى لوحات متابعة واضحة وسهلة الاستخدام: تتبع المعاملات، مراحل الحجز، بيانات العملاء، وحسابات العمولات.",
        },
      },
      {
        n: "C",
        title: { en: "n8n automation & workflow systems", ar: "أتمتة الأعمال وسير العمل الرقمي" },
        text: {
          en: "Eliminating repetitive busywork through custom n8n pipelines, support bots, automated client lead capture, and synchronized email/WhatsApp notifications.",
          ar: "التخلص من الإجراءات المتكررة عبر بناء مسارات أتمتة بـ n8n، وروبوتات دعم سريعة، وربط العملاء مباشرة بجداول المتابعة ورسائل التنبيه الآلية.",
        },
      },
      {
        n: "D",
        title: { en: "Data tools & browser automation", ar: "أدوات مخصصة لجمع واستخراج البيانات" },
        text: {
          en: "Developing custom browser extensions and scrapers — such as automated lead extractors from Google Maps into organized Google Sheets dashboards.",
          ar: "برمجة إضافات متصفح وأدوات مخصصة لاستخراج وتنظيم البيانات، مثل استخراج العملاء المستهدفين من خرائط Google وتفريغها تلقائياً في جداول عمل مرتبة.",
        },
      },
    ],
  },
  beyond: {
    eyebrow: { en: "05 — Purpose & Initiatives", ar: "٠٥ — مبادرات ومشاريع ذات معنى" },
    title: { en: "Building software that", ar: "برمجيات وأفكار" },
    titleEm: { en: "serves a deeper purpose.", ar: "تخدم أهدافاً أعمق." },
    items: [
      {
        title: { en: "Author & Digital Publisher", ar: "مؤلف وناشر رقمي" },
        text: {
          en: "Penned the book 'Reflection & Love in Sending Blessings upon the Prophet ﷺ' and architected an accessible, distraction-free reading portal so readers can study and reflect anywhere.",
          ar: "ألّفت كتاب «تدبّر ومحبة في الصلاة والسلام على النبي ﷺ»، وبنيت منصته الرقمية لتوفير تجربة قراءة إلكترونية متقنة ومتاحة للقراء في كل مكان دون مشتتات.",
        },
      },
      {
        title: { en: "Sudafex — Civic Infrastructure", ar: "مبادرة Sudafex المجتمعية" },
        text: {
          en: "An initiative concept designed to document damaged water and electrical infrastructure across Gezira State via crowdsourced WhatsApp incident reports — ready for implementation.",
          ar: "مفهوم مبادرة لتوثيق أضرار شبكات المياه والكهرباء في ولاية الجزيرة عبر تقارير واتساب مجتمعية منظمة، للمساعدة في جهود الصيانة وإعادة الإعمار عند توفر الظروف الملائمة.",
        },
      },
      {
        title: { en: "Health & Diabetic Nutrition", ar: "تقنيات تدعم مرضى السكري" },
        text: {
          en: "Food Scan began from a practical health question: can a smartphone photo quickly evaluate a plate of food for diabetic individuals and suggest genuinely balanced alternatives?",
          ar: "انطلق تطبيق «غذائي» من حاجة حقيقية: كيف يمكن لصورة ملتقطة بهاتف ذكي أن ترشد مريض السكري فورياً لنسب الكربوهيدرات وتقديم خيارات غذائية بديلة وآمنة؟",
        },
      },
    ],
  },
  contact: {
    eyebrow: { en: "06 — Start a Conversation", ar: "٠٦ — تواصل معي" },
    title1: { en: "Does your business", ar: "هل لا زال عملك" },
    title2: { en: "still run on messy", ar: "يُدار عبر فوضى" },
    title3: { en: "WhatsApp & Excel?", ar: "الواتساب والجداول؟" },
    sub: {
      en: "Tell me how your daily operations run today. Together, we can design a clean web app, dashboard, or automated pipeline that saves hours of manual work every week.",
      ar: "شاركني كيف تُدار عملياتك اليومية حالياً، ولنحوّلها معاً إلى نظام ويب منظم، أو لوحة تحكم، أو مسار أتمتة يوفر عليك وعلى فريقك ساعات من العمل اليدوي كل أسبوع.",
    },
    whatsapp: { en: "Direct message on WhatsApp", ar: "تواصل مباشرة عبر واتساب" },
    rights: { en: "Engineered with precision in Sudan.", ar: "صُنع بعناية وإتقان في السودان." },
    langs: { en: "Arabic — Native · English — Professional Working Proficiency", ar: "اللغة العربية — اللغة الأم · اللغة الإنجليزية — كفاءة مهنية" },
  },
};
