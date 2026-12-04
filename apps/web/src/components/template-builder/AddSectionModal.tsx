"use client";

import * as React from "react";
import {
  X,
  Plus,
  Layers,
  FileText,
  Table,
  CheckSquare,
  Milestone,
  Cpu,
  DollarSign,
  ShieldCheck,
  Lock,
  PenTool,
  Sparkles,
  Package,
  Puzzle,
} from "lucide-react";
import { TemplateSection, TemplateSectionType } from "./types";

interface AddSectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddSection: (section: TemplateSection) => void;
  categoryName: string;
}

interface PresetOption {
  type: TemplateSectionType;
  title: string;
  badge: string;
  description: string;
  icon: React.ElementType;
  defaultData: Partial<TemplateSection>;
}

const PRESET_OPTIONS: PresetOption[] = [
  {
    type: "cover",
    title: "Cover / Title Slide",
    badge: "Branding",
    description: "Executive cover slide with category badge, overline, and client subtitle.",
    icon: Layers,
    defaultData: {
      title: "OFFICIAL COMMERCIAL SPECIFICATION",
      subtitle: "Prepared exclusively for {{companyName}}",
      overline: "A DIVISION OF",
      brandName: "BEFIRST MEDIA PRODUCTIONS",
      badgeText: "PREMIUM SERVICE",
    },
  },
  {
    type: "executive_summary",
    title: "Executive Summary & Goals",
    badge: "Strategic",
    description: "Detailed overview of project goals, background, and key deliverables.",
    icon: FileText,
    defaultData: {
      title: "PROJECT OVERVIEW & STRATEGIC GOALS",
      subtitle: "Tailored execution for {{companyName}}",
      description: "A tailored digital solution designed to achieve commercial objectives and build institutional credibility.",
      objectives: [
        "Establish an authoritative market presence",
        "Generate high-intent qualified enquiries",
        "Provide mobile-first user navigation",
        "Support long-term scalable growth",
      ],
    },
  },
  {
    type: "package_specification",
    title: "Package & Inclusions Showcase",
    badge: "Core Solution",
    description: "Dynamic showcase of selected package, base price, and included feature points from database.",
    icon: Package,
    defaultData: {
      title: "PACKAGE SPECIFICATION & INCLUSIONS",
      subtitle: "Official deliverables for {{packageName}} ({{packagePrice}})",
      packageBadgeText: "PRIMARY CONTRACTED PACKAGE",
      packageHighlight: "Enterprise Grade Solution Architecture",
      showPackageFeatures: true,
    },
  },
  {
    type: "scope_matrix",
    title: "Scope of Work Table",
    badge: "Matrix",
    description: "Interactive matrix table showing deliverable items with status badges.",
    icon: Table,
    defaultData: {
      title: "SCOPE OF WORK & DELIVERABLES",
      subtitle: "Full commercial specification matrix",
      scopeRows: [
        { id: "row-1", deliverable: "Core Architecture & Design", status: "✓ Included", notes: "Custom design system" },
        { id: "row-2", deliverable: "Responsive Cross-Platform Build", status: "✓ Included", notes: "Mobile, tablet & desktop" },
        { id: "row-3", deliverable: "Quality Assurance & Stress Testing", status: "✓ Included", notes: "Multi-browser audit" },
        { id: "row-4", deliverable: "Domain & Cloud Deployment", status: "✓ Included", notes: "High speed edge CDN" },
      ],
    },
  },
  {
    type: "deliverables_grid",
    title: "Included Modules & Features",
    badge: "Grid",
    description: "Visual grid cards listing key pages, features, or project modules.",
    icon: CheckSquare,
    defaultData: {
      title: "INCLUDED MODULES & DELIVERABLES",
      subtitle: "Comprehensive feature package",
      deliverableItems: [
        { id: "item-1", title: "Primary Hero & Conversion Showcase", description: "High-impact visual showcase with call-to-actions" },
        { id: "item-2", title: "Services & Offerings Catalog", description: "Detailed module structure and specifications" },
        { id: "item-3", title: "Contact & Interactive Enquiry System", description: "Integrated lead capture and notification alerts" },
        { id: "item-4", title: "Corporate Profile & Authority Showcase", description: "About us, credentials, and institutional trust points" },
      ],
    },
  },
  {
    type: "methodology",
    title: "Methodology & Timeline Stages",
    badge: "Roadmap",
    description: "Step-by-step phased execution timeline with numbered stages.",
    icon: Milestone,
    defaultData: {
      title: "PROJECT EXECUTION METHODOLOGY",
      subtitle: "Phased milestone delivery framework",
      stages: [
        { id: "st-1", stageNumber: "01.", title: "Discovery & Planning", description: "Understanding requirements, branding assets, and commercial objectives." },
        { id: "st-2", stageNumber: "02.", title: "UI/UX Architecture", description: "Crafting wireframes, responsive prototypes, and visual designs." },
        { id: "st-3", stageNumber: "03.", title: "Implementation & Build", description: "Engineering clean, high-performance deliverables." },
        { id: "st-4", stageNumber: "04.", title: "QA Testing & Review", description: "Comprehensive testing across devices and security compliance." },
        { id: "st-5", stageNumber: "05.", title: "Client Approval & Launch", description: "Final client sign-off, live handover, and warranty kickoff." },
      ],
    },
  },
  {
    type: "tech_stack",
    title: "Tech Stack & Cloud Infrastructure",
    badge: "Engineering",
    description: "Showcase technical tools, software, cloud servers, and standards.",
    icon: Cpu,
    defaultData: {
      title: "TECHNOLOGY STACK & INFRASTRUCTURE",
      subtitle: "Enterprise grade architecture & security",
      technologies: [
        "• Modern High-Performance Frameworks",
        "• High-Speed Cloudflare CDN & Edge Routing",
        "• SSL Security (256-bit HTTPS Encryption)",
        "• Automated Daily Database Cloud Backups",
      ],
      infrastructureItems: [
        "Cloud Hosting & DNS Management",
        "Performance Optimization & Compression",
        "Multi-Layer Firewall & DDoS Mitigation",
        "Technical Documentation & Handover",
      ],
    },
  },
  {
    type: "addons_breakdown",
    title: "Custom Add-ons & Extensions",
    badge: "Enhancements",
    description: "Itemized breakdown table showing selected add-ons and dynamic pricing.",
    icon: Puzzle,
    defaultData: {
      title: "CUSTOM ADD-ONS & ENHANCEMENTS",
      subtitle: "Optional modules selected for {{companyName}}",
      showAddonsBreakdown: true,
      addonsTableStyle: "cards",
      emptyAddonsMessage: "No additional add-ons selected. All essential capabilities are fully bundled within {{packageName}}.",
    },
  },
  {
    type: "pricing_commercials",
    title: "Commercials & Milestone Terms",
    badge: "Financial",
    description: "Automatic or custom price calculation with 50/30/20 payment breakdown.",
    icon: DollarSign,
    defaultData: {
      title: "COMMERCIAL TERMS & MILESTONES",
      subtitle: "Transparent financial schedule for {{packageName}}",
      pricingMode: "auto",
      vatPercentage: 5,
      commercialNotes: "All deliverables are subject to the agreed milestones and signed acceptance.",
      paymentMilestones: [
        { percent: 50, label: "50% — Project Confirmation & Mobilisation" },
        { percent: 30, label: "30% — Prototype & Milestone Review" },
        { percent: 20, label: "20% — Final Delivery & Handover" },
      ],
    },
  },
  {
    type: "support_sla",
    title: "Support SLA & Warranty",
    badge: "SLA",
    description: "Warranty terms, support channels, response times, and inclusions.",
    icon: ShieldCheck,
    defaultData: {
      title: "POST-LAUNCH SUPPORT & WARRANTY",
      subtitle: "Guaranteed maintenance and technical assistance",
      supportDesc: "Next Media provides 30 days of complimentary technical warranty following project delivery.",
      supportInclusions: [
        "Bug fixes and performance monitoring",
        "Security updates and patch management",
        "Email & WhatsApp priority support",
      ],
      supportExclusions: [
        "New feature additions outside scope",
        "Major structural redesigns after signoff",
        "Third-party external outages",
      ],
    },
  },
  {
    type: "security_terms",
    title: "Security & Legal Ownership",
    badge: "Legal",
    description: "IP copyright handover, confidentiality, and data safety points.",
    icon: Lock,
    defaultData: {
      title: "IP COPYRIGHT & CONFIDENTIALITY",
      subtitle: "Commercial rights and client data protection",
      securityPoints: [
        "• Client retains 100% full commercial ownership upon final settlement.",
        "• Mutual Non-Disclosure Agreement (NDA) applies to all exchanged assets.",
        "• Safe, GDPR/UAE-compliant data handling practices.",
      ],
      thirdPartyServices: [
        "• Platform licensing terms remain under their respective vendor rules.",
        "• Custom domain and hosting ownership belongs directly to the client.",
      ],
    },
  },
  {
    type: "signatures",
    title: "Authorisation & Signatures",
    badge: "Signoff",
    description: "Formal sign-off blocks for agency and client representatives.",
    icon: PenTool,
    defaultData: {
      title: "AUTHORISATION & SIGNATURES",
      subtitle: "Mutual execution of proposal specification",
      authorisedRepresentative: "Next Media / BeFirst Media Productions",
      signatureTerms: "By signing below, the parties confirm acceptance of the scope of work, commercial terms, and milestone schedule.",
    },
  },
  {
    type: "custom_content",
    title: "Custom Text & Media Block",
    badge: "Flexible",
    description: "Free-form section with custom paragraphs, callouts, and banner images.",
    icon: Sparkles,
    defaultData: {
      title: "CUSTOM VALUE PROPOSITION",
      subtitle: "Bespoke section tailored for {{companyName}}",
      customBody: "Insert your custom proposal copy, client testimonials, case study highlights, or specific guarantees here. Supports dynamic tokens like {{clientName}} and {{packageName}}.",
      layout: "two_column",
      calloutText: "Every solution is backed by Next Media's high-standard execution guarantee.",
    },
  },
];

