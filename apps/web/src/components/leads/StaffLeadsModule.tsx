"use client";

import * as React from "react";
import Link from "next/link";
import {
  Users,
  UserPlus,
  Crown,
  UserX,
  Ban,
  Sparkles,
  Plus,
  ChevronDown,
  Search,
  RotateCcw,
  Eye,
  Edit,
  Phone,
  Mail,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  Trash2,
  UserCheck,
  RefreshCw,
  MoreVertical,
  Download,
  Printer,
  FileSpreadsheet,
  X,
  ExternalLink,
} from "lucide-react";
import type {
  LeadDto,
  CreateLeadPayload,
  UpdateLeadPayload,
  LeadStatsDto,
} from "@next-digital-crm/shared-types";
import { LeadFormModal } from "@/components/leads/LeadFormModal";
import { ConvertLeadModal } from "@/components/leads/ConvertLeadModal";
import { ImportLeadsModal } from "@/components/leads/ImportLeadsModal";
import { Tooltip } from "@/components/ui/Tooltip";
import { Skeleton, StatCardsSkeleton } from "@/components/ui/Skeleton";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/useToast";
import {
  fetchLeads,
  fetchLeadStats,
  fetchLeadSources,
  fetchStaffMembers,
  createLead,
  updateLead,
  deleteLead,
  convertLead,
} from "@/lib/leads-api";

export interface DisplayLeadItem {
  id: string;
  leadId: string;
  companyName: string;
  contactPerson: string;
  phone: string;
  email: string;
  source: string;
  assignedTo: {
    id?: string;
    name: string;
    avatar?: string;
  };
  status:
    | "New"
    | "Contacted"
    | "Interested"
    | "Follow-up"
    | "Proposal Sent"
    | "Negotiation"
    | "Won"
    | "Lost"
    | "Not Interested";
  priority: "High" | "Medium" | "Low";
  lastFollowUp: {
    date: string;
    type: string;
  };
  nextFollowUp: string;
  createdAt?: string;
  rawDto: LeadDto;
}

const INITIAL_STATS: LeadStatsDto = {
  totalLeads: { count: 0, trendPercentage: 18.5, trendDirection: "up" },
  newLeads: { count: 0, trendPercentage: 12.3, trendDirection: "up" },
  interestedLeads: { count: 0, trendPercentage: 15.6, trendDirection: "up" },
  wonDeals: { count: 0, trendPercentage: 24.8, trendDirection: "up" },
  lostLeads: { count: 0, trendPercentage: 6.1, trendDirection: "up" },
  notInterestedLeads: { count: 0, trendPercentage: 3.2, trendDirection: "down" },
  pipelineStages: [
    { id: "New", label: "New", count: 0, pct: "0.0%", bgColor: "#1e3a8a", hoverColor: "#1d4ed8" },
    { id: "Contacted", label: "Contacted", count: 0, pct: "0.0%", bgColor: "#1d4ed8", hoverColor: "#2563eb" },
    { id: "Interested", label: "Interested", count: 0, pct: "0.0%", bgColor: "#0284c7", hoverColor: "#0ea5e9" },
    { id: "Follow-up", label: "Follow-up", count: 0, pct: "0.0%", bgColor: "#6366f1", hoverColor: "#7c3aed" },
    { id: "Proposal Sent", label: "Proposal Sent", count: 0, pct: "0.0%", bgColor: "#9333ea", hoverColor: "#a855f7" },
    { id: "Negotiation", label: "Negotiation", count: 0, pct: "0.0%", bgColor: "#d97706", hoverColor: "#f59e0b" },
    { id: "Won", label: "Won", count: 0, pct: "0.0%", bgColor: "#059669", hoverColor: "#10b981" },
    { id: "Lost", label: "Lost", count: 0, pct: "0.0%", bgColor: "#dc2626", hoverColor: "#ef4444" },
    { id: "Not Interested", label: "Not Interested", count: 0, pct: "0.0%", bgColor: "#334155", hoverColor: "#475569" },
  ],
};

function mapStatusToDisplay(status?: string): DisplayLeadItem["status"] {
  if (!status) return "New";
  const s = status.toUpperCase().replace(/[-\s]+/g, "_");
  switch (s) {
    case "NEW":
      return "New";
    case "CONTACTED":
      return "Contacted";
    case "QUALIFIED":
    case "INTERESTED":
      return "Interested";
    case "FOLLOW_UP":
    case "FOLLOWUP":
      return "Follow-up";
    case "PROPOSAL_SENT":
    case "PROPOSAL":
      return "Proposal Sent";
    case "NEGOTIATION":
      return "Negotiation";
    case "APPROVED":
    case "CONTRACT_SIGNED":
    case "CLIENT":
    case "WON":
      return "Won";
    case "LOST":
      return "Lost";
    case "REJECTED":
    case "NOT_INTERESTED":
      return "Not Interested";
    default:
      return "New";
  }
}

function mapDisplayToBackendStatus(display: string): string {
  switch (display) {
    case "New":
      return "NEW";
    case "Contacted":
      return "CONTACTED";
    case "Interested":
      return "INTERESTED";
    case "Follow-up":
      return "FOLLOW_UP";
    case "Proposal Sent":
      return "PROPOSAL_SENT";
    case "Negotiation":
      return "NEGOTIATION";
    case "Won":
      return "WON";
    case "Lost":
      return "LOST";
    case "Not Interested":
      return "NOT_INTERESTED";
    default:
      return "NEW";
  }
}

function mapPriorityToDisplay(priority?: string | null): "High" | "Medium" | "Low" {
  if (!priority) return "Medium";
  const p = priority.toUpperCase();
  if (p === "HIGH") return "High";
  if (p === "LOW") return "Low";
  return "Medium";
}

