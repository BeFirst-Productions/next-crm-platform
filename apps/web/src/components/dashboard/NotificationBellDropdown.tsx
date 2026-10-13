"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  CheckCheck,
  Trash2,
  ExternalLink,
  Sparkles,
  Inbox,
  UserCheck,
  FileText,
  FileCheck2,
  CreditCard,
  DollarSign,
  Info,
  Clock,
  ShieldCheck,
  Check,
  X,
} from "lucide-react";
import { useSocket } from "@/providers/SocketProvider";
import {
  fetchNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  deleteNotification,
} from "@/lib/notifications-api";
import { DeleteConfirmationModal } from "@/components/ui/DeleteConfirmationModal";
import { Tooltip } from "@/components/ui/Tooltip";
import type { NotificationDto, NotificationType } from "@next-digital-crm/shared-types";

function formatTimeAgo(dateString: string): string {
  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffSec = Math.floor(diffMs / 1000);
    const diffMin = Math.floor(diffSec / 60);
    const diffHour = Math.floor(diffMin / 60);
    const diffDay = Math.floor(diffHour / 24);

    if (diffSec < 60) return "Just now";
    if (diffMin < 60) return `${diffMin}m ago`;
    if (diffHour < 24) return `${diffHour}h ago`;
    if (diffDay < 7) return `${diffDay}d ago`;
    return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  } catch {
    return "";
  }
}

function getNotificationTypeConfig(type: NotificationType | string) {
  switch (type) {
    case "NEW_LEAD_ASSIGNED":
      return {
        icon: UserCheck,
        badgeText: "Lead",
        badgeBg: "bg-purple-500/20 border-purple-500/40 text-purple-300",
        iconColor: "text-purple-400",
      };
    case "PROPOSAL_SUBMITTED":
    case "PROPOSAL_APPROVED":
    case "PROPOSAL_REJECTED":
      return {
        icon: FileText,
        badgeText: "Proposal",
        badgeBg: "bg-cyan-500/20 border-cyan-500/40 text-cyan-300",
        iconColor: "text-cyan-400",
      };
    case "CONTRACT_SIGNED":
      return {
        icon: FileCheck2,
        badgeText: "Contract",
        badgeBg: "bg-emerald-500/20 border-emerald-500/40 text-emerald-300",
        iconColor: "text-emerald-400",
      };
    case "INVOICE_GENERATED":
    case "INVOICE_OVERDUE":
      return {
        icon: CreditCard,
        badgeText: "Invoice",
        badgeBg: "bg-amber-500/20 border-amber-500/40 text-amber-300",
        iconColor: "text-amber-400",
      };
    case "PAYMENT_RECEIVED":
    case "COMMISSION_APPROVED":
      return {
        icon: DollarSign,
        badgeText: "Payment",
        badgeBg: "bg-emerald-500/20 border-emerald-500/40 text-emerald-300",
        iconColor: "text-emerald-400",
      };
    case "TARGET_ACHIEVED":
      return {
        icon: Sparkles,
        badgeText: "Target",
        badgeBg: "bg-yellow-500/20 border-yellow-500/40 text-yellow-300",
        iconColor: "text-yellow-400",
      };
    default:
      return {
        icon: Info,
        badgeText: "System",
        badgeBg: "bg-blue-500/20 border-blue-500/40 text-blue-300",
        iconColor: "text-blue-400",
      };
  }
}

