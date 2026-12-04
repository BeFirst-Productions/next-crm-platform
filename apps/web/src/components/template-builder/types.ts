export type TemplateSectionType =
  | "cover"
  | "executive_summary"
  | "package_specification"
  | "scope_matrix"
  | "deliverables_grid"
  | "methodology"
  | "tech_stack"
  | "addons_breakdown"
  | "pricing_commercials"
  | "support_sla"
  | "security_terms"
  | "custom_content"
  | "signatures"
  | "web_cover"
  | "web_about_services"
  | "web_project_overview"
  | "web_package_scope"
  | "web_development_delivery";

export interface ScopeMatrixRow {
  id: string;
  deliverable: string;
  status: string;
  notes?: string;
}

export interface MethodologyStage {
  id: string;
  stageNumber: string;
  title: string;
  description: string;
}

export interface DeliverableItem {
  id: string;
  title: string;
  description?: string;
  icon?: string;
}

export interface TemplateSection {
  id: string;
  type: TemplateSectionType;
  title: string;
  subtitle?: string;
  enabled: boolean;
  // Cover specific
  overline?: string;
  tagline?: string;
  badgeText?: string;
  brandName?: string;
  // Summary specific
  description?: string;
  objectives?: string[];
  // Package Specification specific
  packageBadgeText?: string;
  packageHighlight?: string;
  showPackageFeatures?: boolean;
  // Scope Matrix specific
  scopeRows?: ScopeMatrixRow[];
  // Deliverables specific
  deliverableItems?: DeliverableItem[];
  // Methodology specific
  stages?: MethodologyStage[];
  // Tech Stack specific
  technologies?: string[];
  infrastructureItems?: string[];
  // Addons Breakdown specific
  showAddonsBreakdown?: boolean;
  addonsTableStyle?: "table" | "cards";
  emptyAddonsMessage?: string;
  // Commercials & Pricing specific
  pricingMode?: "auto" | "custom";
  customPriceAmount?: number;
  paymentMilestones?: Array<{ percent: number; label: string; amount?: number }>;
  vatPercentage?: number;
  commercialNotes?: string;
  showMilestones?: boolean;
  showVatRow?: boolean;
  // Support & SLA specific
  supportDesc?: string;
  supportInclusions?: string[];
  supportExclusions?: string[];
  // Security & Legal specific
  securityPoints?: string[];
  thirdPartyServices?: string[];
  // Custom Content specific
  customBody?: string;
  layout?: "single" | "two_column" | "card_grid" | "image_text";
  imageUrl?: string;
  calloutText?: string;
  // Signatures specific
  authorisedRepresentative?: string;
  signatureTerms?: string;
  // Web Category Reference Specific fields
  aboutText1?: string;
  aboutText2?: string;
  servicesList?: string[];
  aboutImageUrl?: string;
  processSteps?: Array<{ stepNumber: string; title: string; iconType?: string }>;
  timelineConditions?: string[];
  packageScopeRows?: Array<{ scope: string; included: string }>;
  packageSpecificPages?: string[];
  // Visual Canvas Editor - Drag & Drop Positioning & Custom Elements
  elementOffsets?: Record<string, { x: number; y: number }>;
  elementGroups?: Record<string, string>;
  customCanvasElements?: Array<{
    id: string;
    type: "image" | "text" | "badge";
    x: number;
    y: number;
    width?: number;
    height?: number;
    content?: string;
    imageUrl?: string;
    zIndex?: number;
    groupId?: string;
  }>;
}

export interface CustomProposalTemplate {
  id: string;
  categoryId: string;
  categoryName: string;
  version: number;
  lastModified: string;
  sections: TemplateSection[];
  theme?: {
    primaryColor?: string;
    accentColor?: string;
    darkBackground?: string;
  };
}

export interface DynamicTokensData {
  clientName?: string;
  companyName?: string;
  email?: string;
  phone?: string;
  location?: string;
  industry?: string;
  packageName?: string;
  packagePrice?: number;
  packageBillingType?: string;
  packageFeatures?: string[];
  selectedAddons?: Array<{ id?: string; name: string; price: number; quantity?: number }>;
  subTotal?: number;
  vatAmount?: number;
  grandTotal?: number;
  proposalNumber?: string;
  proposalDate?: string;
  expectedDeliveryDate?: string;
  salesStaffName?: string;
  serviceCategory?: string;
  milestone50?: string;
  milestone30?: string;
  milestone20?: string;
}