export function AddSectionModal({ isOpen, onClose, onAddSection, categoryName }: AddSectionModalProps) {
  if (!isOpen) return null;

  const handleSelectPreset = (preset: PresetOption) => {
    const newSection: TemplateSection = {
      id: `sec-${Date.now()}`,
      type: preset.type,
      title: preset.defaultData.title || preset.title,
      subtitle: preset.defaultData.subtitle,
      enabled: true,
      ...preset.defaultData,
    };
    onAddSection(newSection);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fade-in select-none">
      <div className="bg-[#06101f] border border-[#162f59] rounded-3xl w-full max-w-4xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-[#091730] border-b border-[#142848] flex items-center justify-between">
          <div>
            <h3 className="text-base font-black text-white flex items-center gap-2">
              <Plus className="w-5 h-5 text-sky-400" />
              <span>Add Custom Section Block</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Choose a modern pre-built block to insert into <strong className="text-sky-300">{categoryName}</strong> template.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Preset Cards Grid */}
        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-3.5 scrollbar-thin scrollbar-thumb-slate-800">
          {PRESET_OPTIONS.map((opt) => {
            const Icon = opt.icon;
            return (
              <div
                key={opt.type}
                onClick={() => handleSelectPreset(opt)}
                className="p-4 rounded-2xl bg-[#091830] hover:bg-[#0c2042] border border-[#142c54] hover:border-sky-500/50 shadow-md transition-all cursor-pointer group flex flex-col justify-between space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-400/20 text-sky-400 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-sky-500/20 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white group-hover:text-sky-300 transition-colors">
                        {opt.title}
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-snug mt-0.5">
                        {opt.description}
                      </p>
                    </div>
                  </div>
                  <span className="text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded-full bg-sky-950/70 text-sky-300 border border-sky-800/40 shrink-0">
                    {opt.badge}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[11px] pt-1 border-t border-slate-800/60">
                  <span className="text-slate-400 text-[10px]">Pre-configured &amp; Token Ready</span>
                  <span className="inline-flex items-center gap-1 font-bold text-sky-400 group-hover:translate-x-1 transition-transform">
                    <span>Add Block</span>
                    <Plus className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
