export type CategorySlug = "web" | "seo" | "social" | "ecommerce" | "marketing" | "video";

export interface CategoryProposalTemplate {
  slug: CategorySlug;
  categoryName: string;
  coverTagline: string;
  badgeText: string;
  targetExperience: string;
  introText: string;
  projectOverviewTitle: string;
  projectOverviewDesc: string;
  projectObjectives: string[];
  methodologyTitle: string;
  methodologySteps: string[];
  methodologyDesc: string;
  scopeColumns: Array<{ name: string; status: string }>;
  includedDeliverablesTitle: string;
  includedDeliverablesSubtitle: string;
  includedDeliverables: string[];
  processStages6: Array<{ num: string; title: string; desc: string }>;
  timelineDesc: string;
  clientResponsibilities: string[];
  additionalRequirements: string[];
  technologiesTitle: string;
  technologies: string[];
  contentRequirements: string[];
  performanceStandardsTitle: string;
  performanceStandardsDesc: string;
  performanceStandards: string[];
  infrastructureTitle: string;
  infrastructureDesc: string;
  infrastructureItems: string[];
  processStages8: Array<{ stage: string; title: string; desc: string }>;
  supportScopeTitle: string;
  supportScopeDesc: string;
  supportExclusions: string[];
  securityTitle: string;
  securityDesc: string;
  securityPoints: string[];
  thirdPartyServices: string[];
}

