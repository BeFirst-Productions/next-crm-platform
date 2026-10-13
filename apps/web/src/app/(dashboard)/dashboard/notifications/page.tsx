"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  CheckCheck,
  Trash2,
  Search,
  RefreshCw,
  Clock,
  ShieldCheck,
  Calendar,
  AlertCircle,
  Sparkles,
  Inbox,
  UserCheck,
  FileText,
  FileCheck2,
  CreditCard,
  DollarSign,
  Info,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  CheckCircle2,
  X,
  History,
  Archive,
} from "lucide-react";
import { useSocket } from "@/providers/SocketProvider";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/useToast";
import { DeleteConfirmationModal } from "@/components/ui/DeleteConfirmationModal";
import { Tooltip } from "@/components/ui/Tooltip";
import {
  fetchNotifications,
  fetchNotificationStats,
  markNotificationAsRead,
  markBulkNotificationsAsRead,
  markAllNotificationsAsRead,
  deleteNotification,
  deleteBulkNotifications,
  clearReadNotifications,
  fetchCleanupInfo,
  runNotificationCleanup,
} from "@/lib/notifications-api";
import type {
  NotificationDto,
  NotificationStatsDto,
  NotificationCleanupPolicyDto,
  NotificationType,
} from "@next-digital-crm/shared-types";

function formatRelativeTime(dateString: string): string {
  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffSec = Math.floor(diffMs / 1000);
    const diffMin = Math.floor(diffSec / 60);
    const diffHour = Math.floor(diffMin / 60);
    const diffDay = Math.floor(diffHour / 24);

    if (diffSec < 45) return "Just now";
    if (diffMin < 60) return `${diffMin}m ago`;
    if (diffHour < 24) return `${diffHour}h ago`;
    if (diffDay === 1) return "Yesterday";
    if (diffDay < 7) return `${diffDay} days ago`;
    return date.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
  } catch {
    return dateString;
  }
}

function formatFullDateTime(dateString: string): string {
  try {
    const date = new Date(dateString);
    return date.toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    });
  } catch {
    return dateString;
  }
}

function getNotificationTypeBadge(type: NotificationType | string) {
  switch (type) {
    case "NEW_LEAD_ASSIGNED":
      return {
        label: "Lead Alert",
        icon: UserCheck,
        badgeBg: "bg-purple-950/60 border-purple-500/40 text-purple-300",
        iconBg: "bg-purple-500/10 text-purple-400 border-purple-500/30",
      };
    case "PROPOSAL_SUBMITTED":
    case "PROPOSAL_APPROVED":
    case "PROPOSAL_REJECTED":
      return {
        label: "Proposal",
        icon: FileText,
        badgeBg: "bg-cyan-950/60 border-cyan-500/40 text-cyan-300",
        iconBg: "bg-cyan-500/10 text-cyan-400 border-cyan-500/30",
      };
    case "CONTRACT_SIGNED":
      return {
        label: "Contract",
        icon: FileCheck2,
        badgeBg: "bg-emerald-950/60 border-emerald-500/40 text-emerald-300",
        iconBg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
      };
    case "INVOICE_GENERATED":
    case "INVOICE_OVERDUE":
      return {
        label: "Invoice",
        icon: CreditCard,
        badgeBg: "bg-amber-950/60 border-amber-500/40 text-amber-300",
        iconBg: "bg-amber-500/10 text-amber-400 border-amber-500/30",
      };
    case "PAYMENT_RECEIVED":
    case "COMMISSION_APPROVED":
      return {
        label: "Payment",
        icon: DollarSign,
        badgeBg: "bg-emerald-950/60 border-emerald-500/40 text-emerald-300",
        iconBg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
      };
    case "TARGET_ACHIEVED":
      return {
        label: "Achievement",
        icon: Sparkles,
        badgeBg: "bg-yellow-950/60 border-yellow-500/40 text-yellow-300",
        iconBg: "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
      };
    default:
      return {
        label: "System",
        icon: Info,
        badgeBg: "bg-blue-950/60 border-blue-500/40 text-blue-300",
        iconBg: "bg-blue-500/10 text-blue-400 border-blue-500/30",
      };
  }
}

