export const COMPANY_INFO = {
  name: 'TechnoBangla',
  logoSrc: '/logo.png',
  phoneDisplay: '01796299885',
  phoneHref: 'tel:+8801796299885',
  email: 'solutions@technobangla.com',
  address: 'House 42, Road 11, Banani, Dhaka 1213, Bangladesh',
  hours: 'Sat – Thu · 9:00 AM – 7:00 PM BST',
};

export const SCALE_MULTIPLIERS = {
  Startup: {
    factor: 1,
    label: 'Startup (Up to 25 users)',
    description: 'Core architecture, fast launch, and essential SLA coverage.',
  },
  Growth: {
    factor: 1.75,
    label: 'Growth (25–150 users)',
    description: 'High-availability clustering, staging pipelines, and priority desk.',
  },
  Enterprise: {
    factor: 2.9,
    label: 'Enterprise (150+ users)',
    description: 'Multi-region redundancy, compliance audits, and dedicated engineers.',
  },
};

export const CATEGORIES = [
  'All Solutions',
  'Business Software',
  'Web & Mobile Apps',
  'Cloud & DevOps',
  'Cybersecurity',
  'Managed IT',
];

export const IT_SOLUTIONS = [
  {
    id: 'enterprise-erp',
    slug: 'custom-enterprise-erp',
    index: '01',
    title: 'Enterprise ERP Suite',
    category: 'Business Software',
    deliveryWindow: '8–14 Weeks Delivery',
    slaGuarantee: 'Full Source Ownership',
    summary:
      'One modular, multi-company ERP for finance, inventory, sales, procurement, production, HR and assets — with approval workflows, audit trails and a built-in report engine.',
    basePriceUSD: 3800,
    basePriceBDT: 450000,
    billingLabel: 'one-time',
    deliverables: [
      'General ledger, cost/profit centers, bank, loans & fiscal periods',
      'Multi-warehouse inventory with batches, serials & FIFO cost layers',
      'Quotation → order → delivery → invoice sales cycle with discounts',
      'Configurable approval workflows, role permissions & full audit log',
    ],
    stack: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Redis', 'React', 'JWT / RBAC'],
    architectureOverview:
      'Multi-tenant, domain-driven modules (Finance, Inventory, Sales, CRM, HR, Production, Assets, POS) share one security, workflow and audit core. Every change is versioned with Hibernate Envers, and reports export straight to Excel and PDF.',
    idealFor: [
      'Groups running several companies, branches, zones and territories from one system',
      'Manufacturers and distributors replacing disconnected Excel sheets and legacy accounting',
      'Teams that need Bangladesh VAT/tax handling and multi-level approval chains',
    ],
    milestones: [
      {
        phase: 'Week 1–2',
        detail: 'Process discovery, chart of accounts and module selection',
      },
      {
        phase: 'Week 3–10',
        detail: 'Module sprints with bi-weekly staging demos and data mapping',
      },
      {
        phase: 'Week 11–14',
        detail: 'Opening-balance import, UAT, staff training and go-live',
      },
    ],
    featured: true,
  },
  {
    id: 'hr-payroll',
    slug: 'hr-payroll-attendance',
    index: '02',
    title: 'HR, Payroll & Biometric Attendance',
    category: 'Business Software',
    deliveryWindow: '4–6 Weeks Delivery',
    slaGuarantee: 'Payroll Accuracy Guarantee',
    summary:
      'Employee records, biometric and mobile attendance, rosters, leave, increments and fully automated monthly payroll with tax slabs, provident fund and loan deductions.',
    basePriceUSD: 1700,
    basePriceBDT: 200000,
    billingLabel: 'one-time',
    deliverables: [
      'Biometric device sync plus GPS mobile attendance & shift rosters',
      'Leave policies, balances & online application/approval',
      'One-click payroll with tax slabs, PF, loans & payslip PDFs',
    ],
    stack: ['Java 21', 'Spring Boot', 'PostgreSQL', 'React', 'ZKTeco / biometric SDK'],
    architectureOverview:
      'Raw punches from biometric devices and the mobile app are normalized into daily attendance, applied against rosters and holidays, then fed into a rules-based payroll engine that produces auditable payslip components.',
    idealFor: [
      'Factories and multi-branch companies with 100+ shift workers',
      'HR teams still calculating overtime, leave and salary in spreadsheets',
      'Organizations needing employee transfers, increments and promotion history',
    ],
    milestones: [
      {
        phase: 'Week 1',
        detail: 'Policy capture: shifts, leave rules, salary structure, tax',
      },
      {
        phase: 'Week 2–4',
        detail: 'Device integration, employee import and payroll configuration',
      },
      {
        phase: 'Week 5–6',
        detail: 'Parallel payroll run, sign-off and HR training',
      },
    ],
    featured: true,
  },
  {
    id: 'commerce-payments',
    slug: 'ecommerce-platform-order-management',
    index: '03',
    title: 'E-commerce Platform & Order Management',
    category: 'Web & Mobile Apps',
    deliveryWindow: '5–8 Weeks Delivery',
    slaGuarantee: 'Secure Local Payments',
    summary:
      'A fast storefront plus a complete back office: catalog, stock, purchases, suppliers, courier shipments, POS, marketing and reports — all in one admin panel.',
    basePriceUSD: 2100,
    basePriceBDT: 248000,
    billingLabel: 'one-time',
    deliverables: [
      'SEO storefront with cart, wishlist, deals, combos & landing pages',
      'Admin for orders, stock, purchases, suppliers, reviews & customers',
      'Courier booking & shipment tracking, barcode labels and in-store POS',
      'bKash, Nagad, SSLCommerz & cash-on-delivery checkout',
    ],
    stack: ['Next.js', 'React', 'Node.js / Express', 'MySQL', 'Sequelize'],
    architectureOverview:
      'Storefront and admin share one order and inventory engine, so online sales, in-store POS sales and courier deliveries all update the same stock in real time.',
    idealFor: [
      'Retail brands moving off Facebook-only selling or slow template stores',
      'Shops that sell both online and from a physical outlet',
      'Businesses that need courier, supplier and purchase tracking in one place',
    ],
    milestones: [
      {
        phase: 'Week 1',
        detail: 'Catalog structure, payment & courier onboarding, wireframes',
      },
      {
        phase: 'Week 2–6',
        detail: 'Storefront, admin modules, gateway and courier integration',
      },
      {
        phase: 'Week 7–8',
        detail: 'Load testing, live payment checks and launch support',
      },
    ],
    featured: true,
  },
  {
    id: 'dealer-mobile-app',
    slug: 'dealer-distributor-mobile-app',
    index: '04',
    title: 'Dealer & Distributor Mobile App (DMS)',
    category: 'Web & Mobile Apps',
    deliveryWindow: '4–6 Weeks Delivery',
    slaGuarantee: 'iOS & Android Release',
    summary:
      'A branded iOS/Android app for your dealers: place orders, check stock, see ledger balance and deposits, and track sell-out — connected to your ERP.',
    basePriceUSD: 1900,
    basePriceBDT: 225000,
    billingLabel: 'one-time',
    deliverables: [
      'Dealer login per company with secure token storage',
      'Order placement & status, live stock and sell-out dashboard',
      'Ledger, balance and deposit submission with approval status',
    ],
    stack: ['React Native', 'Expo', 'NativeWind', 'REST API', 'Spring Boot / Node.js'],
    architectureOverview:
      'A single React Native codebase ships to both app stores and talks to your ERP through a documented REST API, so dealers see the same numbers your accounts team does.',
    idealFor: [
      'Manufacturers and importers selling through dealer networks',
      'Companies taking dealer orders over phone, WhatsApp or paper',
      'Sales teams that need sell-out data from the field',
    ],
    milestones: [
      {
        phase: 'Week 1',
        detail: 'Dealer journey, API contract and app branding',
      },
      {
        phase: 'Week 2–4',
        detail: 'App screens, ERP integration and internal testing',
      },
      {
        phase: 'Week 5–6',
        detail: 'Pilot with selected dealers and store publishing',
      },
    ],
    featured: true,
  },
  {
    id: 'retail-restaurant-pos',
    slug: 'retail-restaurant-pos',
    index: '05',
    title: 'Retail & Restaurant POS',
    category: 'Business Software',
    deliveryWindow: '3–5 Weeks Delivery',
    slaGuarantee: 'Offline-Ready Checkout',
    summary:
      'Fast barcode checkout for shops and table/kitchen management for restaurants, connected live to inventory, loyalty and accounts.',
    basePriceUSD: 1050,
    basePriceBDT: 125000,
    billingLabel: 'one-time',
    deliverables: [
      'Barcode scanning, split payments, item & bill-level discounts',
      'Restaurant tables, kitchen order tickets (KOT) & running bills',
      'Real-time stock deduction and daily sales/cash reports',
    ],
    stack: ['React', 'Spring Boot / Node.js', 'PostgreSQL / MySQL', 'Thermal printer & barcode'],
    architectureOverview:
      'Each sale posts instantly to inventory and the ledger, so stock, cash and profit are always current across every counter and branch.',
    idealFor: [
      'Super shops, pharmacies and fashion retail outlets',
      'Restaurants and cafés that need table service and kitchen tickets',
      'Chains wanting central pricing with per-branch reporting',
    ],
    milestones: [
      {
        phase: 'Week 1',
        detail: 'Product/price import, hardware check and receipt design',
      },
      {
        phase: 'Week 2–4',
        detail: 'Counter setup, payment methods and staff permissions',
      },
      {
        phase: 'Week 5',
        detail: 'Soft launch, cashier training and go-live support',
      },
    ],
  },
  {
    id: 'manufacturing-mrp',
    slug: 'manufacturing-production-planning',
    index: '06',
    title: 'Manufacturing & Production Planning',
    category: 'Business Software',
    deliveryWindow: '6–8 Weeks Delivery',
    slaGuarantee: 'Shop-Floor Traceability',
    summary:
      'Bills of materials, routings, work centers, manufacturing orders and quality inspection — so you know what to produce, with what, and at what cost.',
    basePriceUSD: 2600,
    basePriceBDT: 310000,
    billingLabel: 'one-time',
    deliverables: [
      'Multi-level BOMs, routings & work-center capacity',
      'Manufacturing orders with material issue and finished-goods receipt',
      'Quality inspection checkpoints and production costing',
    ],
    stack: ['Java 21', 'Spring Boot', 'PostgreSQL', 'React'],
    architectureOverview:
      'Built on the ERP inventory core: raw materials are reserved and issued against each manufacturing order, and actual cost flows straight into finance.',
    idealFor: [
      'Building-material, ceramic, food and garment manufacturers',
      'Plants that cannot see real production cost per batch today',
      'Factories that need QC records for buyers and certifications',
    ],
    milestones: [
      {
        phase: 'Week 1–2',
        detail: 'Product structure, routing and work-center mapping',
      },
      {
        phase: 'Week 3–6',
        detail: 'BOM build, MO flow and QC checkpoint configuration',
      },
      {
        phase: 'Week 7–8',
        detail: 'Pilot production run, costing review and handover',
      },
    ],
  },
  {
    id: 'crm-after-sales',
    slug: 'crm-loyalty-after-sales',
    index: '07',
    title: 'CRM, Loyalty & After-Sales Service',
    category: 'Business Software',
    deliveryWindow: '4–6 Weeks Delivery',
    slaGuarantee: 'Complete Customer History',
    summary:
      'Leads and opportunities, customer loyalty points, product registration and a full service desk with technician dispatch, estimates and spare-parts tracking.',
    basePriceUSD: 1500,
    basePriceBDT: 175000,
    billingLabel: 'one-time',
    deliverables: [
      'Lead → opportunity pipeline with interaction history',
      'Loyalty profiles, points ledger and redemption rules',
      'Service requests, technician stock, estimates & maintenance schedules',
    ],
    stack: ['Java 21', 'Spring Boot', 'PostgreSQL', 'React'],
    architectureOverview:
      'Sales, service and loyalty share one customer record, so every call, purchase, warranty claim and repair is visible to the whole team.',
    idealFor: [
      'Electronics, appliance and sanitaryware brands with warranty service',
      'B2B sales teams tracking dealers and project leads',
      'Retailers launching a points-based loyalty program',
    ],
    milestones: [
      {
        phase: 'Week 1',
        detail: 'Pipeline stages, service flow and loyalty rules',
      },
      {
        phase: 'Week 2–4',
        detail: 'Configuration, data import and technician app setup',
      },
      {
        phase: 'Week 5–6',
        detail: 'Team training and go-live',
      },
    ],
  },
  {
    id: 'corporate-web-cms',
    slug: 'corporate-website-cms',
    index: '08',
    title: 'Corporate Website & Admin CMS',
    category: 'Web & Mobile Apps',
    deliveryWindow: '3–5 Weeks Delivery',
    slaGuarantee: 'You Edit Everything',
    summary:
      'Fast, SEO-ready company websites with a private admin panel to update products, projects, news, careers, dealers and catalogues — no developer needed.',
    basePriceUSD: 850,
    basePriceBDT: 100000,
    billingLabel: 'one-time',
    deliverables: [
      'Responsive, SEO-optimized pages built on Next.js or React',
      'Admin CMS for products, projects, blog, careers, FAQs & banners',
      'Extras on request: PDF catalogues, dealer locator, product calculator, room visualizer',
    ],
    stack: ['Next.js', 'React', 'MUI', 'Node.js / Express', 'MySQL'],
    architectureOverview:
      'A modern front end backed by a lightweight content API with image optimization, so marketing teams publish updates in minutes and pages stay fast on mobile.',
    idealFor: [
      'Manufacturers showcasing product ranges, specs and dealer networks',
      'NGOs and foundations publishing news, programs and event moments',
      'Companies whose current website is slow, outdated or hard to update',
    ],
    milestones: [
      {
        phase: 'Week 1',
        detail: 'Sitemap, content plan and visual design',
      },
      {
        phase: 'Week 2–4',
        detail: 'Page build, CMS setup and content migration',
      },
      {
        phase: 'Week 5',
        detail: 'SEO checks, speed tuning, launch and admin training',
      },
    ],
  },
  {
    id: 'cloud-migration',
    slug: 'cloud-migration-kubernetes',
    index: '09',
    title: 'Cloud Migration & Kubernetes Infrastructure',
    category: 'Cloud & DevOps',
    deliveryWindow: '3–5 Weeks Delivery',
    slaGuarantee: '99.98% Uptime SLA',
    summary:
      'Zero-downtime migration to AWS, Google Cloud, or Azure with automated CI/CD deployment pipelines and FinOps cost optimization.',
    basePriceUSD: 2400,
    basePriceBDT: 285000,
    billingLabel: 'one-time',
    deliverables: [
      'Multi-zone Kubernetes cluster & Terraform IaC templates',
      'Automated GitHub Actions CI/CD & rollback pipelines',
      'Centralized observability with Prometheus & Grafana alerts',
    ],
    stack: ['AWS / GCP', 'Kubernetes', 'Terraform', 'Docker', 'Grafana'],
    architectureOverview:
      'Designed to eliminate single points of failure and cut monthly cloud waste by 25–45% through rightsized autoscaling nodes and spot-instance fallbacks.',
    idealFor: [
      'High-traffic SaaS or fintech apps outgrowing single-VPS hosting',
      'Engineering teams needing reproducible staging & production pipelines',
      'Organizations seeking predictable monthly cloud spending and automated failover',
    ],
    milestones: [
      {
        phase: 'Week 1',
        detail: 'Workload audit, network VPC design, and IAM hardening',
      },
      {
        phase: 'Week 2–3',
        detail: 'Infrastructure-as-Code provisioning and staging cutover',
      },
      {
        phase: 'Week 4–5',
        detail: 'Load testing, zero-downtime production migration, and team handover',
      },
    ],
    featured: true,
  },
  {
    id: 'zero-trust-security',
    slug: 'zero-trust-cybersecurity-audit',
    index: '10',
    title: 'Zero-Trust Cybersecurity & ISO Audit',
    category: 'Cybersecurity',
    deliveryWindow: '2–4 Weeks Delivery',
    slaGuarantee: '24/7 Threat Monitoring',
    summary:
      'Comprehensive penetration testing, endpoint hardening, WAF/DDoS protection, and compliance readiness for fintech and corporate teams.',
    basePriceUSD: 1650,
    basePriceBDT: 195000,
    billingLabel: 'one-time',
    deliverables: [
      'Full OWASP Top 10 & network penetration test report',
      'Cloudflare Enterprise WAF, DDoS mitigation & SSO rollout',
      'Encrypted off-site backup automation & disaster recovery drill',
    ],
    stack: ['Cloudflare Zero Trust', 'CrowdStrike / Wazuh', 'Vault', 'OWASP ZAP'],
    architectureOverview:
      'Eliminates implicit network trust across remote and on-premise endpoints while preparing your engineering team for ISO 27001 and Bangladesh Bank IT audits.',
    idealFor: [
      'Financial services, e-commerce, and healthcare platforms holding sensitive data',
      'Companies preparing for enterprise partner security questionnaires',
      'Remote teams needing unified SSO, hardware MFA, and endpoint visibility',
    ],
    milestones: [
      {
        phase: 'Week 1',
        detail: 'External & internal attack surface mapping and vulnerability scan',
      },
      {
        phase: 'Week 2',
        detail: 'Remediation sprint, WAF rules, and MFA/SSO enforcement',
      },
      {
        phase: 'Week 3–4',
        detail: 'Executive audit report, DR tabletop exercise, and certification prep',
      },
    ],
    featured: true,
  },
  {
    id: 'managed-it-ops',
    slug: 'managed-it-infrastructure-helpdesk',
    index: '11',
    title: 'Managed IT Infrastructure & Helpdesk',
    category: 'Managed IT',
    deliveryWindow: 'Immediate Onboarding',
    slaGuarantee: '15-Min Priority Response',
    summary:
      'Dedicated monthly IT operations covering office networking, hardware procurement, server patching, and direct engineer hotline support.',
    basePriceUSD: 750,
    basePriceBDT: 88000,
    billingLabel: 'monthly',
    deliverables: [
      '24/7 infrastructure uptime monitoring & automated patching',
      'Office firewall, VLAN Wi-Fi 6/7 & VoIP PBX management',
      'Direct phone & remote support desk for staff workstations',
    ],
    stack: ['MikroTik / Cisco', 'Ubiquiti UniFi', 'Linux / Windows Server', 'Zabbix'],
    architectureOverview:
      'Acts as your embedded IT department without full-time overhead—combining proactive hardware lifecycle tracking with rapid on-site Dhaka dispatch.',
    idealFor: [
      'Corporate offices needing reliable Wi-Fi, VPN, and workstation uptime',
      'Growing organizations without a dedicated 24/7 internal sysadmin team',
      'Multi-site teams wanting one accountable hotline for all hardware & cloud issues',
    ],
    milestones: [
      {
        phase: 'Day 1–3',
        detail: 'Asset inventory, network topology audit, and monitoring agent install',
      },
      {
        phase: 'Week 1',
        detail: 'Backup verification and priority support routing activation',
      },
      {
        phase: 'Monthly',
        detail: 'Executive uptime, ticket resolution, and security health briefing',
      },
    ],
  },
  {
    id: 'ai-workflow-automation',
    slug: 'enterprise-data-workflow-automation',
    index: '12',
    title: 'Enterprise Data & Workflow Automation',
    category: 'Cloud & DevOps',
    deliveryWindow: '3–5 Weeks Delivery',
    slaGuarantee: 'Private VPC Deployment',
    summary:
      'Automated invoice OCR, internal knowledge retrieval, and executive telemetry pipelines deployed securely inside your private cloud.',
    basePriceUSD: 1950,
    basePriceBDT: 230000,
    billingLabel: 'one-time',
    deliverables: [
      'Automated document parsing & ERP data entry pipelines',
      'Role-scoped internal knowledge base & policy search',
      'Scheduled executive KPI digests & anomaly alerts',
    ],
    stack: ['Python', 'TypeScript', 'PostgreSQL pgvector', 'Docker', 'Airflow'],
    architectureOverview:
      'Connects siloed spreadsheets, PDFs, and operational databases into clean, auditable automated workflows without exposing proprietary company data externally.',
    idealFor: [
      'Operations teams manually re-keying invoices, purchase orders, or manifests',
      'Enterprises wanting unified search across internal SOPs and compliance docs',
      'Leadership teams needing automated daily revenue and SLA exception reports',
    ],
    milestones: [
      {
        phase: 'Week 1',
        detail: 'Data source mapping and manual bottleneck quantification',
      },
      {
        phase: 'Week 2–3',
        detail: 'ETL pipeline build and private extraction validation',
      },
      {
        phase: 'Week 4–5',
        detail: 'Human-in-the-loop review dashboard and team training',
      },
    ],
  },
];

