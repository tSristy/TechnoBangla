/* =============================================================================
 *  SITE CONTENT — company details, contact, WhatsApp, home & about page text
 * -----------------------------------------------------------------------------
 *  ✏️  This is a "mock data" file: edit the values below and the website updates.
 *      No backend and no code changes needed.
 *
 *  Bilingual text:   { en: 'English text', bn: 'বাংলা লেখা' }
 *                    A plain string ('Hello') is shown the same in both languages.
 *                    If `bn` is missing, the English text is shown.
 *
 *  Images:           put files in /public/images/ and reference them as
 *                    '/images/your-file.jpg'
 * ========================================================================== */

export const COMPANY = {
  name: 'TechnoBangla',
  logo: '/logo.png', // replace /public/logo.png (square PNG/SVG works best)

  phone: '01796299885', // shown on the site
  phoneInternational: '+8801796299885', // used for "tap to call"
  email: 'info@technobangla.com.bd', // ⚠️ placeholder — replace
  address: {
    en: 'House 42, Road 11, Banani, Dhaka 1213, Bangladesh', // ⚠️ placeholder — replace
    bn: 'বাড়ি ৪২, রোড ১১, বনানী, ঢাকা ১২১৩, বাংলাদেশ',
  },
  city: { en: 'Dhaka, Bangladesh', bn: 'ঢাকা, বাংলাদেশ' },
  hours: { en: 'Sat – Thu · 9:00 AM – 7:00 PM', bn: 'শনি – বৃহস্পতি · সকাল ৯টা – সন্ধ্যা ৭টা' },

  // Leave a link empty ('') to hide that icon in the footer
  social: {
    facebook: '',
    linkedin: '',
    youtube: '',
    github: 'https://github.com/technobanglait',
  },
};

/* ---------------------------------------------------------------------------
 *  WHATSAPP — floating button + where forms are sent
 * ------------------------------------------------------------------------- */
export const WHATSAPP = {
  enabled: true,
  number: '8801796299885', // country code + number, digits only (no +, no spaces)
  defaultMessage: {
    en: 'Hello TechnoBangla, I would like to know more about your software solutions.',
    bn: 'হ্যালো টেকনোবাংলা, আমি আপনাদের সফটওয়্যার সলিউশন সম্পর্কে জানতে চাই।',
  },
};

/* ---------------------------------------------------------------------------
 *  FORMS — there is no backend, so forms open WhatsApp (or email) with the
 *  visitor's details already typed in. They just press "send".
 *    'whatsapp' → opens WhatsApp chat with the message
 *    'email'    → opens the visitor's email app addressed to COMPANY.email
 * ------------------------------------------------------------------------- */
export const FORMS = {
  sendVia: 'whatsapp',
};

/* ---------------------------------------------------------------------------
 *  SEO — used for Google results and link previews (Facebook, WhatsApp…)
 * ------------------------------------------------------------------------- */
export const SEO = {
  siteUrl: 'https://technobangla.com.bd', // ⚠️ replace with your real domain
  defaultTitle: 'TechnoBangla — Software & IT Solutions in Bangladesh',
  defaultDescription:
    'TechnoBangla builds ERP, VAT software, dealer mobile apps and business websites for companies in Bangladesh. Call 01796299885.',
  shareImage: '/images/hero_technobangla_team_1795811112837.jpeg', // 1200×630 is ideal
};

/* ---------------------------------------------------------------------------
 *  HOME PAGE
 * ------------------------------------------------------------------------- */
