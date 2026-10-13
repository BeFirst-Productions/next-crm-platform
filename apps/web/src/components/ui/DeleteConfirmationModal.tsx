"use client";

import * as React from "react";
import { AlertTriangle, Trash2, X, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

export interface DeleteConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void> | void;
  title?: string;
  description?: string | React.ReactNode;
  itemName?: string;
  itemCount?: number;
  confirmText?: string;
  cancelText?: string;
  isLoading?: boolean;
  /**
   * If true, requires the user to type the confirmation keyword to unlock the delete button
   */
  requireKeyword?: boolean;
  /**
   * Keyword to match. Default: "DELETE"
   */
  expectedKeyword?: string;
  /**
   * If true, requires checking an acknowledgment checkbox
   */
  requireAcknowledgment?: boolean;
  acknowledgmentLabel?: string;
}

export function DeleteConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  title = "Confirm Deletion",
  description = "Are you sure you want to permanently delete this record? This action cannot be undone.",
  itemName,
  itemCount,
  confirmText = "Delete",
  cancelText = "Cancel",
  isLoading = false,
  requireKeyword = false,
  expectedKeyword = "DELETE",
  requireAcknowledgment = false,
  acknowledgmentLabel = "I understand that this action is irreversible and permanently removes the selected record(s).",
}: DeleteConfirmationModalProps) {
  const [keywordInput, setKeywordInput] = React.useState("");
  const [isAcknowledged, setIsAcknowledged] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [validationError, setValidationError] = React.useState<string | null>(null);

  // Reset state whenever modal opens or closes
  React.useEffect(() => {
    if (isOpen) {
      setKeywordInput("");
      setIsAcknowledged(false);
      setValidationError(null);
      setIsSubmitting(false);
    }
  }, [isOpen]);

  // Validation checks
  const isKeywordValid = !requireKeyword || keywordInput.trim() === expectedKeyword;
  const isAckValid = !requireAcknowledgment || isAcknowledged;
  const isCountValid = itemCount === undefined || itemCount > 0;
  const isFormValid = isKeywordValid && isAckValid && isCountValid;

  const handleConfirm = async () => {
    // Strict pre-execution validation
    if (itemCount !== undefined && itemCount <= 0) {
      setValidationError("No valid items selected to delete.");
      return;
    }

    if (requireKeyword && keywordInput.trim() !== expectedKeyword) {
      setValidationError(`Please type "${expectedKeyword}" exactly to proceed.`);
      return;
    }

    if (requireAcknowledgment && !isAcknowledged) {
      setValidationError("Please check the acknowledgment box to proceed.");
      return;
    }

    setValidationError(null);
    setIsSubmitting(true);
    try {
      await onConfirm();
      onClose();
    } catch {
      // Keep modal open if confirm handler throws
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && isFormValid && !isLoading && !isSubmitting) {
      e.preventDefault();
      void handleConfirm();
    } else if (e.key === "Escape" && !isLoading && !isSubmitting) {
      onClose();
    }
  };

  if (!isOpen) return null;

  const activeLoading = isLoading || isSubmitting;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in"
      onKeyDown={handleKeyDown}
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
    >
      <div className="bg-[#0b1426] border border-rose-500/30 rounded-3xl w-full max-w-md p-6 space-y-4 shadow-2xl relative overflow-hidden animate-slide-up">
        {/* Close Button */}
        <button
          onClick={onClose}
          disabled={activeLoading}
          className="absolute right-4 top-4 p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-[#121f38] transition-colors disabled:opacity-50 cursor-pointer"
          aria-label="Close dialog"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Warning Icon Badge */}
        <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center shadow-lg shadow-rose-950/30">
          <AlertTriangle className="w-6 h-6" />
        </div>

        {/* Title & Description */}
        <div>
          <h3 id="delete-modal-title" className="text-base font-bold text-white flex items-center gap-2">
            <span>{title}</span>
            {itemCount !== undefined && itemCount > 0 && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/20 text-rose-400 border border-rose-500/30">
                {itemCount} item{itemCount > 1 ? "s" : ""}
              </span>
            )}
          </h3>

          {itemName && (
            <p className="text-xs font-semibold text-slate-200 mt-1 line-clamp-1">
              &quot;{itemName}&quot;
            </p>
          )}

          <div className="text-xs text-slate-400 mt-1.5 leading-relaxed">
            {description}
          </div>
        </div>

        {/* Validation 1: Keyword Input */}
        {requireKeyword && (
          <div className="space-y-1.5 pt-1">
            <label className="block text-[11px] font-semibold text-slate-300">
              To verify deletion, please type <span className="text-rose-400 font-mono font-bold tracking-wider">{expectedKeyword}</span> below:
            </label>
            <input
              type="text"
              value={keywordInput}
              onChange={(e) => {
                setKeywordInput(e.target.value);
                if (validationError) setValidationError(null);
              }}
              placeholder={`Type "${expectedKeyword}" to confirm`}
              disabled={activeLoading}
              autoFocus
              className="w-full h-10 px-3 bg-[#080e1a] border border-[#1b2b48] focus:border-rose-500 focus:ring-1 focus:ring-rose-500/40 rounded-xl text-xs text-white placeholder:text-slate-600 transition-all outline-none font-mono tracking-wide"
            />
          </div>
        )}

        {/* Validation 2: Acknowledgment Checkbox */}
        {requireAcknowledgment && (
          <label className="flex items-start gap-2.5 pt-1 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={isAcknowledged}
              onChange={(e) => {
                setIsAcknowledged(e.target.checked);
                if (validationError) setValidationError(null);
              }}
              disabled={activeLoading}
              className="w-4 h-4 rounded border-slate-700 text-rose-600 focus:ring-0 bg-[#080e1a] mt-0.5 cursor-pointer"
            />
            <span className="text-[11px] text-slate-300 leading-snug">
              {acknowledgmentLabel}
            </span>
          </label>
        )}

        {/* Validation Error Banner */}
        {validationError && (
          <div className="p-2.5 rounded-xl bg-rose-950/40 border border-rose-500/30 flex items-center gap-2 text-rose-300 text-[11px]">
            <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-400" />
            <span>{validationError}</span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[#142138]">
          <Button
            variant="outline"
            size="sm"
            onClick={onClose}
            disabled={activeLoading}
            className="text-xs border-[#1b2b48] text-slate-300 hover:text-white"
          >
            {cancelText}
          </Button>

          <Button
            variant="danger"
            size="sm"
            onClick={handleConfirm}
            isLoading={activeLoading}
            disabled={!isFormValid || activeLoading}
            className="text-xs px-4 cursor-pointer flex items-center gap-1.5"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{activeLoading ? "Deleting..." : confirmText}</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
