"use client";

import * as React from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Building2,
  User,
  Mail,
  Phone,
  MapPin,
  Globe,
  Instagram,
  Star,
  DollarSign,
  CheckCircle2,
  UserCheck,
  FileText,
  Edit,
  Trash2,
  ExternalLink,
  Copy,
  Check,
  Calendar,
  AlertCircle,
  RefreshCw,
  TrendingUp,
  Share2,
  ChevronRight,
  AlertTriangle,
  Package,
  MessageSquare,
  Clock,
  Sparkles,
  ShieldCheck,
  Save,
  Briefcase,
  Layers,
  Eye,
  Printer,
  Plus,
} from "lucide-react";
import type { LeadDto, LeadStatus } from "@next-digital-crm/shared-types";
import { ProposalDeckView, ProposalDeckData } from "@/components/proposal/ProposalDeckView";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DatePicker } from "@/components/ui/DatePicker";
import { ConvertLeadModal } from "@/components/leads/ConvertLeadModal";
import { DetailViewSkeleton } from "@/components/ui/Skeleton";
import { useToast } from "@/hooks/useToast";
import {
  fetchLeadById,
  updateLead,
  deleteLead,
  convertLead,
} from "@/lib/leads-api";

// ── Pipeline Definition ──────────────────────────────────────────────────────
const PIPELINE_STEPS: Array<{
  id: LeadStatus;
  label: string;
  short: string;
  stepNumber: number;
}> = [
  { id: "NEW", label: "New Lead", short: "New", stepNumber: 1 },
  { id: "CONTACTED", label: "Contacted", short: "Contacted", stepNumber: 2 },
  { id: "INTERESTED", label: "Interested", short: "Interested", stepNumber: 3 },
  { id: "PROPOSAL_SENT", label: "Proposal Sent", short: "Proposal", stepNumber: 4 },
  { id: "NEGOTIATION", label: "Negotiation", short: "Negotiate", stepNumber: 5 },
  { id: "WON", label: "Won Deal", short: "Won", stepNumber: 6 },
];

const STATUS_BADGES: Record<
  string,
  { label: string; color: string; bg: string; border: string; dot: string }
> = {
  NEW: {
    label: "New Prospect",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/30",
    dot: "bg-blue-400",
  },
  CONTACTED: {
    label: "Contacted",
    color: "text-sky-400",
    bg: "bg-sky-500/10",
    border: "border-sky-500/30",
    dot: "bg-sky-400",
  },
  QUALIFIED: {
    label: "Qualified",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/30",
    dot: "bg-cyan-400",
  },
  INTERESTED: {
    label: "Interested",
    color: "text-teal-400",
    bg: "bg-teal-500/10",
    border: "border-teal-500/30",
    dot: "bg-teal-400",
  },
  FOLLOW_UP: {
    label: "Follow-up",
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/30",
    dot: "bg-indigo-400",
  },
  PROPOSAL_SENT: {
    label: "Proposal Sent",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/30",
    dot: "bg-purple-400",
  },
  NEGOTIATION: {
    label: "Negotiation",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/30",
    dot: "bg-amber-400",
  },
  WON: {
    label: "Won Deal",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
    dot: "bg-emerald-400",
  },
  CLIENT: {
    label: "Registered Client",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
    dot: "bg-emerald-400",
  },
  LOST: {
    label: "Lost",
    color: "text-rose-400",
    bg: "bg-rose-500/10",
    border: "border-rose-500/30",
    dot: "bg-rose-400",
  },
  NOT_INTERESTED: {
    label: "Not Interested",
    color: "text-slate-400",
    bg: "bg-slate-500/10",
    border: "border-slate-500/30",
    dot: "bg-slate-400",
  },
};

type TabType = "overview" | "proposals" | "audit" | "notes" | "all";