export const CATEGORY_TEMPLATES: Record<CategorySlug, CategoryProposalTemplate> = {
  web: {
    slug: "web",
    categoryName: "Website Design & Development",
    coverTagline: "WEBSITE DESIGN & DEVELOPMENT PROPOSAL",
    badgeText: "NEXT-GEN WEB PORTAL",
    targetExperience: "Interactive Web Portal & CMS",
    introText:
      "A modern, high-performance website development solution designed to establish a strong digital presence, showcase your services and products, and convert visitors into qualified leads.",
    projectOverviewTitle: "PROJECT OVERVIEW",
    projectOverviewDesc:
      "Based on the selected package, Next Media will design and develop a professional responsive website for:",
    projectObjectives: [
      "Establish a professional online presence",
      "Present the company's services and products",
      "Improve user experience and customer navigation",
      "Generate qualified enquiries and business leads",
      "Provide mobile-friendly and cross-browser access",
      "Build online brand trust and institutional credibility",
      "Support long-term scalable digital growth",
    ],
    methodologyTitle: "PROJECT APPROACH",
    methodologySteps: ["Plan", "Design", "Develop", "Test", "Launch"],
    methodologyDesc:
      "The project will be executed according to the selected website package and the approved scope of work.",
    scopeColumns: [
      { name: "Website Design", status: "✓ Included" },
      { name: "Responsive Development", status: "✓ Included" },
      { name: "Pages / Structure", status: "Custom Pages Included" },
      { name: "Admin / CMS Module", status: "Included" },
      { name: "Contact & Enquiry Form", status: "Included" },
      { name: "WhatsApp & Social Links", status: "Included" },
      { name: "Basic SEO Setup", status: "Included" },
      { name: "Domain & DNS Setup", status: "Included" },
      { name: "Cloud Hosting Deployment", status: "Included" },
      { name: "SSL Certificate (HTTPS)", status: "Included" },
      { name: "Post-Launch Warranty", status: "30 Days Basic Support" },
    ],
    includedDeliverablesTitle: "INCLUDED PAGES & MODULES",
    includedDeliverablesSubtitle: "Dynamic page structure tailored to the selected package",
    includedDeliverables: [
      "• Home Page Hero & Showcases",
      "• About Company & Corporate Profile",
      "• Services & Offerings Catalog",
      "• Detailed Service Modules",
      "• Contact Us & Interactive Location Map",
      "• Dynamic News / Blog Section",
    ],
    processStages6: [
      { num: "01.", title: "Requirement & Planning", desc: "Understanding the business, target audience and website functional requirements." },
      { num: "02.", title: "UI/UX Design", desc: "Creating the website structure and visual design according to the client's brand." },
      { num: "03.", title: "Development", desc: "Converting the approved design into a fast, responsive and interactive website." },
      { num: "04.", title: "Testing", desc: "Testing across major browsers, mobile devices and high-resolution screen sizes." },
      { num: "05.", title: "Final Review", desc: "Client review and final revisions within the approved project scope." },
      { num: "06.", title: "Launch", desc: "Deployment of completed website after final approval and milestone settlement." },
    ],
    timelineDesc: "Timeline begins after project confirmation, initial milestone payment, and receipt of brand assets.",
    clientResponsibilities: [
      "Company information and brand assets",
      "Product / service descriptions and pricing",
      "High-resolution logos, images and media",
      "Contact details and official corporate addresses",
      "Timely review and approvals during design stage",
      "Access to domain registrar or DNS if hosted externally",
    ],
    additionalRequirements: [
      "• E-commerce store and shopping cart",
      "• Custom payment gateway integrations",
      "• Online booking & appointment engines",
      "• Multi-language translations (Arabic/English)",
      "• Custom CRM and ERP API integrations",
      "• Interactive 3D visuals and micro-animations",
    ],
    technologiesTitle: "POSSIBLE TECHNOLOGIES INCLUDE:",
    technologies: [
      "• React / Next.js Framework",
      "• Node.js Backend Services",
      "• PostgreSQL / Modern Database",
      "• Headless CMS Architecture",
      "• Modern CSS3 & Motion Animations",
      "• Cloudflare / AWS Edge Deployment",
    ],
    contentRequirements: [
      "• Corporate profile and mission statement",
      "• High-resolution vector logo and brand guide",
      "• Product or service photography & media",
      "• Service descriptions and specifications",
      "• Legal documents, terms and privacy policy",
      "• Social media profile URLs and WhatsApp number",
    ],
    performanceStandardsTitle: "SEO & LOAD PERFORMANCE",
    performanceStandardsDesc: "The website will be developed following modern web vitals and search standards:",
    performanceStandards: [
      "On-page meta tags & keyword hierarchy",
      "Mobile-first responsive optimization",
      "Image compression & fast edge loading",
      "XML sitemaps & search engine indexation",
    ],
    infrastructureTitle: "DOMAIN & CLOUD HOSTING",
    infrastructureDesc: "Domain and hosting can be provided or managed by Next Media based on package:",
    infrastructureItems: [
      "Domain registration & DNS configuration",
      "High-performance cloud hosting environment",
      "SSL certificate deployment (HTTPS)",
      "Corporate email setup support",
    ],
    processStages8: [
      { stage: "STAGE 01", title: "DISCOVERY", desc: "Understanding the client's business, goals, and audience." },
      { stage: "STAGE 02", title: "PLANNING", desc: "Finalising website structure, sitemap, and technical stack." },
      { stage: "STAGE 03", title: "UI/UX DESIGN", desc: "Creating the visual prototypes and responsive layouts." },
      { stage: "STAGE 04", title: "CLIENT APPROVAL", desc: "Client reviews and approves the visual designs." },
      { stage: "STAGE 05", title: "DEVELOPMENT", desc: "Turning approved designs into clean, high-speed code." },
      { stage: "STAGE 06", title: "TESTING", desc: "Quality assurance across devices, forms, and speeds." },
      { stage: "STAGE 07", title: "FINAL REVIEW", desc: "Client verifies final site and provides launch approval." },
      { stage: "STAGE 08", title: "LAUNCH", desc: "Live deployment, SSL configuration, and handover." },
    ],
    supportScopeTitle: "MAINTENANCE & SUPPORT",
    supportScopeDesc: "After delivery, Next Media provides 30 days of basic technical support for the delivered website.",
    supportExclusions: [
      "• New features or page additions outside scope",
      "• Major layout redesigns after signoff",
      "• Third-party outages or client server changes",
      "• Content copywriting not provided in contract",
    ],
    securityTitle: "WEBSITE SECURITY",
    securityDesc: "Next Media follows industry-standard web security practices including HTTPS, sanitization, and firewalls.",
    securityPoints: [
      "• SSL 256-bit encryption for all data in transit",
      "• Form input sanitization against injection",
      "• Standard security headers and CORS policies",
    ],
    thirdPartyServices: [
      "• Domain registrars and DNS management",
      "• Cloud hosting providers and edge CDN",
      "• Third-party fonts, stock photos and icons",
      "• WhatsApp Web and external contact widgets",
    ],
  },

  seo: {
    slug: "seo",
    categoryName: "Search Engine Optimization & GEO Ranking",
    coverTagline: "SEARCH ENGINE OPTIMIZATION & GEO RANKING PROPOSAL",
    badgeText: "GOOGLE TOP RANK ENGINE",
    targetExperience: "Dominant Google Search & Local Maps Ranking",
    introText:
      "A data-driven Search Engine Optimization & GEO ranking strategy designed to maximize organic visibility on Google, outrank local competitors, capture high-intent buyer searches, and scale inbound enquiries.",
    projectOverviewTitle: "SEO STRATEGY OVERVIEW",
    projectOverviewDesc:
      "Based on the selected SEO package, Next Media will deploy a comprehensive organic search and Google Maps ranking campaign for:",
    projectObjectives: [
      "Rank high on Google Search for commercial target keywords",
      "Dominate Google Local 3-Pack and Google Maps in target regions",
      "Identify and optimize for high-conversion search queries",
      "Fix technical website issues and Core Web Vitals barriers",
      "Build authoritative local citations and industry backlinks",
      "Drive consistent organic enquiries without ad click costs",
      "Deliver transparent monthly ranking monitoring and ROI reports",
    ],
    methodologyTitle: "SEO EXECUTION METHODOLOGY",
    methodologySteps: ["Audit", "Keyword Strategy", "On-Page SEO", "Authority & Backlinks", "Monitor & Rank"],
    methodologyDesc:
      "The campaign is executed according to structured search algorithm guidelines and ethical white-hat SEO best practices.",
    scopeColumns: [
      { name: "Google Business Profile (GBP) Optimization", status: "✓ Included" },
      { name: "High-Intent Keyword Research & Mapping", status: "✓ Included" },
      { name: "On-Page Titles, Meta Tags & Headers", status: "Included" },
      { name: "Technical SEO & Crawl Error Rectification", status: "Included" },
      { name: "Google Maps & Local Citation Syndication", status: "Included" },
      { name: "Internal Linking & Content Architecture", status: "Included" },
      { name: "Schema Structured Data Optimization", status: "Included" },
      { name: "Competitor Gap & Backlink Analysis", status: "Included" },
      { name: "Monthly SERP Rank Tracking & Analytics", status: "Included" },
      { name: "Dedicated SEO Strategist Consultation", status: "Included" },
    ],
    includedDeliverablesTitle: "CORE SEO & LOCAL ASSETS",
    includedDeliverablesSubtitle: "Key optimization pillars included in your campaign",
    includedDeliverables: [
      "• Google Business Profile (GBP) Verification & Optimization",
      "• Commercial Keyword Priority Matrix & Target Clustering",
      "• Technical Site Audit & Core Web Vitals Optimization",
      "• Local Citation & NAP Directory Listings (UAE / GCC)",
      "• Google Maps Geotagging & Category Optimization",
      "• Monthly Organic Ranking Progress & Conversion Dashboard",
    ],
    processStages6: [
      { num: "01.", title: "Comprehensive Audit", desc: "In-depth review of existing website structure, indexation, penalties, and keyword footprint." },
      { num: "02.", title: "Keyword Intelligence", desc: "Identifying high-volume commercial keywords searched by active buyers in your market." },
      { num: "03.", title: "On-Page Optimization", desc: "Optimizing page titles, descriptions, headings, image alt texts, and semantic keyword density." },
      { num: "04.", title: "Technical Rectification", desc: "Fixing 404s, redirect chains, slow loading pages, sitemaps, and mobile responsiveness." },
      { num: "05.", title: "Local Authority Building", desc: "Optimizing Google Business Profile, submitting to business directories, and acquiring local citations." },
      { num: "06.", title: "Rank Tracking & Reporting", desc: "Monitoring weekly search position movements and delivering monthly performance insights." },
    ],
    timelineDesc: "SEO is an organic compounding process. Initial ranking improvements are typically seen within 30 to 60 days of technical implementation.",
    clientResponsibilities: [
      "Access to Google Search Console and Google Analytics",
      "Verification ownership access for Google Business Profile",
      "CMS or FTP/cPanel access to implement on-page technical fixes",
      "Timely approval of target keyword lists and meta descriptions",
      "Input regarding core high-margin services to prioritize",
    ],
    additionalRequirements: [
      "• Multi-country international SEO targeting",
      "• Dedicated monthly long-form blog article writing",
      "• Digital PR and high-tier media outreach backlinks",
      "• Additional Google Business Profile multi-location setups",
      "• Complete website redesign for SEO compliance",
    ],
    technologiesTitle: "SEO TOOLS & ANALYTICS STACK:",
    technologies: [
      "• Google Search Console & GA4",
      "• Ahrefs Enterprise SEO Suite",
      "• SEMrush Keyword Intelligence",
      "• Screaming Frog Technical SEO Spider",
      "• Google Tag Manager & Tracking",
      "• Schema.org Structured Data Markup",
    ],
    contentRequirements: [
      "• Priority services and target geographic markets",
      "• Existing keyword rankings or historical performance",
      "• Direct competitors in UAE and regional markets",
      "• High-resolution store or office photos for Google Maps",
      "• Consistent Business Name, Address, and Phone (NAP)",
    ],
    performanceStandardsTitle: "RANKING METRICS & ATTRIBUTION",
    performanceStandardsDesc: "We measure campaign success across organic visibility and commercial intent:",
    performanceStandards: [
      "Target keyword movement onto Google Page 1",
      "Google Maps 3-Pack impressions and direction requests",
      "Organic phone call clicks and form submission volume",
      "Overall organic traffic growth and domain authority",
    ],
    infrastructureTitle: "GOOGLE ASSETS & INTEGRATION",
    infrastructureDesc: "Next Media ensures seamless synchronization across Google's search ecosystem:",
    infrastructureItems: [
      "Google Business Profile verification and weekly updates",
      "XML Sitemap generation and continuous indexing",
      "Robots.txt directive optimization and crawl budget management",
      "Google Analytics 4 custom event conversion tagging",
    ],
    processStages8: [
      { stage: "STAGE 01", title: "TECHNICAL AUDIT", desc: "Deep crawl to uncover indexing barriers and code errors." },
      { stage: "STAGE 02", title: "KEYWORD MAPPING", desc: "Selecting high-intent search terms per service page." },
      { stage: "STAGE 03", title: "ON-PAGE FIXES", desc: "Rewriting meta tags, headers, and internal page links." },
      { stage: "STAGE 04", title: "SCHEMA SETUP", desc: "Injecting LocalBusiness and Service structured data." },
      { stage: "STAGE 05", title: "LOCAL MAPS BOOST", desc: "Optimizing Google Business profile and geo citations." },
      { stage: "STAGE 06", title: "AUTHORITY BUILDING", desc: "Securing authoritative industry and regional backlinks." },
      { stage: "STAGE 07", title: "MONITORING", desc: "Tracking daily ranking shifts across desktop and mobile." },
      { stage: "STAGE 08", title: "REPORT & STRATEGY", desc: "Monthly transparent report with actionable next-month roadmap." },
    ],
    supportScopeTitle: "ONGOING SEO CONSULTATION",
    supportScopeDesc: "During the campaign period, your dedicated SEO specialist continuously monitors algorithm updates and rank stability.",
    supportExclusions: [
      "• Website code redevelopment outside technical SEO tags",
      "• Google Ads pay-per-click management (separate service)",
      "• Penalty recoveries caused by unauthorized client changes",
    ],
    securityTitle: "ETHICAL WHITE-HAT COMPLIANCE",
    securityDesc: "All SEO techniques strictly adhere to Google's official Search Essentials guidelines to safeguard domain reputation.",
    securityPoints: [
      "• 100% white-hat organic techniques with zero spam automation",
      "• Safe, natural link acquisition without private blog networks",
      "• Transparent rank tracking verified directly via Google Console",
    ],
    thirdPartyServices: [
      "• Google Search Console & Google Maps APIs",
      "• Local UAE business directories and review portals",
      "• Third-party schema validation and crawler tools",
    ],
  },

  social: {
    slug: "social",
    categoryName: "Social Media Management & Brand Acceleration",
    coverTagline: "SOCIAL MEDIA MANAGEMENT & BRAND ACCELERATION PROPOSAL",
    badgeText: "CREATIVE CONTENT LAB",
    targetExperience: "Cohesive Social Brand Authority & Engagement",
    introText:
      "An integrated social media management and visual branding solution designed to establish a distinctive brand identity, captivate modern digital audiences with premium content, and turn followers into loyal paying customers.",
    projectOverviewTitle: "SOCIAL MEDIA STRATEGY OVERVIEW",
    projectOverviewDesc:
      "Next Media will design, produce, and manage a bespoke creative content strategy across your brand's digital channels:",
    projectObjectives: [
      "Build a consistent, premium visual feed aesthetic",
      "Produce engaging short-form video reels and viral content",
      "Develop monthly content calendars aligned with marketing targets",
      "Increase organic account reach, profile visits, and brand awareness",
      "Engage followers and promptly route inbound enquiries",
      "Curate trending audio, viral hashtags, and persuasive captions",
      "Provide transparent monthly social media performance reporting",
    ],
    methodologyTitle: "CREATIVE WORKFLOW",
    methodologySteps: ["Brand Discovery", "Content Planning", "Production & Shoot", "Review & Approval", "Publish & Grow"],
    methodologyDesc:
      "All creative designs and videos are presented for client review and approval prior to scheduled multi-platform publishing.",
    scopeColumns: [
      { name: "Social Media Management (Instagram & Facebook)", status: "✓ Included" },
      { name: "High-Impact Graphic Posts & Carousel Sets", status: "✓ Included" },
      { name: "Professional Edited Reels / TikTok Videos", status: "Included" },
      { name: "Content Calendar & Monthly Editorial Schedule", status: "Included" },
      { name: "Hashtag Research & Caption Copywriting", status: "Included" },
      { name: "Story Highlights & Bio Optimization", status: "Included" },
      { name: "Engagement Monitoring & Direct Inquiries", status: "Included" },
      { name: "Content Shoot Days (based on package)", status: "Included" },
      { name: "Monthly Reach & Growth Performance Reports", status: "Included" },
      { name: "Dedicated Social Media Content Manager", status: "Included" },
    ],
    includedDeliverablesTitle: "CREATIVE ASSETS & MONTHLY CONTENT",
    includedDeliverablesSubtitle: "Production assets delivered according to your selected package",
    includedDeliverables: [
      "• Bespoke Brand Feed Grid Layout & Color System",
      "• High-Converting Reel / Short Videos with Captions",
      "• Static Graphics & Multi-Slide Educational Carousels",
      "• Daily Story Concepts & Custom Highlight Covers",
      "• Trend-Hijacking Audio Curation & Viral Hooks",
      "• Monthly Analytics & Engagement Growth Dossier",
    ],
    processStages6: [
      { num: "01.", title: "Brand Voice Discovery", desc: "Defining brand visual tone, typography, color palettes, and audience personas." },
      { num: "02.", title: "Content Calendar Planning", desc: "Formulating a month-ahead schedule of educational, showcase, and promotional posts." },
      { num: "03.", title: "Content Creation & Shoot", desc: "Designing graphic carousels and shooting on-location dynamic video reels." },
      { num: "04.", title: "Copywriting & Viral Audio", desc: "Writing persuasive captions with clear calls-to-action and curated trending audio." },
      { num: "05.", title: "Client Approval Review", desc: "Client approves content batches through our preview portal before publishing." },
      { num: "06.", title: "Publishing & Engagement", desc: "Timed distribution at peak engagement hours and monitoring community feedback." },
    ],
    timelineDesc: "Monthly content calendars are submitted 5 business days prior to each new month for seamless review.",
    clientResponsibilities: [
      "Brand logo files, color codes, and existing marketing materials",
      "Access credentials or partner access to Meta Business Suite",
      "Access to office, facility, or products for scheduled shoot days",
      "Timely approval of monthly content calendars and video cuts",
      "Information regarding ongoing company promotions and events",
    ],
    additionalRequirements: [
      "• Additional on-location video shoot days",
      "• Influencer marketing collaboration management",
      "• Paid social media ad budget management",
      "• Professional photo shoot with commercial models",
      "• Community 24/7 direct message customer support",
    ],
    technologiesTitle: "CREATIVE PRODUCTION SUITE:",
    technologies: [
      "• Meta Business Suite Management",
      "• Adobe Premiere Pro & After Effects",
      "• Adobe Illustrator & Photoshop",
      "• Figma UI & Layout Creative System",
      "• CapCut Enterprise Video Editor",
      "• Metricool Social Analytics Engine",
    ],
    contentRequirements: [
      "• High-resolution logo in vector/PNG format",
      "• Brand imagery, staff photos, and product library",
      "• Key selling points and commercial differentiators",
      "• Upcoming seasonal offers and company milestones",
    ],
    performanceStandardsTitle: "ENGAGEMENT & AUDIENCE GROWTH",
    performanceStandardsDesc: "We track performance across organic engagement and commercial response:",
    performanceStandards: [
      "Follower growth & impression trajectory",
      "Engagement rate benchmarking vs competitors",
      "Story retention and interaction rate",
      "Inbound DM & enquiry conversion tracking",
    ],
    infrastructureTitle: "PLATFORM INTEGRATIONS",
    infrastructureDesc: "Next Media handles seamless setup across your social media footprint:",
    infrastructureItems: [
      "Instagram Professional Account setup & optimization",
      "Facebook Page & Meta Business Manager linking",
      "WhatsApp Business chat routing from bio",
      "TikTok & LinkedIn business channels coordination",
    ],
    processStages8: [
      { stage: "STAGE 01", title: "AESTHETICS", desc: "Auditing current presence and defining modern visual identity." },
      { stage: "STAGE 02", title: "STRATEGY", desc: "Building monthly themes, hooks, and content pillars." },
      { stage: "STAGE 03", title: "SHOOT DAY", desc: "Capturing high-quality video footage on location." },
      { stage: "STAGE 04", title: "POST-PRODUCTION", desc: "Editing reels with trending sounds, transitions, and subtitles." },
      { stage: "STAGE 05", title: "GRAPHIC DESIGN", desc: "Creating static posts, carousels, and story banners." },
      { stage: "STAGE 06", title: "APPROVAL", desc: "Client reviews and approves scheduled monthly calendar." },
      { stage: "STAGE 07", title: "BROADCAST", desc: "Automated timed publishing at peak audience hours." },
      { stage: "STAGE 08", title: "OPTIMIZATION", desc: "Monthly performance review and audience growth analysis." },
    ],
    supportScopeTitle: "ACCOUNT MANAGEMENT",
    supportScopeDesc: "Your dedicated Account Manager provides continuous creative support and monthly strategy realignment.",
    supportExclusions: [
      "• Crisis PR management outside normal business hours",
      "• Ad spend budgets payable directly to Meta/TikTok",
      "• Physical product shipping or order fulfillment",
    ],
    securityTitle: "ACCOUNT ACCESS & DATA PRIVACY",
    securityDesc: "Next Media uses official Meta Business Manager Partner access without requiring personal passwords.",
    securityPoints: [
      "• Secure agency partner access via Meta Business Manager",
      "• Client retains 100% full ownership of all social accounts",
      "• All creative assets provided in high resolution upon request",
    ],
    thirdPartyServices: [
      "• Meta (Instagram & Facebook) platform tools",
      "• Commercial royalty-free music licensing libraries",
      "• Social media scheduling and analytics engines",
    ],
  },

  ecommerce: {
    slug: "ecommerce",
    categoryName: "E-Commerce & Digital Storefront",
    coverTagline: "E-COMMERCE & DIGITAL STOREFRONT PROPOSAL",
    badgeText: "HIGH-CONVERSION STORE",
    targetExperience: "Frictionless E-Commerce Shopping & Checkout",
    introText:
      "A robust e-commerce storefront designed to showcase your complete product catalogue, provide lightning-fast checkout experiences, accept UAE & international payments, and automate order fulfillment.",
    projectOverviewTitle: "E-COMMERCE STORE OVERVIEW",
    projectOverviewDesc:
      "Next Media will build a high-performance e-commerce platform custom-engineered to scale sales for:",
    projectObjectives: [
      "Deliver an intuitive, frictionless digital shopping experience",
      "Integrate UAE and GCC payment gateways (Stripe, Tabby, Tamara)",
      "Provide comprehensive catalog search, filtering, and product details",
      "Automate inventory tracking, out-of-stock notices, and invoices",
      "Enable customer self-service accounts and order tracking",
      "Support promotional discount codes, bundles, and coupons",
      "Mobile-first layout optimized for fast impulse shopping",
    ],
    methodologyTitle: "STORE LAUNCH ROADMAP",
    methodologySteps: ["Architecture", "Store UI/UX", "Catalog & Gateways", "Cart & Checkout QA", "Launch & Training"],
    methodologyDesc:
      "The e-commerce platform is tested end-to-end including card processing, email receipts, and administrative fulfillment flows.",
    scopeColumns: [
      { name: "Custom E-Commerce Storefront Design", status: "✓ Included" },
      { name: "Complete Product Catalog & Categorization", status: "✓ Included" },
      { name: "Shopping Cart & Dynamic Cart Drawer", status: "Included" },
      { name: "One-Page High-Conversion Checkout", status: "Included" },
      { name: "Payment Gateway Integration (Stripe, Tabby, Tamara)", status: "Included" },
      { name: "Order Management & Customer Invoice System", status: "Included" },
      { name: "Inventory Sync & Low-Stock Alerts", status: "Included" },
      { name: "Customer Account Management & Order History", status: "Included" },
      { name: "Coupon, Discount & Promotional Engine", status: "Included" },
      { name: "WhatsApp Order Enquiry & Support Integration", status: "Included" },
      { name: "Google Analytics 4 E-Commerce Tracking", status: "Included" },
      { name: "30 Days Post-Launch Merchant Support", status: "Included" },
    ],
    includedDeliverablesTitle: "STORE CAPABILITIES & MODULES",
    includedDeliverablesSubtitle: "Core digital retail components included in your build",
    includedDeliverables: [
      "• Responsive Product Catalog & Dynamic Filtering",
      "• High-Converting Product Detail Pages (PDP) with Media Gallery",
      "• Secure Multi-Currency Shopping Cart & Fast Checkout",
      "• Integrated Payment Gateways & Apple Pay / Google Pay",
      "• Merchant Admin Order Fulfillment & Stock Dashboard",
      "• Automated Transactional Email & WhatsApp Alerts",
    ],
    processStages6: [
      { num: "01.", title: "Store Architecture", desc: "Structuring product taxonomy, variants, shipping zones, and currency settings." },
      { num: "02.", title: "E-Commerce UI/UX", desc: "Designing frictionless shopping pages, intuitive filters, and mobile-friendly carts." },
      { num: "03.", title: "Catalog & Gateway Setup", desc: "Configuring payment processors, VAT calculation rules, and shipping methods." },
      { num: "04.", title: "Checkout Optimization", desc: "Streamlining single-page checkout, guest checkout, and coupon systems." },
      { num: "05.", title: "End-to-End Testing", desc: "Testing live test-card transactions, inventory deductions, and notifications." },
      { num: "06.", title: "Merchant Training & Launch", desc: "Handover admin training for managing products, tracking orders, and live launch." },
    ],
    timelineDesc: "Timeline begins upon confirmation, initial milestone payment, and provision of the product catalog data.",
    clientResponsibilities: [
      "Product catalogue details (titles, descriptions, SKUs, prices, stock counts)",
      "High-resolution product imagery on clean or white backgrounds",
      "Merchant account approvals with payment gateways (Stripe, Tabby, etc.)",
      "Commercial license and bank details required for payment gateway verification",
      "Shipping delivery fees, courier partnerships, and return policies",
    ],
    additionalRequirements: [
      "• Custom ERP or POS inventory bidirectional synchronization",
      "• Automated courier dispatch API integration (Aramex, DHL, Fetchr)",
      "• Multi-currency automatic geolocation currency switching",
      "• B2B wholesale pricing tier logic with tax exempt verification",
      "• Subscription box recurring billing membership module",
    ],
    technologiesTitle: "E-COMMERCE PLATFORM STACK:",
    technologies: [
      "• Next.js Commerce / Modern Storefront Engine",
      "• Stripe / Checkout.com Gateway APIs",
      "• Buy-Now-Pay-Later (Tabby & Tamara)",
      "• PostgreSQL / Redis Cart Caching Layer",
      "• Automated Shipping & Courier API Integration",
      "• SSL 256-Bit Financial Grade Encryption",
    ],
    contentRequirements: [
      "• Product titles, descriptions, pricing, and variant details",
      "• Professional product imagery and video demonstrations",
      "• Store terms of service, privacy policy, and return policies",
      "• Merchant gateway API keys and credentials",
    ],
    performanceStandardsTitle: "CONVERSION & CHECKOUT STANDARDS",
    performanceStandardsDesc: "Our e-commerce builds prioritize high conversion speed and security:",
    performanceStandards: [
      "Sub-2 second product page load speeds",
      "Single-click Apple Pay & Google Pay checkout",
      "Abandoned cart recovery email triggers",
      "Full PCI-DSS compliance for customer safety",
    ],
    infrastructureTitle: "TRANSACTION SECURITY & BACKUPS",
    infrastructureDesc: "Enterprise hosting with financial-grade security safeguards:",
    infrastructureItems: [
      "PCI-DSS Level 1 compliant payment processing",
      "Automated daily order & inventory database backups",
      "CDN global asset caching for high peak traffic",
      "Dedicated transactional email delivery servers",
    ],
    processStages8: [
      { stage: "STAGE 01", title: "CATALOG PLANNING", desc: "Defining product attributes, variants, and shipping rules." },
      { stage: "STAGE 02", title: "STOREFRONT DESIGN", desc: "Creating modern UI tailored for product showcasing." },
      { stage: "STAGE 03", title: "CATALOG IMPORT", desc: "Uploading products, descriptions, and media." },
      { stage: "STAGE 04", title: "GATEWAY INTEGRATION", desc: "Connecting Stripe, Tabby, and local payment processors." },
      { stage: "STAGE 05", title: "CART & CHECKOUT", desc: "Optimizing coupon engine, VAT, and shipping calculations." },
      { stage: "STAGE 06", title: "TEST PURCHASES", desc: "Simulating live transactions, refund flows, and receipts." },
      { stage: "STAGE 07", title: "STAFF TRAINING", desc: "Training client team on order processing and inventory updates." },
      { stage: "STAGE 08", title: "GO LIVE", desc: "Launching live payment processing and public storefront." },
    ],
    supportScopeTitle: "MERCHANT SUPPORT & WARRANTY",
    supportScopeDesc: "Next Media provides 30 days of comprehensive merchant support covering order flows and gateway connections.",
    supportExclusions: [
      "• Payment gateway transaction fees charged by merchant banks",
      "• Third-party courier delivery delays or physical product damages",
      "• Manual bulk upload of new seasonal inventory not in contract",
    ],
    securityTitle: "PAYMENT DATA SECURITY",
    securityDesc: "Payment card details are tokenized directly via PCI-DSS Level 1 compliant processors and never stored locally.",
    securityPoints: [
      "• 100% tokenized credit card processing via Stripe/Tabby",
      "• Zero sensitive cardholder data stored on local servers",
      "• Automated SSL HTTPS encryption on all store and checkout pages",
    ],
    thirdPartyServices: [
      "• Payment gateways (Stripe, Apple Pay, Tabby, Tamara)",
      "• Automated shipping calculation APIs and courier trackers",
      "• Transactional SMS & WhatsApp delivery gateways",
    ],
  },

  marketing: {
    slug: "marketing",
    categoryName: "Digital Marketing & Performance Lead Generation",
    coverTagline: "DIGITAL MARKETING & PERFORMANCE ADVERTISING PROPOSAL",
    badgeText: "SCALE REVENUE FUNNEL",
    targetExperience: "Predictable, Scalable Paid Customer Acquisition",
    introText:
      "A performance-engineered digital advertising campaign designed to capture active buyer demand on Google Search, deploy laser-targeted Meta ad funnels, minimize cost-per-lead (CPL), and maximize return on ad spend (ROAS).",
    projectOverviewTitle: "PERFORMANCE MARKETING OVERVIEW",
    projectOverviewDesc:
      "Next Media will formulate, launch, and manage data-driven advertising campaigns focused on customer acquisition for:",
    projectObjectives: [
      "Target ready-to-buy customers through Google Search Ads",
      "Generate qualified prospect enquiries via Meta (FB & IG) Ads",
      "Produce high-converting ad copy and persuasive static/video creatives",
      "Build targeted landing pages optimized for high conversion rates",
      "Implement end-to-end conversion tracking and pixel telemetry",
      "Deploy retargeting sequences to convert hesitant visitors into buyers",
      "Continuous A/B testing to optimize cost per acquisition (CPA)",
    ],
    methodologyTitle: "PERFORMANCE CAMPAIGN CYCLE",
    methodologySteps: ["Market Audit", "Funnel Strategy", "Ad Creative Production", "Pixel & Tracking", "Launch & Scale"],
    methodologyDesc:
      "Campaigns are optimized weekly based on real-time CPA, conversion volume, and customer feedback metrics.",
    scopeColumns: [
      { name: "Google Search & Intent Campaign Management", status: "✓ Included" },
      { name: "Meta Ads Management (Facebook & Instagram)", status: "✓ Included" },
      { name: "High-Converting Ad Creative Designs & Copywriting", status: "Included" },
      { name: "Video Ad Cutdowns & Motion Hooks", status: "Included" },
      { name: "Audience Research & Competitor Ad Analysis", status: "Included" },
      { name: "Custom Landing Page Strategy & Wireframing", status: "Included" },
      { name: "Meta Pixel & Conversion API (CAPI) Integration", status: "Included" },
      { name: "Google Tag Manager Event Tracking", status: "Included" },
      { name: "Retargeting & Remarketing Audience Sequences", status: "Included" },
      { name: "Google Business Profile Local Promotion", status: "Included" },
      { name: "Weekly Bid Adjustments & Negative Keyword Pruning", status: "Included" },
      { name: "Detailed Monthly Performance & ROI Analytics", status: "Included" },
    ],
    includedDeliverablesTitle: "CAMPAIGN ASSETS & FUNNEL DELIVERABLES",
    includedDeliverablesSubtitle: "Advertising deliverables executed for your campaign",
    includedDeliverables: [
      "• Multi-Campaign Structure (Search Intent & Social Paid Funnels)",
      "• A/B Testing Ad Copy & Headline Variations",
      "• High-Resolution Creative Banner Packages (Static & Carousel)",
      "• Dynamic Video Hook & UGC Ad Creatives",
      "• Conversion-Tuned Lead Capture Funnel Architecture",
      "• Live Marketing KPI & Return-on-Ad-Spend (ROAS) Dashboard",
    ],
    processStages6: [
      { num: "01.", title: "Audience & Competitor Intelligence", desc: "Analyzing high-intent keywords, competitor ad creatives, and target demographics." },
      { num: "02.", title: "Funnel & Offer Structuring", desc: "Formulating compelling value propositions, lead magnets, and call-to-actions." },
      { num: "03.", title: "Creative Production & Copy", desc: "Designing high-CTR graphics, video hooks, and persuasive copywriting." },
      { num: "04.", title: "Tracking & Pixel Deployment", desc: "Configuring server-side Meta CAPI, Google Ads conversion tags, and GA4 events." },
      { num: "05.", title: "Campaign Launch & Optimization", desc: "A/B testing ad sets, pruning negative keywords, and reallocating budget to winners." },
      { num: "06.", title: "Scaling & ROI Reporting", desc: "Scaling high-performing ad sets and delivering transparent monthly return reports." },
    ],
    timelineDesc: "Campaign assets and pixel integrations are prepared within 7-10 business days prior to live campaign launch.",
    clientResponsibilities: [
      "Access permissions to Meta Ads Manager and Google Ads Account",
      "Provision of advertising budget paid directly to Google and Meta",
      "Clear feedback regarding lead quality to refine audience targeting",
      "Rapid sales follow-up on generated leads to maximize conversion ROI",
      "Provision of raw brand photos or videos for ad creative adaptation",
    ],
    additionalRequirements: [
      "• TikTok Ads and LinkedIn Sponsored Content campaigns",
      "• Multi-step custom landing page development and hosting",
      "• HubSpot, Zoho, or Salesforce automated CRM lead sync",
      "• Influencer whitelisting and creator content licensing",
    ],
    technologiesTitle: "ADVERTISING TECHNOLOGY STACK:",
    technologies: [
      "• Google Ads Manager (Search & PMax)",
      "• Meta Ads Manager (Facebook & Instagram)",
      "• Google Tag Manager & GA4 Event Tracking",
      "• Meta Conversion API (Server-Side CAPI)",
      "• Google Looker Studio Reporting",
      "• Hotjar / Heatmap User Journey Tracking",
    ],
    contentRequirements: [
      "• Target customer demographics and service priorities",
      "• Pricing offers, promotions, or introductory discounts",
      "• Historical ad performance data if previously active",
      "• Lead intake email addresses or sales team WhatsApp numbers",
    ],
    performanceStandardsTitle: "CAMPAIGN METRICS & GOALS",
    performanceStandardsDesc: "Performance marketing is judged by measurable revenue indicators:",
    performanceStandards: [
      "Target Cost Per Acquisition (CPA) benchmarks",
      "Click-Through Rate (CTR) optimization (2.5%+ goal)",
      "Quality Score optimization on Google Search keywords",
      "Return On Ad Spend (ROAS) scaling strategy",
    ],
    infrastructureTitle: "TRACKING & ACCOUNT OWNERSHIP",
    infrastructureDesc: "Complete client ownership and server-side accuracy:",
    infrastructureItems: [
      "Full client ownership of ad accounts and data",
      "Server-side tracking for 100% data accuracy",
      "CRM lead synchronization and instant email notifications",
      "Multi-user role access for internal company stakeholders",
    ],
    processStages8: [
      { stage: "STAGE 01", title: "RESEARCH", desc: "Auditing market demand and competitor positioning." },
      { stage: "STAGE 02", title: "FUNNEL DESIGN", desc: "Designing user journey from ad click to lead conversion." },
      { stage: "STAGE 03", title: "COPY & ART", desc: "Crafting high-CTR headlines and visual ad graphics." },
      { stage: "STAGE 04", title: "PIXEL TELEMETRY", desc: "Setting up Google Tag Manager and Meta Conversion API." },
      { stage: "STAGE 05", title: "CAMPAIGN LAUNCH", desc: "Publishing campaigns with controlled initial budget testing." },
      { stage: "STAGE 06", title: "A/B TESTING", desc: "Comparing creatives, audiences, and headlines against CPA." },
      { stage: "STAGE 07", title: "RETARGETING", desc: "Serving follow-up ads to warm prospects who visited." },
      { stage: "STAGE 08", title: "SCALE WINNERS", desc: "Increasing budget on winning ad sets to maximize total profit." },
    ],
    supportScopeTitle: "CONTINUOUS CAMPAIGN OPTIMIZATION",
    supportScopeDesc: "Your dedicated Performance Marketing Specialist manages daily bidding, budget allocation, and weekly adjustments.",
    supportExclusions: [
      "• Ad spend budgets paid directly to Meta or Google platforms",
      "• Direct sales closing of leads (handled by client's sales team)",
      "• Offline print advertising or physical promotional materials",
    ],
    securityTitle: "TRANSPARENT ACCOUNT ACCESS",
    securityDesc: "Client retains 100% admin ownership of Google Ads and Meta Ads accounts at all times.",
    securityPoints: [
      "• Agency accesses accounts via official Agency Partner delegation",
      "• Billing is paid directly by client to ad platforms without markup",
      "• Real-time live access to ad dashboards and conversion logs",
    ],
    thirdPartyServices: [
      "• Google Ads and Meta (Facebook/Instagram) advertising networks",
      "• Google Tag Manager and Google Analytics 4",
      "• Server-side tracking hosting infrastructure",
    ],
  },

  video: {
    slug: "video",
    categoryName: "Cinematic Video Production & Media Commercials",
    coverTagline: "CINEMATIC VIDEO PRODUCTION & COMMERCIALS PROPOSAL",
    badgeText: "4K CINEMATIC SUITE",
    targetExperience: "Broadcast-Grade 4K Commercial Video Production",
    introText:
      "A premium cinematic video production solution combining commercial creative direction, broadcast-grade camera rigs, licensed audio, and Hollywood color grading to establish undeniable brand prestige and elevate corporate storytelling.",
    projectOverviewTitle: "VIDEO PRODUCTION OVERVIEW",
    projectOverviewDesc:
      "Next Media will script, direct, shoot, and master high-end commercial video assets custom-tailored for:",
    projectObjectives: [
      "Capture brand authority with cinema-grade 4K/6K camera rigs",
      "Tell compelling stories through scripted creative directing",
      "Produce viral-ready short-form content for Instagram Reels & TikTok",
      "Capture aerial drone footage of facilities, projects, and events",
      "Engineer sound design with licensed music and voiceovers",
      "Deliver cinematic color grading matched to your brand identity",
      "Supply multi-platform aspect ratios (16:9, 9:16, 1:1)",
    ],
    methodologyTitle: "PRODUCTION PIPELINE",
    methodologySteps: ["Concept & Script", "Storyboarding", "Production Shoot Day", "Editing & Color Grade", "Master Delivery"],
    methodologyDesc:
      "All video productions follow industry cinema standards with professional lighting, audio recording, and post-production workflows.",
    scopeColumns: [
      { name: "Concept Ideation & Scriptwriting", status: "✓ Included" },
      { name: "Professional Storyboard Treatment", status: "✓ Included" },
      { name: "On-Location Shoot Day(s) with Director & DP", status: "Included" },
      { name: "Cinema Camera 4K/6K RAW Recording", status: "Included" },
      { name: "Studio Lighting & Wireless Audio Rig", status: "Included" },
      { name: "Aerial Drone 4K Videography", status: "Included" },
      { name: "Short-Form Reels / TikTok Video Edits", status: "Included" },
      { name: "High-Impact Brand Film / Commercial Edit", status: "Included" },
      { name: "Motion Graphics & Title Animations", status: "Included" },
      { name: "Licensed Commercial Music & Sound Design", status: "Included" },
      { name: "Davinci Resolve Hollywood Color Grading", status: "Included" },
      { name: "Multi-Platform Format Mastering (16:9, 9:16, 1:1)", status: "Included" },
    ],
    includedDeliverablesTitle: "PRODUCTION DELIVERABLES",
    includedDeliverablesSubtitle: "Final broadcast-ready video assets delivered",
    includedDeliverables: [
      "• High-End Commercial Brand Film (4K UHD 16:9 Master)",
      "• Edited Vertical Reels / TikTok Videos with Dynamic Captions (9:16)",
      "• Aerial Drone Cinematic Establishing Shots & Facility Overviews",
      "• Commercial Music Licensing Rights Certificate",
      "• Dynamic Title Cards & 2D Motion Graphics",
      "• Complete High-Resolution B-Roll Video Archive Handover",
    ],
    processStages6: [
      { num: "01.", title: "Concept & Scripting", desc: "Brainstorming creative angles, drafting scripts, and defining narrative structure." },
      { num: "02.", title: "Pre-Production & Planning", desc: "Storyboarding, location scouting, equipment prep, and shoot-day call sheets." },
      { num: "03.", title: "Shoot Day Execution", desc: "On-location filming with cinema camera rigs, lighting, and audio capture." },
      { num: "04.", title: "Assembly & Story Editing", desc: "Selecting top takes, crafting pacing, and syncing licensed musical tracks." },
      { num: "05.", title: "Color Grading & Sound", desc: "Hollywood-style color grading in DaVinci Resolve and sound design mastering." },
      { num: "06.", title: "Master Export & Delivery", desc: "Delivering UHD 4K files optimized for web, social media, and broadcast." },
    ],
    timelineDesc: "Pre-production takes 5-7 business days, followed by scheduled shoot day(s), with post-production delivery in 10-14 days.",
    clientResponsibilities: [
      "Location access and filming permits for commercial premises",
      "Brand spokespersons or staff members who will appear on camera",
      "Approval of creative script, voiceover copy, and storyboard",
      "Product samples or props needed on shoot day",
      "Timely feedback on rough cut and fine cut revision stages",
    ],
    additionalRequirements: [
      "• Professional actor / voiceover talent casting",
      "• Additional dedicated filming days and crew",
      "• Studio rental or set construction fees",
      "• 3D animation, CGI, or visual effects (VFX)",
      "• Same-day rush turnaround editing service",
    ],
    technologiesTitle: "CINEMA HARDWARE & EDITING SUITE:",
    technologies: [
      "• Sony FX6 / FX3 Cinema 4K/6K Rigs",
      "• DJI Mavic 3 Pro Cine Drone (4K/60fps)",
      "• Aputure & Nanlite Studio Lighting Equipment",
      "• Sennheiser Wireless Broadcast Lavaliers",
      "• DaVinci Resolve Studio Color Grading Suite",
      "• Adobe Premiere Pro & After Effects CC",
    ],
    contentRequirements: [
      "• High-resolution vector logo for title cards",
      "• Brand voice guidance and desired visual mood",
      "• Reference video examples of desired style",
      "• Key messages and talking points to feature",
    ],
    performanceStandardsTitle: "BROADCAST DELIVERY SPECIFICATIONS",
    performanceStandardsDesc: "All exports meet global cinema and streaming broadcast criteria:",
    performanceStandards: [
      "ProRes 422 HQ / H.264 / H.265 Master Codecs",
      "Standard 4K UHD (3840x2160) & 1080p outputs",
      "Broadcast-compliant audio loudness (-14 LUFS standard)",
      "Color-managed Rec.709 & HDR deliverables",
    ],
    infrastructureTitle: "ASSET STORAGE & CLOUD ARCHIVE",
    infrastructureDesc: "Secure high-speed delivery and project archiving:",
    infrastructureItems: [
      "Secure cloud delivery via high-speed download links",
      "Raw footage backup archive maintained for 60 days",
      "Commercial music licensing rights included in perpetuity",
      "Custom thumbnail & social cover art exports",
    ],
    processStages8: [
      { stage: "STAGE 01", title: "BRIEF & SCRIPT", desc: "Developing concept, storyboard, and approved script." },
      { stage: "STAGE 02", title: "CALL SHEETS", desc: "Scheduling crew, equipment, locations, and talent." },
      { stage: "STAGE 03", title: "4K SHOOT", desc: "Filming cinema-grade takes, interviews, and drone footage." },
      { stage: "STAGE 04", title: "ROUGH CUT", desc: "Sequencing narrative structure and syncing audio." },
      { stage: "STAGE 05", title: "CLIENT NOTES", desc: "Gathering client feedback on pacing and story flow." },
      { stage: "STAGE 06", title: "COLOR GRADE", desc: "DaVinci Resolve professional color calibration." },
      { stage: "STAGE 07", title: "SOUND DESIGN", desc: "Adding foley, mixing voiceover, and mastering audio." },
      { stage: "STAGE 08", title: "4K MASTERS", desc: "Exporting final video masters in multiple aspect ratios." },
    ],
    supportScopeTitle: "REVISIONS & MASTER HANDOVER",
    supportScopeDesc: "Includes 2 rounds of creative revisions within the approved storyboard scope before final master render.",
    supportExclusions: [
      "• Additional shoot days due to client cancellation of agreed schedule",
      "• Script rewrites requiring full re-shooting after filming is complete",
      "• Third-party actor or studio location rental expenses",
    ],
    securityTitle: "IP & ASSET OWNERSHIP",
    securityDesc: "Upon full payment, client holds 100% full commercial copyright to the delivered final video masters.",
    securityPoints: [
      "• Full commercial usage rights for television, web, and social media",
      "• Perpetual royalty-free commercial music sync licenses",
      "• High-resolution raw archival backup retained for 60 days",
    ],
    thirdPartyServices: [
      "• Commercial royalty-free music sync licensing agencies",
      "• Drone aviation airspace permits and flight certifications",
      "• Professional voiceover artist licensing agreements",
    ],
  },
};