export const AVAILABLE_TOKENS = [
  { token: "{{clientName}}", label: "Client Contact Person", example: "John Doe" },
  { token: "{{companyName}}", label: "Client Company Name", example: "Acme Enterprises" },
  { token: "{{packageName}}", label: "Selected Package Name", example: "Business Growth" },
  { token: "{{packagePrice}}", label: "Package Price (AED)", example: "AED 2,499.00" },
  { token: "{{packageBillingType}}", label: "Billing Cadence", example: "ONE_TIME" },
  { token: "{{packageFeaturesCount}}", label: "Included Features Count", example: "6 Features" },
  { token: "{{packageFeaturesList}}", label: "Features List (Summary)", example: "Responsive UI, SEO..." },
  { token: "{{addonsCount}}", label: "Selected Add-ons Count", example: "2 Add-ons" },
  { token: "{{addonsTotal}}", label: "Add-ons Subtotal", example: "AED 950.00" },
  { token: "{{addonsList}}", label: "Selected Add-ons Names", example: "WhatsApp Bot, Dual Lang" },
  { token: "{{grandTotal}}", label: "Grand Total (inc. VAT)", example: "AED 2,623.95" },
  { token: "{{subTotal}}", label: "Sub Total Amount", example: "AED 2,499.00" },
  { token: "{{vatAmount}}", label: "VAT 5% Amount", example: "AED 124.95" },
  { token: "{{milestone50}}", label: "50% Project Confirmation", example: "AED 1,311.98" },
  { token: "{{milestone30}}", label: "30% Milestone Review", example: "AED 787.19" },
  { token: "{{milestone20}}", label: "20% Final Handover", example: "AED 524.79" },
  { token: "{{proposalNumber}}", label: "Proposal Number", example: "PROP-2026-0001" },
  { token: "{{proposalDate}}", label: "Proposal Date", example: "17 Oct 2026" },
  { token: "{{expectedDeliveryDate}}", label: "Delivery Date", example: "20 Working Days" },
  { token: "{{serviceCategory}}", label: "Service Category", example: "Website Development" },
  { token: "{{salesStaffName}}", label: "Sales Representative", example: "Next Media Team" },
] as const;

/**
 * Replaces dynamic token placeholders in a string with actual proposal data
 */
export function interpolateTokens(text: string | undefined, data: DynamicTokensData): string {
  if (!text) return "";

  const grandTotal = Number(data.grandTotal || 0);
  const subTotal = Number(data.subTotal || 0);
  const vatAmount = Number(data.vatAmount || 0);
  const packagePrice = Number(data.packagePrice || 0);
  const addonsTotal = (data.selectedAddons || []).reduce((sum, item) => sum + (Number(item.price) || 0), 0);
  const addonsCount = (data.selectedAddons || []).length;
  const addonsList = (data.selectedAddons || []).map((a) => a.name).join(", ");
  const packageFeaturesCount = (data.packageFeatures || []).length;
  const packageFeaturesList = (data.packageFeatures || []).slice(0, 4).join(", ");

  const replacements: Record<string, string> = {
    "{{clientName}}": data.clientName || "Client",
    "{{companyName}}": data.companyName || "Client Company",
    "{{email}}": data.email || "info@client.com",
    "{{phone}}": data.phone || "—",
    "{{location}}": data.location || "UAE",
    "{{industry}}": data.industry || "General Commerce",
    "{{packageName}}": data.packageName || "Professional Package",
    "{{packagePrice}}": packagePrice ? `AED ${packagePrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}` : "AED 0.00",
    "{{packageBillingType}}": data.packageBillingType || "ONE_TIME",
    "{{packageFeaturesCount}}": `${packageFeaturesCount} Features`,
    "{{packageFeaturesList}}": packageFeaturesList || "Standard inclusions",
    "{{addonsCount}}": `${addonsCount} Add-on${addonsCount === 1 ? "" : "s"}`,
    "{{addonsTotal}}": `AED ${addonsTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}`,
    "{{addonsList}}": addonsList || "None",
    "{{subTotal}}": subTotal ? `AED ${subTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}` : "AED 0.00",
    "{{vatAmount}}": vatAmount ? `AED ${vatAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}` : "AED 0.00",
    "{{grandTotal}}": grandTotal ? `AED ${grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}` : "AED 0.00",
    "{{milestone50}}": data.milestone50 || `AED ${(grandTotal * 0.5).toLocaleString(undefined, { minimumFractionDigits: 2 })}`,
    "{{milestone30}}": data.milestone30 || `AED ${(grandTotal * 0.3).toLocaleString(undefined, { minimumFractionDigits: 2 })}`,
    "{{milestone20}}": data.milestone20 || `AED ${(grandTotal * 0.2).toLocaleString(undefined, { minimumFractionDigits: 2 })}`,
    "{{proposalNumber}}": data.proposalNumber || "PROP-2026-0001",
    "{{proposalDate}}": data.proposalDate || new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
    "{{expectedDeliveryDate}}": data.expectedDeliveryDate || "15 - 20 Working Days",
    "{{serviceCategory}}": data.serviceCategory || "Digital Services",
    "{{salesStaffName}}": data.salesStaffName || "Next Media Team",
  };

  let result = text;
  for (const [placeholder, val] of Object.entries(replacements)) {
    result = result.split(placeholder).join(val);
  }

  return result;
}
