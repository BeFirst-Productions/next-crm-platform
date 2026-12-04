"use client";

import * as React from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowLeft,
  Pencil,
  Check,
  Printer,
  Link2,
  ExternalLink,
  Layers,
  Building2,
  Package,
  Copy,
  CheckCheck,
  ShieldCheck,
} from "lucide-react";
import { ProposalDeckView, ProposalDeckData } from "@/components/proposal/ProposalDeckView";
import { useProposalStore, ALL_ADDONS, LEGACY_MOCK_ADDON_IDS } from "@/stores";
import {
  fetchPackages,
  fetchAddons,
  fetchCategories,
  type PackageItem,
  type AddonItem,
  type ServiceCategory,
} from "@/lib/catalog-api";

interface PackageMeta {
  id?: string;
  name: string;
  price: number;
  features: string[];
}

const PACKAGE_METADATA: Record<string, PackageMeta> = {
  basic: {
    name: "BASIC",
    price: 799,
    features: [
      "1-3 Responsive Web Pages",
      "Mobile First Optimisation",
      "Contact & Enquiry Form",
      "Standard Speed Setup",
      "Basic SEO Meta Tags",
    ],
  },
  starter: {
    name: "STARTER",
    price: 1499,
    features: [
      "Up to 5 Custom Pages",
      "Custom Modern UI/UX",
      "WhatsApp & Social Links",
      "Basic Admin Panel",
      "Google Analytics Setup",
    ],
  },
  business: {
    name: "BUSINESS",
    price: 2499,
    features: [
      "Up to 10 Custom Pages",
      "Interactive UI/UX Experience",
      "Dynamic Blog / News Module",
      "Lead Capture Integration",
      "Speed & Security Optimisation",
    ],
  },
  professional: {
    name: "PROFESSIONAL",
    price: 5500,
    features: [
      "10-15 Social Media Posts",
      "2 Dedicated Video Shoots",
      "Monthly SEO Audit",
      "Dedicated Account Manager",
      "24/7 Priority Support",
    ],
  },
  premium: {
    name: "PREMIUM",
    price: 6999,
    features: [
      "20+ Bespoke Pages",
      "Custom Micro-animations",
      "Advanced CMS & Admin",
      "Multi-language Setup",
      "1 Year Technical Support",
    ],
  },
  mini: {
    name: "MINI E-COMMERCE",
    price: 3999,
    features: [
      "Up to 50 Products",
      "Shopping Cart & Checkout",
      "Payment Gateway Integration",
      "Order Management",
      "Mobile Commerce Ready",
    ],
  },
  standard: {
    name: "STANDARD E-COMMERCE",
    price: 5999,
    features: [
      "Unlimited Products",
      "Advanced Inventory & Variants",
      "Multiple Payment Gateways",
      "Discount & Coupon System",
      "Custom Admin Dashboard",
    ],
  },
  growth: {
    name: "GROWTH MARKETING",
    price: 4499,
    features: [
      "Meta & Google Ads Management",
      "12 Social Media Creatives",
      "Conversion Tracking Setup",
      "Bi-Weekly Reporting",
      "A/B Ad Testing",
    ],
  },
  scale: {
    name: "SCALE MARKETING",
    price: 9999,
    features: [
      "Omnichannel Ad Strategy",
      "24 Video & Graphic Creatives",
      "Dedicated Media Buyer",
      "Weekly Strategy Calls",
      "Full CRM Funnel Automation",
    ],
  },
  "local-seo": {
    name: "LOCAL SEO",
    price: 799,
    features: [
      "Google Business Profile Optimisation",
      "Local Keyword Research",
      "On-Page SEO",
      "Basic Technical SEO",
      "Local Citation Strategy",
      "Google Maps Optimisation",
      "Monthly Ranking Monitoring",
      "Monthly Report",
    ],
  },
  "growth-seo": {
    name: "GROWTH SEO",
    price: 1499,
    features: [
      "Everything in LOCAL SEO",
      "Advanced Keyword Research",
      "Technical SEO",
      "On-Page Optimisation",
      "Content Optimisation",
      "Internal Linking",
      "Competitor SEO Analysis",
      "Local SEO",
      "Google Business Profile Management",
      "Monthly SEO Strategy",
      "Ranking Monitoring",
      "Monthly SEO Report",
    ],
  },
  "authority-seo": {
    name: "AUTHORITY SEO",
    price: 2499,
    features: [
      "Everything in GROWTH SEO",
      "Advanced Technical SEO",
      "High-value Keyword Strategy",
      "Content Strategy",
      "Competitor Gap Analysis",
      "Backlink Strategy",
      "Advanced Local SEO",
      "Conversion-Focused SEO",
      "Schema Optimisation",
      "Monthly SEO Consultation",
      "Detailed SEO Dashboard",
    ],
  },
  "brand-starter": {
    name: "BRAND STARTER",
    price: 999,
    features: [
      "Logo Design",
      "2 Logo Concepts",
      "Colour Palette",
      "Typography Selection",
      "Business Card Design",
      "Social Media Profile Setup",
      "Basic Brand Guide",
    ],
  },
  "business-identity": {
    name: "BUSINESS IDENTITY",
    price: 1999,
    features: [
      "Everything in BRAND STARTER",
      "4 Logo Concepts",
      "Logo Variations",
      "Complete Colour System",
      "Typography System",
      "Business Card",
      "Letterhead",
      "Email Signature",
      "Social Media Templates",
      "Brand Guidelines",
      "Brand Presentation",
    ],
  },
  "complete-brand": {
    name: "COMPLETE BRAND",
    price: 3499,
    features: [
      "Everything in BUSINESS IDENTITY",
      "Advanced Logo System",
      "Brand Guidelines",
      "Stationery Package",
      "Social Media Brand Kit",
      "Marketing Templates",
      "Presentation Template",
      "Corporate Profile Design",
      "Advertisement Templates",
      "Brand Application Examples",
      "Complete Brand Assets Package",
    ],
  },
  "content-starter": {
    name: "CONTENT STARTER",
    price: 799,
    features: [
      "1 Content Shoot",
      "4 Reels",
      "10 Edited Photos",
      "Basic Video Editing",
      "Social Media Formats",
      "Basic Creative Direction",
    ],
  },
  "content-growth": {
    name: "CONTENT GROWTH",
    price: 1499,
    features: [
      "2 Content Shoots",
      "8 Reels",
      "20 Edited Photos",
      "Creative Direction",
      "Script / Concept Planning",
      "Professional Editing",
      "Motion Graphics",
      "Social Media Formats",
      "Content Calendar",
    ],
  },
  "content-pro": {
    name: "CONTENT PRO",
    price: 2499,
    features: [
      "4 Content Shoots",
      "12 Reels",
      "40 Edited Photos",
      "Advanced Video Production",
      "Creative Direction",
      "Script Development",
      "Motion Graphics",
      "Product / Brand Videos",
      "Professional Editing",
      "Content Strategy",
      "Multiple Social Formats",
    ],
  },
  "lead-starter": {
    name: "LEAD STARTER",
    price: 1499,
    features: [
      "Meta Ads Management",
      "1 Lead Generation Campaign",
      "Audience Targeting",
      "Lead Form Integration",
      "Ad Copywriting",
      "Weekly Optimization",
      "Monthly Performance Report",
    ],
  },
  "lead-growth": {
    name: "LEAD GROWTH",
    price: 2499,
    features: [
      "Meta + Google Ads Setup",
      "3 Lead Generation Campaigns",
      "Custom Audience Creation",
      "Retargeting Campaigns",
      "A/B Ad Creative Testing",
      "CRM Lead Integration",
      "Bi-Weekly Reporting",
    ],
  },
  "lead-scale": {
    name: "LEAD SCALE",
    price: 4999,
    features: [
      "Omnichannel Lead Acquisition",
      "Unlimited Ad Campaigns",
      "Advanced Funnel Optimization",
      "Dedicated Media Buyer",
      "Custom Landing Page Review",
      "Weekly Strategy Calls",
      "Real-Time Reporting Dashboard",
    ],
  },
};