export const HOME = {
  hero: {
    // The headline is split so the animation and the blue highlight box work.
    lineOne: { en: 'We design IT solutions', bn: 'আমরা তৈরি করি এমন আইটি সলিউশন' },
    lineTwo: { en: 'that drive', bn: 'যা এগিয়ে নেয়' },
    highlight: { en: 'business.', bn: 'ব্যবসাকে।' },
    intro: {
      en: 'At TechnoBangla, we build ERP, VAT software, mobile apps and business websites for companies that need systems that actually perform.',
      bn: 'টেকনোবাংলা তৈরি করে ইআরপি, ভ্যাট সফটওয়্যার, মোবাইল অ্যাপ এবং বিজনেস ওয়েবসাইট — এমন প্রতিষ্ঠানের জন্য যাদের দরকার সত্যিকারের কার্যকর সিস্টেম।',
    },
    image: '/images/hero_technobangla_team_1795811112837.jpeg',
    imageAlt: {
      en: 'TechnoBangla software team collaborating',
      bn: 'টেকনোবাংলার সফটওয়্যার টিম একসাথে কাজ করছে',
    },
  },

  vision: {
    heading: {
      en: 'Whether it’s an ERP platform, a dealer app or an online store — we create systems that work.',
      bn: 'ইআরপি প্ল্যাটফর্ম, ডিলার অ্যাপ কিংবা অনলাইন স্টোর — আমরা এমন সিস্টেম তৈরি করি যা কাজ করে।',
    },
    text: {
      en: 'Good engineering isn’t just about writing code. It’s about removing operational bottlenecks and delivering numbers you can trust.',
      bn: 'ভালো ইঞ্জিনিয়ারিং মানে শুধু কোড লেখা নয়। এর মানে কাজের জট দূর করা এবং এমন হিসাব দেওয়া যার উপর ভরসা করা যায়।',
    },
  },

  // Big numbers on the home page. Numbers animate (count up) automatically.
  // ⚠️ Replace with your real figures.
  stats: [
    { value: '12', label: { en: 'ERP modules in one platform', bn: 'একটি প্ল্যাটফর্মে ১২টি ইআরপি মডিউল' } },
    { value: '6+', label: { en: 'Products & websites delivered', bn: 'ডেলিভারি করা প্রোডাক্ট ও ওয়েবসাইট' } },
    { value: '1', label: { en: 'Login for every department', bn: 'প্রতিটি বিভাগের জন্য একটি লগইন' } },
  ],

  // Client strip under the stats. `logo` is optional — without it the name is
  // shown as text. Example with a logo: { name: 'Charu Ceramic', logo: '/images/clients/charu.png' }
  // Set to [] to hide the strip.
  clients: [
    { name: 'Charu Ceramic', logo: '' },
    { name: 'AAC Blocks & Panels', logo: '' },
    { name: 'Aayash E-Mart', logo: '' },
    { name: 'Dx Partner', logo: '' },
    { name: 'Amzad Ali Memorial Foundation', logo: '' },
  ],

  // Which solutions appear on the home page is controlled in solutions.js
  // with `showOnHome: true`.

  process: [
    {
      title: { en: 'Discover', bn: 'জানা-বোঝা' },
      detail: {
        en: 'We map your workflows, data and pain points with your team.',
        bn: 'আপনার টিমের সাথে বসে কাজের ধারা, ডেটা ও সমস্যাগুলো বুঝে নিই।',
      },
    },
    {
      title: { en: 'Design', bn: 'ডিজাইন' },
      detail: {
        en: 'Clickable blueprint, database design and a fixed-scope proposal.',
        bn: 'ক্লিকযোগ্য প্রোটোটাইপ, ডেটাবেস ডিজাইন ও নির্দিষ্ট স্কোপের প্রস্তাব।',
      },
    },
    {
      title: { en: 'Build', bn: 'তৈরি' },
      detail: {
        en: 'Two-week sprints with live staging demos you can test.',
        bn: 'দুই সপ্তাহের স্প্রিন্টে কাজ, প্রতিবার লাইভ ডেমো দেখে নিজে টেস্ট করতে পারবেন।',
      },
    },
    {
      title: { en: 'Launch & Support', bn: 'লঞ্চ ও সাপোর্ট' },
      detail: {
        en: 'Data migration, training, go-live and monthly support.',
        bn: 'ডেটা মাইগ্রেশন, ট্রেনিং, লাইভে যাওয়া এবং মাসিক সাপোর্ট।',
      },
    },
  ],

  techStack: [
    'Java 21', 'Spring Boot', 'React', 'Next.js', 'React Native', 'Expo', 'Node.js',
    'Express', 'PostgreSQL', 'MySQL', 'Redis', 'Tailwind CSS', 'Material UI', 'Docker',
  ],
};