export default function NotificationsPage() {
  const router = useRouter();
  const { user } = useAuth();
  const toast = useToast();
  const { isConnected, refreshUnreadCount } = useSocket();

  const isSuperAdmin = user?.role === "SUPER_ADMIN" || user?.role === "ADMIN";

  // Data states
  const [notifications, setNotifications] = React.useState<NotificationDto[]>([]);
  const [stats, setStats] = React.useState<NotificationStatsDto>({
    total: 0,
    unread: 0,
    read: 0,
    byType: {},
  });
  const [isLoading, setIsLoading] = React.useState(true);
  const [isActionLoading, setIsActionLoading] = React.useState(false);

  // Filters & Pagination
  const [statusFilter, setStatusFilter] = React.useState<"all" | "unread" | "read">("all");
  const [typeFilter, setTypeFilter] = React.useState<string>("ALL");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [debouncedSearch, setDebouncedSearch] = React.useState("");
  const [currentPage, setCurrentPage] = React.useState(1);
  const [totalPages, setTotalPages] = React.useState(1);
  const [totalCount, setTotalCount] = React.useState(0);

  // Multi-select state
  const [selectedIds, setSelectedIds] = React.useState<string[]>([]);

  // Retention Policy Modal State
  const [isPolicyModalOpen, setIsPolicyModalOpen] = React.useState(false);
  const [policyInfo, setPolicyInfo] = React.useState<NotificationCleanupPolicyDto | null>(null);
  const [isPurging, setIsPurging] = React.useState(false);

  // Delete Confirmation Modal State
  const [deleteModal, setDeleteModal] = React.useState<{
    isOpen: boolean;
    type: "single" | "bulk" | "clear-read";
    targetId?: string;
    targetTitle?: string;
  }>({
    isOpen: false,
    type: "single",
  });

  // Debounce search input
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setCurrentPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Load notifications and stats
  const loadData = React.useCallback(async () => {
    setIsLoading(true);
    try {
      const [listRes, statsRes] = await Promise.all([
        fetchNotifications({
          status: statusFilter,
          type: typeFilter !== "ALL" ? typeFilter : undefined,
          search: debouncedSearch,
          page: currentPage,
          limit: 15,
        }),
        fetchNotificationStats(),
      ]);

      setNotifications(listRes.items);
      setTotalPages(listRes.totalPages);
      setTotalCount(listRes.total);
      setStats(statsRes);
      void refreshUnreadCount();
    } catch (err) {
      toast.error("Failed to load notifications", "Please check your network connection");
    } finally {
      setIsLoading(false);
    }
  }, [statusFilter, typeFilter, debouncedSearch, currentPage, refreshUnreadCount, toast]);

  React.useEffect(() => {
    void loadData();
  }, [loadData]);

  // Live WebSocket sync
  React.useEffect(() => {
    const handleLiveEvent = () => {
      void loadData();
    };
    window.addEventListener("crm:notification-received", handleLiveEvent);
    return () => window.removeEventListener("crm:notification-received", handleLiveEvent);
  }, [loadData]);

  // Multi-select handlers
  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedIds(notifications.map((n) => n.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleToggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  // Actions
  const handleMarkSingleRead = async (id: string) => {
    try {
      await markNotificationAsRead(id);
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)),
      );
      setStats((s) => ({
        ...s,
        unread: Math.max(0, s.unread - 1),
        read: s.read + 1,
      }));
      void refreshUnreadCount();
      toast.success("Notification marked as read");
    } catch {
      toast.error("Failed to update notification");
    }
  };

  const handleMarkBulkRead = async () => {
    if (selectedIds.length === 0) return;
    setIsActionLoading(true);
    try {
      await markBulkNotificationsAsRead(selectedIds);
      setNotifications((prev) =>
        prev.map((n) => (selectedIds.includes(n.id) ? { ...n, isRead: true } : n)),
      );
      setSelectedIds([]);
      void loadData();
      toast.success("Selected notifications marked as read");
    } catch {
      toast.error("Failed to mark selected notifications as read");
    } finally {
      setIsActionLoading(false);
    }
  };

  const handleMarkAllRead = async () => {
    setIsActionLoading(true);
    try {
      await markAllNotificationsAsRead();
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
      setStats((s) => ({ ...s, unread: 0, read: s.total }));
      setSelectedIds([]);
      void refreshUnreadCount();
      toast.success("All notifications marked as read");
    } catch {
      toast.error("Failed to mark all as read");
    } finally {
      setIsActionLoading(false);
    }
  };

  // Delete Confirmation Modal Triggers
  const openDeleteSingleModal = (id: string, title: string) => {
    setDeleteModal({
      isOpen: true,
      type: "single",
      targetId: id,
      targetTitle: title,
    });
  };

  const openDeleteBulkModal = () => {
    if (selectedIds.length === 0) return;
    setDeleteModal({
      isOpen: true,
      type: "bulk",
    });
  };

  const openClearReadModal = () => {
    if (stats.read === 0) return;
    setDeleteModal({
      isOpen: true,
      type: "clear-read",
    });
  };

  // Delete Confirmation Execution Logic
  const handleConfirmDelete = async () => {
    if (deleteModal.type === "single") {
      if (!deleteModal.targetId) return;
      try {
        await deleteNotification(deleteModal.targetId);
        setNotifications((prev) => prev.filter((n) => n.id !== deleteModal.targetId));
        setSelectedIds((prev) => prev.filter((item) => item !== deleteModal.targetId));
        void loadData();
        toast.success("Notification deleted successfully");
      } catch {
        toast.error("Failed to delete notification");
      }
    } else if (deleteModal.type === "bulk") {
      if (selectedIds.length === 0) return;
      try {
        await deleteBulkNotifications(selectedIds);
        setNotifications((prev) => prev.filter((n) => !selectedIds.includes(n.id)));
        setSelectedIds([]);
        void loadData();
        toast.success(`${selectedIds.length} notifications deleted successfully`);
      } catch {
        toast.error("Failed to delete selected notifications");
      }
    } else if (deleteModal.type === "clear-read") {
      try {
        await clearReadNotifications();
        setSelectedIds([]);
        void loadData();
        toast.success("Read notification history cleared successfully");
      } catch {
        toast.error("Failed to clear read notifications");
      }
    }
  };

  // Retention Policy Modal Handlers
  const handleOpenPolicyModal = async () => {
    setIsPolicyModalOpen(true);
    if (isSuperAdmin) {
      try {
        const info = await fetchCleanupInfo();
        setPolicyInfo(info);
      } catch {
        // ignore
      }
    }
  };

  const handleRunManualPurge = async () => {
    if (
      !confirm(
        "Run retention purge now? Notifications older than 6 months will be permanently deleted. Recent 6 months will be preserved.",
      )
    ) {
      return;
    }

    setIsPurging(true);
    try {
      const res = await runNotificationCleanup();
      toast.success(
        "Retention Purge Complete",
        `Pruned ${res.deletedCount} older records. Preserved latest 6 months.`,
      );
      void loadData();
      const updatedInfo = await fetchCleanupInfo();
      setPolicyInfo(updatedInfo);
    } catch {
      toast.error("Failed to execute retention cleanup");
    } finally {
      setIsPurging(false);
    }
  };

  const handleReferenceNavigate = (notif: NotificationDto) => {
    if (notif.referenceType === "lead") {
      router.push("/dashboard/leads");
    } else if (notif.referenceType === "client") {
      router.push("/dashboard/clients");
    } else if (notif.referenceType === "proposal") {
      router.push("/dashboard/proposals");
    } else if (notif.referenceType === "invoice") {
      router.push("/dashboard/invoices");
    }
  };

  const isAllSelected =
    notifications.length > 0 && selectedIds.length === notifications.length;

  return (
    <div className="min-h-screen bg-[#080e1a] text-slate-100 p-4 sm:p-6 lg:p-8 space-y-6">
      {/* ─── Breadcrumbs & Header ────────────────────────────────────────── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
            <Link href="/dashboard" className="hover:text-cyan-400 transition-colors">
              Dashboard
            </Link>
            <span>/</span>
            <span className="text-slate-200">Notification Center</span>
          </div>

          <div className="flex items-center gap-3">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              Notification Center
            </h1>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                isConnected
                  ? "bg-emerald-950/60 border-emerald-500/40 text-emerald-400"
                  : "bg-slate-800 border-slate-700 text-slate-400"
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isConnected ? "bg-emerald-400 animate-pulse" : "bg-slate-500"
                }`}
              />
              {isConnected ? "Live Sync Active" : "Disconnected"}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time domain alerts, automated system event dispatches, and compliance audit trail
          </p>
        </div>

        {/* Top Action Bar */}
        <div className="flex items-center flex-wrap gap-2.5">
          <Tooltip content="Refresh Feed" position="bottom">
            <button
              onClick={() => void loadData()}
              disabled={isLoading}
              className="p-2 rounded-xl bg-[#0b1426] border border-[#162544] hover:border-cyan-500/50 hover:text-cyan-400 text-slate-300 transition-all cursor-pointer"
              aria-label="Refresh feed"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin text-cyan-400" : ""}`} />
            </button>
          </Tooltip>

          <Tooltip content="Mark all pending alerts as read" position="bottom">
            <button
              onClick={handleMarkAllRead}
              disabled={isActionLoading || stats.unread === 0}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-[#0b1426] border border-[#162544] hover:border-cyan-500/40 hover:text-cyan-300 text-slate-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <CheckCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>Mark All as Read</span>
            </button>
          </Tooltip>

          <Tooltip content="Delete all read & archived records" position="bottom" variant="danger">
            <button
              onClick={openClearReadModal}
              disabled={isActionLoading || stats.read === 0}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-[#0b1426] border border-[#162544] hover:border-rose-500/40 hover:text-rose-300 text-slate-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5 text-rose-400" />
              <span>Clear Read History</span>
            </button>
          </Tooltip>

          <Tooltip content="View automated 6-month pruning schedule" position="bottom" variant="info">
            <button
              onClick={handleOpenPolicyModal}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyan-600/20 to-blue-600/20 border border-cyan-500/40 text-cyan-300 hover:from-cyan-600/30 hover:to-blue-600/30 transition-all cursor-pointer shadow-lg shadow-cyan-950/30"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>Retention Policy</span>
            </button>
          </Tooltip>
        </div>
      </div>

      {/* ─── Metric KPI Cards ────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Notifications */}
        <div className="p-4 rounded-2xl bg-[#0b1426] border border-[#162544] shadow-xl relative overflow-hidden flex items-center justify-between">
          <div>
            <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
              Total Recorded
            </p>
            <p className="text-2xl font-bold text-white mt-1">{stats.total}</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Database stored events</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Bell className="w-6 h-6" />
          </div>
        </div>

        {/* Card 2: Unread Alerts */}
        <div className="p-4 rounded-2xl bg-[#0b1426] border border-[#162544] shadow-xl relative overflow-hidden flex items-center justify-between">
          <div>
            <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
              Unread Alerts
            </p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-2xl font-bold text-rose-400">{stats.unread}</span>
              {stats.unread > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/20 text-rose-400 border border-rose-500/30">
                  Action required
                </span>
              )}
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">Awaiting acknowledgement</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
            <AlertCircle className="w-6 h-6" />
          </div>
        </div>

        {/* Card 3: Read & Archived */}
        <div className="p-4 rounded-2xl bg-[#0b1426] border border-[#162544] shadow-xl relative overflow-hidden flex items-center justify-between">
          <div>
            <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
              Read & Archived
            </p>
            <p className="text-2xl font-bold text-emerald-400 mt-1">{stats.read}</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Processed notifications</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Archive className="w-6 h-6" />
          </div>
        </div>

        {/* Card 4: Retention Policy Status */}
        <div className="p-4 rounded-2xl bg-[#0b1426] border border-[#162544] shadow-xl relative overflow-hidden flex items-center justify-between">
          <div>
            <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
              Annual Auto-Pruning
            </p>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="text-sm font-bold text-cyan-300">6-Month Buffer</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">Every Jan 1: cleans &gt;6mo old</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <History className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* ─── Filter & Search Toolbar ─────────────────────────────────────── */}
      <div className="p-4 rounded-2xl bg-[#0b1426] border border-[#162544] shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Status Tabs */}
        <div className="flex items-center p-1 rounded-xl bg-[#080e1a] border border-[#162544] shrink-0">
          <button
            onClick={() => {
              setStatusFilter("all");
              setCurrentPage(1);
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              statusFilter === "all"
                ? "bg-cyan-500 text-slate-950 shadow-md font-bold"
                : "text-slate-400 hover:text-white"
            }`}
          >
            All ({stats.total})
          </button>
          <button
            onClick={() => {
              setStatusFilter("unread");
              setCurrentPage(1);
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
              statusFilter === "unread"
                ? "bg-rose-500 text-white shadow-md font-bold"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <span>Unread</span>
            <span
              className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                statusFilter === "unread"
                  ? "bg-rose-900/60 text-white"
                  : "bg-rose-500/20 text-rose-400"
              }`}
            >
              {stats.unread}
            </span>
          </button>
          <button
            onClick={() => {
              setStatusFilter("read");
              setCurrentPage(1);
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              statusFilter === "read"
                ? "bg-emerald-500 text-slate-950 shadow-md font-bold"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Read ({stats.read})
          </button>
        </div>

        {/* Search & Category Filter */}
        <div className="flex flex-1 items-center gap-3 max-w-2xl">
          {/* Search Bar */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search notifications by title or message..."
              className="w-full bg-[#080e1a] border border-[#162544] hover:border-[#22375e] focus:border-cyan-500/70 focus:ring-1 focus:ring-cyan-500/30 text-xs text-slate-200 placeholder:text-slate-500 rounded-xl pl-9 pr-8 py-2 transition-all outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Category Dropdown */}
          <select
            value={typeFilter}
            onChange={(e) => {
              setTypeFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="bg-[#080e1a] border border-[#162544] hover:border-[#22375e] focus:border-cyan-500 text-xs text-slate-300 rounded-xl px-3 py-2 outline-none cursor-pointer shrink-0"
          >
            <option value="ALL">All Categories</option>
            <option value="NEW_LEAD_ASSIGNED">Lead Alerts</option>
            <option value="PROPOSAL_SUBMITTED">Proposal Submitted</option>
            <option value="PROPOSAL_APPROVED">Proposal Approved</option>
            <option value="CONTRACT_SIGNED">Contract Signed</option>
            <option value="INVOICE_GENERATED">Invoice Issued</option>
            <option value="PAYMENT_RECEIVED">Payment Received</option>
            <option value="SYSTEM">System Notices</option>
          </select>
        </div>
      </div>

      {/* ─── Floating / Sticky Multi-Select Bulk Actions Bar ───────────── */}
      {selectedIds.length > 0 && (
        <div className="sticky top-20 z-20 p-3.5 rounded-2xl bg-cyan-950/90 border border-cyan-500/50 shadow-2xl backdrop-blur-xl flex flex-wrap items-center justify-between gap-3 animate-slide-up">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
            <span className="text-xs font-bold text-cyan-200">
              {selectedIds.length} notification{selectedIds.length > 1 ? "s" : ""} selected
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleMarkBulkRead}
              disabled={isActionLoading}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition-colors cursor-pointer"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              <span>Mark Selected Read</span>
            </button>

            <button
              onClick={openDeleteBulkModal}
              disabled={isActionLoading}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-rose-600 text-white hover:bg-rose-500 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete Selected</span>
            </button>

            <button
              onClick={() => setSelectedIds([])}
              className="px-2.5 py-1.5 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* ─── Notification Feed List ──────────────────────────────────────── */}
      <div className="rounded-2xl bg-[#0b1426] border border-[#162544] shadow-xl overflow-hidden">
        {/* Table/List Toolbar Header */}
        <div className="p-3.5 px-4 sm:px-6 border-b border-[#142138] bg-[#091122]/80 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isAllSelected}
                onChange={handleSelectAll}
                className="w-4 h-4 rounded border-slate-700 text-cyan-500 focus:ring-0 bg-[#080e1a] cursor-pointer"
              />
              <span className="font-semibold text-slate-300">Select All On This Page</span>
            </label>
          </div>

          <div className="text-slate-400 text-[11px]">
            Showing {notifications.length} of {totalCount} records
          </div>
        </div>

        {/* Content Body */}
        {isLoading ? (
          <div className="py-20 text-center">
            <div className="w-8 h-8 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-xs font-semibold text-slate-300">Loading notifications...</p>
            <p className="text-[11px] text-slate-500 mt-1">Retrieving synced database records</p>
          </div>
        ) : notifications.length === 0 ? (
          <div className="py-20 text-center">
            <div className="w-14 h-14 rounded-2xl bg-[#121f38] border border-[#162544] flex items-center justify-center text-slate-500 mx-auto mb-3">
              <Inbox className="w-7 h-7" />
            </div>
            <p className="text-sm font-bold text-slate-200">No notifications match your filters</p>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
              {searchQuery
                ? `No notifications found matching "${searchQuery}". Try clearing search.`
                : statusFilter === "unread"
                ? "You're all caught up! No unread notifications pending."
                : "Activity and real-time CRM event notifications will appear here."}
            </p>
            {(searchQuery || statusFilter !== "all" || typeFilter !== "ALL") && (
              <button
                onClick={() => {
                  setSearchQuery("");
                  setStatusFilter("all");
                  setTypeFilter("ALL");
                }}
                className="mt-4 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-cyan-950/70 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-900/60 transition-colors"
              >
                Clear all filters
              </button>
            )}
          </div>
        ) : (
          <div className="divide-y divide-[#132037]">
            {notifications.map((notif) => {
              const badge = getNotificationTypeBadge(notif.type);
              const IconComponent = badge.icon;
              const isSelected = selectedIds.includes(notif.id);

              return (
                <div
                  key={notif.id}
                  className={`group relative p-4 sm:p-5 flex items-start gap-3 sm:gap-4 transition-all ${
                    isSelected
                      ? "bg-cyan-950/30"
                      : notif.isRead
                      ? "bg-transparent hover:bg-[#0e182e]/50 opacity-85 hover:opacity-100"
                      : "bg-[#0c1933]/90 hover:bg-[#0f1f3f] border-l-4 border-l-cyan-500"
                  }`}
                >
                  {/* Select Checkbox */}
                  <div className="pt-0.5 shrink-0">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => handleToggleSelect(notif.id)}
                      className="w-4 h-4 rounded border-slate-700 text-cyan-500 focus:ring-0 bg-[#080e1a] cursor-pointer"
                    />
                  </div>

                  {/* Category Icon Badge */}
                  <div
                    className={`w-10 h-10 rounded-xl shrink-0 flex items-center justify-center border ${badge.iconBg}`}
                  >
                    <IconComponent className="w-5 h-5" />
                  </div>

                  {/* Body Content */}
                  <div className="flex-1 min-w-0 pr-6">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span
                        className={`text-xs font-bold ${
                          notif.isRead ? "text-slate-200" : "text-white"
                        }`}
                      >
                        {notif.title}
                      </span>

                      {!notif.isRead && (
                        <span className="px-1.5 py-0.2 rounded-full text-[9px] font-bold bg-cyan-500 text-slate-950 shadow-sm animate-pulse">
                          NEW
                        </span>
                      )}

                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${badge.badgeBg}`}
                      >
                        {badge.label}
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed font-normal">
                      {notif.message}
                    </p>

                    {/* Meta Row: Exact Date & Reference Actions */}
                    <div className="flex flex-wrap items-center gap-3 mt-2 text-[11px] text-slate-400">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-500" />
                        <span title={formatFullDateTime(notif.createdAt)}>
                          {formatRelativeTime(notif.createdAt)}
                        </span>
                        <span className="text-slate-600">·</span>
                        <span className="text-slate-500">
                          {formatFullDateTime(notif.createdAt)}
                        </span>
                      </div>

                      {/* Clickable Reference Link */}
                      {notif.referenceType && (
                        <Tooltip content={`Open linked ${notif.referenceType} record`} position="top">
                          <button
                            onClick={() => handleReferenceNavigate(notif)}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#121f38] hover:bg-[#1a2d52] text-cyan-400 hover:text-cyan-300 text-[10px] font-medium transition-colors cursor-pointer border border-[#1a2d52]"
                          >
                            <span className="uppercase">{notif.referenceType}</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </button>
                        </Tooltip>
                      )}
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="shrink-0 flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
                    {!notif.isRead ? (
                      <Tooltip content="Mark as read" position="top">
                        <button
                          onClick={() => handleMarkSingleRead(notif.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-cyan-950/50 border border-transparent hover:border-cyan-500/30 transition-all cursor-pointer"
                        >
                          <CheckCheck className="w-4 h-4" />
                        </button>
                      </Tooltip>
                    ) : (
                      <Tooltip content="Notification is read" position="top">
                        <span className="p-1.5 text-slate-600">
                          <CheckCircle2 className="w-4 h-4 text-slate-600" />
                        </span>
                      </Tooltip>
                    )}

                    <Tooltip content="Delete notification" position="top" variant="danger">
                      <button
                        onClick={() => openDeleteSingleModal(notif.id, notif.title)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-950/50 border border-transparent hover:border-rose-500/30 transition-all cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </Tooltip>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ─── Pagination Footer ─────────────────────────────────────────── */}
        {totalPages > 1 && (
          <div className="p-4 border-t border-[#142138] bg-[#091122]/60 flex items-center justify-between text-xs text-slate-400">
            <div>
              Page <span className="font-semibold text-slate-200">{currentPage}</span> of{" "}
              <span className="font-semibold text-slate-200">{totalPages}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#0b1426] border border-[#162544] hover:border-cyan-500/40 text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Previous</span>
              </button>

              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#0b1426] border border-[#162544] hover:border-cyan-500/40 text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ─── Retention Policy & Automation Modal ───────────────────────── */}
      {isPolicyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-xl rounded-2xl bg-[#0b1426] border border-[#1a2d52] shadow-2xl p-6 relative">
            {/* Close button */}
            <button
              onClick={() => setIsPolicyModalOpen(false)}
              className="absolute right-4 top-4 p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-[#121f38] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Modal Title */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">
                  Automated Retention &amp; History Policy
                </h3>
                <p className="text-xs text-slate-400">
                  Annual automated lifecycle management &amp; 6-month data guarantee
                </p>
              </div>
            </div>

            {/* Explanatory Policy Box */}
            <div className="space-y-3.5 text-xs text-slate-300">
              <div className="p-3.5 rounded-xl bg-[#080e1a] border border-[#142138] space-y-2">
                <div className="flex items-center gap-2 font-semibold text-cyan-300">
                  <Calendar className="w-4 h-4 text-cyan-400" />
                  <span>Annual New Year Automation Trigger</span>
                </div>
                <p className="text-slate-400 leading-relaxed text-[11.5px]">
                  When every New Year arrives (January 1st at 00:00:00 UTC), the automated scheduler
                  runs the CRM notification retention cycle.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#080e1a] border border-[#142138] space-y-2">
                <div className="flex items-center gap-2 font-semibold text-emerald-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>6-Month Recent Data Protection</span>
                </div>
                <p className="text-slate-400 leading-relaxed text-[11.5px]">
                  The latest <strong>6 months of notifications</strong> are permanently protected
                  and will <strong>never</strong> be removed during the annual sweep. Only records
                  created prior to the 6-month threshold are safely purged to optimize performance.
                </p>
              </div>

              {/* Live Metric Statistics if Admin */}
              {isSuperAdmin && policyInfo && (
                <div className="p-4 rounded-xl bg-cyan-950/30 border border-cyan-500/30 space-y-2.5">
                  <p className="text-[11px] font-bold text-cyan-200 uppercase tracking-wider">
                    Current Database Snapshot:
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-[11.5px]">
                    <div className="p-2 rounded-lg bg-[#080e1a]">
                      <span className="text-slate-400 block text-[10px]">6-Month Cutoff Date:</span>
                      <span className="font-semibold text-white">
                        {formatFullDateTime(policyInfo.cutoffDateEstimated)}
                      </span>
                    </div>
                    <div className="p-2 rounded-lg bg-[#080e1a]">
                      <span className="text-slate-400 block text-[10px]">Recent Records (Kept):</span>
                      <span className="font-semibold text-emerald-400">
                        {policyInfo.retainedRecentCount} notifications
                      </span>
                    </div>
                    <div className="p-2 rounded-lg bg-[#080e1a]">
                      <span className="text-slate-400 block text-[10px]">Older Records (&gt;6mo):</span>
                      <span className="font-semibold text-amber-400">
                        {policyInfo.eligibleForCleanupCount} eligible
                      </span>
                    </div>
                    <div className="p-2 rounded-lg bg-[#080e1a]">
                      <span className="text-slate-400 block text-[10px]">Next Scheduled Run:</span>
                      <span className="font-semibold text-cyan-300">
                        {formatFullDateTime(policyInfo.nextScheduledRun)}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Actions */}
            <div className="mt-6 pt-4 border-t border-[#142138] flex items-center justify-between">
              <button
                onClick={() => setIsPolicyModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition-colors"
              >
                Close
              </button>

              {isSuperAdmin && (
                <button
                  onClick={handleRunManualPurge}
                  disabled={isPurging}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white transition-all shadow-lg shadow-rose-950/40 cursor-pointer disabled:opacity-50"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{isPurging ? "Purging..." : "Execute Retention Purge Now"}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ─── Delete Confirmation Modal ────────────────────────────── */}
      <DeleteConfirmationModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal((prev) => ({ ...prev, isOpen: false }))}
        onConfirm={handleConfirmDelete}
        title={
          deleteModal.type === "single"
            ? "Delete Notification"
            : deleteModal.type === "bulk"
            ? "Delete Selected Notifications"
            : "Clear Read Notification History"
        }
        description={
          deleteModal.type === "single"
            ? "Are you sure you want to permanently delete this notification? This action cannot be undone."
            : deleteModal.type === "bulk"
            ? `You are about to permanently delete ${selectedIds.length} selected notifications. This action cannot be reversed.`
            : "Are you sure you want to clear all processed read notifications? Unread alerts will remain in your inbox."
        }
        itemName={deleteModal.type === "single" ? deleteModal.targetTitle : undefined}
        itemCount={
          deleteModal.type === "bulk"
            ? selectedIds.length
            : deleteModal.type === "clear-read"
            ? stats.read
            : undefined
        }
        confirmText={
          deleteModal.type === "single"
            ? "Delete Notification"
            : deleteModal.type === "bulk"
            ? "Delete Selected"
            : "Clear All Read"
        }
        requireKeyword={deleteModal.type === "bulk" && selectedIds.length >= 3}
        expectedKeyword="DELETE"
        requireAcknowledgment={deleteModal.type !== "single"}
        acknowledgmentLabel={
          deleteModal.type === "bulk"
            ? `I understand that permanently removing ${selectedIds.length} notifications cannot be undone.`
            : "I confirm that I want to clear all read notifications history."
        }
      />
    </div>
  );
}
