/* =============================================================================
 *  PORTFOLIO — real projects shown on /portfolio
 * -----------------------------------------------------------------------------
 *  ✏️  Add, remove or reorder projects here.
 *
 *  Fields:
 *    slug        → web address: /portfolio/<slug>
 *    client      → client / product name
 *    type        → 'web' | 'mobile' | 'software'   (used for the filter tabs)
 *    industry    → short text, e.g. { en: 'Manufacturing', bn: 'উৎপাদন' }
 *    year        → e.g. '2026' (optional)
 *    liveUrl     → link to the live site / app store ('' to hide the button)
 *    cover       → main image shown on the card, e.g. '/images/portfolio/charu-cover.jpg'
 *                  ('' shows a styled placeholder until you add a screenshot)
 *    screenshots → more images for the detail page gallery
 *    video       → promo video, e.g. '/videos/charu-ceramic-website.mp4' (put the
 *                  .mp4 in /public/videos/). Plays on the project page; '' = none
 *    solution    → slug of the related solution (links "See the solution")
 *    featured    → true = bigger card at the top of the page
 *    hidden      → true = keep the entry here but don't show it on the site yet
 * ========================================================================== */

export const PORTFOLIO_TYPES = {
  software: { en: 'Business Software', bn: 'ব্যবসায়িক সফটওয়্যার' },
  mobile: { en: 'Mobile Apps', bn: 'মোবাইল অ্যাপ' },
  web: { en: 'Websites & E-commerce', bn: 'ওয়েবসাইট ও ই-কমার্স' },
};

