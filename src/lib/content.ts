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
type T = { en: string; ar: string };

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
  { id: "all", label: { en: "All work", ar: "كل الأعمال" } },
  { id: "travel", label: { en: "Travel & SaaS", ar: "السفر والأنظمة" } },
  { id: "business", label: { en: "Business platforms", ar: "منصات الأعمال" } },
  { id: "personal", label: { en: "Personal products", ar: "مشاريع شخصية" } },
];

export const PROJECTS: Project[] = [
  {
    id: "travpro",
    featured: true,
    category: "travel",
    name: { en: "TravPro", ar: "TravPro" },
    tagline: { en: "A management system for travel agencies", ar: "نظام إدارة متكامل لوكالات السفر" },
    description: {
      en: "My own product at Varixo Technology. Agencies present their services, receive customer requests online and run daily operations from one admin dashboard.",
      ar: "منتجي الخاص في Varixo Technology. تعرض الوكالة خدماتها، وتستقبل طلبات العملاء أونلاين، وتدير عملها اليومي من لوحة تحكم واحدة.",
    },
    features: {
      en: [
        "Request forms for flights, hotels, visas, Umrah, Hajj, residency and work services",
        "Admin dashboard for request tracking and status management",
        "Customer management with VIP classification, offers and testimonials",
        "Marketer commissions with a personal link and dashboard per marketer",
        "Analytics, reports, WhatsApp integration and PWA support",
      ],
      ar: [
        "نماذج طلب للطيران والفنادق والتأشيرات والعمرة والحج والإقامة وخدمات العمل",
        "لوحة تحكم لمتابعة الطلبات وإدارة حالاتها",
        "إدارة العملاء مع تصنيف VIP والعروض وآراء العملاء",
        "نظام عمولات للمسوقين برابط ولوحة خاصة لكل مسوق",
        "تحليلات وتقارير وربط واتساب ودعم PWA",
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
    tagline: { en: "Travel agency site, powered by TravPro", ar: "موقع وكالة سفر يعمل بنظام TravPro" },
    description: {
      en: "An Arabic RTL website for a travel and tourism agency, letting customers request flights, hotels and visas directly online.",
      ar: "موقع عربي لوكالة سفر وسياحة يتيح للعملاء طلب الطيران والفنادق والتأشيرات مباشرة عبر الإنترنت.",
    },
    tech: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
    demo: "https://abzufa.com/",
    image: abzufa.url,
  },
  {
    id: "waddina",
    category: "travel",
    name: { en: "Waddina", ar: "ودّينا" },
    tagline: { en: "Travel agency site, powered by TravPro", ar: "موقع وكالة سفر يعمل بنظام TravPro" },
    description: {
      en: "A travel agency platform focused on planning the trip end to end — flights, hotels, Hajj and Umrah packages.",
      ar: "منصة وكالة سفر تركّز على تنظيم الرحلة من البداية للنهاية: طيران وفنادق وباقات حج وعمرة.",
    },
    tech: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
    demo: "https://waddina.com/",
    image: waddina.url,
  },
  {
    id: "zuyorra",
    category: "travel",
    name: { en: "Zuyorra", ar: "زيورا للسفر والسياحة" },
    tagline: { en: "Travel agency site, powered by TravPro", ar: "موقع وكالة سفر يعمل بنظام TravPro" },
    description: {
      en: "A travel and tourism website where customers explore destinations and send booking requests in a few taps.",
      ar: "موقع سفر وسياحة يستكشف فيه العميل الوجهات ويرسل طلب الحجز بخطوات قليلة.",
    },
    tech: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
    demo: "https://zuyorra.com/",
    image: zuyorra.url,
  },
  {
    id: "tager",
    category: "travel",
    name: { en: "Tager Travel", ar: "تاجر للسفر" },
    tagline: { en: "Travel agency website", ar: "موقع وكالة سفر" },
    description: {
      en: "A travel agency website presenting tickets, hotels and visa services with direct booking requests.",
      ar: "موقع وكالة سفر يعرض التذاكر والفنادق وخدمات التأشيرات مع طلب حجز مباشر.",
    },
    tech: ["HTML5", "CSS3", "JavaScript"],
    demo: "https://tager-agency.com",
    image: tager.url,
  },
  {
    id: "ebtekar",
    featured: true,
    category: "business",
    name: { en: "Ebtikar Platform", ar: "منصة ابتكار" },
    tagline: { en: "Government & business services — Saudi Arabia", ar: "خدمات حكومية وتجارية — السعودية" },
    description: {
      en: "The front-end of a full platform for a Saudi services office, connecting customers with government services (Qiwa, Absher and more) plus marketing, design and development services.",
      ar: "الواجهة الأمامية لمنصة كاملة لمكتب خدمات سعودي تربط العملاء بالخدمات الحكومية مثل قوى وأبشر، إلى جانب خدمات التسويق والتصميم والبرمجة.",
    },
    features: {
      en: ["Registration and online service requests", "Secure payments and multi-service support", "Admin dashboard", "Integrated with back-end APIs"],
      ar: ["تسجيل وطلب خدمات أونلاين", "دفع آمن ودعم خدمات متعددة", "لوحة تحكم للإدارة", "ربط الواجهة مع واجهات الخلفية البرمجية"],
    },
    tech: ["HTML5", "CSS3", "JavaScript", "Vue.js"],
    demo: "https://ebtekar3.com",
  },
  {
    id: "alyamani",
    category: "business",
    name: { en: "Al-Yamani Contracting", ar: "مؤسسة محمد اليماني للمقاولات" },
    tagline: { en: "Contracting company website", ar: "موقع شركة مقاولات" },
    description: {
      en: "A bold Arabic website for a contracting company: services, project gallery, and direct quote requests via WhatsApp.",
      ar: "موقع عربي قوي لشركة مقاولات: الخدمات ومعرض المشاريع وطلب عرض سعر مباشر عبر واتساب.",
    },
    tech: ["HTML5", "Tailwind CSS", "JavaScript"],
    demo: "https://al-yamani-architecture.vercel.app/",
    image: alyamani.url,
  },
  {
    id: "baytalwafi",
    category: "business",
    name: { en: "Bayt Al-Wafi Real Estate", ar: "شركة بيت الوافي العقارية" },
    tagline: { en: "Real estate office — client model", ar: "نموذج مكتب عقاري لعميل" },
    description: {
      en: "A real estate office website built for a client, presenting properties, investment services and inquiry forms.",
      ar: "موقع مكتب عقاري لعميل يعرض العقارات وخدمات الاستثمار ونماذج الاستفسار.",
    },
    tech: ["HTML5", "CSS3", "JavaScript"],
    demo: "https://bayt-alwafi.netlify.app/",
    image: baytalwafi.url,
  },
  {
    id: "bytak",
    category: "business",
    name: { en: "Bytak Real Estate", ar: "بيتك العقارية" },
    tagline: { en: "Real estate platform prototype", ar: "نموذج أولي لمنصة عقارية" },
    description: {
      en: "An Arabic RTL, responsive prototype with property inquiry forms, buy / sell / rent requests, WhatsApp integration and location sections.",
      ar: "نموذج عربي متجاوب مع نماذج استفسار عن العقارات وطلبات البيع والشراء والإيجار وربط واتساب وأقسام المواقع.",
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
    tagline: { en: "A platform for a book I wrote", ar: "منصة لكتاب قمت بتأليفه" },
    description: {
      en: "The home of my book on reflection and love in sending blessings upon the Prophet ﷺ. Read it online, download it, and follow new editions and updates.",
      ar: "منصة كتابي «تدبّر ومحبة في الصلاة والسلام على النبي ﷺ». تقرأه أونلاين أو تحمّله، وتتابع النسخ الجديدة والتحديثات.",
    },
    tech: ["Web", "PDF reader"],
    demo: "https://nurmahabba.vercel.app/",
    image: nurmahabba.url,
  },
  {
    id: "foodscan",
    category: "personal",
    name: { en: "Ghithai — Food Scan", ar: "غذائي — فحص الطعام" },
    tagline: { en: "AI food analysis for diabetics", ar: "تحليل الطعام بالذكاء الاصطناعي لمرضى السكري" },
    description: {
      en: "Send a photo of a meal and get its sugar and carbohydrate analysis, a risk score out of 10, whether it suits diabetics, and healthier alternatives of the same quality.",
      ar: "أرسل صورة الوجبة واحصل على تحليل السكر والكربوهيدرات، ونسبة خطر من 10، وهل تناسب مرضى السكري، مع بدائل صحية بنفس الجودة.",
    },
    tech: ["AI", "Web app"],
    demo: "https://myfoodscan.netlify.app",
    image: foodscan.url,
  },
  {
    id: "digitalwill",
    category: "personal",
    name: { en: "My Digital Will", ar: "وصيتي الرقمية" },
    tagline: { en: "Write and keep your will, digitally", ar: "اكتب وصيتك واحفظها رقمياً" },
    description: {
      en: "A secure, Sharia-compliant platform for writing and preserving wills, so your wishes reach your loved ones.",
      ar: "منصة آمنة وموافقة للشريعة لكتابة الوصايا وحفظها، لتصل رغباتك إلى أحبابك.",
    },
    tech: ["Web app"],
    demo: "https://my-digital-will.netlify.app/",
    image: digitalwill.url,
  },
];

export const STACK: { group: T; items: string[] }[] = [
  { group: { en: "Front-end", ar: "الواجهات" }, items: ["HTML5", "CSS3", "JavaScript ES6+", "Vue.js", "Nuxt.js (learning)", "Tailwind CSS", "Bootstrap", "PWA", "Arabic RTL"] },
  { group: { en: "Back-end & data", ar: "الخلفية والبيانات" }, items: ["PHP", "MySQL", "REST APIs", "JSON", "Async JS"] },
  { group: { en: "Automation & AI", ar: "الأتمتة والذكاء الاصطناعي" }, items: ["n8n", "RAG chatbots", "AI-assisted dev", "Google Stitch", "Chrome Extensions"] },
  { group: { en: "Workflow", ar: "أدوات العمل" }, items: ["Git", "GitHub", "Postman", "Netlify", "Cloudflare"] },
];

export const t = {
  nav: {
    story: { en: "Story", ar: "القصة" },
    journey: { en: "Journey", ar: "الرحلة" },
    work: { en: "Work", ar: "الأعمال" },
    contact: { en: "Contact", ar: "تواصل" },
  },
  hero: {
    hello: { en: "Hi, I'm Mohamed —", ar: "أهلاً، أنا محمد —" },
    line1: { en: "I turn the way", ar: "أحوّل طريقة" },
    line2: { en: "a business works", ar: "عمل أي نشاط تجاري" },
    line3: { en: "into software.", ar: "إلى برمجيات." },
    intro: {
      en: "Front-end developer and founder of Varixo Technology, building Arabic-first web apps, dashboards and n8n automations from a small studio in Sudan — for clients in Sudan and Saudi Arabia.",
      ar: "مطوّر واجهات ومؤسس Varixo Technology. أبني تطبيقات ويب عربية ولوحات تحكم وأتمتة بـ n8n من استوديو صغير في السودان — لعملاء في السودان والسعودية.",
    },
    cta1: { en: "Let's work together", ar: "لنعمل معاً" },
    cta2: { en: "Explore my work", ar: "استكشف أعمالي" },
    motto: { en: "Code · Build · Automate", ar: "برمجة · بناء · أتمتة" },
    location: { en: "Sudan · open to remote", ar: "السودان · متاح عن بُعد" },
  },
  story: {
    eyebrow: { en: "01 — The person", ar: "٠١ — الشخص" },
    title1: { en: "I listen to how", ar: "أستمع لطريقة" },
    title2: { en: "people actually work,", ar: "عمل الناس فعلاً،" },
    title3: { en: "then I build it.", ar: "ثم أبنيها." },
    p1: {
      en: "Before I wrote the code for a travel agency, I worked inside them — managing bookings, customer data and Excel reports for Al-Shahd and Al-Halawi travel agencies. That's where I saw how much time WhatsApp chaos and spreadsheets steal from a small business.",
      ar: "قبل أن أكتب كود أي وكالة سفر، عملت داخلها — أدير الحجوزات وبيانات العملاء وتقارير Excel لوكالتَي الشهد والحلاوي للسفر. هناك رأيت كم يسرق فوضى الواتساب والجداول من وقت أي نشاط صغير.",
    },
    p2: {
      en: "So I studied Software Engineering at Al-Neelain University, freelanced for three years, and founded Varixo Technology to build TravPro — the system I wished those agencies had.",
      ar: "فدرست هندسة البرمجيات في جامعة النيلين، وعملت مستقلاً ثلاث سنوات، وأسست Varixo Technology لأبني TravPro — النظام الذي تمنيت لو كان عند تلك الوكالات.",
    },
    quote: { en: "Requirements in. Working software out.", ar: "متطلبات تدخل. برنامج يعمل يخرج." },
    facts: [
      { k: { en: "3+", ar: "+٣" }, v: { en: "years building for the web", ar: "سنوات في بناء الويب" } },
      { k: { en: "12", ar: "١٢" }, v: { en: "live sites & products below", ar: "موقع ومنتج حي بالأسفل" } },
      { k: { en: "2", ar: "٢" }, v: { en: "countries of clients", ar: "دولتان للعملاء" } },
    ],
  },
  journey: {
    eyebrow: { en: "02 — The journey", ar: "٠٢ — الرحلة" },
    title: { en: "The road that", ar: "الطريق الذي" },
    titleEm: { en: "shaped me.", ar: "صنعني." },
    steps: [
      { date: { en: "Aug — Dec 2022", ar: "أغسطس — ديسمبر ٢٠٢٢" }, role: { en: "Front-End Intern", ar: "متدرب واجهات أمامية" }, org: { en: "Smart Node Co. Ltd", ar: "سمارت نود المحدودة" }, text: { en: "First team, first Git branches — in the Web Solutions and Mobile Applications division.", ar: "أول فريق وأول فروع Git — في قسم حلول الويب وتطبيقات الجوال." } },
      { date: { en: "Jan 2023 — now", ar: "يناير ٢٠٢٣ — الآن" }, role: { en: "Freelance Front-End Developer", ar: "مطوّر واجهات مستقل" }, org: { en: "Mostaqel & direct clients", ar: "مستقل وعملاء مباشرون" }, text: { en: "Travel agencies, a real estate office, a contracting company — plus n8n workflows: a RAG support chatbot, Google Maps lead capture to Sheets, automated order emails.", ar: "وكالات سفر ومكتب عقاري وشركة مقاولات — إضافة إلى أتمتة n8n: شات بوت دعم RAG، وجمع العملاء من خرائط Google إلى Sheets، ورسائل حالة الطلب التلقائية." } },
      { date: { en: "Apr — Dec 2024", ar: "أبريل — ديسمبر ٢٠٢٤" }, role: { en: "Digital Marketing & Data Assistant", ar: "مساعد تسويق رقمي وبيانات" }, org: { en: "Al-Shahd · Al-Halawi · M Agency", ar: "الشهد · الحلاوي · وكالة M" }, text: { en: "Bookings, customer data and reports — and the internal interfaces to manage them.", ar: "الحجوزات وبيانات العملاء والتقارير — وواجهات داخلية لإدارتها." } },
      { date: { en: "Feb 2025 — now", ar: "فبراير ٢٠٢٥ — الآن" }, role: { en: "Founder & Front-End Developer", ar: "مؤسس ومطوّر واجهات" }, org: { en: "Varixo Technology", ar: "Varixo Technology" }, text: { en: "Building SaaS-oriented products, starting with TravPro for travel agencies. Deploying on Netlify and Cloudflare.", ar: "بناء منتجات SaaS، بدءاً بنظام TravPro لوكالات السفر. والنشر على Netlify وCloudflare." }, highlight: true },
      { date: { en: "Aug 2025 — Jan 2026", ar: "أغسطس ٢٠٢٥ — يناير ٢٠٢٦" }, role: { en: "Front-End Developer", ar: "مطوّر واجهات" }, org: { en: "Ebtikar Platform, KSA", ar: "منصة ابتكار، السعودية" }, text: { en: "Responsive Vue.js front-end for a government & business services platform.", ar: "واجهة Vue.js متجاوبة لمنصة خدمات حكومية وتجارية." } },
      { date: { en: "2026", ar: "٢٠٢٦" }, role: { en: "B.Sc. Software Engineering", ar: "بكالوريوس هندسة البرمجيات" }, org: { en: "Al-Neelain University", ar: "جامعة النيلين" }, text: { en: "Graduated. Plus: Full Stack Web & Mobile Development (Afrotech) and an E-commerce course.", ar: "تخرجت. إضافة إلى: تطوير الويب والجوال Full Stack (أفروتك) ودورة التجارة الإلكترونية." } },
    ],
  },
  work: {
    eyebrow: { en: "03 — The proof", ar: "٠٣ — الدليل" },
    title: { en: "Work that's live,", ar: "أعمال حيّة،" },
    titleEm: { en: "not mockups.", ar: "لا نماذج وهمية." },
    sub: { en: "Every screenshot below is a real site, running today. Click one to see what's inside.", ar: "كل صورة هنا لموقع حقيقي يعمل اليوم. اضغط على أي مشروع لترى تفاصيله." },
    view: { en: "View project", ar: "عرض المشروع" },
    demo: { en: "Live demo", ar: "زيارة الموقع" },
    github: { en: "GitHub profile", ar: "حساب GitHub" },
    featured: { en: "Featured", ar: "مميز" },
    features: { en: "What it does", ar: "ماذا يقدم" },
    tech: { en: "Built with", ar: "التقنيات" },
  },
  capabilities: {
    eyebrow: { en: "04 — What I bring", ar: "٠٤ — ما أقدمه" },
    items: [
      { n: "A", title: { en: "Arabic-first interfaces", ar: "واجهات عربية أولاً" }, text: { en: "RTL done properly — responsive, fast, and natural to read.", ar: "اتجاه RTL كما يجب — متجاوب وسريع وطبيعي في القراءة." } },
      { n: "B", title: { en: "Dashboards & business systems", ar: "لوحات تحكم وأنظمة أعمال" }, text: { en: "Requests, statuses, customers, commissions — operations made visible.", ar: "طلبات وحالات وعملاء وعمولات — عمليات واضحة أمامك." } },
      { n: "C", title: { en: "n8n automation", ar: "أتمتة n8n" }, text: { en: "RAG chatbots, lead capture, automatic emails — the repetitive work, gone.", ar: "شات بوت RAG وجمع عملاء ورسائل تلقائية — وداعاً للعمل المتكرر." } },
      { n: "D", title: { en: "Tools that collect data", ar: "أدوات لجمع البيانات" }, text: { en: "Like my Chrome extension that pulls Google Maps leads into a tracking dashboard.", ar: "مثل إضافة Chrome التي صممتها لجمع العملاء من خرائط Google إلى لوحة متابعة." } },
    ],
  },
  beyond: {
    eyebrow: { en: "05 — Beyond code", ar: "٠٥ — خارج الكود" },
    title: { en: "Some things I build", ar: "بعض ما أبنيه" },
    titleEm: { en: "aren't for clients.", ar: "ليس لعملاء." },
    items: [
      { title: { en: "An author", ar: "مؤلف" }, text: { en: "I wrote a book on reflection and love in sending blessings upon the Prophet ﷺ — and built its reading platform.", ar: "كتبت كتاباً عن التدبّر والمحبة في الصلاة والسلام على النبي ﷺ — وبنيت منصة قراءته." } },
      { title: { en: "A civic idea", ar: "فكرة مجتمعية" }, text: { en: "Sudafex: a concept to document damaged power and water infrastructure in Gezira State through WhatsApp reports. Not built yet — but it's waiting.", ar: "Sudafex: فكرة لتوثيق أضرار الكهرباء والمياه في ولاية الجزيرة عبر بلاغات واتساب. لم تُنفذ بعد — لكنها تنتظر." } },
      { title: { en: "Health that helps", ar: "صحة تساعد" }, text: { en: "Food Scan started from a simple question: can a photo tell a diabetic what's safe to eat?", ar: "بدأ «غذائي» من سؤال بسيط: هل يمكن لصورة أن تخبر مريض السكري بما هو آمن له؟" } },
    ],
  },
  contact: {
    eyebrow: { en: "06 — Let's talk", ar: "٠٦ — لنتحدث" },
    title1: { en: "Got a business", ar: "عندك نشاط" },
    title2: { en: "that runs on", ar: "يُدار عبر" },
    title3: { en: "WhatsApp & Excel?", ar: "واتساب وExcel؟" },
    sub: { en: "Tell me how it works today. I'll show you what it could look like.", ar: "أخبرني كيف يعمل اليوم، وسأريك كيف يمكن أن يكون." },
    whatsapp: { en: "Message on WhatsApp", ar: "راسلني على واتساب" },
    rights: { en: "Built with care in Sudan.", ar: "صُنع بعناية في السودان." },
    langs: { en: "Arabic — native · English — intermediate", ar: "العربية — اللغة الأم · الإنجليزية — متوسط" },
  },
};