export const CASE_STUDIES = [
  {
    id: 'bengalpay-cloud',
    slug: 'bengalpay-cloud-failover',
    client: 'BengalPay Digital Services',
    sector: 'FinTech & Payments',
    timeframe: 'Q2 2026 · 6-Week Engagement',
    headline: '42% lower cloud infrastructure spend with zero-downtime Kubernetes failover.',
    metricValue: '42%',
    metricLabel: 'Monthly cloud cost reduction',
    secondaryMetrics: [
      { value: '99.99%', label: 'Measured production uptime' },
      { value: '54%', label: 'Faster p95 API latency' },
      { value: '6 Weeks', label: 'Concept to zero-downtime cutover' },
    ],
    summary:
      'Migrated 18 legacy monolithic services into an autoscaling multi-zone cluster with automated disaster recovery and strict PCI-ready network isolation.',
    challenge:
      'BengalPay faced escalating cloud bills and weekend deployment freezes caused by tightly coupled virtual machines with manual scaling and no automated failover.',
    solutionDelivered: [
      'Containerized 18 core payment and settlement microservices into managed Kubernetes across three availability zones.',
      'Authored full Terraform infrastructure-as-code with automated canary rollbacks via GitHub Actions.',
      'Implemented Cloudflare WAF rules, isolated VPC subnets, and Prometheus/Grafana real-time alerting.',
    ],
    techUsed: ['AWS EKS', 'Terraform', 'Docker', 'PostgreSQL', 'Prometheus', 'Cloudflare'],
    imageSrc: '/images/solution_cloud_infrastructure_1795811113265.jpg',
    imageAlt: 'Modern enterprise server infrastructure and network operations center',
    quote:
      'TechnoBangla cut our peak-hour latency in half while reducing our monthly AWS bill by more than 40 percent inside ninety days.',
    quoteAuthor: 'Tariqul Islam',
    quoteRole: 'VP of Engineering, BengalPay Digital Services',
  },
  {
    id: 'padma-logistics-erp',
    slug: 'padma-logistics-fleet-erp',
    client: 'Padma Cold-Chain Logistics',
    sector: 'Supply Chain & Fleet ERP',
    timeframe: 'Q3 2026 · 8-Week Engagement',
    headline: '3.2x faster nationwide dispatch reconciliation across 14 regional hubs.',
    metricValue: '3.2x',
    metricLabel: 'Faster order-to-dispatch cycle',
    secondaryMetrics: [
      { value: '14 Hubs', label: 'Unified under one live ledger' },
      { value: '180+', label: 'Daily active warehouse operators' },
      { value: '94%', label: 'Drop in invoice billing disputes' },
    ],
    summary:
      'Replaced fragmented spreadsheets with a unified real-time fleet, warehouse billing, and automated VAT invoicing platform serving 180 daily operators.',
    challenge:
      'Regional depot managers tracked cold-chain shipments across disconnected spreadsheets, causing delayed client billing, inventory discrepancies, and manual VAT reconciliation.',
    solutionDelivered: [
      'Built a role-scoped web ERP connecting dispatch scheduling, cold-storage bay allocation, and automated Mushak/VAT invoicing.',
      'Integrated barcode scan workflows and courier GPS webhooks for live shipment exception tracking.',
      'Deployed automated nightly encrypted backups and role-based financial audit logs.',
    ],
    techUsed: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'],
    imageSrc: '/images/case_study_engineering_1795811114342.jpg',
    imageAlt: 'Senior TechnoBangla systems engineers reviewing platform architecture',
    quote:
      'Every warehouse manager now works off one live ledger. Billing disputes dropped immediately, and their support line is always reachable.',
    quoteAuthor: 'Nusrat Jahan Chowdhury',
    quoteRole: 'Director of Operations, Padma Cold-Chain Logistics',
  },
];

export function formatSolutionPrice(solution, scale, currency) {
  const factor = SCALE_MULTIPLIERS[scale].factor;
  if (currency === 'BDT') {
    const amount = Math.round((solution.basePriceBDT * factor) / 1000) * 1000;
    return `৳${amount.toLocaleString('en-US')}`;
  }
  const amount = Math.round((solution.basePriceUSD * factor) / 50) * 50;
  return `$${amount.toLocaleString('en-US')}`;
}
