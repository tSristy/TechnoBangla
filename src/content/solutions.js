/* =============================================================================
 *  SOLUTIONS & PRICING
 * -----------------------------------------------------------------------------
 *  ✏️  Edit prices, text and which solutions show on the home page here.
 *      Bilingual text: { en: '...', bn: '...' } (see site.js for details)
 * ========================================================================== */

/* ---------------------------------------------------------------------------
 *  PRICING SETTINGS
 *  Every solution has a one-time SETUP price and an optional MONTHLY support
 *  price. Both are entered for the smallest size (Startup) and multiplied by
 *  the size `factor` below.
 * ------------------------------------------------------------------------- */
export const PRICING = {
  showPrices: true, // false → every price shows "Contact for pricing"
  defaultCurrency: 'BDT', // 'BDT' or 'USD'
  defaultSize: 'Growth', // 'Startup' | 'Growth' | 'Enterprise'
  monthlyScalesWithSize: true, // false → monthly fee is the same for every size
  roundTo: { BDT: 1000, USD: 10 }, // prices are rounded to these steps

  sizes: {
    Startup: {
      factor: 1,
      name: { en: 'Startup', bn: 'স্টার্টআপ' },
      label: { en: 'Startup (up to 25 users)', bn: 'স্টার্টআপ (২৫ জন পর্যন্ত ইউজার)' },
      description: {
        en: 'Core modules, single branch, fast launch.',
        bn: 'মূল মডিউল, একটি শাখা, দ্রুত চালু।',
      },
    },
    Growth: {
      factor: 1.75,
      name: { en: 'Growth', bn: 'গ্রোথ' },
      label: { en: 'Growth (25–150 users)', bn: 'গ্রোথ (২৫–১৫০ জন ইউজার)' },
      description: {
        en: 'Multiple branches, more modules, priority support.',
        bn: 'একাধিক শাখা, বেশি মডিউল, অগ্রাধিকার সাপোর্ট।',
      },
    },
    Enterprise: {
      factor: 2.9,
      name: { en: 'Enterprise', bn: 'এন্টারপ্রাইজ' },
      label: { en: 'Enterprise (150+ users)', bn: 'এন্টারপ্রাইজ (১৫০+ ইউজার)' },
      description: {
        en: 'Multi-company, custom workflows, dedicated engineer.',
        bn: 'মাল্টি-কোম্পানি, কাস্টম ওয়ার্কফ্লো, ডেডিকেটেড ইঞ্জিনিয়ার।',
      },
    },
  },

  // Comparison table on the Solutions page (one value per size, in order)
  comparison: [
    {
      label: { en: 'Users & branches', bn: 'ইউজার ও শাখা' },
      values: [
        { en: 'Up to 25 users · 1 branch', bn: '২৫ জন পর্যন্ত · ১টি শাখা' },
        { en: '25–150 users · up to 5 branches', bn: '২৫–১৫০ জন · ৫টি পর্যন্ত শাখা' },
        { en: '150+ users · multi-company', bn: '১৫০+ জন · মাল্টি-কোম্পানি' },
      ],
    },
    {
      label: { en: 'Support response', bn: 'সাপোর্ট রেসপন্স' },
      values: [
        { en: 'Next business day', bn: 'পরবর্তী কর্মদিবস' },
        { en: 'Within 4 hours', bn: '৪ ঘণ্টার মধ্যে' },
        { en: 'Within 1 hour · hotline', bn: '১ ঘণ্টার মধ্যে · হটলাইন' },
      ],
      highlightLast: true,
    },
    {
      label: { en: 'Training', bn: 'ট্রেনিং' },
      values: [
        { en: 'Online sessions', bn: 'অনলাইন সেশন' },
        { en: 'On-site, per department', bn: 'অন-সাইট, বিভাগভিত্তিক' },
        { en: 'On-site + train-the-trainer', bn: 'অন-সাইট + ট্রেইনার তৈরি' },
      ],
    },
    {
      label: { en: 'Monthly support includes', bn: 'মাসিক সাপোর্টে যা থাকে' },
      values: [
        { en: 'Bug fixes, backups, updates', bn: 'বাগ ফিক্স, ব্যাকআপ, আপডেট' },
        { en: '+ small changes & reports', bn: '+ ছোট পরিবর্তন ও রিপোর্ট' },
        { en: '+ dedicated engineer hours', bn: '+ ডেডিকেটেড ইঞ্জিনিয়ার আওয়ার' },
      ],
    },
  ],
};