/* ---------------------------------------------------------------------------
 *  ERP MODULES — the dark "One platform. Every department." section
 *  `icon` must be one of: finance, inventory, sales, procurement, production,
 *  hr, crm, pos, assets, workflow, reports, mobile
 * ------------------------------------------------------------------------- */
export const ERP_MODULES = [
  { icon: 'finance', name: { en: 'Finance & Accounts', bn: 'ফাইন্যান্স ও অ্যাকাউন্টস' }, detail: { en: 'Ledger, banks, cost centers, loans', bn: 'লেজার, ব্যাংক, কস্ট সেন্টার, লোন' } },
  { icon: 'inventory', name: { en: 'Inventory & Warehouse', bn: 'ইনভেন্টরি ও ওয়্যারহাউস' }, detail: { en: 'Batches, serials, transfers, costing', bn: 'ব্যাচ, সিরিয়াল, ট্রান্সফার, কস্টিং' } },
  { icon: 'sales', name: { en: 'Sales & Distribution', bn: 'সেলস ও ডিস্ট্রিবিউশন' }, detail: { en: 'Quotes, orders, delivery, invoices', bn: 'কোটেশন, অর্ডার, ডেলিভারি, ইনভয়েস' } },
  { icon: 'procurement', name: { en: 'Procurement', bn: 'ক্রয় ব্যবস্থাপনা' }, detail: { en: 'Suppliers, purchases, receiving', bn: 'সাপ্লায়ার, ক্রয়, মাল গ্রহণ' } },
  { icon: 'production', name: { en: 'Production', bn: 'প্রোডাকশন' }, detail: { en: 'BOM, routing, work orders, QC', bn: 'বিওএম, রাউটিং, ওয়ার্ক অর্ডার, কিউসি' } },
  { icon: 'hr', name: { en: 'HR & Payroll', bn: 'এইচআর ও পেরোল' }, detail: { en: 'Attendance, leave, payroll, PF', bn: 'হাজিরা, ছুটি, বেতন, পিএফ' } },
  { icon: 'crm', name: { en: 'CRM & Service', bn: 'সিআরএম ও সার্ভিস' }, detail: { en: 'Leads, loyalty, after-sales desk', bn: 'লিড, লয়্যালটি, বিক্রয়-পরবর্তী সেবা' } },
  { icon: 'pos', name: { en: 'Retail & Restaurant POS', bn: 'রিটেইল ও রেস্টুরেন্ট পিওএস' }, detail: { en: 'Barcode checkout, tables, KOT', bn: 'বারকোড চেকআউট, টেবিল, কেওটি' } },
  { icon: 'assets', name: { en: 'Fixed Assets', bn: 'স্থায়ী সম্পদ' }, detail: { en: 'Register, transfer, depreciation', bn: 'রেজিস্টার, ট্রান্সফার, অবচয়' } },
  { icon: 'workflow', name: { en: 'Approval Workflows', bn: 'অনুমোদন ওয়ার্কফ্লো' }, detail: { en: 'Multi-step rules & task inbox', bn: 'বহু-ধাপের নিয়ম ও টাস্ক ইনবক্স' } },
  { icon: 'reports', name: { en: 'Reports & Analytics', bn: 'রিপোর্ট ও অ্যানালিটিক্স' }, detail: { en: 'Report engine, Excel & PDF export', bn: 'রিপোর্ট ইঞ্জিন, এক্সেল ও পিডিএফ এক্সপোর্ট' } },
  { icon: 'mobile', name: { en: 'Dealer Mobile App', bn: 'ডিলার মোবাইল অ্যাপ' }, detail: { en: 'Orders, stock & ledger on the go', bn: 'চলতি পথে অর্ডার, স্টক ও লেজার' } },
];

/* ---------------------------------------------------------------------------
 *  ABOUT PAGE
 * ------------------------------------------------------------------------- */