const ALL_PROJECTS = [
  {
    slug: 'technobangla-erp',
    client: 'TechnoBangla ERP',
    type: 'software',
    hidden: true, // ⚠️ remove this line when ERP screenshots are added
    featured: true,
    industry: { en: 'Manufacturing & Distribution', bn: 'উৎপাদন ও ডিস্ট্রিবিউশন' },
    year: '2026',
    title: {
      en: 'A modular ERP that runs an entire company — from ledger to factory floor',
      bn: 'একটি মডুলার ইআরপি যা পুরো কোম্পানি চালায় — লেজার থেকে কারখানা পর্যন্ত',
    },
    summary: {
      en: 'Our in-house ERP platform: finance, inventory, sales, procurement, production, HR & payroll, CRM, POS and fixed assets in one multi-company system.',
      bn: 'আমাদের নিজস্ব ইআরপি প্ল্যাটফর্ম: ফাইন্যান্স, ইনভেন্টরি, সেলস, ক্রয়, প্রোডাকশন, এইচআর ও পেরোল, সিআরএম, পিওএস ও স্থায়ী সম্পদ — এক মাল্টি-কোম্পানি সিস্টেমে।',
    },
    highlights: [
      { en: '12+ modules sharing one database and audit trail', bn: 'এক ডেটাবেস ও অডিট ট্রেইলে ১২+ মডিউল' },
      { en: 'Biometric attendance and automated payroll', bn: 'বায়োমেট্রিক হাজিরা ও স্বয়ংক্রিয় পেরোল' },
      { en: 'Configurable approval workflows and report engine', bn: 'কনফিগারযোগ্য অনুমোদন ওয়ার্কফ্লো ও রিপোর্ট ইঞ্জিন' },
      { en: 'Restaurant & retail POS connected to stock', bn: 'স্টকের সাথে যুক্ত রেস্টুরেন্ট ও রিটেইল পিওএস' },
    ],
    stack: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Redis', 'React'],
    liveUrl: '',
    cover: '',
    screenshots: [],
    solution: 'enterprise-erp',
  },
  {
    slug: 'dx-partner-app',
    client: 'Dx Partner App',
    type: 'mobile',
    featured: true,
    industry: { en: 'Distribution', bn: 'ডিস্ট্রিবিউশন' },
    year: '2026',
    title: {
      en: 'Run your distribution business from one app',
      bn: 'এক অ্যাপেই চালান আপনার ডিস্ট্রিবিউশন ব্যবসা',
    },
    summary: {
      en: 'A partner app for distributors and dealers: place orders in a few taps, report deposits, see the ledger balance, track incentives and follow every sales order. Now available for Android.',
      bn: 'ডিস্ট্রিবিউটর ও ডিলারদের জন্য পার্টনার অ্যাপ: কয়েক ট্যাপে অর্ডার, জমার তথ্য পাঠানো, লেজার ব্যালেন্স দেখা, ইনসেনটিভ ট্র্যাক এবং প্রতিটি সেলস অর্ডার অনুসরণ। এখন অ্যান্ড্রয়েডে পাওয়া যাচ্ছে।',
    },
    highlights: [
      { en: 'Order in a few taps: pick a product, set quantity, done', bn: 'কয়েক ট্যাপে অর্ডার: পণ্য বাছাই, পরিমাণ ঠিক, ব্যস' },
      { en: 'Report deposits with the bank slip for approval', bn: 'ব্যাংক স্লিপসহ জমার তথ্য পাঠিয়ে অনুমোদন নিন' },
      { en: 'Live ledger: every debit and credit in one statement', bn: 'লাইভ লেজার: প্রতিটি ডেবিট ও ক্রেডিট এক স্টেটমেন্টে' },
      { en: 'Incentives earned and the next target, side by side', bn: 'অর্জিত ইনসেনটিভ ও পরবর্তী লক্ষ্য পাশাপাশি' },
      { en: 'Track sales orders: pending, approved, invoiced, delivered', bn: 'সেলস অর্ডার ট্র্যাক: পেন্ডিং, অনুমোদিত, ইনভয়েসড, ডেলিভারড' },
    ],
    stack: ['React Native', 'Android'],
    liveUrl: '',
    cover: '/images/portfolio/dx-partner-cover.jpg',
    video: '/videos/dx-partner-app.mp4',
    // Client data (names, balances, bank accounts) is blurred in these screenshots
    screenshots: [
      '/images/portfolio/dx-dashboard.jpg',
      '/images/portfolio/dx-stock.jpg',
      '/images/portfolio/dx-ledger.jpg',
      '/images/portfolio/dx-new-deposit.jpg',
    ],
    solution: 'dealer-distributor-mobile-app',
  },
  {
    slug: 'vat-engine',
    client: 'VAT Engine',
    type: 'software',
    featured: true,
    industry: { en: 'Bangladesh VAT compliance', bn: 'বাংলাদেশ ভ্যাট কমপ্লায়েন্স' },
    year: '2026',
    title: {
      en: 'Sales, purchases, inventory and Mushak returns in one system',
      bn: 'বিক্রি, ক্রয়, ইনভেন্টরি ও মূসক রিটার্ন এক সিস্টেমে',
    },
    summary: {
      en: 'Our VAT software for Bangladeshi businesses. Invoices are created in seconds with VAT worked out line by line, purchases are recorded with supplier, challan and input VAT, and Mushak reports — including the 9.1 return — are generated by branch and month.',
      bn: 'বাংলাদেশি ব্যবসার জন্য আমাদের ভ্যাট সফটওয়্যার। লাইনভিত্তিক ভ্যাট হিসাবসহ কয়েক সেকেন্ডে চালান তৈরি হয়, সাপ্লায়ার, চালান ও ইনপুট ভ্যাটসহ ক্রয় লেখা হয়, আর শাখা ও মাস অনুযায়ী মূসক রিপোর্ট — ৯.১ রিটার্নসহ — তৈরি হয়।',
    },
    highlights: [
      { en: 'Live dashboard: collections and recent transactions at a glance', bn: 'লাইভ ড্যাশবোর্ড: আদায় ও সাম্প্রতিক লেনদেন এক নজরে' },
      { en: 'Sales and purchase ledgers with returns and exports', bn: 'ফেরত ও রপ্তানিসহ বিক্রয় ও ক্রয় লেজার' },
      { en: 'Every product priced with its VAT and SD rate', bn: 'প্রতিটি পণ্যের মূল্য ভ্যাট ও এসডি হারসহ' },
      { en: 'Mushak 9.1 return and 10 more Mushak reports, ready to file', bn: 'মূসক ৯.১ রিটার্ন ও আরও ১০টি মূসক রিপোর্ট, জমার জন্য প্রস্তুত' },
    ],
    stack: ['Next.js'],
    liveUrl: '',
    cover: '/images/portfolio/vat-engine-cover.jpg',
    video: '/videos/vat-engine.mp4',
    screenshots: [
      '/images/portfolio/vat-mushak-9-1.jpg',
      '/images/portfolio/vat-sales-ledger.jpg',
      '/images/portfolio/vat-new-sale.jpg',
      '/images/portfolio/vat-new-product.jpg',
    ],
    solution: 'vat-management',
  },
  {
    slug: 'charu-ceramic',
    client: 'Charu Ceramic',
    type: 'web',
    featured: true,
    industry: { en: 'Premium sanitaryware', bn: 'প্রিমিয়াম স্যানিটারিওয়্যার' },
    year: '2026',
    title: {
      en: 'Bathrooms that look as good as they work — now online',
      bn: 'দেখতে যেমন সুন্দর, কাজেও তেমন — এখন অনলাইনে',
    },
    summary: {
      en: 'Website and admin panel for a sanitaryware brand. Visitors explore the full range of toilets, basins and fittings and find a dealer nearby; the team adds products, updates banners and publishes catalogues in minutes, with no code.',
      bn: 'একটি স্যানিটারিওয়্যার ব্র্যান্ডের ওয়েবসাইট ও অ্যাডমিন প্যানেল। ভিজিটররা টয়লেট, বেসিন ও ফিটিংসের পুরো রেঞ্জ দেখেন ও কাছের ডিলার খুঁজে পান; টিম কোড ছাড়াই কয়েক মিনিটে পণ্য যোগ, ব্যানার আপডেট ও ক্যাটালগ প্রকাশ করে।',
    },
    highlights: [
      { en: 'Full product range with search and category filters', bn: 'সার্চ ও ক্যাটাগরি ফিল্টারসহ পুরো পণ্যের রেঞ্জ' },
      { en: 'Virtual experience: pick a toilet or basin and see it in a room', bn: 'ভার্চুয়াল এক্সপেরিয়েন্স: টয়লেট বা বেসিন বেছে রুমে দেখুন' },
      { en: 'Find a store: search dealers across Bangladesh by division and district', bn: 'স্টোর খুঁজুন: বিভাগ ও জেলা ধরে সারা দেশের ডিলার' },
      { en: 'Catalogue collections, news, projects, careers and buying guide', bn: 'ক্যাটালগ সংগ্রহ, খবর, প্রজেক্ট, ক্যারিয়ার ও কেনার গাইড' },
      { en: 'Admin panel: add products, update banners, publish catalogues', bn: 'অ্যাডমিন প্যানেল: পণ্য যোগ, ব্যানার আপডেট, ক্যাটালগ প্রকাশ' },
    ],
    stack: ['React', 'Node.js'],
    liveUrl: 'https://charuceramic.com/',
    cover: '/images/portfolio/charu-ceramic-cover.jpg',
    video: '/videos/charu-ceramic-website.mp4',
    screenshots: [
      '/images/portfolio/charu-home.jpg',
      '/images/portfolio/charu-products.jpg',
      '/images/portfolio/charu-virtual-experience.jpg',
      '/images/portfolio/charu-find-a-store.jpg',
      '/images/portfolio/charu-catalogues.jpg',
    ],
    solution: 'corporate-website-cms',
  },
  {
    slug: 'aayash-emart',
    client: 'Aayash E-Mart',
    type: 'web',
    industry: { en: 'Grocery e-commerce', bn: 'গ্রোসারি ই-কমার্স' },
    year: '2026',
    title: {
      en: 'An online grocery store with a full back office and in-store POS',
      bn: 'সম্পূর্ণ ব্যাক অফিস ও দোকানের পিওএসসহ একটি অনলাইন গ্রোসারি স্টোর',
    },
    summary: {
      en: 'Fresh groceries, meat, fish and pantry staples delivered across Dhaka — with deals, combos, landing pages, stock, purchases, suppliers, courier shipments and reports in one admin.',
      bn: 'ঢাকাজুড়ে তাজা বাজার, মাছ-মাংস ও নিত্যপণ্য ডেলিভারি — ডিল, কম্বো, ল্যান্ডিং পেজ, স্টক, ক্রয়, সাপ্লায়ার, কুরিয়ার শিপমেন্ট ও রিপোর্ট এক অ্যাডমিনে।',
    },
    highlights: [
      { en: 'Storefront with cart, wishlist, deals and combos', bn: 'কার্ট, উইশলিস্ট, ডিল ও কম্বোসহ স্টোর' },
      { en: 'Admin: orders, stock, purchases, suppliers, reviews', bn: 'অ্যাডমিন: অর্ডার, স্টক, ক্রয়, সাপ্লায়ার, রিভিউ' },
      { en: 'Courier shipments, barcode labels and POS', bn: 'কুরিয়ার শিপমেন্ট, বারকোড লেবেল ও পিওএস' },
    ],
    stack: ['Next.js', 'Node.js', 'Express', 'MySQL'],
    liveUrl: '',
    cover: '',
    screenshots: [],
    solution: 'corporate-website-cms',
  },
  {
    slug: 'aac-blocks-panels',
    client: 'AAC Blocks & Panels',
    type: 'web',
    industry: { en: 'Building materials', bn: 'নির্মাণসামগ্রী' },
    year: '2026',
    title: {
      en: 'A manufacturer website with a material calculator and technical specs',
      bn: 'ম্যাটেরিয়াল ক্যালকুলেটর ও টেকনিক্যাল স্পেসিফিকেশনসহ উৎপাদকের ওয়েবসাইট',
    },
    summary: {
      en: 'Website for a lightweight construction-materials maker: product pages, technical specifications, a block quantity calculator, reports, events and careers.',
      bn: 'হালকা নির্মাণসামগ্রী উৎপাদকের ওয়েবসাইট: পণ্য পেজ, টেকনিক্যাল স্পেসিফিকেশন, ব্লক পরিমাণ ক্যালকুলেটর, রিপোর্ট, ইভেন্ট ও ক্যারিয়ার।',
    },
    highlights: [
      { en: 'Block quantity calculator', bn: 'ব্লক পরিমাণ ক্যালকুলেটর' },
      { en: 'Technical specs and test reports', bn: 'টেকনিক্যাল স্পেসিফিকেশন ও টেস্ট রিপোর্ট' },
      { en: 'Events and careers sections', bn: 'ইভেন্ট ও ক্যারিয়ার সেকশন' },
    ],
    stack: ['Next.js', 'Material UI'],
    liveUrl: '',
    cover: '',
    screenshots: [],
    solution: 'corporate-website-cms',
  },
  {
    slug: 'amzad-ali-memorial-foundation',
    client: 'Amzad Ali Memorial Foundation',
    type: 'web',
    industry: { en: 'Non-profit healthcare', bn: 'অলাভজনক স্বাস্থ্যসেবা' },
    year: '2026',
    title: {
      en: 'A foundation website with patient registration and a full admin panel',
      bn: 'রোগী নিবন্ধন ও পূর্ণাঙ্গ অ্যাডমিন প্যানেলসহ একটি ফাউন্ডেশন ওয়েবসাইট',
    },
    summary: {
      en: 'Website and admin panel for a foundation serving rural communities in Mymensingh since 2005 with free health camps, eye operations and relief. Visitors book appointments, volunteer or donate; the team registers patients, manages programmes and events, and publishes news and photos themselves.',
      bn: '২০০৫ সাল থেকে ময়মনসিংহের গ্রামীণ জনগোষ্ঠীকে বিনামূল্যে স্বাস্থ্য ক্যাম্প, চোখের অপারেশন ও ত্রাণ দিয়ে আসা একটি ফাউন্ডেশনের ওয়েবসাইট ও অ্যাডমিন প্যানেল। ভিজিটররা অ্যাপয়েন্টমেন্ট নেন, স্বেচ্ছাসেবক হন বা দান করেন; টিম নিজেরাই রোগী নিবন্ধন, কার্যক্রম ও ইভেন্ট পরিচালনা এবং খবর ও ছবি প্রকাশ করে।',
    },
    highlights: [
      { en: 'Programme pages with facts, year-by-year timeline and next camp date', bn: 'তথ্য, বছরভিত্তিক টাইমলাইন ও পরবর্তী ক্যাম্পের তারিখসহ কার্যক্রম পেজ' },
      { en: 'Online appointment booking, volunteer sign-up and donation details', bn: 'অনলাইনে অ্যাপয়েন্টমেন্ট, স্বেচ্ছাসেবক নিবন্ধন ও দানের তথ্য' },
      { en: 'Admin dashboard: patient registrations, departments, messages, volunteers', bn: 'অ্যাডমিন ড্যাশবোর্ড: রোগী নিবন্ধন, বিভাগ, বার্তা, স্বেচ্ছাসেবক' },
      { en: 'Team edits events, articles, photos, impact numbers, partners and timeline', bn: 'টিম নিজেই ইভেন্ট, আর্টিকেল, ছবি, ইমপ্যাক্ট সংখ্যা, পার্টনার ও টাইমলাইন সম্পাদনা করে' },
      { en: 'Smart reminders: past programme dates and photos still to upload', bn: 'স্মার্ট রিমাইন্ডার: পেরিয়ে যাওয়া কার্যক্রমের তারিখ ও বাকি ছবি' },
    ],
    stack: ['Next.js', 'Node.js'],
    liveUrl: '',
    cover: '/images/portfolio/aam-cover.jpg',
    // Patient names and phone numbers are blurred in the admin screenshot
    screenshots: [
      '/images/portfolio/aam-healthcare.jpg',
      '/images/portfolio/aam-admin-dashboard.jpg',
      '/images/portfolio/aam-areas-news.jpg',
      '/images/portfolio/aam-donate.jpg',
    ],
    solution: 'corporate-website-cms',
  },
];

// Only projects without `hidden: true` appear on the website
export const PORTFOLIO = ALL_PROJECTS.filter((p) => !p.hidden);