export function NotificationBellDropdown() {
  const router = useRouter();
  const { unreadCount, setUnreadCount } = useSocket();
  const [isOpen, setIsOpen] = React.useState(false);
  const [tab, setTab] = React.useState<"all" | "unread">("all");
  const [items, setItems] = React.useState<NotificationDto[]>([]);
  const [totalCount, setTotalCount] = React.useState(0);
  const [isLoading, setIsLoading] = React.useState(false);
  const [itemToDelete, setItemToDelete] = React.useState<NotificationDto | null>(null);
  const [isMounted, setIsMounted] = React.useState(false);

  const bellRef = React.useRef<HTMLButtonElement>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  // Reliable click-outside & Escape key handlers
  React.useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node;
      if (
        bellRef.current?.contains(target) ||
        panelRef.current?.contains(target)
      ) {
        return;
      }
      setIsOpen(false);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside, true);
    document.addEventListener("touchstart", handleClickOutside, true);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside, true);
      document.removeEventListener("touchstart", handleClickOutside, true);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // Load preview items
  const loadNotifications = React.useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetchNotifications({
        status: tab === "unread" ? "unread" : "all",
        limit: 8,
      });
      setItems(res.items);
      setTotalCount(res.total);
      setUnreadCount(res.unreadCount);
    } catch {
      // Ignore preview fetch failure
    } finally {
      setIsLoading(false);
    }
  }, [tab, setUnreadCount]);

  React.useEffect(() => {
    if (isOpen) {
      void loadNotifications();
    }
  }, [isOpen, tab, loadNotifications]);

  // Listen to live notification event
  React.useEffect(() => {
    const handleNew = () => {
      if (isOpen) {
        void loadNotifications();
      }
    };
    window.addEventListener("crm:notification-received", handleNew);
    return () => window.removeEventListener("crm:notification-received", handleNew);
  }, [isOpen, loadNotifications]);

  const handleMarkAsRead = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await markNotificationAsRead(id);
      setItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, isRead: true } : item)),
      );
      setUnreadCount((c) => Math.max(0, c - 1));
    } catch {
      // ignore
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await markAllNotificationsAsRead();
      setItems((prev) => prev.map((item) => ({ ...item, isRead: true })));
      setUnreadCount(0);
    } catch {
      // ignore
    }
  };

  const handleDeleteClick = (notif: NotificationDto, e: React.MouseEvent) => {
    e.stopPropagation();
    setItemToDelete(notif);
  };

  const confirmDelete = async () => {
    if (!itemToDelete) return;
    try {
      await deleteNotification(itemToDelete.id);
      setItems((prev) => prev.filter((item) => item.id !== itemToDelete.id));
      setTotalCount((t) => Math.max(0, t - 1));
      if (!itemToDelete.isRead) {
        setUnreadCount((c) => Math.max(0, c - 1));
      }
      setItemToDelete(null);
    } catch {
      // ignore
    }
  };

  const handleItemClick = async (notif: NotificationDto) => {
    if (!notif.isRead) {
      try {
        await markNotificationAsRead(notif.id);
        setItems((prev) =>
          prev.map((item) => (item.id === notif.id ? { ...item, isRead: true } : item)),
        );
        setUnreadCount((c) => Math.max(0, c - 1));
      } catch {
        // ignore
      }
    }

    setIsOpen(false);

    if (notif.referenceType === "lead") {
      router.push("/dashboard/leads");
    } else if (notif.referenceType === "client") {
      router.push("/dashboard/clients");
    } else if (notif.referenceType === "proposal") {
      router.push("/dashboard/proposals");
    } else if (notif.referenceType === "invoice") {
      router.push("/dashboard/invoices");
    } else {
      router.push("/dashboard/notifications");
    }
  };

  return (
    <div className="relative">
      {/* Bell Trigger Button in Header */}
      <Tooltip
        content={unreadCount > 0 ? `${unreadCount} unread alert${unreadCount > 1 ? "s" : ""}` : "Notifications"}
        position="bottom"
      >
        <button
          ref={bellRef}
          onClick={() => setIsOpen((prev) => !prev)}
          className={`relative p-2 rounded-xl transition-all cursor-pointer focus:outline-none ${
            isOpen
              ? "text-cyan-300 bg-[#121f38] shadow-inner ring-1 ring-cyan-500/40"
              : "text-slate-300 hover:text-white hover:bg-[#121f38]"
          }`}
          aria-label="View notifications"
          aria-expanded={isOpen}
        >
          <Bell className="w-4 h-4" />
          {unreadCount > 0 && (
            <>
              <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1.5 rounded-full bg-gradient-to-r from-rose-500 to-red-600 text-[10px] font-extrabold text-white flex items-center justify-center shadow-lg shadow-rose-950/80 border-2 border-[#080e1a]">
                {unreadCount > 99 ? "99+" : unreadCount}
              </span>
              <span className="absolute -top-1 -right-1 min-w-[20px] h-5 rounded-full bg-rose-500 animate-ping opacity-40 pointer-events-none" />
            </>
          )}
        </button>
      </Tooltip>

      {/* Full-Screen Dimmed Backdrop & Floating Panel Portaled Directly to Body */}
      {isOpen && isMounted && createPortal(
        <>
          {/* Dimmed Backdrop */}
          <div
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity cursor-pointer animate-fade-in"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />

          {/* Precision Docked Dropdown Card Underneath Header */}
          <div
            ref={panelRef}
            className="fixed top-[68px] right-3 sm:right-6 md:right-8 w-[420px] max-w-[calc(100vw-24px)] max-h-[calc(100vh-84px)] rounded-2xl bg-[#091122] border border-[#1b2f52] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.95),0_0_30px_rgba(6,182,212,0.12)] z-50 overflow-hidden flex flex-col animate-slide-up select-text"
          >
            {/* Top Bar Header */}
            <div
              className="px-4 py-3 bg-[#070e1c] border-b border-[#142340] flex items-center justify-between relative z-10 shrink-0"
            >
              <div className="flex items-center gap-2 flex-wrap">
                <div className="w-7 h-7 rounded-xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-400 shrink-0">
                  <Bell className="w-3.5 h-3.5" />
                </div>
                <h3 className="text-xs font-bold text-white tracking-wide">
                  Notifications
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#111f38] text-slate-300 border border-[#1a2e50]">
                  {totalCount} Total
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                    unreadCount > 0
                      ? "bg-rose-500/20 text-rose-300 border-rose-500/35 shadow-sm"
                      : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                  }`}
                >
                  {unreadCount > 0 ? `${unreadCount} Unread` : "0 Unread"}
                </span>
              </div>

              <div className="flex items-center gap-1">
                {unreadCount > 0 && (
                  <Tooltip content="Mark all as read" position="bottom">
                    <button
                      onClick={handleMarkAllRead}
                      className="flex items-center gap-1.5 text-[11px] font-semibold text-cyan-400 hover:text-cyan-300 hover:bg-cyan-950/50 px-2.5 py-1 rounded-lg transition-colors cursor-pointer border border-transparent hover:border-cyan-500/30"
                    >
                      <CheckCheck className="w-3.5 h-3.5" />
                      <span>Mark all read</span>
                    </button>
                  </Tooltip>
                )}
                <Tooltip content="Close (Esc)" position="bottom">
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#121f38] transition-colors cursor-pointer"
                    aria-label="Close notifications"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </Tooltip>
              </div>
            </div>

            {/* Segmented Filter Pills */}
            <div
              className="p-2 bg-[#080f1c] border-b border-[#142340] flex gap-2 shrink-0"
            >
              <button
                onClick={() => setTab("all")}
                className={`flex-1 py-1.5 px-3 rounded-xl text-[11.5px] transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  tab === "all"
                    ? "bg-[#13233f] text-cyan-300 font-bold border border-[#1f365d] shadow-sm"
                    : "text-slate-400 hover:text-slate-200 hover:bg-[#0c1628] border border-transparent"
                }`}
              >
                <span>All Recent</span>
                <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-[#0c1628] text-slate-300 font-bold border border-[#162744]">
                  {totalCount}
                </span>
              </button>
              <button
                onClick={() => setTab("unread")}
                className={`flex-1 py-1.5 px-3 rounded-xl text-[11.5px] transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  tab === "unread"
                    ? "bg-[#13233f] text-cyan-300 font-bold border border-[#1f365d] shadow-sm"
                    : "text-slate-400 hover:text-slate-200 hover:bg-[#0c1628] border border-transparent"
                }`}
              >
                <span>Unread Only</span>
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                    unreadCount > 0
                      ? "bg-rose-500 text-white shadow-sm"
                      : "bg-[#0c1628] text-slate-400 border border-[#162744]"
                  }`}
                >
                  {unreadCount}
                </span>
              </button>
            </div>

            {/* Content Feed List */}
            <div
              className="flex-1 bg-[#091122] overflow-y-auto divide-y divide-[#13223b] custom-scrollbar min-h-[160px] max-h-[420px]"
            >
              {isLoading ? (
                <div className="py-14 text-center text-slate-400 text-xs">
                  <div className="w-6 h-6 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-2.5" />
                  <span>Loading alerts...</span>
                </div>
              ) : items.length === 0 ? (
                <div className="py-12 px-4 text-center">
                  <div className="w-12 h-12 rounded-2xl bg-[#0f1d38] border border-[#1a2f58] flex items-center justify-center text-slate-400 mx-auto mb-3 shadow-inner">
                    <Inbox className="w-6 h-6 text-cyan-400" />
                  </div>
                  <p className="text-xs font-bold text-slate-200">
                    {tab === "unread" ? "All Caught Up!" : "No notifications recorded"}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1 max-w-xs mx-auto">
                    {tab === "unread"
                      ? "You have zero unread notifications pending."
                      : "System dispatches, proposals, invoices and lead conversions will appear here."}
                  </p>
                </div>
              ) : (
                items.map((notif) => {
                  const config = getNotificationTypeConfig(notif.type);
                  const IconComponent = config.icon;

                  return (
                    <div
                      key={notif.id}
                      onClick={() => handleItemClick(notif)}
                      className={`group relative p-3.5 flex items-start gap-3 transition-colors cursor-pointer border-l-[3px] ${
                        notif.isRead
                          ? "bg-[#070e1c] border-transparent hover:bg-[#0b1528]"
                          : "bg-[#0c1930] border-cyan-400 hover:bg-[#102140]"
                      }`}
                    >
                      {/* Category Icon */}
                      <div
                        className={`w-9 h-9 rounded-xl shrink-0 flex items-center justify-center border shadow-sm ${config.badgeBg}`}
                      >
                        <IconComponent className={`w-4 h-4 ${config.iconColor}`} />
                      </div>

                      {/* Content Details */}
                      <div className="flex-1 min-w-0 pr-1">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <p
                            className={`text-xs font-bold truncate ${
                              notif.isRead ? "text-slate-200" : "text-white"
                            }`}
                          >
                            {notif.title}
                          </p>
                          {!notif.isRead && (
                            <span
                              className="w-2 h-2 rounded-full bg-cyan-400 shrink-0 shadow-[0_0_8px_rgba(6,182,212,0.9)]"
                              title="Unread alert"
                            />
                          )}
                        </div>

                        <p className="text-[11.5px] text-slate-300 leading-relaxed line-clamp-2">
                          {notif.message}
                        </p>

                        <div className="flex items-center gap-2 mt-2 text-[10px] flex-wrap">
                          <span className="text-slate-400 flex items-center gap-1 font-medium">
                            <Clock className="w-2.5 h-2.5 text-slate-500" />
                            <span>{formatTimeAgo(notif.createdAt)}</span>
                          </span>

                          <span
                            className={`text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded font-semibold border ${config.badgeBg}`}
                          >
                            {config.badgeText}
                          </span>

                          {notif.referenceType && (
                            <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#13223f] text-cyan-300 border border-[#1b2f54]">
                              {notif.referenceType}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Quick Action Icons on Hover */}
                      <div className="shrink-0 flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity pt-0.5">
                        {!notif.isRead && (
                          <Tooltip content="Mark as read" position="top">
                            <button
                              onClick={(e) => handleMarkAsRead(notif.id, e)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-[#142342] transition-colors cursor-pointer"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                          </Tooltip>
                        )}
                        <Tooltip content="Delete notification" position="top" variant="danger">
                          <button
                            onClick={(e) => handleDeleteClick(notif, e)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-950/50 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </Tooltip>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer */}
            <div
              className="p-3 bg-[#070e1c] border-t border-[#142340] flex items-center justify-between text-xs shrink-0"
            >
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span>6-Mo auto-retention active</span>
              </div>

              <Link
                href="/dashboard/notifications"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-semibold text-xs text-cyan-300 hover:text-white bg-cyan-950/40 hover:bg-cyan-900/60 border border-cyan-500/30 transition-all cursor-pointer shadow-sm"
              >
                <span>View all notifications</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </>,
        document.body,
      )}

      {/* Reusable Delete Confirmation Dialog */}
      <DeleteConfirmationModal
        isOpen={Boolean(itemToDelete)}
        onClose={() => setItemToDelete(null)}
        onConfirm={confirmDelete}
        title="Delete Notification"
        itemName={itemToDelete?.title}
        description="Are you sure you want to permanently delete this notification? This action cannot be undone."
        confirmText="Delete"
      />
    </div>
  );
}