/**
 * Resolves the appropriate CategoryProposalTemplate based on category name, category ID, or package name.
 */
export function resolveCategoryTemplate(categoryNameOrSlug?: string, packageName?: string): CategoryProposalTemplate {
  const c = (categoryNameOrSlug || "").toLowerCase();
  const p = (packageName || "").toLowerCase();

  // 1. Check for SEO
  if (c.includes("seo") || c.includes("geo") || p.includes("seo")) {
    return CATEGORY_TEMPLATES.seo;
  }

  // 2. Check for Video
  if (c.includes("video") || c.includes("film") || c.includes("reel") || c.includes("cinematic") || p.includes("video") || p.includes("reel")) {
    return CATEGORY_TEMPLATES.video;
  }

  // 3. Check for Social Media / Branding
  if (c.includes("social") || c.includes("brand") || c.includes("content") || p.includes("brand") || p.includes("content")) {
    return CATEGORY_TEMPLATES.social;
  }

  // 4. Check for E-commerce
  if (c.includes("commerce") || c.includes("shop") || c.includes("store") || c.includes("mini") || p.includes("ecom") || p.includes("shop")) {
    return CATEGORY_TEMPLATES.ecommerce;
  }

  // 5. Check for Digital Marketing
  if (c.includes("market") || c.includes("digital") || c.includes("ppc") || c.includes("ads") || p.includes("scale") || p.includes("growth")) {
    return CATEGORY_TEMPLATES.marketing;
  }

  // Default to Website Design & Development
  return CATEGORY_TEMPLATES.web;
}