function formatLeadDate(dateStr?: string | null): string {
  if (!dateStr) return "-";
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

function formatContactMethod(method?: string | null): string {
  if (!method) return "Called";
  switch (method.toUpperCase()) {
    case "CALL":
      return "Called";
    case "IN_PERSON_MEETING":
      return "Meeting";
    case "EMAIL":
      return "Email";
    case "WHATSAPP":
      return "WhatsApp";
    case "OTHER":
      return "New Lead";
    default:
      return method;
  }
}

function isImportedLead(lead: DisplayLeadItem): boolean {
  const remarks = String(lead.rawDto?.remarks || "").toLowerCase();
  const notes = String((lead.rawDto as any)?.additionalNotes || "").toLowerCase();
  const source = String(lead.source || "").toLowerCase();
  const sourceInput = String((lead.rawDto as any)?.sourceInput || "").toLowerCase();
  const companyName = String(lead.companyName || "").toLowerCase();

  return (
    remarks.includes("[imported]") ||
    notes.includes("[imported]") ||
    remarks.includes("import") ||
    notes.includes("import") ||
    source.includes("import") ||
    source.includes("csv") ||
    source.includes("excel") ||
    source.includes("spreadsheet") ||
    sourceInput.includes("import") ||
    sourceInput.includes("csv") ||
    sourceInput.includes("excel") ||
    companyName.includes("updated via import") ||
    companyName.includes("imported")
  );
}

export function StaffLeadsModule() {
  const { user } = useAuth();
  const toast = useToast();

  // Primary State
  const [leads, setLeads] = React.useState<DisplayLeadItem[]>([]);
  const [stats, setStats] = React.useState<LeadStatsDto>(INITIAL_STATS);
  const [sources, setSources] = React.useState<Array<{ id: string; name: string }>>([]);
  const [staffList, setStaffList] = React.useState<Array<{ id: string; name: string; avatarUrl?: string }>>([]);

  // Loading & Selection
  const [isLoading, setIsLoading] = React.useState<boolean>(true);
  const [selectedIds, setSelectedIds] = React.useState<string[]>([]);

  // Filters & Search
  const [searchInput, setSearchInput] = React.useState<string>("");
  const [debouncedSearch, setDebouncedSearch] = React.useState<string>("");
  const [statusFilter, setStatusFilter] = React.useState<string>("All Status");
  const [priorityFilter, setPriorityFilter] = React.useState<string>("All Priority");
  const [sourceFilter, setSourceFilter] = React.useState<string>("All Source");

  // Sorting
  const [sortField, setSortField] = React.useState<keyof DisplayLeadItem | null>(null);
  const [sortOrder, setSortOrder] = React.useState<"asc" | "desc">("desc");

  // Pagination
  const [currentPage, setCurrentPage] = React.useState<number>(1);
  const [pageSize, setPageSize] = React.useState<number>(10);
  const [totalCount, setTotalCount] = React.useState<number>(0);
  const [totalPages, setTotalPages] = React.useState<number>(1);

  // Role check
  const isStaff = user?.role === "SALES_STAFF";

  // Modals State
  const [isAddEditOpen, setIsAddEditOpen] = React.useState<boolean>(false);
  const [selectedLeadForEdit, setSelectedLeadForEdit] = React.useState<LeadDto | null>(null);
  const [isConvertOpen, setIsConvertOpen] = React.useState<boolean>(false);
  const [selectedLeadForConvert, setSelectedLeadForConvert] = React.useState<LeadDto | null>(null);
  const [quickViewLead, setQuickViewLead] = React.useState<DisplayLeadItem | null>(null);
  const [isImportOpen, setIsImportOpen] = React.useState<boolean>(false);
  const [moreOptionsOpen, setMoreOptionsOpen] = React.useState<boolean>(false);

  // Debounce search query
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setCurrentPage(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [searchInput]);

  // Load auxiliary data (sources and staff members)
  React.useEffect(() => {
    async function loadAuxiliaryData() {
      try {
        const [sourcesRes, staffRes] = await Promise.all([
          fetchLeadSources(),
          fetchStaffMembers(),
        ]);
        if (sourcesRes.length > 0) setSources(sourcesRes);
        if (staffRes.length > 0) setStaffList(staffRes);
      } catch {
        // Handled silently
      }
    }
    loadAuxiliaryData();
  }, []);

  // Fetch Stats
  const loadStats = React.useCallback(async () => {
    try {
      const statsData = await fetchLeadStats();
      if (statsData) {
        setStats(statsData);
      }
    } catch {
      // Retain fallback stats
    }
  }, []);

  // Fetch Leads List from Backend API (scoped to current staff)
  const loadLeads = React.useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await fetchLeads({
        page: currentPage,
        limit: pageSize,
        status: statusFilter !== "All Status" ? mapDisplayToBackendStatus(statusFilter) : undefined,
        priority: priorityFilter !== "All Priority" ? priorityFilter.toUpperCase() : undefined,
        source: sourceFilter !== "All Source" ? sourceFilter : undefined,
        search: debouncedSearch || undefined,
      });

      if (response.items && Array.isArray(response.items)) {
        const mappedItems: DisplayLeadItem[] = response.items.map((dto, idx) => ({
          id: dto.id,
          leadId: dto.customLeadId || `LD-${(currentPage - 1) * pageSize + idx + 1}`,
          companyName: dto.companyName || "-",
          contactPerson: dto.contactPerson || "-",
          phone: dto.phone || "-",
          email: dto.email || "-",
          source: dto.source?.name || "Website",
          assignedTo: {
            id: dto.assignedStaffId || undefined,
            name: dto.assignedStaff?.name || user?.name || "My Lead",
            avatar: (dto.assignedStaff as any)?.avatarUrl || undefined,
          },
          status: mapStatusToDisplay(dto.status),
          priority: mapPriorityToDisplay(dto.priority),
          lastFollowUp: {
            date: formatLeadDate(dto.firstContactDate),
            type: formatContactMethod(dto.contactMethod),
          },
          nextFollowUp: formatLeadDate(dto.followUpDate),
          createdAt: dto.createdAt || "",
          rawDto: dto,
        }));

        setLeads(mappedItems);
        if (response.meta) {
          setTotalCount(response.meta.total);
          setTotalPages(response.meta.totalPages);
        }
      }
    } catch (err: any) {
      console.error("Failed to load staff leads from API:", err);
    } finally {
      setIsLoading(false);
    }
  }, [currentPage, pageSize, statusFilter, priorityFilter, sourceFilter, debouncedSearch, user?.name]);

  React.useEffect(() => {
    loadStats();
  }, [loadStats]);

  React.useEffect(() => {
    loadLeads();
  }, [loadLeads]);

  const hasActiveFilters = Boolean(
    statusFilter !== "All Status" ||
    priorityFilter !== "All Priority" ||
    sourceFilter !== "All Source" ||
    debouncedSearch !== ""
  );

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedIds(leads.map((l) => l.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectRow = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleResetFilters = React.useCallback(async () => {
    setSearchInput("");
    setDebouncedSearch("");
    setStatusFilter("All Status");
    setPriorityFilter("All Priority");
    setSourceFilter("All Source");
    setSortField(null);
    setSortOrder("desc");
    setSelectedIds([]);
    setCurrentPage(1);

    setIsLoading(true);
    try {
      const response = await fetchLeads({
        page: 1,
        limit: pageSize,
      });

      if (response.items && Array.isArray(response.items)) {
        const mappedItems: DisplayLeadItem[] = response.items.map((dto, idx) => ({
          id: dto.id,
          leadId: dto.customLeadId || `LD-${idx + 1}`,
          companyName: dto.companyName || "-",
          contactPerson: dto.contactPerson || "-",
          phone: dto.phone || "-",
          email: dto.email || "-",
          source: dto.source?.name || "Website",
          assignedTo: {
            id: dto.assignedStaffId || undefined,
            name: dto.assignedStaff?.name || user?.name || "My Lead",
            avatar: (dto.assignedStaff as any)?.avatarUrl || undefined,
          },
          status: mapStatusToDisplay(dto.status),
          priority: mapPriorityToDisplay(dto.priority),
          lastFollowUp: {
            date: formatLeadDate(dto.firstContactDate),
            type: formatContactMethod(dto.contactMethod),
          },
          nextFollowUp: formatLeadDate(dto.followUpDate),
          createdAt: dto.createdAt || "",
          rawDto: dto,
        }));

        setLeads(mappedItems);
        if (response.meta) {
          setTotalCount(response.meta.total);
          setTotalPages(response.meta.totalPages);
        }
      }
      loadStats();
      toast.success("Table Reset", "All filters cleared and full pipeline restored.");
    } catch (err: any) {
      console.error("Failed to reset leads table:", err);
    } finally {
      setIsLoading(false);
    }
  }, [pageSize, loadStats, toast, user?.name]);

  const sortedLeads = React.useMemo(() => {
    if (!sortField) return leads;
    return [...leads].sort((a, b) => {
      const aRaw = a[sortField];
      const bRaw = b[sortField];

      let aVal = "";
      let bVal = "";

      if (typeof aRaw === "object" && aRaw !== null) {
        aVal = (aRaw as any).name || (aRaw as any).date || "";
      } else if (aRaw !== undefined && aRaw !== null) {
        aVal = String(aRaw);
      }

      if (typeof bRaw === "object" && bRaw !== null) {
        bVal = (bRaw as any).name || (bRaw as any).date || "";
      } else if (bRaw !== undefined && bRaw !== null) {
        bVal = String(bRaw);
      }

      const cmp = aVal.localeCompare(bVal, undefined, { numeric: true, sensitivity: "base" });
      return sortOrder === "asc" ? cmp : -cmp;
    });
  }, [leads, sortField, sortOrder]);

  const handleSort = (field: keyof DisplayLeadItem) => {
    if (sortField === field) {
      if (sortOrder === "asc") {
        setSortOrder("desc");
      } else {
        setSortField(null);
        setSortOrder("desc");
      }
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  const handleOpenEdit = (lead: DisplayLeadItem) => {
    setSelectedLeadForEdit(lead.rawDto);
    setIsAddEditOpen(true);
  };

  const handleOpenConvert = (lead: DisplayLeadItem) => {
    setSelectedLeadForConvert({
      ...lead.rawDto,
      customLeadId: lead.rawDto?.customLeadId || lead.leadId,
    });
    setIsConvertOpen(true);
  };

  const handleDeleteLead = async (id: string) => {
    if (!confirm("Are you sure you want to remove this lead?")) return;
    try {
      await deleteLead(id);
      toast.success("Lead Deleted", "Lead was removed from your pipeline.");
      loadLeads();
      loadStats();
    } catch (err: any) {
      toast.error("Delete Failed", err.message || "Failed to delete lead");
    }
  };

  const handleSaveLead = async (payload: Partial<CreateLeadPayload>) => {
    try {
      if (selectedLeadForEdit && selectedLeadForEdit.id) {
        await updateLead(selectedLeadForEdit.id, payload as UpdateLeadPayload);
        toast.success("Lead Updated", "Lead details saved successfully.");
      } else {
        await createLead({
          ...payload,
          assignedStaffId: payload.assignedStaffId || user?.id,
        } as CreateLeadPayload);
        toast.success("Lead Created", "New lead added to your pipeline.");
      }
      setIsAddEditOpen(false);
      setSelectedLeadForEdit(null);
      loadLeads();
      loadStats();
    } catch (err: any) {
      toast.error("Operation Failed", err.message || "Failed to save lead");
    }
  };

  const handleConvertLead = async (
    leadId: string,
    payload: { billingAddress?: string; conversionValue?: number; notes?: string }
  ) => {
    try {
      await convertLead(leadId, payload);
      toast.success("Lead Converted", "Lead was converted to active Client successfully.");
      setIsConvertOpen(false);
      setSelectedLeadForConvert(null);
      loadLeads();
      loadStats();
    } catch (err: any) {
      toast.error("Conversion Failed", err.message || "Failed to convert lead");
      throw err;
    }
  };

  // Status Badge Renderer
  const renderStatusBadge = (status: DisplayLeadItem["status"]) => {
    switch (status) {
      case "Interested":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#042f2e] text-[#2dd4bf] border border-[#0f766e]">
            Interested
          </span>
        );
      case "Proposal Sent":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#2e1065] text-[#c084fc] border border-[#7e22ce]">
            Proposal Sent
          </span>
        );
      case "Negotiation":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#451a03] text-[#fbbf24] border border-[#b45309]">
            Negotiation
          </span>
        );
      case "Contacted":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#082f49] text-[#38bdf8] border border-[#0284c7]">
            Contacted
          </span>
        );
      case "Follow-up":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#1e1b4b] text-[#a5b4fc] border border-[#4338ca]">
            Follow-up
          </span>
        );
      case "New":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#082f49] text-[#60a5fa] border border-[#2563eb]">
            New
          </span>
        );
      case "Not Interested":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#1e293b] text-[#94a3b8] border border-[#475569]">
            Not Interested
          </span>
        );
      case "Lost":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#450a0a] text-[#f87171] border border-[#991b1b]">
            Lost
          </span>
        );
      case "Won":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#022c22] text-[#34d399] border border-[#059669]">
            Won
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-800 text-slate-300 border border-slate-700">
            {status}
          </span>
        );
    }
  };

  // Source Badge Renderer
  const renderSourceBadge = (source: string) => {
    switch (source) {
      case "Website":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded text-[11px] font-medium bg-[#172554] text-[#60a5fa] border border-[#1d4ed8]">
            Website
          </span>
        );
      case "Referral":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded text-[11px] font-medium bg-[#3b0764] text-[#c084fc] border border-[#7e22ce]">
            Referral
          </span>
        );
      case "Social Media":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded text-[11px] font-medium bg-[#4c0519] text-[#fb7185] border border-[#be123c]">
            Social Media
          </span>
        );
      case "Google Ads":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded text-[11px] font-medium bg-[#064e3b] text-[#34d399] border border-[#059669]">
            Google Ads
          </span>
        );
      case "Walk-in":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded text-[11px] font-medium bg-[#451a03] text-[#fbbf24] border border-[#b45309]">
            Walk-in
          </span>
        );
      case "Exhibition":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded text-[11px] font-medium bg-[#134e4a] text-[#2dd4bf] border border-[#0f766e]">
            Exhibition
          </span>
        );
      case "CSV / Excel Import":
      case "Excel Import":
      case "CSV Import":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-semibold bg-emerald-950/70 text-emerald-300 border border-emerald-500/40">
            <FileSpreadsheet className="w-3 h-3 text-emerald-400 shrink-0" />
            <span>{source}</span>
          </span>
        );
      default: {
        const lower = (source || "").toLowerCase();
        if (
          lower.includes("import") ||
          lower.includes("csv") ||
          lower.includes("excel") ||
          lower.includes("spreadsheet")
        ) {
          return (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-semibold bg-emerald-950/70 text-emerald-300 border border-emerald-500/40">
              <FileSpreadsheet className="w-3 h-3 text-emerald-400 shrink-0" />
              <span>{source}</span>
            </span>
          );
        }
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded text-[11px] font-medium bg-slate-800 text-slate-300 border border-slate-700">
            {source}
          </span>
        );
      }
    }
  };

  // Priority Badge Renderer
  const renderPriorityBadge = (priority: DisplayLeadItem["priority"]) => {
    switch (priority) {
      case "High":
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-[#450a0a] text-[#f87171] border border-[#7f1d1d]">
            HIGH
          </span>
        );
      case "Medium":
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-[#451a03] text-[#fbbf24] border border-[#78350f]">
            MEDIUM
          </span>
        );
      case "Low":
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-[#022c22] text-[#34d399] border border-[#065f46]">
            LOW
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-slate-800 text-slate-300">
            {priority}
          </span>
        );
    }
  };

  return (
    <div className="space-y-4 animate-fade-in select-none">
      {/* -------------------------------------------------------------------- */}
      {/* Module Header Bar */}
      {/* -------------------------------------------------------------------- */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              <span>My Leads Pipeline</span>
            </h2>
            <span className="text-[10.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              Staff Leads
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Manage your prospective clients, log follow-ups, and convert deals to active accounts
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {/* Refresh Button */}
          <Tooltip content="Synchronize Leads" position="bottom">
            <button
              onClick={() => {
                loadLeads();
                loadStats();
                toast.info("Refreshed", "Leads synchronized with backend.");
              }}
              className="p-2 rounded-xl bg-[#0b1424] hover:bg-[#121f38] border border-[#182846] text-slate-300 hover:text-white transition-colors cursor-pointer"
              aria-label="Refresh Leads"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin text-cyan-400" : ""}`} />
            </button>
          </Tooltip>

          {/* Add New Lead button */}
          <button
            onClick={() => {
              setSelectedLeadForEdit(null);
              setIsAddEditOpen(true);
            }}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0080ff] hover:bg-[#0070e0] text-white text-xs font-semibold shadow-[0_0_16px_rgba(0,128,255,0.4)] transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            Add New Lead
          </button>

          {/* Import Leads button - Visible to Super Admin / Admin */}
          {!isStaff && (
            <div className="relative">
              <button
                onClick={() => setIsImportOpen(true)}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0b1424] hover:bg-[#121f38] border border-[#182846] text-slate-300 hover:text-white text-xs font-medium transition-colors cursor-pointer"
              >
                <span>Import Leads</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>
            </div>
          )}

          {/* More options menu (3 dots) - Visible to Super Admin / Admin */}
          {!isStaff && (
            <div className="relative">
              <Tooltip content="Export & Options" position="bottom">
                <button
                  onClick={() => setMoreOptionsOpen(!moreOptionsOpen)}
                  className="p-2 rounded-xl bg-[#0b1424] hover:bg-[#121f38] border border-[#182846] text-slate-300 hover:text-white transition-colors cursor-pointer"
                  aria-label="More options"
                >
                  <MoreVertical className="w-4 h-4" />
                </button>
              </Tooltip>

              {moreOptionsOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl bg-[#0b1426] border border-[#182a4a] shadow-2xl py-1.5 z-40 text-xs text-slate-300 animate-slide-up">
                  <button
                    onClick={() => {
                      setMoreOptionsOpen(false);
                      const csvContent =
                        "data:text/csv;charset=utf-8," +
                        [
                          "Company,Contact Person,Lead ID,Phone,Email,Source,Assigned To,Status,Priority,Last Follow-up,Next Follow-up",
                          ...leads.map(
                            (l) =>
                              `"${l.companyName}","${l.contactPerson}","${l.leadId}","${l.phone}","${l.email}","${l.source}","${l.assignedTo.name}","${l.status}","${l.priority}","${l.lastFollowUp.date}","${l.nextFollowUp}"`
                          ),
                        ].join("\n");
                      const encodedUri = encodeURI(csvContent);
                      const link = document.createElement("a");
                      link.setAttribute("href", encodedUri);
                      link.setAttribute("download", `Leads_${new Date().toISOString().split("T")[0]}.csv`);
                      document.body.appendChild(link);
                      link.click();
                      document.body.removeChild(link);
                      toast.success("Export Complete", "Leads exported to CSV.");
                    }}
                    className="w-full text-left px-3.5 py-2 hover:bg-[#13233f] text-slate-200 transition-colors flex items-center gap-2"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Export to CSV
                  </button>
                  <button
                    onClick={() => {
                      setMoreOptionsOpen(false);
                      window.print();
                    }}
                    className="w-full text-left px-3.5 py-2 hover:bg-[#13233f] text-slate-200 transition-colors flex items-center gap-2"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    Print Report
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* -------------------------------------------------------------------- */}
      {/* 6 Top Metric / KPI Cards (Matching Reference Layout) */}
      {/* -------------------------------------------------------------------- */}
      {isLoading && leads.length === 0 ? (
        <StatCardsSkeleton count={6} />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
          {/* Card 1: Total Leads */}
          <div className="bg-[#0a1220] border border-[#15233c] rounded-xl p-3.5 flex items-center gap-3 shadow-sm hover:border-blue-500/40 transition-colors">
            <div className="w-10 h-10 rounded-full bg-blue-600/20 border border-blue-500/40 text-blue-400 flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] text-slate-400 font-medium truncate">Total Leads</p>
              <p className="text-xl font-bold text-white tracking-tight leading-tight mt-0.5">
                {stats.totalLeads.count.toLocaleString()}
              </p>
              <div className="flex items-center gap-1 mt-0.5">
                <span className="text-[11px] font-semibold text-emerald-400">
                  ↑ {stats.totalLeads.trendPercentage}%
                </span>
                <span className="text-[10px] text-slate-500 truncate">vs last month</span>
              </div>
            </div>
          </div>

          {/* Card 2: New Leads */}
          <div className="bg-[#0a1220] border border-[#15233c] rounded-xl p-3.5 flex items-center gap-3 shadow-sm hover:border-sky-500/40 transition-colors">
            <div className="w-10 h-10 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-400 flex items-center justify-center shrink-0">
              <UserPlus className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] text-slate-400 font-medium truncate">New Leads</p>
              <p className="text-xl font-bold text-white tracking-tight leading-tight mt-0.5">
                {stats.newLeads.count.toLocaleString()}
              </p>
              <div className="flex items-center gap-1 mt-0.5">
                <span className="text-[11px] font-semibold text-emerald-400">
                  ↑ {stats.newLeads.trendPercentage}%
                </span>
                <span className="text-[10px] text-slate-500 truncate">vs last month</span>
              </div>
            </div>
          </div>

          {/* Card 3: Interested Leads */}
          <div className="bg-[#0a1220] border border-[#15233c] rounded-xl p-3.5 flex items-center gap-3 shadow-sm hover:border-purple-500/40 transition-colors">
            <div className="w-10 h-10 rounded-full bg-purple-600/20 border border-purple-500/40 text-purple-400 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] text-slate-400 font-medium truncate">Interested Leads</p>
              <p className="text-xl font-bold text-white tracking-tight leading-tight mt-0.5">
                {stats.interestedLeads.count.toLocaleString()}
              </p>
              <div className="flex items-center gap-1 mt-0.5">
                <span className="text-[11px] font-semibold text-emerald-400">
                  ↑ {stats.interestedLeads.trendPercentage}%
                </span>
                <span className="text-[10px] text-slate-500 truncate">vs last month</span>
              </div>
            </div>
          </div>

          {/* Card 4: Won Deals */}
          <div className="bg-[#0a1220] border border-[#15233c] rounded-xl p-3.5 flex items-center gap-3 shadow-sm hover:border-emerald-500/40 transition-colors">
            <div className="w-10 h-10 rounded-full bg-emerald-600/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center shrink-0">
              <Crown className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] text-slate-400 font-medium truncate">Won Deals</p>
              <p className="text-xl font-bold text-white tracking-tight leading-tight mt-0.5">
                {stats.wonDeals.count.toLocaleString()}
              </p>
              <div className="flex items-center gap-1 mt-0.5">
                <span className="text-[11px] font-semibold text-emerald-400">
                  ↑ {stats.wonDeals.trendPercentage}%
                </span>
                <span className="text-[10px] text-slate-500 truncate">vs last month</span>
              </div>
            </div>
          </div>

          {/* Card 5: Lost Leads */}
          <div className="bg-[#0a1220] border border-[#15233c] rounded-xl p-3.5 flex items-center gap-3 shadow-sm hover:border-rose-500/40 transition-colors">
            <div className="w-10 h-10 rounded-full bg-rose-600/20 border border-rose-500/40 text-rose-400 flex items-center justify-center shrink-0">
              <UserX className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] text-slate-400 font-medium truncate">Lost Leads</p>
              <p className="text-xl font-bold text-white tracking-tight leading-tight mt-0.5">
                {stats.lostLeads.count.toLocaleString()}
              </p>
              <div className="flex items-center gap-1 mt-0.5">
                <span className="text-[11px] font-semibold text-rose-400">
                  ↑ {stats.lostLeads.trendPercentage}%
                </span>
                <span className="text-[10px] text-slate-500 truncate">vs last month</span>
              </div>
            </div>
          </div>

          {/* Card 6: Not Interested */}
          <div className="bg-[#0a1220] border border-[#15233c] rounded-xl p-3.5 flex items-center gap-3 shadow-sm hover:border-slate-500/40 transition-colors">
            <div className="w-10 h-10 rounded-full bg-slate-700/30 border border-slate-600/40 text-slate-400 flex items-center justify-center shrink-0">
              <Ban className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] text-slate-400 font-medium truncate">Not Interested</p>
              <p className="text-xl font-bold text-white tracking-tight leading-tight mt-0.5">
                {stats.notInterestedLeads.count.toLocaleString()}
              </p>
              <div className="flex items-center gap-1 mt-0.5">
                <span className="text-[11px] font-semibold text-rose-400">
                  ↓ {stats.notInterestedLeads.trendPercentage}%
                </span>
                <span className="text-[10px] text-slate-500 truncate">vs last month</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------------------- */}
      {/* 9-Segment Horizontal Chevron Ribbon */}
      {/* -------------------------------------------------------------------- */}
      <div className="w-full overflow-x-auto no-scrollbar py-1">
        <div className="flex items-stretch min-w-[920px] h-[62px] gap-[3px]">
          {stats.pipelineStages.map((stage, idx) => {
            const isFirst = idx === 0;
            const isLast = idx === stats.pipelineStages.length - 1;
            const isSelected = statusFilter === stage.id;

            let clipPathStyle = "";
            if (isFirst) {
              clipPathStyle = "polygon(0 0, calc(100% - 13px) 0, 100% 50%, calc(100% - 13px) 100%, 0 100%)";
            } else if (isLast) {
              clipPathStyle = "polygon(0 0, 100% 0, 100% 100%, 0 100%, 13px 50%)";
            } else {
              clipPathStyle = "polygon(0 0, calc(100% - 13px) 0, 100% 50%, calc(100% - 13px) 100%, 0 100%, 13px 50%)";
            }

            return (
              <button
                key={stage.id}
                onClick={() => {
                  setStatusFilter(statusFilter === stage.id ? "All Status" : stage.id);
                  setCurrentPage(1);
                }}
                style={{
                  clipPath: clipPathStyle,
                  backgroundColor: stage.bgColor,
                }}
                className={`flex-1 flex flex-col items-center justify-center transition-all duration-150 relative cursor-pointer px-3 ${
                  isSelected
                    ? "ring-2 ring-white/90 brightness-115 z-10 scale-[1.02]"
                    : "hover:brightness-110 opacity-95 hover:opacity-100"
                }`}
                title={`Filter by ${stage.label}`}
              >
                <span className="text-[11px] font-medium text-slate-100 leading-tight tracking-wide">
                  {stage.label}
                </span>
                <span className="text-base font-bold text-white leading-tight mt-0.5">
                  {stage.count}
                </span>
                <span className="text-[10px] text-slate-200/90 leading-tight">
                  {stage.pct}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* -------------------------------------------------------------------- */}
      {/* Search & Multi-Filters Toolbar */}
      {/* -------------------------------------------------------------------- */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
        <div className="flex flex-wrap items-center gap-2.5 flex-1 min-w-[280px]">
          {/* Search box */}
          <div className="relative flex-1 min-w-[220px] max-w-sm">
            <input
              type="text"
              placeholder="Search by lead ID, name, company, email, phone..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  setDebouncedSearch(searchInput.trim());
                  setCurrentPage(1);
                }
              }}
              className="w-full bg-[#0a1222] border border-[#162544] hover:border-[#22375e] focus:border-blue-500 focus:outline-none text-xs text-slate-200 placeholder:text-slate-500 rounded-lg pl-3 pr-8 py-2 transition-colors"
            />
            {searchInput ? (
              <button
                type="button"
                onClick={() => {
                  setSearchInput("");
                  setDebouncedSearch("");
                  setCurrentPage(1);
                }}
                className="absolute right-7 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition-colors p-0.5 cursor-pointer"
                title="Clear Search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            ) : null}
            <Search className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Status Dropdown */}
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="appearance-none bg-[#0a1222] border border-[#162544] hover:border-[#22375e] text-xs text-slate-300 rounded-lg pl-3 pr-8 py-2 focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              <option value="All Status">All Status</option>
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Interested">Interested</option>
              <option value="Follow-up">Follow-up</option>
              <option value="Proposal Sent">Proposal Sent</option>
              <option value="Negotiation">Negotiation</option>
              <option value="Won">Won</option>
              <option value="Lost">Lost</option>
              <option value="Not Interested">Not Interested</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Priority Dropdown */}
          <div className="relative">
            <select
              value={priorityFilter}
              onChange={(e) => {
                setPriorityFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="appearance-none bg-[#0a1222] border border-[#162544] hover:border-[#22375e] text-xs text-slate-300 rounded-lg pl-3 pr-8 py-2 focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              <option value="All Priority">All Priority</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Source Dropdown */}
          <div className="relative">
            <select
              value={sourceFilter}
              onChange={(e) => {
                setSourceFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="appearance-none bg-[#0a1222] border border-[#162544] hover:border-[#22375e] text-xs text-slate-300 rounded-lg pl-3 pr-8 py-2 focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              <option value="All Source">All Source</option>
              {sources.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Reset Filters Button */}
        <div className="flex items-center">
          <button
            onClick={handleResetFilters}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0d1728] hover:bg-[#14233e] border border-[#1d3154] hover:border-[#2a4575] text-slate-300 hover:text-white text-xs font-medium transition-all cursor-pointer shadow-sm group"
            title="Reset all filters and restore full table content"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-400 group-hover:rotate-180 transition-transform duration-300" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* -------------------------------------------------------------------- */}
      {/* Leads Data Table (Matching Reference Image) */}
      {/* -------------------------------------------------------------------- */}
      <div className="bg-[#080f1d] border border-[#14233c] rounded-xl overflow-hidden shadow-2xl relative">
        {isLoading && leads.length > 0 && (
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-600 via-sky-400 to-blue-600 animate-pulse z-30" />
        )}

        <div className="overflow-x-auto relative">
          <table className="w-full text-left border-separate border-spacing-0">
            <thead>
              <tr className="bg-[#060c18] border-b border-[#14223a] text-[10.5px] font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap">
                {/* 1. Checkbox - Fixed Left */}
                <th className="py-2.5 px-2 w-10 min-w-[40px] max-w-[40px] text-center whitespace-nowrap sticky left-0 z-30 bg-[#060c18] border-b border-[#14223a]">
                  <input
                    type="checkbox"
                    checked={
                      sortedLeads.length > 0 &&
                      selectedIds.length === sortedLeads.length
                    }
                    onChange={handleSelectAll}
                    className="w-3.5 h-3.5 rounded border-[#1f3256] bg-[#0a1426] text-blue-600 focus:ring-0 cursor-pointer"
                  />
                </th>

                {/* 2. Index # - Fixed Left */}
                <th className="py-2.5 px-2 text-center w-9 min-w-[36px] max-w-[36px] whitespace-nowrap sticky left-[40px] z-30 bg-[#060c18] border-b border-[#14223a]">
                  #
                </th>

                {/* 3. Customer / Company - Fixed Left */}
                <th
                  onClick={() => handleSort("companyName")}
                  className="py-2.5 px-3 cursor-pointer hover:text-white transition-colors whitespace-nowrap min-w-[200px] w-[200px] sticky left-[76px] z-30 bg-[#060c18] border-b border-[#14223a] border-r border-[#15243f] shadow-[4px_0_12px_-2px_rgba(0,0,0,0.5)]"
                >
                  <div className="flex items-center gap-1.5">
                    <span>CUSTOMER / COMPANY</span>
                    <ArrowUpDown className={`w-3 h-3 ${sortField === "companyName" ? "text-cyan-400" : "text-slate-500"}`} />
                  </div>
                </th>

                {/* 4. Lead ID */}
                <th
                  onClick={() => handleSort("leadId")}
                  className="py-2.5 px-3 cursor-pointer hover:text-white transition-colors whitespace-nowrap min-w-[105px] bg-[#060c18] border-b border-[#14223a]"
                >
                  <div className="flex items-center gap-1.5">
                    <span>LEAD ID</span>
                    <ArrowUpDown className={`w-3 h-3 ${sortField === "leadId" ? "text-cyan-400" : "text-slate-500"}`} />
                  </div>
                </th>

                {/* 5. Contact */}
                <th className="py-2.5 px-3 whitespace-nowrap min-w-[175px] bg-[#060c18] border-b border-[#14223a]">
                  CONTACT
                </th>

                {/* 6. Source */}
                <th
                  onClick={() => handleSort("source")}
                  className="py-2.5 px-3 cursor-pointer hover:text-white transition-colors whitespace-nowrap min-w-[120px] bg-[#060c18] border-b border-[#14223a]"
                >
                  <div className="flex items-center gap-1.5">
                    <span>SOURCE</span>
                    <ArrowUpDown className={`w-3 h-3 ${sortField === "source" ? "text-cyan-400" : "text-slate-500"}`} />
                  </div>
                </th>

                {/* 7. Assigned To */}
                <th
                  onClick={() => handleSort("assignedTo")}
                  className="py-2.5 px-3 cursor-pointer hover:text-white transition-colors whitespace-nowrap min-w-[145px] bg-[#060c18] border-b border-[#14223a]"
                >
                  <div className="flex items-center gap-1.5">
                    <span>ASSIGNED TO</span>
                    <ArrowUpDown className={`w-3 h-3 ${sortField === "assignedTo" ? "text-cyan-400" : "text-slate-500"}`} />
                  </div>
                </th>

                {/* 8. Status */}
                <th
                  onClick={() => handleSort("status")}
                  className="py-2.5 px-3 cursor-pointer hover:text-white transition-colors whitespace-nowrap min-w-[120px] bg-[#060c18] border-b border-[#14223a]"
                >
                  <div className="flex items-center gap-1.5">
                    <span>STATUS</span>
                    <ArrowUpDown className={`w-3 h-3 ${sortField === "status" ? "text-cyan-400" : "text-slate-500"}`} />
                  </div>
                </th>

                {/* 9. Priority */}
                <th
                  onClick={() => handleSort("priority")}
                  className="py-2.5 px-3 cursor-pointer hover:text-white transition-colors whitespace-nowrap min-w-[100px] bg-[#060c18] border-b border-[#14223a]"
                >
                  <div className="flex items-center gap-1.5">
                    <span>PRIORITY</span>
                    <ArrowUpDown className={`w-3 h-3 ${sortField === "priority" ? "text-cyan-400" : "text-slate-500"}`} />
                  </div>
                </th>

                {/* 10. Last Follow-up */}
                <th className="py-2.5 px-3 whitespace-nowrap min-w-[135px] bg-[#060c18] border-b border-[#14223a]">
                  LAST FOLLOW-UP
                </th>

                {/* 11. Next Follow-up */}
                <th className="py-2.5 px-3 whitespace-nowrap min-w-[125px] bg-[#060c18] border-b border-[#14223a]">
                  NEXT FOLLOW-UP
                </th>

                {/* 12. Actions - Fixed Right */}
                <th className="py-2.5 px-3 text-center whitespace-nowrap min-w-[155px] w-[155px] sticky right-0 z-30 bg-[#060c18] border-b border-[#14223a] border-l border-[#15243f] shadow-[-4px_0_12px_-2px_rgba(0,0,0,0.5)]">
                  <span>ACTIONS</span>
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#101c31] text-xs">
              {isLoading && leads.length === 0 ? (
                Array.from({ length: 5 }).map((_, skIdx) => (
                  <tr key={`sk-${skIdx}`} className="border-b border-[#101c31]">
                    <td className="py-2.5 px-2 text-center sticky left-0 z-20 bg-[#060c18] border-b border-[#101c31] w-10 min-w-[40px] max-w-[40px]">
                      <Skeleton className="w-3.5 h-3.5 rounded mx-auto" />
                    </td>
                    <td className="py-2.5 px-2 text-center sticky left-[40px] z-20 bg-[#060c18] border-b border-[#101c31] w-9 min-w-[36px] max-w-[36px]">
                      <Skeleton className="w-4 h-3 rounded mx-auto" />
                    </td>
                    <td className="py-2.5 px-3 sticky left-[76px] z-20 bg-[#060c18] border-b border-[#101c31] border-r border-[#15243f] shadow-[4px_0_12px_-2px_rgba(0,0,0,0.5)] min-w-[200px] w-[200px]">
                      <Skeleton className="h-3.5 w-28 rounded mb-1.5" />
                      <Skeleton className="h-2.5 w-20 rounded opacity-60" />
                    </td>
                    <td className="py-2.5 px-3 border-b border-[#101c31]">
                      <Skeleton className="h-3.5 w-16 rounded" />
                    </td>
                    <td className="py-2.5 px-3 border-b border-[#101c31]">
                      <Skeleton className="h-3 w-24 rounded mb-1" />
                      <Skeleton className="h-2.5 w-28 rounded opacity-60" />
                    </td>
                    <td className="py-2.5 px-3 border-b border-[#101c31]">
                      <Skeleton className="h-5 w-16 rounded-full" />
                    </td>
                    <td className="py-2.5 px-3 border-b border-[#101c31]">
                      <Skeleton className="h-5 w-20 rounded-full" />
                    </td>
                    <td className="py-2.5 px-3 border-b border-[#101c31]">
                      <Skeleton className="h-5 w-16 rounded-full" />
                    </td>
                    <td className="py-2.5 px-3 border-b border-[#101c31]">
                      <Skeleton className="h-4 w-12 rounded" />
                    </td>
                    <td className="py-2.5 px-3 border-b border-[#101c31]">
                      <Skeleton className="h-3.5 w-16 rounded" />
                    </td>
                    <td className="py-2.5 px-3 border-b border-[#101c31]">
                      <Skeleton className="h-3.5 w-16 rounded" />
                    </td>
                    <td className="py-2.5 px-3 text-center sticky right-0 z-20 bg-[#060c18] border-b border-[#101c31] border-l border-[#15243f] shadow-[-4px_0_12px_-2px_rgba(0,0,0,0.5)] min-w-[155px] w-[155px]">
                      <div className="flex items-center justify-center gap-1.5">
                        <Skeleton className="w-6 h-6 rounded-lg" />
                        <Skeleton className="w-6 h-6 rounded-lg" />
                        <Skeleton className="w-6 h-6 rounded-lg" />
                        <Skeleton className="w-6 h-6 rounded-lg" />
                      </div>
                    </td>
                  </tr>
                ))
              ) : sortedLeads.length === 0 ? (
                <tr>
                  <td colSpan={12} className="py-14 px-4">
                    <div className="flex flex-col items-center justify-center text-center max-w-md mx-auto">
                      <div className="w-14 h-14 rounded-2xl bg-blue-600/15 border border-blue-500/30 text-blue-400 flex items-center justify-center mb-3 shadow-[0_0_25px_rgba(37,99,235,0.2)]">
                        <UserPlus className="w-7 h-7" />
                      </div>
                      <h3 className="text-base font-semibold text-white tracking-tight">
                        {hasActiveFilters ? "No Matching Leads Found" : "No Leads Added Yet"}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1 max-w-sm">
                        {hasActiveFilters
                          ? "Try adjusting your query or resetting filters to see your full leads pipeline."
                          : "Start tracking prospects, log first calls, and build your pipeline by adding your first lead."}
                      </p>
                      <div className="mt-4 flex items-center gap-2">
                        {hasActiveFilters ? (
                          <button
                            onClick={handleResetFilters}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/50 text-blue-300 hover:text-white text-xs font-semibold transition-all cursor-pointer shadow-md"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Reset Filters</span>
                          </button>
                        ) : (
                          <button
                            onClick={() => {
                              setSelectedLeadForEdit(null);
                              setIsAddEditOpen(true);
                            }}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0080ff] hover:bg-[#0070e0] text-white text-xs font-semibold shadow-[0_0_16px_rgba(0,128,255,0.4)] transition-all cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                            <span>Add Your First Lead</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              ) : (
                sortedLeads.map((lead, index) => {
                  const isChecked = selectedIds.includes(lead.id);

                  return (
                    <tr
                      key={lead.id}
                      className={`group hover:bg-[#0c1628] transition-colors ${
                        isChecked ? "bg-blue-900/10" : "bg-[#081020]"
                      }`}
                    >
                      {/* 1. Checkbox - Fixed Left */}
                      <td
                        className={`py-2.5 px-2 text-center whitespace-nowrap sticky left-0 z-20 w-10 min-w-[40px] max-w-[40px] border-b border-[#101c31] transition-colors ${
                          isChecked
                            ? "bg-[#0d1b33]"
                            : "bg-[#081020] group-hover:bg-[#0c1628]"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleSelectRow(lead.id)}
                          className="w-3.5 h-3.5 rounded border-[#1f3256] bg-[#0a1426] text-blue-600 focus:ring-0 cursor-pointer"
                        />
                      </td>

                      {/* 2. Row # - Fixed Left */}
                      <td
                        className={`py-2.5 px-2 text-center text-slate-400 text-xs whitespace-nowrap sticky left-[40px] z-20 w-9 min-w-[36px] max-w-[36px] border-b border-[#101c31] transition-colors ${
                          isChecked
                            ? "bg-[#0d1b33]"
                            : "bg-[#081020] group-hover:bg-[#0c1628]"
                        }`}
                      >
                        {(currentPage - 1) * pageSize + index + 1}
                      </td>

                      {/* 3. Customer / Company - Fixed Left */}
                      <td
                        className={`py-2.5 px-3 whitespace-nowrap sticky left-[76px] z-20 min-w-[200px] w-[200px] border-b border-[#101c31] border-r border-[#15243f] shadow-[4px_0_12px_-2px_rgba(0,0,0,0.5)] transition-colors ${
                          isChecked
                            ? "bg-[#0d1b33]"
                            : "bg-[#081020] group-hover:bg-[#0c1628]"
                        }`}
                      >
                        <div className="flex flex-col">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="font-semibold text-white text-xs leading-tight">
                              {lead.companyName}
                            </span>
                            {isImportedLead(lead) && (
                              <Tooltip content="Imported Lead" position="top">
                                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9.5px] font-semibold bg-emerald-950/70 text-emerald-300 border border-emerald-500/35 shrink-0 shadow-xs">
                                  <FileSpreadsheet className="w-2.5 h-2.5 text-emerald-400 shrink-0" />
                                  <span>Imported</span>
                                </span>
                              </Tooltip>
                            )}
                          </div>
                          <span className="text-[11px] text-slate-400 mt-0.5 leading-tight">
                            {lead.contactPerson}
                          </span>
                        </div>
                      </td>

                      {/* 4. Lead ID */}
                      <td className="py-2.5 px-3 whitespace-nowrap border-b border-[#101c31]">
                        <button
                          onClick={() => setQuickViewLead(lead)}
                          className="text-sky-400 hover:text-sky-300 hover:underline font-semibold font-mono text-xs cursor-pointer"
                        >
                          {lead.leadId}
                        </button>
                      </td>

                      {/* 5. Contact */}
                      <td className="py-2.5 px-3 whitespace-nowrap border-b border-[#101c31]">
                        <div className="flex flex-col">
                          <span className="text-slate-300 text-xs flex items-center gap-1.5 leading-tight">
                            <Phone className="w-3 h-3 text-slate-500 shrink-0" />
                            {lead.phone}
                          </span>
                          <span className="text-slate-400 text-[11px] flex items-center gap-1.5 mt-0.5 leading-tight">
                            <Mail className="w-3 h-3 text-slate-500 shrink-0" />
                            {lead.email}
                          </span>
                        </div>
                      </td>

                      {/* 6. Source */}
                      <td className="py-2.5 px-3 whitespace-nowrap border-b border-[#101c31]">
                        {renderSourceBadge(lead.source)}
                      </td>

                      {/* 7. Assigned To */}
                      <td className="py-2.5 px-3 whitespace-nowrap border-b border-[#101c31]">
                        <div className="flex items-center gap-2">
                          {lead.assignedTo.avatar ? (
                            <img
                              src={lead.assignedTo.avatar}
                              alt={lead.assignedTo.name}
                              className="w-5 h-5 rounded-full object-cover border border-slate-600/60 shrink-0"
                            />
                          ) : (
                            <div className="w-5 h-5 rounded-full bg-blue-600/30 text-blue-300 text-[9px] font-semibold flex items-center justify-center shrink-0 border border-blue-500/40">
                              {lead.assignedTo.name
                                .split(" ")
                                .map((n) => n[0])
                                .slice(0, 2)
                                .join("")}
                            </div>
                          )}
                          <span className="text-xs text-slate-200 font-medium">
                            {lead.assignedTo.name}
                          </span>
                        </div>
                      </td>

                      {/* 8. Status */}
                      <td className="py-2.5 px-3 whitespace-nowrap border-b border-[#101c31]">
                        {renderStatusBadge(lead.status)}
                      </td>

                      {/* 9. Priority */}
                      <td className="py-2.5 px-3 whitespace-nowrap border-b border-[#101c31]">
                        {renderPriorityBadge(lead.priority)}
                      </td>

                      {/* 10. Last Follow-up */}
                      <td className="py-2.5 px-3 whitespace-nowrap border-b border-[#101c31]">
                        <div className="flex flex-col">
                          <span className="text-xs text-slate-200 leading-tight">
                            {lead.lastFollowUp.date}
                          </span>
                          <span className="text-[11px] text-slate-400 mt-0.5 leading-tight">
                            ({lead.lastFollowUp.type})
                          </span>
                        </div>
                      </td>

                      {/* 11. Next Follow-up */}
                      <td className="py-2.5 px-3 whitespace-nowrap text-xs text-slate-200 border-b border-[#101c31]">
                        {lead.nextFollowUp}
                      </td>

                      {/* 12. Actions - Fixed Right */}
                      <td
                        className={`py-2.5 px-3 text-center whitespace-nowrap sticky right-0 z-20 min-w-[155px] w-[155px] border-b border-[#101c31] border-l border-[#15243f] shadow-[-4px_0_12px_-2px_rgba(0,0,0,0.5)] transition-colors ${
                          isChecked
                            ? "bg-[#0d1b33]"
                            : "bg-[#081020] group-hover:bg-[#0c1628]"
                        }`}
                      >
                        <div className="inline-flex items-center justify-center gap-1.5">
                          {/* View Button */}
                          <Tooltip content="View Details" position="top">
                            <button
                              onClick={() => setQuickViewLead(lead)}
                              className="p-1.5 rounded-lg border border-[#1b2b48] bg-[#0c1527] text-sky-400 hover:text-white hover:bg-sky-500/20 hover:border-sky-500/60 transition-all inline-flex items-center justify-center cursor-pointer shadow-sm group"
                              aria-label="View Lead Details"
                            >
                              <Eye className="w-3.5 h-3.5 transition-transform group-hover:scale-110" />
                            </button>
                          </Tooltip>

                          {/* Edit Button */}
                          <Tooltip content="Edit Lead" position="top">
                            <button
                              onClick={() => handleOpenEdit(lead)}
                              className="p-1.5 rounded-lg border border-[#1b2b48] bg-[#0c1527] text-blue-400 hover:text-white hover:bg-blue-500/20 hover:border-blue-500/60 transition-all inline-flex items-center justify-center cursor-pointer shadow-sm group"
                              aria-label="Edit Lead"
                            >
                              <Edit className="w-3.5 h-3.5 transition-transform group-hover:scale-110" />
                            </button>
                          </Tooltip>

                          {/* Convert to Client Button */}
                          {lead.rawDto?.conversionStatus === "CONVERTED" ||
                          lead.rawDto?.status === "CLIENT" ||
                          Boolean(lead.rawDto?.client) ? (
                            <Tooltip content="Already Converted to Client" position="top">
                              <button
                                disabled
                                className="p-1.5 rounded-lg border border-[#142035] bg-[#0a1220] text-slate-600 cursor-not-allowed opacity-50 inline-flex items-center justify-center"
                                aria-label="Already Converted to Client"
                              >
                                <UserCheck className="w-3.5 h-3.5" />
                              </button>
                            </Tooltip>
                          ) : (
                            <Tooltip content="Convert to Client" position="top" variant="success">
                              <button
                                onClick={() => handleOpenConvert(lead)}
                                className="p-1.5 rounded-lg border border-[#1b2b48] bg-[#0c1527] text-emerald-400 hover:text-white hover:bg-emerald-500/20 hover:border-emerald-500/60 transition-all inline-flex items-center justify-center cursor-pointer shadow-sm group"
                                aria-label="Convert to Client"
                              >
                                <UserCheck className="w-3.5 h-3.5 transition-transform group-hover:scale-110" />
                              </button>
                            </Tooltip>
                          )}

                          {/* Delete Button */}
                          <Tooltip content="Remove Lead" position="top" variant="danger">
                            <button
                              onClick={() => handleDeleteLead(lead.id)}
                              className="p-1.5 rounded-lg border border-[#1b2b48] bg-[#0c1527] text-rose-400 hover:text-white hover:bg-rose-500/20 hover:border-rose-500/60 transition-all inline-flex items-center justify-center cursor-pointer shadow-sm group"
                              aria-label="Delete Lead"
                            >
                              <Trash2 className="w-3.5 h-3.5 transition-transform group-hover:scale-110" />
                            </button>
                          </Tooltip>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* -------------------------------------------------------------------- */}
        {/* Table Pagination Bar */}
        {/* -------------------------------------------------------------------- */}
        <div className="p-3 border-t border-[#14233c] bg-[#060c18] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span>
              Showing {leads.length > 0 ? (currentPage - 1) * pageSize + 1 : 0} to{" "}
              {Math.min(currentPage * pageSize, totalCount)} of {totalCount} entries
            </span>
            <div className="flex items-center gap-1.5 ml-2">
              <span className="text-[11px] text-slate-500">Show</span>
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="bg-[#0b1424] border border-[#182846] text-xs text-slate-300 rounded px-1.5 py-0.5 outline-none cursor-pointer"
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage <= 1 || isLoading}
              className="px-2.5 py-1 rounded-lg border border-[#182846] bg-[#0b1424] hover:bg-[#121f38] text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer flex items-center gap-1"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Previous</span>
            </button>

            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const pNum = i + 1;
              return (
                <button
                  key={`page-${pNum}`}
                  onClick={() => setCurrentPage(pNum)}
                  className={`w-7 h-7 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    currentPage === pNum
                      ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                      : "bg-[#0b1424] border border-[#182846] text-slate-300 hover:bg-[#121f38]"
                  }`}
                >
                  {pNum}
                </button>
              );
            })}

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage >= totalPages || isLoading}
              className="px-2.5 py-1 rounded-lg border border-[#182846] bg-[#0b1424] hover:bg-[#121f38] text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer flex items-center gap-1"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* -------------------------------------------------------------------- */}
      {/* Lead Add / Edit Modal */}
      {/* -------------------------------------------------------------------- */}
      <LeadFormModal
        isOpen={isAddEditOpen}
        onClose={() => {
          setIsAddEditOpen(false);
          setSelectedLeadForEdit(null);
        }}
        onSubmit={handleSaveLead}
        initialData={selectedLeadForEdit}
        staffList={staffList}
      />

      {/* -------------------------------------------------------------------- */}
      {/* Lead Convert to Client Modal */}
      {/* -------------------------------------------------------------------- */}
      <ConvertLeadModal
        isOpen={isConvertOpen}
        onClose={() => {
          setIsConvertOpen(false);
          setSelectedLeadForConvert(null);
        }}
        lead={selectedLeadForConvert}
        onConvert={handleConvertLead}
      />

      {/* -------------------------------------------------------------------- */}
      {/* Quick View Lead Details Modal */}
      {/* -------------------------------------------------------------------- */}
      {quickViewLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-[#0b1426] border border-[#162544] rounded-2xl w-full max-w-xl p-5 shadow-2xl space-y-4 animate-slide-up text-slate-200">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#14233f] pb-3">
              <div className="flex items-center gap-2.5">
                <span className="font-mono font-bold text-sky-400 text-sm">
                  {quickViewLead.leadId}
                </span>
                <span className="text-slate-400">•</span>
                <h3 className="text-base font-bold text-white truncate max-w-xs">
                  {quickViewLead.companyName}
                </h3>
              </div>
              <button
                onClick={() => setQuickViewLead(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content Details */}
            <div className="grid grid-cols-2 gap-3.5 text-xs">
              <div className="p-3 rounded-xl bg-[#080f1d] border border-[#13233c] space-y-1">
                <span className="text-slate-400 text-[11px]">Contact Person</span>
                <p className="font-semibold text-white">{quickViewLead.contactPerson}</p>
                <p className="text-slate-400 text-[11px]">{quickViewLead.phone}</p>
                <p className="text-slate-400 text-[11px] truncate">{quickViewLead.email}</p>
              </div>

              <div className="p-3 rounded-xl bg-[#080f1d] border border-[#13233c] space-y-1">
                <span className="text-slate-400 text-[11px]">Pipeline Status</span>
                <div>{renderStatusBadge(quickViewLead.status)}</div>
                <div className="pt-1 flex items-center gap-2">
                  <span className="text-slate-400 text-[11px]">Priority:</span>
                  {renderPriorityBadge(quickViewLead.priority)}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#080f1d] border border-[#13233c] space-y-1">
                <span className="text-slate-400 text-[11px]">Lead Source</span>
                <div>{renderSourceBadge(quickViewLead.source)}</div>
                <p className="text-slate-400 text-[11px] pt-1">
                  Assigned To: <span className="text-slate-200 font-medium">{quickViewLead.assignedTo.name}</span>
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[#080f1d] border border-[#13233c] space-y-1">
                <span className="text-slate-400 text-[11px]">Follow-Up Pacing</span>
                <p className="text-slate-200">
                  Last: <span className="font-medium text-white">{quickViewLead.lastFollowUp.date}</span> ({quickViewLead.lastFollowUp.type})
                </p>
                <p className="text-slate-200">
                  Next: <span className="font-medium text-cyan-300">{quickViewLead.nextFollowUp}</span>
                </p>
              </div>
            </div>

            {quickViewLead.rawDto?.remarks && (
              <div className="p-3 rounded-xl bg-[#080f1d] border border-[#13233c] text-xs">
                <span className="text-slate-400 text-[11px] font-medium block mb-0.5">Remarks / Activity Notes</span>
                <p className="text-slate-300 italic">{quickViewLead.rawDto.remarks}</p>
              </div>
            )}

            {/* Actions */}
            <div className="pt-2 border-t border-[#14233f] flex items-center justify-between">
              <Link
                href={`/dashboard/leads/${quickViewLead.id}`}
                className="inline-flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 hover:underline font-medium"
              >
                <span>Open Full Lead Profile</span>
                <ExternalLink className="w-3 h-3" />
              </Link>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const leadToEdit = quickViewLead;
                    setQuickViewLead(null);
                    handleOpenEdit(leadToEdit);
                  }}
                  className="px-3 py-1.5 rounded-xl border border-slate-700 hover:border-slate-600 text-slate-200 hover:bg-slate-800 text-xs font-medium cursor-pointer"
                >
                  Edit Details
                </button>
                <button
                  type="button"
                  onClick={() => setQuickViewLead(null)}
                  className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Import Leads (Visible only to Super Admin / Admin) */}
      {!isStaff && (
        <ImportLeadsModal
          isOpen={isImportOpen}
          onClose={() => setIsImportOpen(false)}
          onImportComplete={(count) => {
            toast.success("Import Successful", `Imported ${count} leads.`);
            loadLeads();
            loadStats();
          }}
        />
      )}
    </div>
  );
}
