"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

export type TooltipPosition = "top" | "bottom" | "left" | "right";
export type TooltipVariant = "default" | "dark" | "info" | "success" | "danger";

export interface TooltipProps {
  /** The tooltip label or rich content to display on hover */
  content: React.ReactNode;
  /** The target trigger element (icon, button, link, etc.) */
  children: React.ReactNode;
  /** Preferred tooltip position relative to trigger */
  position?: TooltipPosition;
  /** Visual theme variant */
  variant?: TooltipVariant;
  /** Delay in milliseconds before showing tooltip */
  delay?: number;
  /** Gap in pixels between trigger and tooltip */
  offset?: number;
  /** Disables the tooltip */
  disabled?: boolean;
  /** Custom class for the tooltip popover bubble */
  className?: string;
  /** Custom class for the trigger wrapper */
  wrapperClassName?: string;
  /** Optional keyboard shortcut hint (e.g. "⌘K", "Ctrl+E", "Esc") */
  shortcut?: string;
}

export function Tooltip({
  content,
  children,
  position = "top",
  variant = "default",
  delay = 75,
  offset = 7,
  disabled = false,
  className,
  wrapperClassName,
  shortcut,
}: TooltipProps) {
  // isRendered mounts/unmounts DOM portal; isOpen toggles CSS active state
  const [isRendered, setIsRendered] = React.useState(false);
  const [isOpen, setIsOpen] = React.useState(false);
  const [coords, setCoords] = React.useState<{
    top: number;
    left: number;
    actualPosition: TooltipPosition;
    arrowLeft: number;
  }>({
    top: 0,
    left: 0,
    actualPosition: position,
    arrowLeft: 40,
  });
  const [mounted, setMounted] = React.useState(false);

  const triggerRef = React.useRef<HTMLSpanElement>(null);
  const tooltipRef = React.useRef<HTMLDivElement>(null);
  const enterTimerRef = React.useRef<NodeJS.Timeout | null>(null);
  const exitTimerRef = React.useRef<NodeJS.Timeout | null>(null);

  React.useEffect(() => {
    setMounted(true);
    return () => {
      if (enterTimerRef.current) clearTimeout(enterTimerRef.current);
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
    };
  }, []);

  const calculateCoordinates = React.useCallback(() => {
    if (!triggerRef.current) return null;

    const triggerRect = triggerRef.current.getBoundingClientRect();
    const tooltipRect = tooltipRef.current
      ? tooltipRef.current.getBoundingClientRect()
      : { width: 90, height: 26 };

    let targetPos = position;

    // Viewport auto-flip logic if near screen edges
    if (position === "top" && triggerRect.top - tooltipRect.height - offset < 8) {
      targetPos = "bottom";
    } else if (
      position === "bottom" &&
      triggerRect.bottom + tooltipRect.height + offset > window.innerHeight - 8
    ) {
      targetPos = "top";
    } else if (position === "left" && triggerRect.left - tooltipRect.width - offset < 8) {
      targetPos = "right";
    } else if (
      position === "right" &&
      triggerRect.right + tooltipRect.width + offset > window.innerWidth - 8
    ) {
      targetPos = "left";
    }

    let top = 0;
    let left = 0;

    if (targetPos === "top") {
      top = triggerRect.top - tooltipRect.height - offset;
      left = triggerRect.left + triggerRect.width / 2 - tooltipRect.width / 2;
    } else if (targetPos === "bottom") {
      top = triggerRect.bottom + offset;
      left = triggerRect.left + triggerRect.width / 2 - tooltipRect.width / 2;
    } else if (targetPos === "left") {
      top = triggerRect.top + triggerRect.height / 2 - tooltipRect.height / 2;
      left = triggerRect.left - tooltipRect.width - offset;
    } else if (targetPos === "right") {
      top = triggerRect.top + triggerRect.height / 2 - tooltipRect.height / 2;
      left = triggerRect.right + offset;
    }

    // Horizontal clamping within viewport bounds
    const padding = 8;
    const clampedLeft = Math.max(
      padding,
      Math.min(window.innerWidth - padding - tooltipRect.width, left)
    );

    // Compute exact notch/arrow horizontal offset relative to tooltip bubble
    const triggerCenterX = triggerRect.left + triggerRect.width / 2;
    const arrowLeft = Math.max(8, Math.min(tooltipRect.width - 8, triggerCenterX - clampedLeft));

    return {
      top: Math.round(top),
      left: Math.round(clampedLeft),
      actualPosition: targetPos,
      arrowLeft: Math.round(arrowLeft),
    };
  }, [position, offset]);

  // Update coordinates accurately when rendered
  React.useEffect(() => {
    if (isRendered) {
      const computed = calculateCoordinates();
      if (computed) {
        setCoords(computed);
      }
    }
  }, [isRendered, calculateCoordinates]);

  // Dismiss immediately on page scroll or window resize
  React.useEffect(() => {
    if (!isRendered) return;

    const handleDismiss = () => {
      if (enterTimerRef.current) clearTimeout(enterTimerRef.current);
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
      setIsOpen(false);
      setIsRendered(false);
    };

    window.addEventListener("scroll", handleDismiss, true);
    window.addEventListener("resize", handleDismiss);
    return () => {
      window.removeEventListener("scroll", handleDismiss, true);
      window.removeEventListener("resize", handleDismiss);
    };
  }, [isRendered]);

  const handleMouseEnter = () => {
    if (disabled || !content) return;
    if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
    if (enterTimerRef.current) clearTimeout(enterTimerRef.current);

    const initialCoords = calculateCoordinates();
    if (initialCoords) {
      setCoords(initialCoords);
    }

    setIsRendered(true);

    enterTimerRef.current = setTimeout(() => {
      // Recalculate with rendered element dimensions
      const exactCoords = calculateCoordinates();
      if (exactCoords) {
        setCoords(exactCoords);
      }
      setIsOpen(true);
    }, delay);
  };

  const handleMouseLeave = () => {
    if (enterTimerRef.current) clearTimeout(enterTimerRef.current);
    if (exitTimerRef.current) clearTimeout(exitTimerRef.current);

    // Smooth exit animation
    setIsOpen(false);

    // Unmount after exit animation duration completes
    exitTimerRef.current = setTimeout(() => {
      setIsRendered(false);
    }, 150);
  };

  const variantStyles = {
    default: "bg-[#091122]/98 text-slate-100 border-[#1c3052] shadow-[0_8px_24px_rgba(0,0,0,0.7),0_0_12px_rgba(6,182,212,0.12)]",
    dark: "bg-slate-950/98 text-slate-100 border-slate-800 shadow-[0_8px_24px_rgba(0,0,0,0.8)]",
    info: "bg-sky-950/98 text-sky-200 border-sky-800/80 shadow-[0_8px_24px_rgba(14,165,233,0.3)]",
    success: "bg-emerald-950/98 text-emerald-200 border-emerald-800/80 shadow-[0_8px_24px_rgba(16,185,129,0.3)]",
    danger: "bg-rose-950/98 text-rose-200 border-rose-800/80 shadow-[0_8px_24px_rgba(244,63,94,0.3)]",
  };

  const notchColorMap = {
    default: "bg-[#091122] border-[#1c3052]",
    dark: "bg-slate-950 border-slate-800",
    info: "bg-sky-950 border-sky-800/80",
    success: "bg-emerald-950 border-emerald-800/80",
    danger: "bg-rose-950 border-rose-800/80",
  };

  return (
    <>
      <span
        ref={triggerRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={handleMouseEnter}
        onBlur={handleMouseLeave}
        className={cn("inline-flex items-center justify-center relative", wrapperClassName)}
      >
        {children}
      </span>

      {mounted &&
        isRendered &&
        createPortal(
          <div
            ref={tooltipRef}
            style={{
              top: `${coords.top}px`,
              left: `${coords.left}px`,
            }}
            role="tooltip"
            aria-hidden={!isOpen}
            className={cn(
              "fixed z-[9999] pointer-events-none select-none will-change-transform transform-gpu",
              "px-2.5 py-1 rounded-lg text-[11px] font-medium tracking-wide",
              "border backdrop-blur-md whitespace-nowrap",
              "transition-all duration-150 ease-out",
              isOpen
                ? "opacity-100 scale-100 translate-x-0 translate-y-0"
                : cn(
                    "opacity-0 scale-95",
                    coords.actualPosition === "top" && "translate-y-1",
                    coords.actualPosition === "bottom" && "-translate-y-1",
                    coords.actualPosition === "left" && "translate-x-1",
                    coords.actualPosition === "right" && "-translate-x-1"
                  ),
              variantStyles[variant],
              className
            )}
          >
            <div className="flex items-center gap-1.5">
              <span>{content}</span>
              {shortcut && (
                <kbd className="px-1 py-0.5 rounded bg-white/10 text-[9px] font-mono font-medium text-slate-300 border border-white/10">
                  {shortcut}
                </kbd>
              )}
            </div>

            {/* Notch indicator pointing towards trigger */}
            <span
              style={
                coords.actualPosition === "top" || coords.actualPosition === "bottom"
                  ? { left: `${coords.arrowLeft}px` }
                  : undefined
              }
              className={cn(
                "absolute w-2 h-2 rotate-45 pointer-events-none",
                notchColorMap[variant],
                coords.actualPosition === "top" &&
                  "bottom-[-5px] -translate-x-1/2 border-b border-r",
                coords.actualPosition === "bottom" &&
                  "top-[-5px] -translate-x-1/2 border-t border-l",
                coords.actualPosition === "left" &&
                  "right-[-5px] top-1/2 -translate-y-1/2 border-t border-r",
                coords.actualPosition === "right" &&
                  "left-[-5px] top-1/2 -translate-y-1/2 border-b border-l"
              )}
            />
          </div>,
          document.body
        )}
    </>
  );
}