export const ABOUT = {
  intro: {
    en: 'Based in Dhaka, TechnoBangla designs, builds and supports business software — ERP, VAT software, mobile apps and websites — for manufacturers, distributors, retailers and organizations across Bangladesh.',
    bn: 'ঢাকাভিত্তিক টেকনোবাংলা সারা বাংলাদেশের উৎপাদক, ডিস্ট্রিবিউটর, খুচরা বিক্রেতা ও প্রতিষ্ঠানের জন্য ব্যবসায়িক সফটওয়্যার — ইআরপি, ভ্যাট সফটওয়্যার, মোবাইল অ্যাপ ও ওয়েবসাইট — ডিজাইন, তৈরি ও সাপোর্ট করে।',
  },
  image: '/images/hero_technobangla_team_1795811112837.jpeg', // ⚠️ replace with a real team photo
  process: [
    {
      step: { en: '01. Discovery', bn: '০১. জানা-বোঝা' },
      detail: {
        en: 'We study your current process, spreadsheets and pain points, then agree an exact scope with fixed deliverables before writing code.',
        bn: 'আপনার বর্তমান কাজের ধারা, স্প্রেডশিট ও সমস্যা বুঝে কোড লেখার আগেই নির্দিষ্ট ডেলিভারেবলসহ স্কোপ ঠিক করি।',
      },
    },
    {
      step: { en: '02. Sprint Development', bn: '০২. স্প্রিন্ট ডেভেলপমেন্ট' },
      detail: {
        en: 'Our engineers build in two-week sprints with live demos, so you see progress and give feedback early.',
        bn: 'দুই সপ্তাহের স্প্রিন্টে কাজ করি ও লাইভ ডেমো দেখাই, যাতে আপনি অগ্রগতি দেখে শুরুতেই মতামত দিতে পারেন।',
      },
    },
    {
      step: { en: '03. Testing & Training', bn: '০৩. টেস্টিং ও ট্রেনিং' },
      detail: {
        en: 'Every release is tested with real data, and your staff are trained module by module before go-live.',
        bn: 'প্রতিটি রিলিজ আসল ডেটা দিয়ে টেস্ট করা হয় এবং লাইভে যাওয়ার আগে আপনার স্টাফদের মডিউল ধরে ট্রেনিং দেওয়া হয়।',
      },
    },
    {
      step: { en: '04. Monthly Support', bn: '০৪. মাসিক সাপোর্ট' },
      detail: {
        en: 'After launch we stay with you: bug fixes, updates, backups and a direct line to the engineers who built your system.',
        bn: 'লঞ্চের পরও আমরা পাশে থাকি: বাগ ফিক্স, আপডেট, ব্যাকআপ এবং যারা সিস্টেম বানিয়েছেন সেই ইঞ্জিনিয়ারদের সাথে সরাসরি যোগাযোগ।',
      },
    },
  ],
  standards: [
    {
      en: 'Your data stays yours — export reports to Excel or PDF anytime',
      bn: 'আপনার ডেটা আপনারই — যেকোনো সময় রিপোর্ট এক্সেল বা পিডিএফে এক্সপোর্ট করুন',
    },
    {
      en: 'Built for Bangladesh: BDT, VAT/tax rules, bKash/Nagad and local couriers',
      bn: 'বাংলাদেশের জন্য তৈরি: টাকা, ভ্যাট/ট্যাক্স নিয়ম, বিকাশ/নগদ ও লোকাল কুরিয়ার',
    },
    {
      en: 'Transparent pricing: one-time setup plus a clear monthly support fee',
      bn: 'স্বচ্ছ মূল্য: এককালীন সেটআপ এবং স্পষ্ট মাসিক সাপোর্ট ফি',
    },
    {
      en: 'Direct access to the engineers who build your system — no call centers',
      bn: 'যারা সিস্টেম বানান সেই ইঞ্জিনিয়ারদের সাথে সরাসরি যোগাযোগ — কোনো কল সেন্টার নয়',
    },
  ],
};