/* ---------------------------------------------------------------------------
 *  CATEGORIES — filter tabs on the Solutions page.
 *  A tab only appears if at least one solution uses that category.
 * ------------------------------------------------------------------------- */
export const CATEGORIES = {
  business: { en: 'Business Software', bn: 'ব্যবসায়িক সফটওয়্যার' },
  apps: { en: 'Web & Mobile Apps', bn: 'ওয়েব ও মোবাইল অ্যাপ' },
};

/* ---------------------------------------------------------------------------
 *  SOLUTIONS
 *  Fields:
 *    slug          → web address: /solutions/<slug>  (letters, numbers, dashes)
 *    showOnHome    → true = card appears on the home page
 *    category      → one of the CATEGORIES keys above
 *    pricing.setup → one-time price { BDT, USD } (for Startup size). null = no setup fee
 *    pricing.monthly → monthly support { BDT, USD }. null = no monthly fee
 *    pricing.onRequest → true = hide price, show "Contact for pricing"
 *    demo.enabled  → shows a "Book a demo" button on the detail page
 *    demo.screenshots → ['/images/erp/dashboard.png', ...] gallery on the detail page
 *    video         → promo video shown on the detail page, e.g. '/videos/dx-partner-app.mp4'
 *  Order in this list = order on the website.
 * ------------------------------------------------------------------------- */
