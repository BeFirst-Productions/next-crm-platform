"use client";

import * as React from "react";
import {
  X,
  Building2,
  DollarSign,
  MapPin,
  CheckCircle2,
  ArrowRight,
  UserCheck,
  Phone,
  Mail,
  Briefcase,
  AlertCircle,
  Loader2,
} from "lucide-react";
import type { LeadDto } from "@next-digital-crm/shared-types";

interface ConvertLeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  lead: LeadDto | null;
  onConvert: (
    leadId: string,
    payload: { billingAddress?: string; conversionValue?: number; notes?: string }
  ) => Promise<void>;
}

export function ConvertLeadModal({ isOpen, onClose, lead, onConvert }: ConvertLeadModalProps) {
  const [conversionValue, setConversionValue] = React.useState<number>(0);
  const [billingAddress, setBillingAddress] = React.useState<string>("");
  const [notes, setNotes] = React.useState<string>("");
  const [isSubmitting, setIsSubmitting] = React.useState<boolean>(false);
  const [errorMessage, setErrorMessage] = React.useState<string>("");

  React.useEffect(() => {
    if (lead) {
      const initialVal = lead.proposalValue
        ? Number(lead.proposalValue)
        : lead.value
        ? Number(lead.value)
        : 0;
      setConversionValue(initialVal);
      setBillingAddress(lead.location || "");
      setNotes(lead.remarks || "");
      setErrorMessage("");
    }
  }, [lead, isOpen]);

  if (!isOpen || !lead) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      await onConvert(lead.id, {
        billingAddress: billingAddress.trim(),
        conversionValue: Number(conversionValue) || 0,
        notes: notes.trim(),
      });
      onClose();
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to convert lead to registered client");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in select-none">
      <div className="bg-[#080f1d] border border-[#1b2f52] rounded-2xl w-full max-w-xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-5 bg-[#060c18] border-b border-[#14233c] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0 shadow-sm">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/30">
                  Lead Conversion
                </span>
                <span className="text-[11px] font-mono text-slate-400">
                  {lead.customLeadId || "LEAD"}
                </span>
              </div>
              <h2 className="text-base font-bold text-white tracking-tight mt-0.5">
                Confirm Client Conversion
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            disabled={isSubmitting}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-[#14223a] transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Form */}
        <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0 overflow-hidden">
          <div className="p-5 overflow-y-auto space-y-4 flex-1">
            {/* Error Banner if any */}
            {errorMessage && (
              <div className="p-3 bg-rose-950/40 border border-rose-500/40 rounded-xl text-xs text-rose-300 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Lead -> Client Structure Preview Card */}
            <div className="p-4 bg-[#060c18] border border-[#14233c] rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
                  Lead Data ➔ Client Profile
                </span>
                <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
                  Identical Structure
                </span>
              </div>

              {/* Company & Industry */}
              <div className="flex flex-col gap-1 pt-1">
                <p className="text-sm font-bold text-white flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>{lead.companyName}</span>
                </p>
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Briefcase className="w-3.5 h-3.5 text-slate-500" />
                    <span>{lead.industry || "General Industry"}</span>
                  </span>
                  {lead.location && (
                    <span className="flex items-center gap-1 text-slate-400">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" />
                      <span className="line-clamp-1">{lead.location}</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Contact Person Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-[#101c31] text-xs">
                <div className="flex items-center gap-2 text-slate-300">
                  <UserCheck className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  <span className="truncate">
                    {lead.contactPerson}{" "}
                    {lead.designation && (
                      <span className="text-slate-500">({lead.designation})</span>
                    )}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <Phone className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  <span className="font-mono text-[11px]">{lead.phone || "-"}</span>
                </div>
                {lead.email && (
                  <div className="flex items-center gap-2 text-slate-300 sm:col-span-2">
                    <Mail className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    <span className="text-slate-400 truncate">{lead.email}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Form Confirmation Inputs */}
            <div className="space-y-3.5 pt-1">
              {/* Agreed Conversion / Contract Value */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1 flex items-center gap-1.5">
                  <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Agreed Conversion / Contract Value (AED)</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-500">
                    AED
                  </span>
                  <input
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    value={conversionValue}
                    onChange={(e) => setConversionValue(parseFloat(e.target.value) || 0)}
                    className="w-full bg-[#0a1222] border border-[#162544] hover:border-[#22375e] focus:border-emerald-500 focus:outline-none rounded-lg pl-12 pr-3 py-2 text-xs font-bold text-emerald-400 transition-colors"
                  />
                </div>
              </div>

              {/* Billing Address */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-sky-400" />
                  <span>Client Billing Address</span>
                </label>
                <textarea
                  rows={2}
                  placeholder="Full billing address for invoices..."
                  value={billingAddress}
                  onChange={(e) => setBillingAddress(e.target.value)}
                  className="w-full bg-[#0a1222] border border-[#162544] hover:border-[#22375e] focus:border-blue-500 focus:outline-none rounded-lg px-3 py-2 text-xs text-slate-200 placeholder:text-slate-500 transition-colors resize-none"
                />
              </div>

              {/* Conversion Remarks & Onboarding Notes */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Conversion Remarks & Onboarding Notes
                </label>
                <textarea
                  rows={2}
                  placeholder="Payment confirmation details, initial scope, onboarding notes..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-[#0a1222] border border-[#162544] hover:border-[#22375e] focus:border-blue-500 focus:outline-none rounded-lg px-3 py-2 text-xs text-slate-200 placeholder:text-slate-500 transition-colors resize-none"
                />
              </div>
            </div>

            {/* Explanation Banner */}
            <div className="p-3 bg-emerald-950/20 border border-emerald-500/25 rounded-xl text-[11px] text-emerald-300/90 flex items-start gap-2.5 leading-relaxed">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                Confirming will automatically register <strong>{lead.companyName}</strong> in the{" "}
                <strong>Client Directory</strong> with matching contact profiles, link all proposals, and
                set lead status to <strong>CLIENT (CONVERTED)</strong>.
              </div>
            </div>
          </div>

          {/* Action Footer (Always Visible) */}
          <div className="p-4 bg-[#060c18] border-t border-[#14233c] flex items-center justify-end gap-3 shrink-0">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2 rounded-lg bg-[#0c1628] hover:bg-[#121f38] border border-[#1b2b48] text-slate-300 hover:text-white text-xs font-medium transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-800 disabled:opacity-60 text-white text-xs font-semibold shadow-lg shadow-emerald-600/30 transition-all flex items-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Converting...</span>
                </>
              ) : (
                <>
                  <span>Confirm & Convert to Client</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
