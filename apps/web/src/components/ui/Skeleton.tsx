import * as React from "react";
import { cn } from "@/lib/utils";

// ============================================================================
// BASE SKELETON WITH MODERN SHIMMER WAVE ANIMATION
// ============================================================================
export function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl bg-[#0c1628]/90 before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_2s_infinite] before:bg-gradient-to-r before:from-transparent before:via-cyan-400/[0.08] before:to-transparent",
        className
      )}
      {...props}
    />
  );
}

// ============================================================================
// TABLE ROW SKELETON
// ============================================================================
export interface TableSkeletonProps {
  columns: number;
  rows?: number;
  className?: string;
  stickyLastColumn?: boolean;
}

export function TableRowsSkeleton({
  columns,
  rows = 6,
  className,
  stickyLastColumn = false,
}: TableSkeletonProps) {
  return (
    <>
      {Array.from({ length: rows }).map((_, rIdx) => (
        <tr
          key={`sk-row-${rIdx}`}
          className={cn(
            "border-b border-[#122038] hover:bg-[#0c1628]/40 transition-colors",
            className
          )}
        >
          {Array.from({ length: columns }).map((_, cIdx) => (
            <td
              key={`sk-col-${cIdx}`}
              className={cn(
                "py-4 px-4 align-middle",
                stickyLastColumn &&
                  cIdx === columns - 1 &&
                  "sticky right-0 z-20 bg-[#0b1426] border-l border-[#162746] shadow-[-4px_0_12px_-2px_rgba(0,0,0,0.5)]"
              )}
            >
              {cIdx === 0 ? (
                // First column: usually Avatar + Title + Subtitle
                <div className="flex items-center gap-3">
                  <Skeleton className="w-9 h-9 rounded-full shrink-0" />
                  <div className="space-y-1.5 flex-1 max-w-[160px]">
                    <Skeleton className="h-3.5 w-full rounded-md" />
                    <Skeleton className="h-2.5 w-3/4 rounded-md opacity-70" />
                  </div>
                </div>
              ) : cIdx === columns - 1 ? (
                // Last column: usually Action buttons
                <div className="flex items-center justify-end gap-1.5">
                  <Skeleton className="w-8 h-8 rounded-lg" />
                  <Skeleton className="w-8 h-8 rounded-lg" />
                </div>
              ) : cIdx % 3 === 0 ? (
                // Status / Category badge pill
                <Skeleton className="h-6 w-20 rounded-full" />
              ) : cIdx % 2 === 0 ? (
                // Text value
                <Skeleton className="h-3.5 w-24 rounded-md" />
              ) : (
                // Small ID or code
                <Skeleton className="h-3.5 w-16 rounded-md" />
              )}
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

// ============================================================================
// KPI METRIC CARDS SKELETON
// ============================================================================
export function StatCardsSkeleton({
  count = 6,
  className,
}: {
  count?: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-3.5",
        className
      )}
    >
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={`stat-sk-${idx}`}
          className="bg-[#0b1426] border border-[#162544] rounded-2xl p-4 flex flex-col justify-between shadow-sm space-y-3"
        >
          <div className="flex items-center gap-2.5">
            <Skeleton className="w-8 h-8 rounded-full shrink-0" />
            <Skeleton className="h-3 w-20 rounded-md flex-1" />
          </div>
          <div className="space-y-2 pt-1">
            <Skeleton className="h-7 w-24 rounded-lg" />
            <Skeleton className="h-2.5 w-16 rounded-md opacity-60" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ============================================================================
// FULL DASHBOARD SKELETON
// ============================================================================
export function DashboardSkeleton() {
  return (
    <div className="space-y-5 text-slate-100 font-sans pb-8 animate-fade-in">
      {/* 1. Metric Cards */}
      <StatCardsSkeleton count={6} />

      {/* 2. Main Grid: Charts & Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-[#0b1426] border border-[#162544] rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[#14233e]">
            <div className="space-y-1.5">
              <Skeleton className="h-5 w-44 rounded-md" />
              <Skeleton className="h-3 w-64 rounded-md opacity-60" />
            </div>
            <Skeleton className="h-8 w-24 rounded-xl" />
          </div>
          {/* Chart placeholder */}
          <div className="h-64 rounded-xl bg-[#08101e] border border-[#122038] p-4 flex items-end justify-between gap-3">
            {Array.from({ length: 12 }).map((_, i) => (
              <Skeleton
                key={`bar-${i}`}
                className="w-full rounded-t-lg"
                style={{ height: `${30 + (i * 17) % 65}%` }}
              />
            ))}
          </div>
        </div>

        {/* Right Sidebar Widget */}
        <div className="bg-[#0b1426] border border-[#162544] rounded-2xl p-5 space-y-4">
          <div className="space-y-1.5 pb-2 border-b border-[#14233e]">
            <Skeleton className="h-5 w-36 rounded-md" />
            <Skeleton className="h-3 w-48 rounded-md opacity-60" />
          </div>
          <div className="space-y-3 pt-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={`act-${i}`}
                className="p-3 rounded-xl bg-[#08101e] border border-[#122038] flex items-center gap-3"
              >
                <Skeleton className="w-8 h-8 rounded-xl shrink-0" />
                <div className="space-y-1.5 flex-1">
                  <Skeleton className="h-3.5 w-full rounded-md" />
                  <Skeleton className="h-2.5 w-1/2 rounded-md opacity-60" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// FORM SKELETON (FOR EDIT & CREATE VIEWS)
// ============================================================================
export function FormSkeleton({
  title = "Loading Form...",
  fields = 6,
}: {
  title?: string;
  fields?: number;
}) {
  return (
    <div className="bg-[#0b1426] border border-[#162544] rounded-3xl p-6 sm:p-8 space-y-6 animate-fade-in shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-between pb-5 border-b border-[#14233e]">
        <div className="space-y-2">
          {title ? (
            <h3 className="text-base font-bold text-slate-300">{title}</h3>
          ) : (
            <Skeleton className="h-6 w-48 rounded-lg" />
          )}
          <Skeleton className="h-3.5 w-72 rounded-md opacity-60" />
        </div>
        <Skeleton className="h-9 w-28 rounded-xl" />
      </div>

      {/* Grid Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {Array.from({ length: fields }).map((_, i) => (
          <div key={`field-sk-${i}`} className="space-y-2">
            <Skeleton className="h-3 w-28 rounded-md opacity-70" />
            <Skeleton className="h-11 w-full rounded-xl" />
          </div>
        ))}
      </div>

      {/* Textarea or Big Block */}
      <div className="space-y-2 pt-2">
        <Skeleton className="h-3 w-36 rounded-md opacity-70" />
        <Skeleton className="h-28 w-full rounded-2xl" />
      </div>

      {/* Action Footer */}
      <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#14233e]">
        <Skeleton className="h-10 w-24 rounded-xl opacity-60" />
        <Skeleton className="h-10 w-36 rounded-xl" />
      </div>
    </div>
  );
}

// ============================================================================
// DETAIL VIEW SKELETON (FOR LEAD & DOSSIER VIEWS)
// ============================================================================
export function DetailViewSkeleton() {
  return (
    <div className="space-y-6 animate-fade-in pb-10">
      {/* Top Banner / Hero Header */}
      <div className="bg-[#0b1426] border border-[#162544] rounded-3xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
        <div className="flex items-center gap-4">
          <Skeleton className="w-16 h-16 rounded-2xl shrink-0" />
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <Skeleton className="h-6 w-48 rounded-lg" />
              <Skeleton className="h-6 w-20 rounded-full" />
            </div>
            <Skeleton className="h-3.5 w-64 rounded-md opacity-60" />
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <Skeleton className="h-10 w-28 rounded-xl" />
          <Skeleton className="h-10 w-32 rounded-xl" />
        </div>
      </div>

      {/* Metric Cards Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={`detail-card-${i}`}
            className="bg-[#0b1426] border border-[#162544] rounded-2xl p-4 space-y-2"
          >
            <Skeleton className="h-3 w-20 rounded-md opacity-60" />
            <Skeleton className="h-7 w-28 rounded-lg" />
          </div>
        ))}
      </div>

      {/* Main Grid: Details + Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-[#0b1426] border border-[#162544] rounded-3xl p-6 space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-[#14233e]">
            <Skeleton className="h-5 w-40 rounded-md" />
            <Skeleton className="h-8 w-24 rounded-lg" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={`info-${i}`} className="space-y-1.5 p-3 rounded-xl bg-[#08101e] border border-[#122038]">
                <Skeleton className="h-2.5 w-20 rounded-md opacity-60" />
                <Skeleton className="h-4 w-36 rounded-md" />
              </div>
            ))}
          </div>
          <Skeleton className="h-24 w-full rounded-2xl" />
        </div>

        {/* Sidebar Activity Feed */}
        <div className="bg-[#0b1426] border border-[#162544] rounded-3xl p-6 space-y-4">
          <Skeleton className="h-5 w-32 rounded-md pb-1 border-b border-[#14233e]" />
          <div className="space-y-3 pt-1">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={`act-feed-${i}`} className="p-3 rounded-xl bg-[#08101e] border border-[#122038] flex items-center gap-3">
                <Skeleton className="w-8 h-8 rounded-full shrink-0" />
                <div className="space-y-1.5 flex-1">
                  <Skeleton className="h-3 w-full rounded-md" />
                  <Skeleton className="h-2 w-16 rounded-md opacity-60" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// NOTIFICATION LIST SKELETON
// ============================================================================
export function NotificationListSkeleton({ count = 5 }: { count?: number }) {
  return (
    <div className="divide-y divide-[#13223b]">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={`notif-sk-${idx}`}
          className="p-4 flex items-start gap-3.5 hover:bg-[#0c1628]/30 transition-colors"
        >
          <Skeleton className="w-9 h-9 rounded-xl shrink-0 mt-0.5" />
          <div className="space-y-2 flex-1">
            <div className="flex items-center justify-between gap-4">
              <Skeleton className="h-3.5 w-48 rounded-md" />
              <Skeleton className="h-2.5 w-16 rounded-md opacity-60 shrink-0" />
            </div>
            <Skeleton className="h-3 w-full max-w-md rounded-md opacity-70" />
            <Skeleton className="h-2.5 w-24 rounded-md opacity-50" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ============================================================================
// CARD GRID SKELETON (FOR DIRECTORY & CLIENT VIEWS)
// ============================================================================
export function CardGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={`card-sk-${idx}`}
          className="p-5 bg-[#0b1426] border border-[#162544] rounded-2xl flex flex-col justify-between space-y-4 shadow-xl"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Skeleton className="h-5 w-24 rounded-md" />
              <Skeleton className="h-5 w-16 rounded-full" />
            </div>
            <Skeleton className="h-6 w-3/4 rounded-lg" />
            <Skeleton className="h-3 w-1/2 rounded-md opacity-60" />

            <div className="mt-4 pt-3 border-t border-[#14233e] space-y-2.5">
              <div className="flex items-center justify-between">
                <Skeleton className="h-3 w-20 rounded-md opacity-60" />
                <Skeleton className="h-3 w-28 rounded-md" />
              </div>
              <div className="flex items-center justify-between">
                <Skeleton className="h-3 w-16 rounded-md opacity-60" />
                <Skeleton className="h-3 w-36 rounded-md" />
              </div>
              <div className="flex items-center justify-between pt-1">
                <Skeleton className="h-3 w-24 rounded-md opacity-60" />
                <Skeleton className="h-4 w-28 rounded-md" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