export default function LeadDetailPage() {
  const params = useParams();
  const router = useRouter();
  const toast = useToast();

  const id =
    typeof params?.id === "string"
      ? params.id
      : Array.isArray(params?.id)
      ? params.id[0]
      : "";

  // Core Data State
  const [lead, setLead] = React.useState<LeadDto | null>(null);
  const [isLoading, setIsLoading] = React.useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = React.useState<boolean>(false);
  const [error, setError] = React.useState<string | null>(null);

  // Active Workspace Tab
  const [activeTab, setActiveTab] = React.useState<TabType>("overview");

  // Proposal Deck Preview Modal State
  const [selectedDeckData, setSelectedDeckData] = React.useState<ProposalDeckData | null>(null);

  // Interactive Quick Note State
  const [quickNotes, setQuickNotes] = React.useState<string>("");
  const [isSavingNotes, setIsSavingNotes] = React.useState<boolean>(false);

  // Interactive Follow-up Date State
  const [scheduledFollowUpDate, setScheduledFollowUpDate] = React.useState<string>("");
  const [isUpdatingFollowUp, setIsUpdatingFollowUp] = React.useState<boolean>(false);

  // Status & Actions State
  const [isUpdatingStatus, setIsUpdatingStatus] = React.useState<boolean>(false);
  const [isConvertModalOpen, setIsConvertModalOpen] = React.useState<boolean>(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = React.useState<boolean>(false);
  const [isDeleting, setIsDeleting] = React.useState<boolean>(false);

  // Copy Feedback
  const [copiedField, setCopiedField] = React.useState<string | null>(null);

  const handleOpenDeck = (p: any) => {
    const pkgItem = p.items?.find((i: any) => i.itemType === "PACKAGE") || p.items?.[0];
    const addonItems = p.items?.filter((i: any) => i.itemType === "ADDON") || [];
    const grandTotal = Number(p.total) || 0;
    const subTotal = Number(p.subtotal) || (grandTotal / 1.05);
    const vatAmount = Number(p.tax) || (grandTotal - subTotal);

    // Dynamic Package Features extracted from Database relations:
    const dbFeatures = pkgItem?.package?.features || (lead?.recommendedPackage as any)?.features || [];
    const packageFeatures: string[] = dbFeatures
      .filter((f: any) => f.included !== false)
      .map((f: any) => (f.featureValue ? `${f.featureName}: ${f.featureValue}` : f.featureName));

    if (packageFeatures.length === 0) {
      const pkgNameLower = (pkgItem?.name || lead?.recommendedPackage?.name || "").toLowerCase();
      if (pkgNameLower.includes("basic") || pkgNameLower.includes("starter")) {
        packageFeatures.push(
          "1-5 Responsive Web Pages",
          "Mobile-First UI/UX Optimisation",
          "Contact & Enquiry Lead Capture Form",
          "Standard Cloud Delivery & SSL",
          "Basic Technical SEO Meta Setup"
        );
      } else if (pkgNameLower.includes("business") || pkgNameLower.includes("growth")) {
        packageFeatures.push(
          "Up to 10 Custom Web Pages",
          "Interactive UI/UX Experience",
          "Dynamic Blog & News Module",
          "Lead Capture Funnel & WhatsApp Bot",
          "Speed & Security Optimisation",
          "30 Days Post-Launch Warranty"
        );
      } else {
        packageFeatures.push(
          "Bespoke System Architecture & Design",
          "Interactive Component Ecosystem",
          "Custom Admin Management Panel",
          "Multi-Platform Integration & Testing",
          "Dedicated Project Manager & Warranty"
        );
      }
    }

    const selectedAddons = addonItems.map((a: any) => ({
      id: a.addonId || a.id,
      name: a.name || a.addon?.name || "Custom Add-on",
      price: Number(a.total || a.unitPrice || a.addon?.price || 0),
      quantity: Number(a.quantity) || 1,
    }));

    const deckData: ProposalDeckData = {
      clientName: lead?.contactPerson || "Client Representative",
      companyName: lead?.companyName || "Valued Client",
      email: lead?.email || undefined,
      phone: lead?.phone || undefined,
      location: lead?.location || undefined,
      industry: lead?.industry || undefined,
      packageName: pkgItem?.name || lead?.recommendedPackage?.name || "Digital Transformation Solution",
      packagePrice: Number(pkgItem?.unitPrice || pkgItem?.total || lead?.recommendedPackage?.price || grandTotal),
      packageFeatures,
      selectedAddons,
      subTotal,
      vatAmount,
      grandTotal,
      proposalNumber: p.proposalNumber,
      proposalDate: new Date(p.createdAt).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      expectedDeliveryDate: lead?.expectedDeliveryDate || undefined,
      projectDescription: lead?.projectDescription || undefined,
      additionalNotes: lead?.additionalNotes || undefined,
      salesStaffName: lead?.assignedStaff?.name || lead?.createdBy?.name || "Next Media Team",
      salesStaffEmail: lead?.assignedStaff?.email || "sales@nextmedia.ae",
      serviceCategory: lead?.servicesRequired || undefined,
    };
    setSelectedDeckData(deckData);
  };

  const loadLead = React.useCallback(
    async (silent = false) => {
      if (!id) return;
      if (silent) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }
      setError(null);

      try {
        const data = await fetchLeadById(id);
        setLead(data);
        setQuickNotes(data.remarks || data.additionalNotes || "");
        setScheduledFollowUpDate(data.followUpDate ? data.followUpDate.split("T")[0] : "");
      } catch (err: any) {
        setError(err.message || "Failed to load lead details.");
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [id]
  );

  React.useEffect(() => {
    loadLead();
  }, [loadLead]);

  const handleCopyText = (text: string, fieldName: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    toast.success("Copied to clipboard", text);
    setTimeout(() => {
      setCopiedField(null);
    }, 2000);
  };

  const handleStatusChange = async (newStatus: LeadStatus) => {
    if (!lead || !lead.id || isUpdatingStatus) return;
    setIsUpdatingStatus(true);
    try {
      const updated = await updateLead(lead.id, { status: newStatus });
      setLead((prev) => (prev ? { ...prev, status: updated.status } : null));
      toast.success("Status Updated", `Pipeline moved to ${newStatus}`);
    } catch (err: any) {
      toast.error("Failed to update status", err.message || "An error occurred");
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  const handleSaveNotes = async () => {
    if (!lead || !lead.id || isSavingNotes) return;
    setIsSavingNotes(true);
    try {
      await updateLead(lead.id, { remarks: quickNotes });
      setLead((prev) => (prev ? { ...prev, remarks: quickNotes } : null));
      toast.success("Notes Saved", "Lead record updated with your latest notes.");
    } catch (err: any) {
      toast.error("Save Failed", err.message || "Could not save notes");
    } finally {
      setIsSavingNotes(false);
    }
  };

  const handleUpdateFollowUp = async () => {
    if (!lead || !lead.id || isUpdatingFollowUp) return;
    setIsUpdatingFollowUp(true);
    try {
      await updateLead(lead.id, {
        followUpDate: scheduledFollowUpDate ? new Date(scheduledFollowUpDate).toISOString() : undefined,
      });
      setLead((prev) =>
        prev
          ? {
              ...prev,
              followUpDate: scheduledFollowUpDate ? new Date(scheduledFollowUpDate).toISOString() : null,
            }
          : null
      );
      toast.success(
        "Follow-up Scheduled",
        scheduledFollowUpDate ? `Next action set for ${scheduledFollowUpDate}` : "Follow-up schedule cleared"
      );
    } catch (err: any) {
      toast.error("Update Failed", err.message || "Could not update follow-up date");
    } finally {
      setIsUpdatingFollowUp(false);
    }
  };

  const handleExecuteConvert = async (
    leadId: string,
    payload: { billingAddress?: string; conversionValue?: number; notes?: string }
  ) => {
    try {
      await convertLead(leadId, payload);
      toast.success(
        "Lead Successfully Converted!",
        `${lead?.companyName || "Lead"} is now an active registered Client.`
      );
      await loadLead(true);
    } catch (err: any) {
      toast.error("Conversion Failed", err.message || "Could not convert lead.");
      throw err;
    }
  };

  const handleDeleteLead = async () => {
    if (!lead || !lead.id) return;
    setIsDeleting(true);
    try {
      await deleteLead(lead.id);
      toast.success("Lead Deleted", `${lead.companyName} removed from database.`);
      router.push("/dashboard/leads");
    } catch (err: any) {
      toast.error("Delete Failed", err.message || "Please try again.");
      setIsDeleting(false);
      setIsDeleteModalOpen(false);
    }
  };

  // ---------------------------------------------------------------------------
  // Loading State
  // ---------------------------------------------------------------------------
  if (isLoading) {
    return <DetailViewSkeleton />;
  }

  // ---------------------------------------------------------------------------
  // Error / Not Found State
  // ---------------------------------------------------------------------------
  if (error || !lead) {
    return (
      <div className="max-w-md mx-auto my-16 p-8 rounded-3xl bg-[#0b1424] border border-[#1b2f56] text-center space-y-5 shadow-2xl">
        <div className="w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center mx-auto shadow-inner">
          <AlertCircle className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-white tracking-tight">Record Not Accessible</h2>
          <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
            {error || "The lead you requested cannot be located in the current workspace or was purged."}
          </p>
        </div>
        <Link
          href="/dashboard/leads"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-all shadow-lg shadow-blue-600/30 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Lead Directory</span>
        </Link>
      </div>
    );
  }

  // Derived Variables
  const isConverted =
    lead.conversionStatus === "CONVERTED" ||
    lead.status === "CLIENT" ||
    !!lead.client;

  const statusConfig =
    STATUS_BADGES[lead.status] || {
      label: lead.status,
      color: "text-slate-300",
      bg: "bg-slate-800",
      border: "border-slate-700",
      dot: "bg-slate-400",
    };

  const activePipelineIndex = PIPELINE_STEPS.findIndex(
    (stage) => stage.id === lead.status
  );

  // Compute initials for the company logo monogram
  const companyInitials = lead.companyName
    ? lead.companyName
        .split(" ")
        .slice(0, 2)
        .map((w) => w[0]?.toUpperCase())
        .join("")
    : "LD";

  // Calculate Average Digital Score
  const hasAuditData =
    typeof lead.websiteScore === "number" || typeof lead.instagramScore === "number";
  const auditScores = [
    typeof lead.websiteScore === "number" ? lead.websiteScore : null,
    typeof lead.instagramScore === "number" ? lead.instagramScore : null,
  ].filter((s): s is number => s !== null);
  const avgAuditScore =
    auditScores.length > 0
      ? (auditScores.reduce((a, b) => a + b, 0) / auditScores.length).toFixed(1)
      : null;

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-20 animate-fade-in select-none">
      {/* ===================================================================== */}
      {/* 1. TOP STICKY COMMAND & BREADCRUMB BAR */}
      {/* ===================================================================== */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#08101e]/80 backdrop-blur-md p-3 rounded-2xl border border-[#162544] shadow-lg sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/leads"
            className="p-2 rounded-xl bg-[#0d182e] border border-[#1c3058] text-slate-400 hover:text-white hover:border-blue-500/50 hover:bg-[#132446] transition-all cursor-pointer shadow-sm group"
            title="Return to Lead Directory"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          </Link>

          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Link href="/dashboard" className="hover:text-slate-200 transition-colors">
              CRM
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <Link href="/dashboard/leads" className="hover:text-slate-200 transition-colors">
              Leads
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="font-mono text-cyan-400 font-bold bg-cyan-950/40 border border-cyan-800/40 px-2 py-0.5 rounded text-[11px]">
              {lead.customLeadId || "LED-NEW"}
            </span>
            <span className="text-slate-200 font-semibold truncate max-w-[160px] hidden sm:inline">
              {lead.companyName}
            </span>
          </div>
        </div>

        {/* Global Action CTAs */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => loadLead(true)}
            disabled={isRefreshing}
            className="p-2 rounded-xl bg-[#0d182e] border border-[#1c3058] text-slate-400 hover:text-white hover:border-slate-500 transition-colors cursor-pointer"
            title="Refresh Real-Time Data"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin text-cyan-400" : ""}`}
            />
          </button>

          {!isConverted && (
            <Button
              variant="default"
              size="sm"
              onClick={() => setIsConvertModalOpen(true)}
              className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-3.5 shadow-md shadow-emerald-600/30 flex items-center gap-1.5 cursor-pointer"
            >
              <UserCheck className="w-4 h-4" />
              <span>Convert to Client</span>
            </Button>
          )}

          <Link
            href={`/client-portal/company-details?leadId=${lead.id}`}
            className="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-sky-600/20 transition-all cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Generate Proposal</span>
          </Link>

          <Link
            href={`/dashboard/leads/${lead.id}/edit`}
            className="px-3 py-1.5 rounded-xl bg-[#0f1d35] hover:bg-[#162a4d] border border-[#213761] text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Edit className="w-3.5 h-3.5 text-sky-400" />
            <span>Edit</span>
          </Link>

          <button
            onClick={() => setIsDeleteModalOpen(true)}
            className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 text-rose-400 transition-colors cursor-pointer"
            title="Delete Record"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 2. EXECUTIVE HERO HEADER BANNER */}
      {/* ===================================================================== */}
      <div className="relative p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-[#0c162b] via-[#091122] to-[#080e1b] border border-[#1b2f56] shadow-2xl overflow-hidden">
        {/* Ambient background glows */}
        <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-blue-500/10 rounded-full blur-3xl pointer-events-none -mr-32 -mt-32" />
        <div className="absolute bottom-0 left-1/3 w-[350px] h-[350px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none -mb-32" />

        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Company Brand Monogram & Key Badges */}
          <div className="flex items-start sm:items-center gap-4 sm:gap-5">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-blue-700/30 via-cyan-600/20 to-blue-500/10 border-2 border-blue-500/30 text-white font-extrabold text-xl sm:text-2xl flex items-center justify-center shrink-0 shadow-xl shadow-blue-900/30 tracking-wider">
              {companyInitials}
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-mono text-xs font-bold text-cyan-400 bg-cyan-950/60 border border-cyan-800/50 px-2.5 py-0.5 rounded-lg shadow-sm">
                  {lead.customLeadId || "LED-NEW"}
                </span>

                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-semibold border ${statusConfig.bg} ${statusConfig.color} ${statusConfig.border}`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${statusConfig.dot} animate-pulse`} />
                  {isConverted ? "REGISTERED CLIENT" : statusConfig.label}
                </span>

                {lead.priority && (
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider ${
                      lead.priority === "HIGH" || lead.priority === "URGENT"
                        ? "bg-rose-500/15 text-rose-300 border border-rose-500/30"
                        : lead.priority === "MEDIUM"
                        ? "bg-amber-500/15 text-amber-300 border border-amber-500/30"
                        : "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                    }`}
                  >
                    {lead.priority} Priority
                  </span>
                )}

                {lead.industry && (
                  <span className="text-xs text-slate-300 font-medium bg-[#111e37] border border-[#1e345e] px-2.5 py-0.5 rounded-lg">
                    {lead.industry}
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-none">
                {lead.companyName}
              </h1>

              <div className="flex items-center gap-3.5 text-xs text-slate-400 flex-wrap pt-0.5">
                <span className="flex items-center gap-1.5 text-slate-200 font-medium">
                  <User className="w-3.5 h-3.5 text-cyan-400" />
                  {lead.contactPerson}
                  {lead.designation && (
                    <span className="text-slate-400 font-normal">({lead.designation})</span>
                  )}
                </span>

                {lead.location && (
                  <span className="flex items-center gap-1.5 text-slate-300">
                    <MapPin className="w-3.5 h-3.5 text-rose-400" />
                    {lead.location}
                  </span>
                )}

                {lead.date && (
                  <span className="flex items-center gap-1.5 text-slate-400">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    Acquired {new Date(lead.date).toLocaleDateString()}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Quick Communication Strip */}
          <div className="flex items-center gap-2 lg:self-center shrink-0 flex-wrap">
            {lead.phone && (
              <a
                href={`tel:${lead.phone}`}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0f1d35] hover:bg-[#162a4d] border border-[#213761] text-emerald-400 hover:text-emerald-300 text-xs font-semibold transition-all shadow-sm cursor-pointer"
                title="Initiate Direct Voice Call"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Phone</span>
              </a>
            )}

            {lead.whatsapp && (
              <a
                href={`https://wa.me/${lead.whatsapp.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 text-xs font-semibold transition-all shadow-sm cursor-pointer"
                title="Open Direct WhatsApp Chat"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            )}

            {lead.email && (
              <a
                href={`mailto:${lead.email}`}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0f1d35] hover:bg-[#162a4d] border border-[#213761] text-sky-400 hover:text-sky-300 text-xs font-semibold transition-all shadow-sm cursor-pointer"
                title="Compose Email"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email Client</span>
              </a>
            )}

            {lead.googleMapsLink && (
              <a
                href={lead.googleMapsLink}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-xl bg-[#0f1d35] hover:bg-[#162a4d] border border-[#213761] text-rose-400 hover:text-rose-300 transition-colors"
                title="Open Google Maps Location"
              >
                <MapPin className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        {/* 4 Bottom Highlight Metric Capsules */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-6 mt-6 border-t border-[#162544]/80">
          {/* 1. Value Valuation */}
          <div className="p-3 rounded-2xl bg-[#08101e]/60 border border-[#162645]">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">
              Deal Potential
            </span>
            <div className="text-lg font-black text-emerald-400 mt-0.5">
              {lead.proposalValue || lead.value
                ? `AED ${Number(lead.proposalValue || lead.value).toLocaleString()}`
                : "Valuation Pending"}
            </div>
          </div>

          {/* 2. Digital Audit Score */}
          <div className="p-3 rounded-2xl bg-[#08101e]/60 border border-[#162645]">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">
              Digital Maturity
            </span>
            <div className="flex items-center gap-1.5 text-lg font-black text-cyan-400 mt-0.5">
              <span>{avgAuditScore ? `${avgAuditScore} / 10` : "No Audit Data"}</span>
              {avgAuditScore && <Sparkles className="w-4 h-4 text-cyan-400" />}
            </div>
          </div>

          {/* 3. Decision Maker */}
          <div className="p-3 rounded-2xl bg-[#08101e]/60 border border-[#162645]">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">
              Decision Authority
            </span>
            <div className="text-sm font-bold text-white mt-1 flex items-center gap-1.5">
              <ShieldCheck
                className={`w-4 h-4 ${
                  lead.decisionMakerAvailable ? "text-emerald-400" : "text-slate-500"
                }`}
              />
              <span>{lead.decisionMakerAvailable ? "Direct Authority" : "Representative"}</span>
            </div>
          </div>

          {/* 4. Sales Representative */}
          <div className="p-3 rounded-2xl bg-[#08101e]/60 border border-[#162645]">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">
              Account Assignee
            </span>
            <div className="text-sm font-semibold text-white mt-1 truncate">
              {lead.assignedStaff?.name || "Unassigned Lead"}
            </div>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 3. PIPELINE LIFECYCLE CHEVRON STEPPER & STAGE ADVANCEMENT */}
      {/* ===================================================================== */}
      {isConverted ? (
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-emerald-900/20 to-emerald-950/40 border border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0 shadow-lg shadow-emerald-500/10">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-bold text-white tracking-tight">
                  Lead Converted to Active Client
                </h4>
                <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                  {lead.client?.customClientId || "CLT-ACTIVE"}
                </span>
              </div>
              <p className="text-xs text-emerald-300/80 mt-0.5">
                Conversion finalized on{" "}
                {lead.convertedAt
                  ? new Date(lead.convertedAt).toLocaleDateString()
                  : "Database sync"}
                . Active contracts and project files are synchronized in Client Management.
              </p>
            </div>
          </div>

          <Link
            href="/dashboard/clients"
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shrink-0 shadow-md shadow-emerald-600/30 cursor-pointer"
          >
            <span>Open in Client Management</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="p-4 sm:p-5 rounded-3xl bg-[#0b1426] border border-[#1b2f56] space-y-4 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
                Sales Funnel Lifecycle
              </span>
              <p className="text-xs text-slate-400 mt-0.5">
                Click any milestone below to update the lead's progress in real time.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400">Jump to Phase:</span>
              <select
                value={lead.status}
                disabled={isUpdatingStatus}
                onChange={(e) => handleStatusChange(e.target.value as LeadStatus)}
                className="bg-[#0e1a32] border border-[#213761] text-xs text-slate-200 font-semibold rounded-lg px-3 py-1.5 focus:outline-none focus:border-cyan-500 cursor-pointer"
              >
                {Object.keys(STATUS_BADGES).map((key) => (
                  <option key={key} value={key}>
                    {STATUS_BADGES[key].label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Stepper Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 pt-1">
            {PIPELINE_STEPS.map((step, idx) => {
              const isPassed = activePipelineIndex >= idx;
              const isCurrent = lead.status === step.id;

              return (
                <button
                  key={step.id}
                  onClick={() => handleStatusChange(step.id)}
                  disabled={isUpdatingStatus}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden group ${
                    isCurrent
                      ? "bg-gradient-to-b from-blue-600/25 to-blue-900/30 border-blue-400 text-white shadow-lg shadow-blue-600/20"
                      : isPassed
                      ? "bg-emerald-950/20 border-emerald-500/30 text-emerald-300 hover:border-emerald-500/60"
                      : "bg-[#080f1d] border-[#162544] text-slate-400 hover:border-slate-600"
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className={isCurrent ? "text-cyan-300 font-bold" : ""}>
                      0{step.stepNumber}
                    </span>
                    {isPassed ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <div className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-slate-400" />
                    )}
                  </div>

                  <span className="text-xs font-semibold mt-2.5 block truncate">
                    {step.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 4. WORKSPACE TAB CONTROLLER */}
      {/* ===================================================================== */}
      <div className="flex items-center gap-2 border-b border-[#162544] pb-1 overflow-x-auto">
        <button
          onClick={() => setActiveTab("overview")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "overview"
              ? "bg-blue-600/15 border border-blue-500/30 text-white shadow-sm"
              : "text-slate-400 hover:text-white hover:bg-[#0c162b]"
          }`}
        >
          <Building2 className="w-3.5 h-3.5 text-sky-400" />
          <span>Overview &amp; Commercials</span>
        </button>

        <button
          onClick={() => setActiveTab("proposals")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "proposals"
              ? "bg-blue-600/15 border border-blue-500/30 text-white shadow-sm"
              : "text-slate-400 hover:text-white hover:bg-[#0c162b]"
          }`}
        >
          <FileText className="w-3.5 h-3.5 text-purple-400" />
          <span>Proposals &amp; Quotations</span>
          {lead.proposals && lead.proposals.length > 0 && (
            <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
              {lead.proposals.length}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab("audit")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "audit"
              ? "bg-blue-600/15 border border-blue-500/30 text-white shadow-sm"
              : "text-slate-400 hover:text-white hover:bg-[#0c162b]"
          }`}
        >
          <Globe className="w-3.5 h-3.5 text-cyan-400" />
          <span>Digital &amp; Social Audit</span>
          {hasAuditData && (
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          )}
        </button>

        <button
          onClick={() => setActiveTab("notes")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "notes"
              ? "bg-blue-600/15 border border-blue-500/30 text-white shadow-sm"
              : "text-slate-400 hover:text-white hover:bg-[#0c162b]"
          }`}
        >
          <FileText className="w-3.5 h-3.5 text-amber-400" />
          <span>Remarks &amp; Strategy</span>
        </button>

        <button
          onClick={() => setActiveTab("all")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "all"
              ? "bg-blue-600/15 border border-blue-500/30 text-white shadow-sm"
              : "text-slate-400 hover:text-white hover:bg-[#0c162b]"
          }`}
        >
          <Layers className="w-3.5 h-3.5 text-purple-400" />
          <span>Full Structured View</span>
        </button>
      </div>

      {/* ===================================================================== */}
      {/* 5. MAIN 2-COLUMN ARRANGEMENT */}
      {/* ===================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* =================================================================== */}
        {/* Left Column (2/3 width) */}
        {/* =================================================================== */}
        <div className="lg:col-span-2 space-y-6">
          {/* TAB 1: OVERVIEW & COMMERCIALS */}
          {(activeTab === "overview" || activeTab === "all") && (
            <>
              {/* SECTION 1: Contact Coordinates & Organization */}
              <div className="p-6 rounded-3xl bg-[#0b1426] border border-[#1b2f56] space-y-5 shadow-xl">
                <div className="flex items-center justify-between pb-3 border-b border-[#162544]">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                      <User className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        Stakeholder &amp; Communication Coordinates
                      </h3>
                      <p className="text-xs text-slate-400">
                        Primary decision-maker data and validated channels
                      </p>
                    </div>
                  </div>

                  <Badge variant={lead.decisionMakerAvailable ? "success" : "secondary"}>
                    {lead.decisionMakerAvailable
                      ? "Decision Maker Available"
                      : "Representative"}
                  </Badge>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  {/* Contact Person Card */}
                  <div className="p-3.5 rounded-2xl bg-[#080f1e] border border-[#162544] space-y-1">
                    <span className="text-slate-400 block text-[11px] font-medium">
                      Primary Contact Person
                    </span>
                    <span className="text-white font-semibold text-sm block">
                      {lead.contactPerson || "Not provided"}
                    </span>
                    {lead.designation && (
                      <span className="text-cyan-400 font-medium block">
                        {lead.designation}
                      </span>
                    )}
                  </div>

                  {/* Company & Industry Card */}
                  <div className="p-3.5 rounded-2xl bg-[#080f1e] border border-[#162544] space-y-1">
                    <span className="text-slate-400 block text-[11px] font-medium">
                      Organization &amp; Domain
                    </span>
                    <span className="text-white font-semibold text-sm block">
                      {lead.companyName}
                    </span>
                    <span className="text-slate-400 block">{lead.industry || "General Industry"}</span>
                  </div>

                  {/* Email with copy */}
                  <div className="p-3.5 rounded-2xl bg-[#080f1e] border border-[#162544] flex items-center justify-between group">
                    <div className="space-y-1 truncate pr-2">
                      <span className="text-slate-400 block text-[11px] font-medium">
                        Email Address
                      </span>
                      {lead.email ? (
                        <a
                          href={`mailto:${lead.email}`}
                          className="text-cyan-400 hover:underline font-medium text-xs block truncate"
                        >
                          {lead.email}
                        </a>
                      ) : (
                        <span className="text-slate-500 font-medium">None</span>
                      )}
                    </div>
                    {lead.email && (
                      <button
                        onClick={() => handleCopyText(lead.email!, "email")}
                        className="p-1.5 rounded-lg bg-[#0e1a32] text-slate-400 hover:text-white transition-colors cursor-pointer"
                        title="Copy Email"
                      >
                        {copiedField === "email" ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    )}
                  </div>

                  {/* Phone with copy */}
                  <div className="p-3.5 rounded-2xl bg-[#080f1e] border border-[#162544] flex items-center justify-between group">
                    <div className="space-y-1 truncate pr-2">
                      <span className="text-slate-400 block text-[11px] font-medium">
                        Primary Phone
                      </span>
                      {lead.phone ? (
                        <a
                          href={`tel:${lead.phone}`}
                          className="text-emerald-400 hover:underline font-medium text-xs block truncate"
                        >
                          {lead.phone}
                        </a>
                      ) : (
                        <span className="text-slate-500 font-medium">None</span>
                      )}
                    </div>
                    {lead.phone && (
                      <button
                        onClick={() => handleCopyText(lead.phone!, "phone")}
                        className="p-1.5 rounded-lg bg-[#0e1a32] text-slate-400 hover:text-white transition-colors cursor-pointer"
                        title="Copy Phone"
                      >
                        {copiedField === "phone" ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    )}
                  </div>

                  {/* WhatsApp */}
                  <div className="p-3.5 rounded-2xl bg-[#080f1e] border border-[#162544] flex items-center justify-between">
                    <div className="space-y-1 truncate pr-2">
                      <span className="text-slate-400 block text-[11px] font-medium">
                        WhatsApp Business
                      </span>
                      <span className="text-emerald-400 font-medium text-xs block">
                        {lead.whatsapp || lead.phone || "Not configured"}
                      </span>
                    </div>
                    {lead.whatsapp && (
                      <a
                        href={`https://wa.me/${lead.whatsapp.replace(/[^0-9]/g, "")}`}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition-colors"
                        title="Open WhatsApp Web"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  {/* Location & Map Link */}
                  <div className="p-3.5 rounded-2xl bg-[#080f1e] border border-[#162544] flex items-center justify-between">
                    <div className="space-y-1 truncate pr-2">
                      <span className="text-slate-400 block text-[11px] font-medium">
                        Physical Location / UAE Territory
                      </span>
                      <span className="text-slate-200 font-medium text-xs block truncate">
                        {lead.location || "United Arab Emirates"}
                      </span>
                    </div>
                    {lead.googleMapsLink && (
                      <a
                        href={lead.googleMapsLink}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition-colors"
                        title="View Location on Google Maps"
                      >
                        <MapPin className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* SECTION 2: Commercial Intelligence & Solutions */}
              <div className="p-6 rounded-3xl bg-[#0b1426] border border-[#1b2f56] space-y-5 shadow-xl">
                <div className="flex items-center justify-between pb-3 border-b border-[#162544]">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                      <DollarSign className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        Commercial Terms &amp; Scope Requirements
                      </h3>
                      <p className="text-xs text-slate-400">
                        Proposal pricing, recommended package, and deliverables
                      </p>
                    </div>
                  </div>

                  {lead.proposalSent && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-400 bg-purple-500/10 border border-purple-500/20 px-2.5 py-0.5 rounded-lg">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Proposal Dispatched
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Proposal Value */}
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-[#0c1f19] to-[#081512] border border-[#125841] space-y-1">
                    <span className="text-[11px] text-emerald-400 font-semibold uppercase tracking-wider block">
                      Valuation Target
                    </span>
                    <span className="text-2xl font-black text-emerald-300 block">
                      {lead.proposalValue || lead.value
                        ? `AED ${Number(lead.proposalValue || lead.value).toLocaleString()}`
                        : "Not Set"}
                    </span>
                    <span className="text-[11px] text-emerald-400/80 block">Contract estimation</span>
                  </div>

                  {/* Channel Method */}
                  <div className="p-4 rounded-2xl bg-[#080f1e] border border-[#162544] space-y-1">
                    <span className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider block">
                      Outreach Channel
                    </span>
                    <span className="text-base font-bold text-cyan-400 block uppercase">
                      {lead.contactMethod || "CALL"}
                    </span>
                    <span className="text-[11px] text-slate-400 block">Primary engagement avenue</span>
                  </div>

                  {/* Schedule Follow-up */}
                  <div className="p-4 rounded-2xl bg-[#080f1e] border border-[#162544] space-y-1">
                    <span className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider block">
                      Scheduled Follow-up
                    </span>
                    <span className="text-base font-bold text-amber-400 block">
                      {lead.followUpDate
                        ? new Date(lead.followUpDate).toLocaleDateString()
                        : "None Scheduled"}
                    </span>
                    <span className="text-[11px] text-slate-400 block">
                      {lead.firstContactDate
                        ? `Contacted: ${new Date(lead.firstContactDate).toLocaleDateString()}`
                        : "Pending initial call"}
                    </span>
                  </div>
                </div>

                {/* Services Required Tags */}
                <div className="space-y-2 pt-1">
                  <span className="text-xs font-semibold text-slate-300 block">
                    Services Required &amp; Solution Scope
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {lead.servicesRequired ? (
                      lead.servicesRequired
                        .split(",")
                        .map((srv) => srv.trim())
                        .filter(Boolean)
                        .map((service, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 rounded-xl bg-blue-500/10 border border-blue-500/20 text-cyan-300 text-xs font-medium"
                          >
                            {service}
                          </span>
                        ))
                    ) : (
                      <span className="text-xs text-slate-500 italic">
                        Digital Marketing, Web Architecture, and CRM Automation
                      </span>
                    )}
                  </div>
                </div>

                {/* Recommended Package */}
                {lead.recommendedPackage && (
                  <div className="p-4 rounded-2xl bg-[#0d1a33] border border-[#1e345e] flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                        <Package className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-white block">
                          Suggested Package: {lead.recommendedPackage.name}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          Pre-configured solution matching client needs
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-lg">
                      AED {Number(lead.recommendedPackage.price).toLocaleString()}
                    </span>
                  </div>
                )}

                {/* Project Description */}
                {lead.projectDescription && (
                  <div className="space-y-1.5 p-4 rounded-2xl bg-[#080f1e] border border-[#162544]">
                    <span className="text-xs font-semibold text-slate-300 block">
                      Scope Brief &amp; Requirement Notes
                    </span>
                    <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap">
                      {lead.projectDescription}
                    </p>
                  </div>
                )}
              </div>
            </>
          )}

          {/* TAB: PROPOSALS & COMMERCIAL QUOTATIONS */}
          {(activeTab === "proposals" || activeTab === "overview" || activeTab === "all") && (
            <div className="p-6 rounded-3xl bg-[#0b1426] border border-[#1b2f56] space-y-5 shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#162544] gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <span>Commercial Proposals &amp; Quotations</span>
                      {lead.proposals && lead.proposals.length > 0 && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                          {lead.proposals.length}
                        </span>
                      )}
                    </h3>
                    <p className="text-xs text-slate-400">
                      Category-tailored proposals and downloadable agreements
                    </p>
                  </div>
                </div>

                <Link
                  href={`/client-portal/company-details?leadId=${lead.id}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-md shadow-purple-600/20 transition-all cursor-pointer self-start sm:self-auto"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Generate Proposal</span>
                </Link>
              </div>

              {lead.proposals && lead.proposals.length > 0 ? (
                <div className="space-y-3">
                  {lead.proposals.map((proposal) => {
                    const pkgItem = proposal.items?.find((i) => i.itemType === "PACKAGE") || proposal.items?.[0];
                    const addonCount = proposal.items?.filter((i) => i.itemType === "ADDON").length || 0;

                    return (
                      <div
                        key={proposal.id}
                        className="p-4 rounded-2xl bg-[#080f1e] border border-[#162544] hover:border-purple-500/40 transition-all space-y-3"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-xs font-bold text-purple-400 bg-purple-950/60 border border-purple-800/50 px-2.5 py-1 rounded-lg">
                              {proposal.proposalNumber}
                            </span>
                            <span className="text-xs text-slate-400">
                              {new Date(proposal.createdAt).toLocaleDateString("en-GB", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              })}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/10 text-blue-300 border border-blue-500/30 uppercase tracking-wide">
                              {proposal.status || "DRAFT"}
                            </span>
                            <span className="text-sm font-mono font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-0.5 rounded-lg">
                              AED {Number(proposal.total).toLocaleString()}
                            </span>
                          </div>
                        </div>

                        {/* Items brief */}
                        <div className="text-xs text-slate-300 flex items-center gap-2 flex-wrap bg-[#0c1629] p-2.5 rounded-xl border border-[#182a4d]">
                          <Package className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                          <span className="font-semibold text-white">
                            {pkgItem?.name || "Digital Transformation Solution"}
                          </span>
                          {addonCount > 0 && (
                            <span className="text-slate-400 text-[11px]">
                              (+ {addonCount} custom add-on{addonCount > 1 ? "s" : ""})
                            </span>
                          )}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center justify-end gap-2 pt-1 flex-wrap">
                          <button
                            onClick={() => handleOpenDeck(proposal)}
                            className="px-3 py-1.5 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/40 text-purple-300 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                            title="Open interactive 24-slide presentation deck"
                          >
                            <Eye className="w-3.5 h-3.5 text-purple-400" />
                            <span>View 24-Slide Deck</span>
                          </button>

                          <a
                            href={`http://localhost:4000/api/v1/proposals/${proposal.id}/preview-html`}
                            target="_blank"
                            rel="noreferrer"
                            className="px-3 py-1.5 rounded-xl bg-[#0f1d35] hover:bg-[#162a4d] border border-[#213761] text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                            title="Open printable HTML agreement / PDF view"
                          >
                            <Printer className="w-3.5 h-3.5 text-sky-400" />
                            <span>Print / PDF View</span>
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-8 rounded-2xl bg-[#080f1e] border border-dashed border-[#1e345e] text-center space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center mx-auto">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-200">
                      No Proposals Generated Yet
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1 max-w-md mx-auto">
                      Create a customized, 24-slide proposal deck tailored to this client's category (Website, SEO, Social Media, E-commerce, Video Production, or Marketing).
                    </p>
                  </div>
                  <Link
                    href={`/client-portal/company-details?leadId=${lead.id}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-lg shadow-purple-600/30 transition-all cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Create First Proposal for {lead.companyName}</span>
                  </Link>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: DIGITAL & SOCIAL AUDIT */}
          {(activeTab === "audit" || activeTab === "all") && (
            <div className="p-6 rounded-3xl bg-[#0b1426] border border-[#1b2f56] space-y-6 shadow-xl">
              <div className="flex items-center justify-between pb-3 border-b border-[#162544]">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">
                      Digital Audit &amp; Online Footprint
                    </h3>
                    <p className="text-xs text-slate-400">
                      Technical web score, Instagram presence, and local SEO rating
                    </p>
                  </div>
                </div>

                {avgAuditScore && (
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400 font-medium">Digital Index:</span>
                    <span className="text-xs font-mono font-bold text-cyan-300 bg-cyan-950/60 border border-cyan-800/40 px-2.5 py-0.5 rounded-lg">
                      {avgAuditScore} / 10
                    </span>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* 1. Website Audit */}
                <div className="p-4 rounded-2xl bg-[#080f1e] border border-[#162544] space-y-3 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="font-semibold text-slate-200 flex items-center gap-1.5">
                        <Globe className="w-3.5 h-3.5 text-blue-400" />
                        Website
                      </span>
                      <Badge variant={lead.hasWebsite ? "success" : "danger"}>
                        {lead.hasWebsite ? "Live Site" : "No Website"}
                      </Badge>
                    </div>

                    {lead.hasWebsite ? (
                      <div className="space-y-2.5">
                        <div className="space-y-1">
                          <div className="flex items-baseline justify-between text-xs">
                            <span className="text-slate-400 font-medium">Audit Score</span>
                            <span className="text-base font-bold text-cyan-400">
                              {lead.websiteScore ? `${lead.websiteScore} / 10` : "N/A"}
                            </span>
                          </div>
                          {/* Progress gauge bar */}
                          <div className="w-full h-1.5 rounded-full bg-[#162544] overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
                              style={{ width: `${((lead.websiteScore || 0) / 10) * 100}%` }}
                            />
                          </div>
                        </div>

                        {lead.websiteUrl && (
                          <a
                            href={
                              lead.websiteUrl.startsWith("http")
                                ? lead.websiteUrl
                                : `https://${lead.websiteUrl}`
                            }
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs text-cyan-400 hover:underline flex items-center gap-1.5 truncate font-medium pt-1"
                          >
                            <span className="truncate">{lead.websiteUrl}</span>
                            <ExternalLink className="w-3 h-3 shrink-0" />
                          </a>
                        )}

                        {lead.websiteIssues && (
                          <div className="text-[11px] text-slate-300 leading-snug bg-[#0c1629] p-2.5 rounded-xl border border-[#182a4d] space-y-1">
                            <span className="font-semibold text-amber-400 block text-[10px] uppercase">
                              Identified Issues
                            </span>
                            <p>{lead.websiteIssues}</p>
                          </div>
                        )}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-500 py-3">
                        Client has no live corporate website. High probability for full web development package.
                      </p>
                    )}
                  </div>
                </div>

                {/* 2. Instagram Audit */}
                <div className="p-4 rounded-2xl bg-[#080f1e] border border-[#162544] space-y-3 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="font-semibold text-pink-400 flex items-center gap-1.5">
                        <Instagram className="w-3.5 h-3.5" />
                        Instagram
                      </span>
                      <span className="text-xs font-bold text-pink-400">
                        {lead.instagramScore ? `${lead.instagramScore} / 10` : "Audit N/A"}
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      <div className="text-sm font-bold text-white">
                        {lead.instagramFollowers
                          ? `${Number(lead.instagramFollowers).toLocaleString()} Followers`
                          : "Followers Unspecified"}
                      </div>

                      <div className="text-[11px] text-slate-400 flex items-center gap-3">
                        <span>Posts: {lead.instagramPosts || 0}</span>
                        <span>
                          Last:{" "}
                          {lead.instagramLastPostDate
                            ? new Date(lead.instagramLastPostDate).toLocaleDateString()
                            : "N/A"}
                        </span>
                      </div>

                      {lead.instagramUrl && (
                        <a
                          href={lead.instagramUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs text-pink-400 hover:underline flex items-center gap-1.5 truncate font-medium pt-1"
                        >
                          <span className="truncate">{lead.instagramUrl}</span>
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                      )}

                      {lead.socialMediaIssues && (
                        <div className="text-[11px] text-slate-300 leading-snug bg-[#0c1629] p-2.5 rounded-xl border border-[#182a4d] space-y-1">
                          <span className="font-semibold text-pink-400 block text-[10px] uppercase">
                            Content Gap
                          </span>
                          <p>{lead.socialMediaIssues}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* 3. Google Business Listing */}
                <div className="p-4 rounded-2xl bg-[#080f1e] border border-[#162544] space-y-3 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="font-semibold text-slate-200 flex items-center gap-1.5">
                        <Star className="w-3.5 h-3.5 text-amber-400" />
                        Google Maps &amp; SEO
                      </span>
                      <Badge variant={lead.hasGoogleBusiness ? "success" : "secondary"}>
                        {lead.hasGoogleBusiness ? "Claimed" : "No Listing"}
                      </Badge>
                    </div>

                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center text-amber-400 text-lg font-bold gap-1">
                          <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                          <span>{lead.googleRating ? `${lead.googleRating}` : "N/A"}</span>
                        </div>
                        <span className="text-xs text-slate-400">
                          ({lead.googleReviews || 0} customer reviews)
                        </span>
                      </div>

                      <div className="pt-2 border-t border-[#162544] flex items-center gap-2 flex-wrap text-xs">
                        {lead.facebookUrl && (
                          <a
                            href={lead.facebookUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-blue-400 hover:underline flex items-center gap-1"
                          >
                            <span>Facebook</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        )}
                        {lead.linkedInUrl && (
                          <a
                            href={lead.linkedInUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-cyan-400 hover:underline flex items-center gap-1"
                          >
                            <span>LinkedIn</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: REMARKS & STRATEGY */}
          {(activeTab === "notes" || activeTab === "all") && (
            <div className="p-6 rounded-3xl bg-[#0b1426] border border-[#1b2f56] space-y-5 shadow-xl">
              <div className="flex items-center justify-between pb-3 border-b border-[#162544]">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">
                      Customer Discussion &amp; Internal Notes
                    </h3>
                    <p className="text-xs text-slate-400">
                      Live notes editor synchronized directly into CRM database
                    </p>
                  </div>
                </div>

                <Button
                  variant="default"
                  size="sm"
                  onClick={handleSaveNotes}
                  disabled={isSavingNotes}
                  className="bg-blue-600 hover:bg-blue-500 text-white text-xs px-3.5 flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{isSavingNotes ? "Saving..." : "Save Notes"}</span>
                </Button>
              </div>

              {/* Editable Quick Note Box */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
                  <span>Remarks &amp; Feedback Log</span>
                  <span className="text-[11px] text-slate-500">Auto-saved upon clicking Save Notes</span>
                </label>
                <textarea
                  value={quickNotes}
                  onChange={(e) => setQuickNotes(e.target.value)}
                  placeholder="Record customer discussion points, pricing negotiations, or next steps here..."
                  rows={6}
                  className="w-full bg-[#080f1e] border border-[#1b2f56] rounded-2xl p-4 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors leading-relaxed"
                />
              </div>

              {lead.additionalNotes && lead.additionalNotes !== quickNotes && (
                <div className="p-4 rounded-2xl bg-[#080f1e] border border-[#162544] space-y-1">
                  <span className="text-[11px] font-semibold text-slate-400 block uppercase">
                    Historic Internal Log
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap">
                    {lead.additionalNotes}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* =================================================================== */}
        {/* Right Column (1/3 width sidebar) */}
        {/* =================================================================== */}
        <div className="space-y-6">
          {/* Card 1: Fast Operations Panel */}
          <div className="p-5 rounded-3xl bg-[#0b1426] border border-[#1b2f56] space-y-3.5 shadow-xl">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
              Direct Actions
            </h4>

            <div className="space-y-2">
              {!isConverted && (
                <button
                  onClick={() => setIsConvertModalOpen(true)}
                  className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold text-xs transition-all shadow-lg shadow-emerald-600/25 cursor-pointer group"
                >
                  <div className="flex items-center gap-2.5">
                    <UserCheck className="w-4 h-4" />
                    <span>Convert to Official Client</span>
                  </div>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              )}

              <Link
                href={`/client-portal/company-details?leadId=${lead.id}`}
                className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white font-semibold text-xs transition-all shadow-lg shadow-sky-600/20 cursor-pointer group"
              >
                <div className="flex items-center gap-2.5">
                  <FileText className="w-4 h-4" />
                  <span>Generate Quotation / Proposal</span>
                </div>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>

              <Link
                href={`/dashboard/leads/${lead.id}/edit`}
                className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-[#0f1d35] hover:bg-[#162a4d] border border-[#213761] text-slate-200 font-semibold text-xs transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-2.5">
                  <Edit className="w-4 h-4 text-cyan-400" />
                  <span>Edit Full Lead Profile</span>
                </div>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform text-slate-500" />
              </Link>
            </div>
          </div>

          {/* Card 2: Interactive Follow-up Scheduler */}
          <div className="p-5 rounded-3xl bg-[#0b1426] border border-[#1b2f56] space-y-3.5 shadow-xl">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                Schedule Next Action
              </h4>
              {lead.followUpDate && (
                <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/40 px-2 py-0.5 rounded">
                  Scheduled
                </span>
              )}
            </div>

            <div className="space-y-3">
              <DatePicker
                label="Type or Pick Follow-up Date"
                value={scheduledFollowUpDate}
                onChange={setScheduledFollowUpDate}
                placeholder="YYYY-MM-DD"
              />

              <Button
                variant="default"
                size="sm"
                onClick={handleUpdateFollowUp}
                disabled={
                  isUpdatingFollowUp ||
                  scheduledFollowUpDate === (lead.followUpDate ? lead.followUpDate.split("T")[0] : "")
                }
                className="w-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold py-2 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{isUpdatingFollowUp ? "Updating..." : "Save Follow-up Date"}</span>
              </Button>
            </div>
          </div>

          {/* Card 3: Ownership & Attribution */}
          <div className="p-5 rounded-3xl bg-[#0b1426] border border-[#1b2f56] space-y-4 shadow-xl">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-cyan-400" />
              Ownership &amp; Attribution
            </h4>

            <div className="space-y-3.5 text-xs">
              {/* Assigned Sales Staff */}
              <div className="p-3.5 rounded-2xl bg-[#080f1e] border border-[#162544] space-y-2">
                <span className="text-[11px] text-slate-400 font-medium block">
                  Assigned Sales Staff
                </span>
                {lead.assignedStaff ? (
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-blue-600/30 text-blue-300 font-bold text-xs flex items-center justify-center border border-blue-500/40 shrink-0">
                      {lead.assignedStaff.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div className="truncate">
                      <span className="text-white font-semibold block truncate">
                        {lead.assignedStaff.name}
                      </span>
                      {lead.assignedStaff.email && (
                        <span className="text-slate-400 text-[11px] block truncate">
                          {lead.assignedStaff.email}
                        </span>
                      )}
                    </div>
                  </div>
                ) : (
                  <span className="text-slate-500 italic block">Currently unassigned</span>
                )}
              </div>

              {/* Research Executive */}
              {lead.researchExecutive && (
                <div className="p-3.5 rounded-2xl bg-[#080f1e] border border-[#162544] space-y-1">
                  <span className="text-[11px] text-slate-400 font-medium block">
                    Research Executive
                  </span>
                  <span className="text-white font-semibold block">
                    {lead.researchExecutive.name}
                  </span>
                  <span className="text-slate-400 text-[11px] block truncate">
                    {lead.researchExecutive.email}
                  </span>
                </div>
              )}

              {/* Acquisition Source */}
              <div className="p-3.5 rounded-2xl bg-[#080f1e] border border-[#162544] flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-slate-400 font-medium block">
                    Acquisition Channel
                  </span>
                  <span className="text-white font-semibold block mt-0.5">
                    {lead.source?.name || "Direct / Inbound"}
                  </span>
                </div>
                <span className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  <Share2 className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>

          {/* Card 3: System Audit Trail & Metadata */}
          <div className="p-5 rounded-3xl bg-[#0b1426] border border-[#1b2f56] space-y-3.5 shadow-xl">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-cyan-400" />
              Audit Log &amp; Database ID
            </h4>

            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex items-center justify-between py-1 border-b border-[#162544]">
                <span>System Lead ID</span>
                <span className="font-mono text-cyan-300 font-bold">
                  {lead.customLeadId || "LED-NEW"}
                </span>
              </div>

              <div className="flex items-center justify-between py-1 border-b border-[#162544]">
                <span>Record Created</span>
                <span className="text-slate-200">
                  {lead.createdAt
                    ? new Date(lead.createdAt).toLocaleDateString()
                    : "N/A"}
                </span>
              </div>

              <div className="flex items-center justify-between py-1 border-b border-[#162544]">
                <span>Last Synchronized</span>
                <span className="text-slate-200">
                  {lead.updatedAt
                    ? new Date(lead.updatedAt).toLocaleDateString()
                    : "N/A"}
                </span>
              </div>

              {lead.convertedAt && (
                <div className="flex items-center justify-between py-1 border-b border-[#162544]">
                  <span>Converted Timestamp</span>
                  <span className="text-emerald-400 font-semibold">
                    {new Date(lead.convertedAt).toLocaleDateString()}
                  </span>
                </div>
              )}

              <div className="pt-1 flex items-center justify-between text-[11px] text-slate-500">
                <span>Record UUID:</span>
                <button
                  onClick={() => handleCopyText(lead.id, "uuid")}
                  className="font-mono hover:text-slate-300 transition-colors flex items-center gap-1 cursor-pointer"
                  title="Copy database ID"
                >
                  <span className="truncate max-w-[120px]">{lead.id}</span>
                  <Copy className="w-2.5 h-2.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 6. CONVERT TO CLIENT MODAL */}
      {/* ===================================================================== */}
      <ConvertLeadModal
        isOpen={isConvertModalOpen}
        onClose={() => setIsConvertModalOpen(false)}
        lead={lead}
        onConvert={handleExecuteConvert}
      />

      {/* ===================================================================== */}
      {/* 7. DELETE CONFIRMATION DIALOG */}
      {/* ===================================================================== */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-[#0b1426] border border-rose-500/30 rounded-3xl w-full max-w-md p-6 space-y-4 shadow-2xl">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <div>
              <h3 className="text-base font-bold text-white">Permanently Delete Lead?</h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Are you sure you want to delete <strong className="text-white">{lead.companyName}</strong>?
                This action is non-reversible and will remove digital audit scores, prospect history, and proposal mappings.
              </p>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsDeleteModalOpen(false)}
                disabled={isDeleting}
                className="text-xs border-[#1b2b48] text-slate-300 hover:text-white"
              >
                Cancel
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={handleDeleteLead}
                disabled={isDeleting}
                className="bg-rose-600 hover:bg-rose-500 text-white text-xs px-4 cursor-pointer"
              >
                {isDeleting ? "Deleting..." : "Confirm Delete"}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 8. PROPOSAL DECK FULLSCREEN MODAL */}
      {/* ===================================================================== */}
      {selectedDeckData && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-6 animate-fade-in">
          <div className="relative w-full max-w-7xl h-[92vh] bg-[#071329] rounded-3xl overflow-hidden border border-[#1b2f56] shadow-2xl flex flex-col">
            <ProposalDeckView
              data={selectedDeckData}
              onClose={() => setSelectedDeckData(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