export const SOLUTIONS = [
  {
    slug: 'enterprise-erp',
    showOnHome: true,
    category: 'business',
    title: { en: 'Enterprise ERP Suite', bn: 'এন্টারপ্রাইজ ইআরপি স্যুট' },
    deliveryWindow: { en: '8–14 weeks delivery', bn: '৮–১৪ সপ্তাহে ডেলিভারি' },
    guarantee: { en: 'Multi-company ready', bn: 'মাল্টি-কোম্পানি উপযোগী' },
    summary: {
      en: 'One modular, multi-company ERP for finance, inventory, sales, procurement, production, HR and assets — with approval workflows, audit trails and a built-in report engine.',
      bn: 'ফাইন্যান্স, ইনভেন্টরি, সেলস, ক্রয়, প্রোডাকশন, এইচআর ও সম্পদ ব্যবস্থাপনার জন্য একটি মডুলার, মাল্টি-কোম্পানি ইআরপি — অনুমোদন ওয়ার্কফ্লো, অডিট ট্রেইল ও বিল্ট-ইন রিপোর্ট ইঞ্জিনসহ।',
    },
    pricing: {
      setup: { BDT: 450000, USD: 3800 },
      monthly: { BDT: 15000, USD: 130 },
    },
    deliverables: [
      { en: 'General ledger, cost/profit centers, bank, loans & fiscal periods', bn: 'জেনারেল লেজার, কস্ট/প্রফিট সেন্টার, ব্যাংক, লোন ও অর্থবছর' },
      { en: 'Multi-warehouse inventory with batches, serials & FIFO costing', bn: 'ব্যাচ, সিরিয়াল ও FIFO কস্টিংসহ মাল্টি-ওয়্যারহাউস ইনভেন্টরি' },
      { en: 'Quotation → order → delivery → invoice sales cycle', bn: 'কোটেশন → অর্ডার → ডেলিভারি → ইনভয়েস সেলস সাইকেল' },
      { en: 'Approval workflows, role permissions & full audit log', bn: 'অনুমোদন ওয়ার্কফ্লো, রোলভিত্তিক পারমিশন ও সম্পূর্ণ অডিট লগ' },
      { en: 'Add-on modules: HR & payroll, POS, production, CRM & after-sales', bn: 'অতিরিক্ত মডিউল: এইচআর ও পেরোল, পিওএস, প্রোডাকশন, সিআরএম ও বিক্রয়-পরবর্তী সেবা' },
    ],
    stack: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Redis', 'React'],
    overview: {
      en: 'Multi-tenant modules (Finance, Inventory, Sales, CRM, HR, Production, Assets, POS) share one security, workflow and audit core. Every change is versioned, and reports export straight to Excel and PDF.',
      bn: 'মাল্টি-টেন্যান্ট মডিউলগুলো (ফাইন্যান্স, ইনভেন্টরি, সেলস, সিআরএম, এইচআর, প্রোডাকশন, সম্পদ, পিওএস) একই সিকিউরিটি, ওয়ার্কফ্লো ও অডিট কোর ব্যবহার করে। প্রতিটি পরিবর্তনের রেকর্ড থাকে এবং রিপোর্ট সরাসরি এক্সেল ও পিডিএফে এক্সপোর্ট হয়।',
    },
    idealFor: [
      { en: 'Groups running several companies, branches and territories from one system', bn: 'যেসব গ্রুপ এক সিস্টেমে একাধিক কোম্পানি, শাখা ও টেরিটরি চালায়' },
      { en: 'Manufacturers and distributors replacing Excel and legacy accounting', bn: 'এক্সেল ও পুরনো অ্যাকাউন্টিং ছেড়ে আসতে চাওয়া উৎপাদক ও ডিস্ট্রিবিউটর' },
      { en: 'Teams that need VAT/tax handling and multi-level approvals', bn: 'যাদের ভ্যাট/ট্যাক্স হিসাব ও বহু-স্তরের অনুমোদন দরকার' },
    ],
    milestones: [
      { phase: { en: 'Week 1–2', bn: 'সপ্তাহ ১–২' }, detail: { en: 'Process discovery, chart of accounts and module selection', bn: 'প্রসেস বোঝা, চার্ট অব অ্যাকাউন্টস ও মডিউল নির্বাচন' } },
      { phase: { en: 'Week 3–10', bn: 'সপ্তাহ ৩–১০' }, detail: { en: 'Module sprints with staging demos and data mapping', bn: 'মডিউল স্প্রিন্ট, স্টেজিং ডেমো ও ডেটা ম্যাপিং' } },
      { phase: { en: 'Week 11–14', bn: 'সপ্তাহ ১১–১৪' }, detail: { en: 'Opening balances, UAT, staff training and go-live', bn: 'ওপেনিং ব্যালেন্স, ইউএটি, স্টাফ ট্রেনিং ও লাইভ' } },
    ],
    demo: { enabled: true, screenshots: [] }, // ⚠️ add ERP screenshots here
  },

  {
    slug: 'dealer-distributor-mobile-app',
    showOnHome: true,
    category: 'apps',
    title: { en: 'Dealer & Distributor Mobile App', bn: 'ডিলার ও ডিস্ট্রিবিউটর মোবাইল অ্যাপ' },
    deliveryWindow: { en: '4–6 weeks delivery', bn: '৪–৬ সপ্তাহে ডেলিভারি' },
    guarantee: { en: 'iOS & Android release', bn: 'আইওএস ও অ্যান্ড্রয়েড রিলিজ' },
    summary: {
      en: 'A branded iOS/Android app for your dealers: place orders, check stock, see ledger balance and deposits, and track sell-out — connected to your ERP.',
      bn: 'আপনার ডিলারদের জন্য নিজস্ব ব্র্যান্ডের আইওএস/অ্যান্ড্রয়েড অ্যাপ: অর্ডার দেওয়া, স্টক দেখা, লেজার ব্যালেন্স ও জমা দেখা এবং সেল-আউট ট্র্যাক — সবকিছু আপনার ইআরপির সাথে যুক্ত।',
    },
    pricing: {
      setup: { BDT: 225000, USD: 1900 },
      monthly: { BDT: 7000, USD: 60 },
    },
    deliverables: [
      { en: 'Dealer login per company with secure sessions', bn: 'কোম্পানিভিত্তিক ডিলার লগইন ও নিরাপদ সেশন' },
      { en: 'Order placement & status, live stock and sell-out dashboard', bn: 'অর্ডার দেওয়া ও স্ট্যাটাস, লাইভ স্টক ও সেল-আউট ড্যাশবোর্ড' },
      { en: 'Ledger, balance and deposit submission with approval status', bn: 'লেজার, ব্যালেন্স ও জমা জমাদান, অনুমোদন স্ট্যাটাসসহ' },
    ],
    stack: ['React Native', 'Expo', 'NativeWind', 'REST API'],
    video: '/videos/dx-partner-app.mp4',
    overview: {
      en: 'A single React Native codebase ships to both app stores and talks to your ERP through a secure API, so dealers see the same numbers your accounts team does.',
      bn: 'একটি React Native কোডবেস থেকে দুই অ্যাপ স্টোরেই অ্যাপ যায় এবং নিরাপদ API দিয়ে আপনার ইআরপির সাথে যুক্ত থাকে — ফলে ডিলাররা ঠিক সেই হিসাবই দেখেন যা আপনার অ্যাকাউন্টস টিম দেখে।',
    },
    idealFor: [
      { en: 'Manufacturers and importers selling through dealer networks', bn: 'ডিলার নেটওয়ার্কে বিক্রি করা উৎপাদক ও আমদানিকারক' },
      { en: 'Companies taking dealer orders by phone, WhatsApp or paper', bn: 'যারা ফোন, হোয়াটসঅ্যাপ বা কাগজে ডিলার অর্ডার নেন' },
      { en: 'Sales teams that need sell-out data from the field', bn: 'মাঠ থেকে সেল-আউট ডেটা চাওয়া সেলস টিম' },
    ],
    milestones: [
      { phase: { en: 'Week 1', bn: 'সপ্তাহ ১' }, detail: { en: 'Dealer journey, API contract and app branding', bn: 'ডিলার জার্নি, API চুক্তি ও অ্যাপ ব্র্যান্ডিং' } },
      { phase: { en: 'Week 2–4', bn: 'সপ্তাহ ২–৪' }, detail: { en: 'App screens, ERP integration and internal testing', bn: 'অ্যাপ স্ক্রিন, ইআরপি ইন্টিগ্রেশন ও ইন্টারনাল টেস্টিং' } },
      { phase: { en: 'Week 5–6', bn: 'সপ্তাহ ৫–৬' }, detail: { en: 'Pilot with selected dealers and store publishing', bn: 'নির্বাচিত ডিলারদের নিয়ে পাইলট ও স্টোরে প্রকাশ' } },
    ],
    demo: { enabled: true, screenshots: [] },
  },

  {
    slug: 'vat-management',
    showOnHome: false,
    category: 'business',
    title: { en: 'VAT Engine — VAT Management Software', bn: 'ভ্যাট ইঞ্জিন — ভ্যাট ম্যানেজমেন্ট সফটওয়্যার' },
    deliveryWindow: { en: '2–4 weeks delivery', bn: '২–৪ সপ্তাহে ডেলিভারি' },
    guarantee: { en: 'Mushak-ready reports', bn: 'মূসক ফরম প্রস্তুত রিপোর্ট' },
    summary: {
      en: 'Sales, purchases, inventory and Mushak returns in one system. Record every sale and purchase with its VAT once, and generate Mushak forms — including the 9.1 return — by company, branch and month.',
      bn: 'বিক্রি, ক্রয়, ইনভেন্টরি ও মূসক রিটার্ন এক সিস্টেমে। প্রতিটি বিক্রি ও ক্রয় একবার ভ্যাটসহ লিখুন, আর কোম্পানি, শাখা ও মাস অনুযায়ী মূসক ফরম — ৯.১ রিটার্নসহ — তৈরি করুন।',
    },
    // ⚠️ Placeholder prices — confirm
    pricing: {
      setup: { BDT: 80000, USD: 680 },
      monthly: { BDT: 4000, USD: 35 },
    },
    deliverables: [
      { en: 'Sales, sales returns and export sales with VAT and SD worked out line by line', bn: 'লাইনভিত্তিক ভ্যাট ও এসডি হিসাবসহ বিক্রি, বিক্রয় ফেরত ও রপ্তানি বিক্রি' },
      { en: 'Purchases, purchase returns and imports with supplier BIN, challan and LC no.', bn: 'সাপ্লায়ার বিআইএন, চালান ও এলসি নম্বরসহ ক্রয়, ক্রয় ফেরত ও আমদানি' },
      { en: 'Mushak 2.1, 2.3, 4.3, 6.1, 6.2, 6.2.1, 6.3, 6.7, 6.8, 6.10 and 9.1 reports', bn: 'মূসক ২.১, ২.৩, ৪.৩, ৬.১, ৬.২, ৬.২.১, ৬.৩, ৬.৭, ৬.৮, ৬.১০ ও ৯.১ রিপোর্ট' },
      { en: 'Products with VAT & SD rates, BOM, production, transfers and credit notes', bn: 'ভ্যাট ও এসডি হারসহ পণ্য, বিওএম, প্রোডাকশন, ট্রান্সফার ও ক্রেডিট নোট' },
      { en: 'Multiple companies, branches and warehouses with user roles', bn: 'ইউজার রোলসহ একাধিক কোম্পানি, শাখা ও ওয়্যারহাউস' },
    ],
    stack: ['Next.js', 'Multi-company', 'Role-based access'],
    overview: {
      en: 'Every sale and purchase is recorded once and flows into the right Mushak register, so invoices, returns, credit notes and the monthly return always match your ledger. A live dashboard shows collections and recent transactions at a glance.',
      bn: 'প্রতিটি বিক্রি ও ক্রয় একবার লিখলেই সঠিক মূসক রেজিস্টারে চলে যায় — ফলে চালান, ফেরত, ক্রেডিট নোট ও মাসিক রিটার্ন সবসময় আপনার লেজারের সাথে মিলে থাকে। লাইভ ড্যাশবোর্ডে আদায় ও সাম্প্রতিক লেনদেন এক নজরে দেখা যায়।',
    },
    idealFor: [
      { en: 'VAT-registered manufacturers, distributors and traders', bn: 'ভ্যাট-নিবন্ধিত উৎপাদক, ডিস্ট্রিবিউটর ও ব্যবসায়ী' },
      { en: 'Accounts teams preparing Mushak forms by hand in Excel', bn: 'যে অ্যাকাউন্টস টিম এক্সেলে হাতে মূসক ফরম তৈরি করে' },
      { en: 'Companies with several branches filing VAT separately', bn: 'আলাদাভাবে ভ্যাট জমা দেওয়া একাধিক শাখার কোম্পানি' },
    ],
    milestones: [
      { phase: { en: 'Week 1', bn: 'সপ্তাহ ১' }, detail: { en: 'Company, branch, BIN, products and VAT rates setup', bn: 'কোম্পানি, শাখা, বিআইএন, পণ্য ও ভ্যাট হার সেটআপ' } },
      { phase: { en: 'Week 2–3', bn: 'সপ্তাহ ২–৩' }, detail: { en: 'Opening data, customers, suppliers and report checks with your accountant', bn: 'প্রারম্ভিক ডেটা, কাস্টমার, সাপ্লায়ার ও হিসাবরক্ষকের সাথে রিপোর্ট যাচাই' } },
      { phase: { en: 'Week 4', bn: 'সপ্তাহ ৪' }, detail: { en: 'First live month, training and handover', bn: 'প্রথম লাইভ মাস, ট্রেনিং ও হস্তান্তর' } },
    ],
    video: '/videos/vat-engine.mp4',
    demo: {
      enabled: true,
      screenshots: [
        '/images/portfolio/vat-mushak-9-1.jpg',
        '/images/portfolio/vat-sales-ledger.jpg',
        '/images/portfolio/vat-new-sale.jpg',
        '/images/portfolio/vat-purchase-ledger.jpg',
        '/images/portfolio/vat-new-product.jpg',
      ],
    },
  },
  {
    slug: 'corporate-website-cms',
    category: 'apps',
    title: { en: 'Business Website & Admin Panel', bn: 'বিজনেস ওয়েবসাইট ও অ্যাডমিন প্যানেল' },
    deliveryWindow: { en: '3–5 weeks delivery', bn: '৩–৫ সপ্তাহে ডেলিভারি' },
    guarantee: { en: 'You edit everything', bn: 'সবকিছু নিজেই এডিট করবেন' },
    summary: {
      en: 'Fast, SEO-ready company websites with a private admin panel to update products, projects, news, careers, dealers and catalogues — no developer needed.',
      bn: 'দ্রুত ও এসইও-বান্ধব কোম্পানি ওয়েবসাইট, সাথে প্রাইভেট অ্যাডমিন প্যানেল — পণ্য, প্রজেক্ট, খবর, ক্যারিয়ার, ডিলার ও ক্যাটালগ নিজেই আপডেট করুন, ডেভেলপার লাগবে না।',
    },
    pricing: {
      setup: { BDT: 100000, USD: 850 },
      monthly: { BDT: 3000, USD: 25 },
    },
    deliverables: [
      { en: 'Responsive, SEO-optimized pages on Next.js or React', bn: 'Next.js বা React-এ রেসপন্সিভ, এসইও-অপ্টিমাইজড পেজ' },
      { en: 'Admin CMS for products, projects, blog, careers, FAQs & banners', bn: 'পণ্য, প্রজেক্ট, ব্লগ, ক্যারিয়ার, FAQ ও ব্যানারের অ্যাডমিন সিএমএস' },
      { en: 'Optional extras: online shop, PDF catalogues, dealer finder, product calculator', bn: 'ঐচ্ছিক: অনলাইন শপ, পিডিএফ ক্যাটালগ, ডিলার খোঁজা, পণ্য ক্যালকুলেটর' },
    ],
    stack: ['Next.js', 'React', 'MUI', 'Node.js', 'MySQL'],
    video: '/videos/charu-ceramic-website.mp4',
    overview: {
      en: 'A modern front end backed by a lightweight content API with image optimization, so marketing teams publish updates in minutes and pages stay fast on mobile.',
      bn: 'ইমেজ অপ্টিমাইজেশনসহ হালকা কনটেন্ট API-এর উপর আধুনিক ফ্রন্টএন্ড — মার্কেটিং টিম কয়েক মিনিটে আপডেট দিতে পারে এবং মোবাইলেও পেজ দ্রুত চলে।',
    },
    idealFor: [
      { en: 'Manufacturers showcasing products, specs and dealer networks', bn: 'পণ্য, স্পেসিফিকেশন ও ডিলার নেটওয়ার্ক তুলে ধরতে চাওয়া উৎপাদক' },
      { en: 'NGOs and foundations publishing news, programs and events', bn: 'খবর, কার্যক্রম ও ইভেন্ট প্রকাশ করা এনজিও ও ফাউন্ডেশন' },
      { en: 'Companies whose website is slow, outdated or hard to update', bn: 'যাদের ওয়েবসাইট ধীর, পুরনো বা আপডেট করা কঠিন' },
    ],
    milestones: [
      { phase: { en: 'Week 1', bn: 'সপ্তাহ ১' }, detail: { en: 'Sitemap, content plan and visual design', bn: 'সাইটম্যাপ, কনটেন্ট পরিকল্পনা ও ভিজ্যুয়াল ডিজাইন' } },
      { phase: { en: 'Week 2–4', bn: 'সপ্তাহ ২–৪' }, detail: { en: 'Page build, CMS setup and content migration', bn: 'পেজ তৈরি, সিএমএস সেটআপ ও কনটেন্ট স্থানান্তর' } },
      { phase: { en: 'Week 5', bn: 'সপ্তাহ ৫' }, detail: { en: 'SEO checks, speed tuning, launch and training', bn: 'এসইও যাচাই, স্পিড টিউনিং, লঞ্চ ও ট্রেনিং' } },
    ],
    demo: { enabled: false, screenshots: [] },
  },

];