export default function ClientPortalProposalPage() {
  const {
    companyDetails,
    packageSelection,
    selectedAddonIds,
    savedProposalNumber,
    linkedLeadId,
    isDarkMode,
    toggleDarkMode,
  } = useProposalStore();

  const [dbPackages, setDbPackages] = React.useState<PackageItem[]>([]);
  const [dbAddons, setDbAddons] = React.useState<AddonItem[]>([]);
  const [dbCategories, setDbCategories] = React.useState<ServiceCategory[]>([]);
  const [copiedReference, setCopiedReference] = React.useState(false);

  React.useEffect(() => {
    let isMounted = true;
    Promise.all([
      fetchPackages().catch(() => []),
      fetchAddons().catch(() => []),
      fetchCategories().catch(() => []),
    ]).then(([pkgs, addons, cats]) => {
      if (isMounted) {
        if (pkgs && pkgs.length > 0) setDbPackages(pkgs);
        if (addons && addons.length > 0) setDbAddons(addons);
        if (cats && cats.length > 0) setDbCategories(cats);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  // Format delivery date
  const formattedDeliveryDate = React.useMemo(() => {
    if (!companyDetails.expectedDeliveryDate) return undefined;
    try {
      const date = new Date(companyDetails.expectedDeliveryDate);
      return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    } catch {
      return companyDetails.expectedDeliveryDate;
    }
  }, [companyDetails.expectedDeliveryDate]);

  // Active category derived directly from proposalStore packageSelection.category
  const activeCategory = React.useMemo(() => {
    const storeCat = packageSelection.category;
    if (storeCat) {
      const directMatch = dbCategories.find((c) => c.id === storeCat);
      if (directMatch) return directMatch;

      const nameMatch = dbCategories.find(
        (c) => c.name.toLowerCase() === storeCat.toLowerCase()
      );
      if (nameMatch) return nameMatch;

      const slug = storeCat.toLowerCase();
      const slugMatch = dbCategories.find((c) => {
        const cn = c.name.toLowerCase();
        if ((slug === "web" || slug === "website") && (cn.includes("web") || cn.includes("site"))) return true;
        if (slug === "seo" && (cn.includes("seo") || cn.includes("geo"))) return true;
        if ((slug === "social" || slug === "social-media") && (cn.includes("social") || cn.includes("media"))) return true;
        if ((slug === "ecom" || slug === "ecommerce") && (cn.includes("ecom") || cn.includes("store") || cn.includes("commerce"))) return true;
        if ((slug === "market" || slug === "marketing") && (cn.includes("market") || cn.includes("growth") || cn.includes("ads"))) return true;
        if ((slug === "video" || slug === "production") && (cn.includes("video") || cn.includes("cinematic") || cn.includes("shoot"))) return true;
        return false;
      });
      if (slugMatch) return slugMatch;
    }

    const targetKey = (
      packageSelection.ecommerce ||
      packageSelection.tier ||
      "professional"
    ).toLowerCase();

    if (targetKey.includes("seo")) {
      const seo = dbCategories.find((c) => c.name.toLowerCase().includes("seo"));
      if (seo) return seo;
    }
    if (
      targetKey.includes("video") ||
      targetKey.includes("reel") ||
      targetKey.includes("cinematic") ||
      targetKey.includes("short")
    ) {
      const vid = dbCategories.find((c) => c.name.toLowerCase().includes("video"));
      if (vid) return vid;
    }
    if (
      targetKey.includes("brand") ||
      targetKey.includes("content") ||
      targetKey.includes("lead")
    ) {
      const sm = dbCategories.find(
        (c) =>
          c.name.toLowerCase().includes("social") ||
          c.name.toLowerCase().includes("brand")
      );
      if (sm) return sm;
    }
    if (
      targetKey.includes("market") ||
      targetKey.includes("growth") ||
      targetKey.includes("scale")
    ) {
      const dm = dbCategories.find((c) => c.name.toLowerCase().includes("market"));
      if (dm) return dm;
    }
    if (targetKey.includes("ecom") || targetKey.includes("mini")) {
      const ecom = dbCategories.find(
        (c) =>
          c.name.toLowerCase().includes("e-com") ||
          c.name.toLowerCase().includes("mini")
      );
      if (ecom) return ecom;
    }

    const web = dbCategories.find((c) => c.name.toLowerCase().includes("web"));
    if (web) return web;

    return dbCategories[0] || null;
  }, [packageSelection, dbCategories]);

  // Match package from DB or fallback
  const packageInfo = React.useMemo(() => {
    const targetKey = (
      packageSelection.ecommerce ||
      packageSelection.tier ||
      "professional"
    ).toLowerCase();

    const activeCatId = activeCategory?.id;
    const activeCatName = activeCategory?.name?.toLowerCase() || "";

    const categoryPackages = dbPackages.filter((p) => {
      if (activeCatId && (p.categoryId === activeCatId || p.category?.id === activeCatId)) return true;
      if (activeCatName && p.category?.name) {
        const pCatName = p.category.name.toLowerCase();
        if (pCatName === activeCatName) return true;
        if (activeCatName.includes("web") && pCatName.includes("web")) return true;
        if (activeCatName.includes("seo") && pCatName.includes("seo")) return true;
        if (activeCatName.includes("social") && pCatName.includes("social")) return true;
        if (activeCatName.includes("market") && pCatName.includes("market")) return true;
        if (activeCatName.includes("video") && pCatName.includes("video")) return true;
      }
      return false;
    });

    const pool = categoryPackages.length > 0 ? categoryPackages : dbPackages;

    if (pool.length > 0) {
      const match =
        pool.find((p) => {
          const id = p.id.toLowerCase();
          const name = p.name.toLowerCase();
          return id === targetKey || id === `pkg-${targetKey}` || name === targetKey;
        }) ||
        pool.find((p) => {
          const id = p.id.toLowerCase();
          const name = p.name.toLowerCase();
          const parts = id.replace("pkg-", "").split("-");
          return parts.includes(targetKey) || id.endsWith(`-${targetKey}`) || name.includes(targetKey);
        }) ||
        pool.find((p) => p.id.toLowerCase().includes(targetKey));

      if (match) {
        const feats =
          match.features && match.features.length > 0
            ? match.features.filter((f) => f.included).map((f) => f.featureName)
            : PACKAGE_METADATA[targetKey]?.features || [];

        return {
          id: match.id,
          name: match.name,
          price: Number(match.price) || 0,
          features: feats,
        };
      }
    }

    if (packageSelection.ecommerce && PACKAGE_METADATA[packageSelection.ecommerce]) {
      return PACKAGE_METADATA[packageSelection.ecommerce];
    }
    if (packageSelection.tier && PACKAGE_METADATA[packageSelection.tier]) {
      return PACKAGE_METADATA[packageSelection.tier];
    }
    return PACKAGE_METADATA.professional;
  }, [packageSelection, dbPackages, activeCategory]);

  // Selected add-ons
  const selectedAddonsList = React.useMemo(() => {
    const activeCatId = activeCategory?.id;
    const activeCatName = (activeCategory?.name || packageSelection.category || "").toLowerCase();

    return selectedAddonIds
      .filter((id) => !LEGACY_MOCK_ADDON_IDS.has(id))
      .map((id) => {
        const dbMatch = dbAddons.find((a) => a.id === id);
        if (dbMatch) {
          if (activeCatId && dbMatch.categoryId && dbMatch.categoryId !== activeCatId) {
            return null;
          }
          return {
            id: dbMatch.id,
            name: dbMatch.name,
            price: Number(dbMatch.price) || 0,
          };
        }
        const staticMatch = ALL_ADDONS.find((a) => a.id === id);
        if (staticMatch) {
          if (staticMatch.category) {
            const isWeb = (activeCatName.includes("web") || activeCatName.includes("e-com")) && staticMatch.category === "web";
            const isMarketing = (activeCatName.includes("market") || activeCatName.includes("social") || activeCatName.includes("brand")) && staticMatch.category === "marketing";
            const isSeo = activeCatName.includes("seo") && staticMatch.category === "seo";
            const isMedia = activeCatName.includes("video") && staticMatch.category === "media";
            if (!isWeb && !isMarketing && !isSeo && !isMedia && staticMatch.category !== "tech") {
              return null;
            }
          }
          return {
            id: staticMatch.id,
            name: staticMatch.name,
            price: staticMatch.price,
          };
        }
        return null;
      })
      .filter(Boolean) as { id: string; name: string; price: number }[];
  }, [selectedAddonIds, dbAddons, activeCategory, packageSelection.category]);

  const packagePrice = packageInfo.price;
  const addonsTotal = selectedAddonsList.reduce((sum, item) => sum + item.price, 0);
  const subTotal = packagePrice + addonsTotal;
  const vatAmount = subTotal * 0.05;
  const grandTotal = subTotal + vatAmount;

  const currentProposalNumber = savedProposalNumber || "PROP-2026-0001";

  const proposalDeckData: ProposalDeckData = React.useMemo(() => ({
    clientName: companyDetails.contactPerson || "Client",
    companyName: companyDetails.companyName || "Client Company",
    email: companyDetails.emailAddress || "info@client.com",
    phone: companyDetails.contactNumber || "—",
    location: companyDetails.location || "UAE",
    industry: companyDetails.industry || "General",
    packageName: packageInfo.name,
    packagePrice: packagePrice,
    packageFeatures: packageInfo.features,
    selectedAddons: selectedAddonsList,
    subTotal,
    vatAmount,
    grandTotal,
    proposalNumber: currentProposalNumber,
    proposalDate: new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }),
    expectedDeliveryDate: formattedDeliveryDate || undefined,
    projectDescription: companyDetails.projectDescription,
    additionalNotes: companyDetails.additionalNotes,
    serviceCategory: activeCategory?.name || packageSelection.category || "Website Development",
  }), [
    companyDetails,
    packageInfo,
    packagePrice,
    selectedAddonsList,
    subTotal,
    vatAmount,
    grandTotal,
    currentProposalNumber,
    formattedDeliveryDate,
    activeCategory,
    packageSelection.category,
  ]);

  const handleCopyReference = () => {
    if (typeof navigator !== "undefined") {
      navigator.clipboard.writeText(`#${currentProposalNumber}`);
      setCopiedReference(true);
      setTimeout(() => setCopiedReference(false), 2000);
    }
  };

  const milestone50 = (grandTotal * 0.5).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const milestone30 = (grandTotal * 0.3).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const milestone20 = (grandTotal * 0.2).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <div className="min-h-screen bg-[#050b14] text-slate-100 flex flex-col font-sans select-none antialiased">
      {/* ==================================================================== */}
      {/* TOP HEADER: BRANDING, STEPPER & THEME TOGGLE */}
      {/* ==================================================================== */}
      <header className="w-full border-b border-[#11223b] bg-[#071120] px-4 sm:px-8 py-3.5 flex items-center justify-between sticky top-0 z-30 transition-colors shadow-lg">
        {/* Logo */}
        <Link href="/dashboard" className="flex items-center gap-2 group">
          <img
            src="/logo.svg"
            alt="nEXT Branding | Marketing"
            className="h-8 sm:h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
          />
        </Link>

        {/* Center Breadcrumb Stepper */}
        <div className="hidden md:flex items-center gap-3.5 text-xs font-semibold text-slate-400">
          <Link
            href="/client-portal/company-details"
            className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>Company Details</span>
          </Link>
          <span className="text-slate-600">›</span>

          <Link
            href="/client-portal/packages"
            className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>Packages</span>
          </Link>
          <span className="text-slate-600">›</span>

          <Link
            href="/client-portal/add-ons"
            className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>Add-ons</span>
          </Link>
          <span className="text-slate-600">›</span>

          <Link
            href="/client-portal/review"
            className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>Review</span>
          </Link>
          <span className="text-slate-600">›</span>

          {/* Step 5: Proposal & Deck (Active Dot) */}
          <div className="flex items-center gap-1.5 text-white font-bold">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00a3ff] shadow-[0_0_8px_#00a3ff]" />
            <span className="text-white">Proposal &amp; Live Deck</span>
          </div>
        </div>

        {/* Right: Theme Toggle Switch */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleDarkMode}
            className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-[#00a3ff] transition-colors duration-200 ease-in-out focus:outline-none"
            title="Toggle theme"
          >
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                isDarkMode ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>
      </header>

      {/* ==================================================================== */}
      {/* MAIN WORKSPACE: 2-COLUMN SPLIT (DETAILS LEFT, LIVE PREVIEW RIGHT)    */}
      {/* ==================================================================== */}
      <main className="max-w-[1760px] mx-auto w-full px-3 sm:px-6 lg:px-8 py-5 sm:py-7 flex-1">
        {/* Page Top Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 gap-4 border-b border-[#112440] mb-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold font-mono bg-cyan-950/70 border border-cyan-500/40 text-cyan-300">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span>#{currentProposalNumber}</span>
              </span>

              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-950/70 text-emerald-300 border border-emerald-500/30">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Verified Proposal</span>
              </span>

              {linkedLeadId && (
                <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-semibold bg-[#0d2138] border border-sky-800/40 text-sky-200">
                  <Link2 className="w-3.5 h-3.5 text-sky-400" />
                  <span>Lead:</span>
                  <strong className="text-white">{companyDetails.companyName || "Connected"}</strong>
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Official Proposal &amp; Executive Live Deck
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Commercial specification for{" "}
              <strong className="text-white">{companyDetails.companyName || "Client"}</strong>.
              Review terms on the left or interact with the full 24-slide presentation on the right.
            </p>
          </div>

          {/* Quick Header Actions */}
          <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
            <button
              type="button"
              onClick={handleCopyReference}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0b172a] hover:bg-[#112340] border border-[#1b345f] text-slate-200 hover:text-white text-xs font-semibold transition cursor-pointer shadow-sm"
              title="Copy Proposal Reference"
            >
              {copiedReference ? (
                <>
                  <CheckCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-300">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-sky-400" />
                  <span>Copy #{currentProposalNumber}</span>
                </>
              )}
            </button>

            <Link
              href="/client-portal/review"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0b172a] hover:bg-[#112340] border border-[#1b345f] text-slate-200 hover:text-white text-xs font-semibold transition cursor-pointer shadow-sm"
            >
              <Pencil className="w-3.5 h-3.5 text-sky-400" />
              <span>Modify Details</span>
            </Link>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#00a3ff] to-[#007fe0] hover:from-[#0092e0] hover:to-[#0070c0] text-white text-xs font-bold transition cursor-pointer shadow-lg shadow-sky-500/20"
              title="Print or export current proposal"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </div>

        {/* 2-Column Split Layout */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* ================================================================ */}
          {/* LEFT COLUMN: COMMERCIAL DETAILS & CONFIGURATION (5 COLS)        */}
          {/* ================================================================ */}
          <div className="xl:col-span-5 space-y-5">
            {/* CARD 1: CLIENT & STAKEHOLDER COORDINATES */}
            <div className="rounded-3xl border border-[#142642] bg-[#081220] p-5 sm:p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#14233c]">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-cyan-400" />
                  <h3 className="text-xs font-black tracking-wider uppercase text-white">
                    Client &amp; Stakeholder Details
                  </h3>
                </div>
                <Link
                  href="/client-portal/company-details"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-sky-600/40 hover:border-sky-400 bg-sky-950/30 hover:bg-sky-900/40 text-sky-400 hover:text-white text-[11px] font-semibold transition"
                >
                  <Pencil className="w-3 h-3" />
                  <span>Edit</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Contact Person
                  </span>
                  <p className="font-semibold text-slate-100 mt-0.5">
                    {companyDetails.contactPerson || "Not provided"}
                  </p>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Company Name
                  </span>
                  <p className="font-semibold text-white mt-0.5">
                    {companyDetails.companyName || "Client Company"}
                  </p>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Email Address
                  </span>
                  <p className="font-semibold text-slate-200 mt-0.5 break-all">
                    {companyDetails.emailAddress || "—"}
                  </p>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Phone / Mobile
                  </span>
                  <p className="font-semibold text-slate-200 mt-0.5">
                    {companyDetails.contactNumber || "—"}
                  </p>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Location &amp; Jurisdiction
                  </span>
                  <p className="font-semibold text-slate-200 mt-0.5">
                    {companyDetails.location || "Dubai, UAE"}
                  </p>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Industry Sector
                  </span>
                  <p className="font-semibold text-slate-200 mt-0.5">
                    {companyDetails.industry || "General Commerce"}
                  </p>
                </div>

                {companyDetails.requiredServices && (
                  <div className="sm:col-span-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Services Scope
                    </span>
                    <p className="font-medium text-cyan-300 mt-0.5">
                      {companyDetails.requiredServices}
                    </p>
                  </div>
                )}

                {formattedDeliveryDate && (
                  <div className="sm:col-span-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Target Delivery Date
                    </span>
                    <p className="font-semibold text-emerald-400 mt-0.5">
                      {formattedDeliveryDate}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* CARD 2: SELECTED SOLUTION PACKAGE */}
            <div className="rounded-3xl border-2 border-[#00a3ff]/80 bg-[#09172e] p-5 sm:p-6 shadow-xl relative overflow-hidden space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#142d54]">
                <div className="flex items-center gap-2">
                  <Package className="w-4 h-4 text-[#00a3ff]" />
                  <span className="text-xs font-black tracking-wider uppercase text-white">
                    Selected Package
                  </span>
                  <span className="text-[10px] font-bold text-sky-400 bg-sky-950/80 px-2 py-0.5 rounded border border-sky-500/30">
                    {activeCategory?.name || packageSelection.category || "Service"}
                  </span>
                </div>
                <Link
                  href="/client-portal/packages"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#00a3ff]/60 hover:border-[#00a3ff] bg-sky-500/10 hover:bg-sky-500/25 text-[#00a3ff] hover:text-white text-[11px] font-semibold transition"
                >
                  <Pencil className="w-3 h-3" />
                  <span>Change</span>
                </Link>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div>
                  <h2 className="text-xl font-black text-white tracking-tight uppercase">
                    {packageInfo.name}
                  </h2>
                  <span className="text-xs text-slate-400 block mt-0.5">
                    Category: {activeCategory?.name || packageSelection.category || "General"}
                  </span>
                </div>
                <div className="text-2xl font-black text-[#00a3ff] font-mono tracking-tight shrink-0">
                  AED {packagePrice.toLocaleString()}
                </div>
              </div>

              {/* Deliverables Feature List */}
              <div className="space-y-2 pt-2 text-xs border-t border-[#142d54]">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                  Deliverables &amp; Inclusions:
                </span>
                {packageInfo.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-slate-200">
                    <Check className="w-3.5 h-3.5 text-[#00a3ff] stroke-[3] shrink-0" />
                    <span className="font-medium text-slate-200">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CARD 3: CUSTOM ADD-ONS */}
            <div className="rounded-3xl border border-[#142642] bg-[#081220] p-5 sm:p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#14233c]">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-purple-400" />
                  <h3 className="text-xs font-black tracking-wider uppercase text-white">
                    Custom Add-on Modules ({selectedAddonsList.length})
                  </h3>
                </div>
                <Link
                  href="/client-portal/add-ons"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-purple-500/40 hover:border-purple-400 bg-purple-950/30 hover:bg-purple-900/40 text-purple-300 hover:text-white text-[11px] font-semibold transition"
                >
                  <Pencil className="w-3 h-3" />
                  <span>Modify</span>
                </Link>
              </div>

              {selectedAddonsList.length > 0 ? (
                <div className="space-y-2 text-xs">
                  {selectedAddonsList.map((addon) => (
                    <div
                      key={addon.id}
                      className="flex justify-between items-center p-2.5 rounded-xl bg-[#0b182b] border border-[#182a47] text-slate-200"
                    >
                      <span className="font-medium truncate pr-2">{addon.name}</span>
                      <span className="font-mono font-bold text-white shrink-0">
                        AED {addon.price.toLocaleString()}
                      </span>
                    </div>
                  ))}
                  <div className="flex justify-between items-center pt-2 text-xs text-slate-400 font-semibold">
                    <span>Add-ons Subtotal:</span>
                    <span className="font-mono text-purple-300 font-bold">
                      AED {addonsTotal.toLocaleString()}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="p-3.5 rounded-2xl bg-[#0b172a] border border-dashed border-[#1a335c] text-center text-xs text-slate-400">
                  <span>No add-ons selected. Base package deliverables only.</span>
                </div>
              )}
            </div>

            {/* CARD 4: COMMERCIAL TERMS & MILESTONE SCHEDULE */}
            <div className="rounded-3xl border border-[#142642] bg-[#081220] p-5 sm:p-6 shadow-xl space-y-4">
              <h3 className="text-xs font-black tracking-wider uppercase text-white pb-3 border-b border-[#14233c]">
                Commercials &amp; Milestone Schedule
              </h3>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between items-center text-slate-400">
                  <span>Package Base Investment:</span>
                  <span className="font-mono text-slate-200">
                    AED {packagePrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="flex justify-between items-center text-slate-400">
                  <span>Add-on Customizations:</span>
                  <span className="font-mono text-slate-200">
                    AED {addonsTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="flex justify-between items-center text-slate-400">
                  <span>Subtotal:</span>
                  <span className="font-mono text-slate-200">
                    AED {subTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="flex justify-between items-center text-slate-400">
                  <span>UAE Standard VAT (5%):</span>
                  <span className="font-mono text-slate-200">
                    AED {vatAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>

                <div className="pt-2 border-t border-[#14233c] flex justify-between items-baseline">
                  <span className="text-xs font-bold text-white uppercase tracking-wider">
                    Total Investment:
                  </span>
                  <span className="text-2xl font-black text-[#00a3ff] font-mono tracking-tight">
                    AED {grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              </div>

              {/* 3-Phase Milestone Grid */}
              <div className="pt-3 border-t border-[#14233c] space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-sky-400 block">
                  3-Phase Payment Schedule (50% / 30% / 20%)
                </span>
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2.5 rounded-xl bg-[#09172e] border border-[#162d54]">
                    <div className="font-black text-[#00a3ff] text-sm">50%</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">Confirmation</div>
                    <div className="font-mono font-bold text-[11px] text-white mt-1">AED {milestone50}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#09172e] border border-[#162d54]">
                    <div className="font-black text-[#00a3ff] text-sm">30%</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">Development</div>
                    <div className="font-mono font-bold text-white text-[11px] mt-1">AED {milestone30}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#09172e] border border-[#162d54]">
                    <div className="font-black text-[#00a3ff] text-sm">20%</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">Final Handover</div>
                    <div className="font-mono font-bold text-white text-[11px] mt-1">AED {milestone20}</div>
                  </div>
                </div>
                <p className="text-[11px] text-slate-400 italic pt-1">
                  Includes 30 days post-launch warranty &amp; technical assistance.
                </p>
              </div>
            </div>

            {/* ACTION BAR BUTTONS */}
            <div className="p-5 rounded-3xl bg-[#081220] border border-[#142642] shadow-xl flex flex-col sm:flex-row items-center justify-between gap-3">
              <Link
                href="/client-portal/review"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-[#182f54] hover:border-slate-500 bg-[#0a1628] hover:bg-[#0d1c33] text-slate-300 hover:text-white text-xs font-semibold transition cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Review</span>
              </Link>

              <div className="flex items-center gap-2.5 w-full sm:w-auto flex-wrap">
                {linkedLeadId && (
                  <Link
                    href={`/dashboard/leads/${linkedLeadId}`}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-500/40 text-emerald-300 font-bold text-xs transition shadow-md"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>View in Leads</span>
                  </Link>
                )}

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#00a3ff] to-[#007fe0] hover:from-[#0092e0] hover:to-[#0070c0] text-white font-bold text-xs shadow-lg shadow-sky-500/25 transition cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save PDF</span>
                </button>
              </div>
            </div>
          </div>

          {/* ================================================================ */}
          {/* RIGHT COLUMN: LIVE EMBEDDED PROPOSAL DECK PREVIEW (7 COLS)       */}
          {/* ================================================================ */}
          <div className="xl:col-span-7 xl:sticky xl:top-20 space-y-3">
            {/* Live Deck Preview Container */}
            <div className="h-[calc(100vh-140px)] min-h-[720px] rounded-3xl overflow-hidden border border-[#162f59] bg-[#030812] shadow-2xl flex flex-col">
              <ProposalDeckView
                data={proposalDeckData}
                embedded={true}
                initialMode="document"
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
