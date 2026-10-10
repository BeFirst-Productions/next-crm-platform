"use client";

import * as React from "react";
import * as XLSX from "xlsx";
import {
  X,
  UploadCloud,
  FileSpreadsheet,
  Download,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  RefreshCw,
  FileText,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Info,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { importLeads } from "@/lib/leads-api";
import { useToast } from "@/hooks/useToast";
import type { ImportLeadItem } from "@next-digital-crm/shared-types";

interface ImportLeadsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImportComplete?: (count: number) => void;
}

interface ParsedRowPreview {
  index: number;
  isValid: boolean;
  validationError?: string;
  hasCustomLeadId: boolean;
  customLeadId?: string;
  companyName: string;
  contactPerson: string;
  email?: string;
  phone?: string;
  whatsapp?: string;
  designation?: string;
  websiteUrl?: string;
  sourceName?: string;
  industry?: string;
  status?: string;
  priority?: string;
  assignedStaffName?: string;
  firstContactDate?: string;
  followUpDate?: string;
  contactMethod?: string;
  location?: string;
  servicesRequired?: string;
  value?: number;
  additionalNotes?: string;
  raw: Record<string, any>;
}

export const TEMPLATE_HEADERS = [
  "Lead ID",
  "Company Name",
  "Contact Person",
  "Email",
  "Phone",
  "WhatsApp",
  "Designation",
  "Website",
  "Source",
  "Industry",
  "Status",
  "Priority",
  "Assigned Staff",
  "First Contact Date",
  "Follow Up Date",
  "Contact Method",
  "Location",
  "Interested Services",
  "Estimated Value",
  "Notes",
];

export const SAMPLE_TEMPLATE_DATA = [
  {
    "Lead ID": "LD-1001",
    "Company Name": "Apex Digital Solutions LLC",
    "Contact Person": "Sarah Jenkins",
    "Email": "sarah.j@apexdigital.ae",
    "Phone": "+971 50 123 4567",
    "WhatsApp": "+971 50 123 4567",
    "Designation": "Managing Director",
    "Website": "https://apexdigital.ae",
    "Source": "Website",
    "Industry": "Technology",
    "Status": "Interested",
    "Priority": "High",
    "Assigned Staff": "superadmin@next.com",
    "First Contact Date": "2026-10-01",
    "Follow Up Date": "2026-10-15",
    "Contact Method": "Call",
    "Location": "Downtown Dubai, Dubai, UAE",
    "Interested Services": "Website Development, SEO",
    "Estimated Value": 25000,
    "Notes": "Sample lead record. To keep an existing backup ID, provide LD-XXXX; to auto-generate next sequential ID, leave Lead ID empty.",
  },
];

function normalizeKey(k: string): string {
  return k.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function formatDateString(val: any): string | undefined {
  if (!val) return undefined;
  if (val instanceof Date) {
    return isNaN(val.getTime()) ? undefined : val.toISOString().split("T")[0];
  }
  return String(val).trim();
}

export function ImportLeadsModal({ isOpen, onClose, onImportComplete }: ImportLeadsModalProps) {
  const toast = useToast();
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  // Modal Step: "upload" | "preview" | "success"
  const [step, setStep] = React.useState<"upload" | "preview" | "success">("upload");
  const [dragActive, setDragActive] = React.useState(false);
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);

  // Parsed Data State
  const [parsedRows, setParsedRows] = React.useState<ParsedRowPreview[]>([]);
  const [importMode, setImportMode] = React.useState<"update_existing" | "skip_existing">("update_existing");

  // Loading & Result States
  const [isProcessingFile, setIsProcessingFile] = React.useState(false);
  const [isUploading, setIsUploading] = React.useState(false);
  const [importResult, setImportResult] = React.useState<{
    totalReceived: number;
    createdCount: number;
    updatedCount: number;
    skippedCount: number;
    errorsCount: number;
  } | null>(null);

  // Reset modal state when closed or opened
  React.useEffect(() => {
    if (!isOpen) {
      setStep("upload");
      setSelectedFile(null);
      setParsedRows([]);
      setImportResult(null);
      setIsUploading(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // ---------------------------------------------------------------------------
  // Template Download Handlers
  // ---------------------------------------------------------------------------
  const handleDownloadTemplate = async (e: React.MouseEvent, fileName: string, label: string) => {
    e.preventDefault();
    try {
      toast.info(`${label}`, `Starting download for ${fileName}...`);
      const res = await fetch(`/api/templates/${encodeURIComponent(fileName)}`);
      if (!res.ok) {
        throw new Error(`Server returned status ${res.status}`);
      }
      const blob = await res.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.setAttribute("download", fileName);
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      toast.success(`${label} Ready`, `Downloaded ${fileName}`);
      setTimeout(() => {
        if (link.parentNode) {
          link.parentNode.removeChild(link);
        }
        window.URL.revokeObjectURL(blobUrl);
      }, 60000);
    } catch (err: any) {
      console.warn("Direct blob download error, falling back to window location:", err);
      window.location.assign(`/api/templates/${encodeURIComponent(fileName)}`);
    }
  };

  // ---------------------------------------------------------------------------
  // File Parsing Logic (Supports .xlsx, .xls, .csv)
  // ---------------------------------------------------------------------------
  const parseFile = async (file: File) => {
    setIsProcessingFile(true);
    setSelectedFile(file);

    try {
      if (file.name.endsWith(".doc") || file.name.endsWith(".docx")) {
        throw new Error(
          "Word documents (.doc/.docx) cannot be imported. Please upload your lead data as an Excel (.xlsx/.xls) or CSV (.csv) file."
        );
      }

      const buffer = await file.arrayBuffer();
      const workbook = XLSX.read(buffer, { type: "array", cellDates: true });

      if (!workbook.SheetNames || workbook.SheetNames.length === 0) {
        throw new Error("No sheets found in the uploaded file.");
      }

      const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
      const rawRows: Record<string, any>[] = XLSX.utils.sheet_to_json(firstSheet, { defval: "" });

      if (rawRows.length === 0) {
        throw new Error("The uploaded file does not contain any data rows.");
      }

      const parsed: ParsedRowPreview[] = rawRows.map((raw, idx) => {
        const rowNum = idx + 1;
        const normalized: Record<string, any> = {};

        // Normalizing all column keys
        for (const [k, v] of Object.entries(raw)) {
          normalized[normalizeKey(k)] = typeof v === "string" ? v.trim() : v;
        }

        // Field extraction using alias matching
        const customLeadId = String(
          normalized.leadid ||
          normalized.customleadid ||
          normalized.id ||
          ""
        ).trim() || undefined;

        const companyName = String(
          normalized.companyname ||
          normalized.company ||
          normalized.business ||
          normalized.organization ||
          ""
        ).trim();

        const contactPerson = String(
          normalized.contactperson ||
          normalized.contact ||
          normalized.clientname ||
          normalized.name ||
          normalized.person ||
          ""
        ).trim();

        const email = String(
          normalized.email ||
          normalized.emailaddress ||
          normalized.mail ||
          ""
        ).trim() || undefined;

        const phone = String(
          normalized.phone ||
          normalized.phonenumber ||
          normalized.mobile ||
          normalized.tel ||
          ""
        ).trim() || undefined;

        const whatsapp = String(
          normalized.whatsapp ||
          normalized.whatsappnumber ||
          normalized.wa ||
          ""
        ).trim() || undefined;

        const designation = String(
          normalized.designation ||
          normalized.jobtitle ||
          normalized.title ||
          normalized.role ||
          ""
        ).trim() || undefined;

        const websiteUrl = String(
          normalized.website ||
          normalized.websiteurl ||
          normalized.url ||
          ""
        ).trim() || undefined;

        const sourceName = String(
          normalized.source ||
          normalized.leadsource ||
          normalized.sourcename ||
          ""
        ).trim() || undefined;

        const industry = String(
          normalized.industry ||
          normalized.leadtype ||
          normalized.type ||
          ""
        ).trim() || undefined;

        const status = String(
          normalized.status ||
          normalized.leadstatus ||
          ""
        ).trim() || undefined;

        const priority = String(
          normalized.priority ||
          normalized.leadpriority ||
          ""
        ).trim() || undefined;

        const assignedStaffName = String(
          normalized.assignedstaff ||
          normalized.assignedto ||
          normalized.staff ||
          normalized.assignee ||
          ""
        ).trim() || undefined;

        const firstContactDate = formatDateString(normalized.firstcontactdate || normalized.contactdate || normalized.date);
        const followUpDate = formatDateString(normalized.followupdate || normalized.nextfollowup || normalized.followup);
        const contactMethod = String(normalized.contactmethod || normalized.method || "").trim() || undefined;
        const location = String(normalized.location || normalized.address || normalized.city || "").trim() || undefined;
        const servicesRequired = String(
          normalized.interestedservices ||
          normalized.services ||
          normalized.servicesrequired ||
          ""
        ).trim() || undefined;

        const rawValue = normalized.estimatedvalue || normalized.value || normalized.proposalvalue || normalized.amount;
        const parsedVal = rawValue !== "" && rawValue !== undefined ? parseFloat(String(rawValue)) : undefined;

        const additionalNotes = String(
          normalized.notes ||
          normalized.additionalnotes ||
          normalized.remarks ||
          normalized.comments ||
          ""
        ).trim() || undefined;

        // Validation
        let isValid = true;
        let validationError: string | undefined = undefined;

        if (!companyName && !contactPerson) {
          isValid = false;
          validationError = "Missing Company Name & Contact Person";
        } else if (!companyName) {
          isValid = false;
          validationError = "Missing Company Name";
        } else if (!contactPerson) {
          isValid = false;
          validationError = "Missing Contact Person";
        }

        return {
          index: rowNum,
          isValid,
          validationError,
          hasCustomLeadId: Boolean(customLeadId),
          customLeadId,
          companyName,
          contactPerson,
          email,
          phone,
          whatsapp,
          designation,
          websiteUrl,
          sourceName,
          industry,
          status,
          priority,
          assignedStaffName,
          firstContactDate: firstContactDate ? String(firstContactDate) : undefined,
          followUpDate: followUpDate ? String(followUpDate) : undefined,
          contactMethod,
          location,
          servicesRequired,
          value: parsedVal && !isNaN(parsedVal) ? parsedVal : undefined,
          additionalNotes,
          raw,
        };
      });

      setParsedRows(parsed);
      setStep("preview");
      toast.info(
        "File Parsed Successfully",
        `Identified ${parsed.length} rows with ${parsed.filter((r) => r.isValid).length} valid records.`
      );
    } catch (err: any) {
      console.error("File parse error:", err);
      toast.error("Import Error", err.message || "Failed to read Excel/CSV file.");
      setSelectedFile(null);
    } finally {
      setIsProcessingFile(false);
    }
  };

  // ---------------------------------------------------------------------------
  // Drag & Drop Handlers
  // ---------------------------------------------------------------------------
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      parseFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      parseFile(e.target.files[0]);
    }
  };

  // ---------------------------------------------------------------------------
  // Execution: Submit parsed leads to Backend API
  // ---------------------------------------------------------------------------
  const handleExecuteImport = async () => {
    const validRows = parsedRows.filter((r) => r.isValid);
    if (validRows.length === 0) {
      toast.error("No Valid Rows", "Please upload a file with valid Company and Contact Person rows.");
      return;
    }

    setIsUploading(true);

    try {
      const payloadLeads: ImportLeadItem[] = validRows.map((r) => ({
        customLeadId: r.customLeadId,
        companyName: r.companyName,
        contactPerson: r.contactPerson,
        email: r.email,
        phone: r.phone,
        whatsapp: r.whatsapp,
        designation: r.designation,
        websiteUrl: r.websiteUrl,
        hasWebsite: Boolean(r.websiteUrl),
        sourceName: r.sourceName || "CSV / Excel Import",
        industry: r.industry,
        status: (r.status as any) || "NEW",
        priority: r.priority || "MEDIUM",
        assignedStaffName: r.assignedStaffName,
        firstContactDate: r.firstContactDate,
        followUpDate: r.followUpDate,
        contactMethod: (r.contactMethod as any) || "CALL",
        location: r.location,
        servicesRequired: r.servicesRequired,
        value: r.value,
        proposalValue: r.value,
        additionalNotes: r.additionalNotes ? `${r.additionalNotes} [IMPORTED]` : "[IMPORTED]",
        remarks: r.additionalNotes ? `${r.additionalNotes} [IMPORTED]` : "[IMPORTED]",
      }));

      const result = await importLeads(payloadLeads, importMode);

      setImportResult({
        totalReceived: result.totalReceived,
        createdCount: result.createdCount,
        updatedCount: result.updatedCount,
        skippedCount: result.skippedCount,
        errorsCount: result.errors?.length || 0,
      });

      setStep("success");
      const totalSuccess = result.createdCount + result.updatedCount;
      onImportComplete?.(totalSuccess);
      toast.success(
        "Import Successful",
        `Processed ${totalSuccess} leads (${result.createdCount} new, ${result.updatedCount} updated).`
      );
    } catch (err: any) {
      console.error("Import leads error:", err);
      toast.error("Import Failed", err.message || "Failed to process leads import.");
    } finally {
      setIsUploading(false);
    }
  };

  // Summary counts
  const totalRows = parsedRows.length;
  const validRowsCount = parsedRows.filter((r) => r.isValid).length;
  const existingIdCount = parsedRows.filter((r) => r.isValid && r.hasCustomLeadId).length;
  const autoIdCount = parsedRows.filter((r) => r.isValid && !r.hasCustomLeadId).length;
  const invalidRowsCount = parsedRows.filter((r) => !r.isValid).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fade-in select-none">
      <div className="bg-[#0b1426] border border-[#1b2b4b] rounded-2xl w-full max-w-4xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#162544] flex items-center justify-between bg-[#080f1e] shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-semibold text-white">Import Leads from Excel & CSV</h3>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  Smart ID Detection
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Bulk import prospective clients, retain existing Lead IDs from backups, or auto-generate sequence IDs.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#14233e] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* ================================================================= */}
        {/* STEP 1: Upload & Template Download */}
        {/* ================================================================= */}
        {step === "upload" && (
          <div className="p-6 space-y-5 overflow-y-auto">
            {/* Template Download Section: Excel and CSV */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <Download className="w-3.5 h-3.5 text-cyan-400" />
                  Official Import Templates
                </span>
                <span className="text-[11px] text-slate-400 hidden sm:inline">
                  Pre-configured headers matching CRM fields
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* 1. Excel (.xlsx) */}
                <div className="p-3.5 rounded-xl bg-[#0e1a32] border border-[#1b2f56] hover:border-emerald-500/40 transition-all flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                        <FileSpreadsheet className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-200 group-hover:text-emerald-300 transition-colors">
                          Excel Template
                        </p>
                        <span className="text-[10px] font-mono text-emerald-400 font-bold">.XLSX</span>
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-snug mb-3">
                      Styled multi-sheet workbook with sample rows &amp; full field guide.
                    </p>
                  </div>
                  <a
                    href="/api/templates/Next_Digital_CRM_Lead_Template.xlsx"
                    download="Next_Digital_CRM_Lead_Template.xlsx"
                    onClick={(e) => handleDownloadTemplate(e, "Next_Digital_CRM_Lead_Template.xlsx", "Excel Template")}
                    className="flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-emerald-300 bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 rounded-lg transition-colors cursor-pointer w-full"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Excel</span>
                  </a>
                </div>

                {/* 2. CSV (.csv) */}
                <div className="p-3.5 rounded-xl bg-[#0e1a32] border border-[#1b2f56] hover:border-sky-500/40 transition-all flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 shrink-0">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-200 group-hover:text-sky-300 transition-colors">
                          CSV Template
                        </p>
                        <span className="text-[10px] font-mono text-sky-400 font-bold">.CSV</span>
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-snug mb-3">
                      Standard UTF-8 comma-separated spreadsheet for quick bulk data entry.
                    </p>
                  </div>
                  <a
                    href="/api/templates/Next_Digital_CRM_Lead_Template.csv"
                    download="Next_Digital_CRM_Lead_Template.csv"
                    onClick={(e) => handleDownloadTemplate(e, "Next_Digital_CRM_Lead_Template.csv", "CSV Template")}
                    className="flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-sky-300 bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/30 rounded-lg transition-colors cursor-pointer w-full"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download CSV</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Smart Lead ID Notice Callout */}
            <div className="p-3.5 rounded-xl bg-blue-950/30 border border-blue-800/40 flex items-start gap-3">
              <Sparkles className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
              <div className="text-xs leading-relaxed text-slate-300">
                <span className="font-semibold text-white">How Lead IDs are Handled:</span>
                <ul className="list-disc list-inside mt-1 space-y-0.5 text-[11px] text-slate-400">
                  <li>
                    <strong className="text-slate-200">If Lead ID is already provided:</strong> The exact Lead ID (e.g. <code className="text-cyan-300 bg-slate-900 px-1 py-0.5 rounded">LD-1001</code>) will be preserved. If it already exists in your database, it will update and sync your existing record without duplicating.
                  </li>
                  <li>
                    <strong className="text-slate-200">If Lead ID is empty:</strong> The system automatically detects missing IDs and generates sequential <code className="text-cyan-300 bg-slate-900 px-1 py-0.5 rounded">LD-XXXX</code> IDs without collisions.
                  </li>
                </ul>
              </div>
            </div>

            {/* Upload Dropzone */}
            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                dragActive
                  ? "border-blue-500 bg-blue-500/10"
                  : "border-[#1e335a] hover:border-slate-500 bg-[#081020]"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".xlsx, .xls, .csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel, text/csv"
                className="hidden"
                onChange={handleFileChange}
              />

              {isProcessingFile ? (
                <div className="flex flex-col items-center gap-3">
                  <RefreshCw className="w-10 h-10 text-cyan-400 animate-spin" />
                  <p className="text-sm font-semibold text-white">Parsing spreadsheet data...</p>
                  <p className="text-xs text-slate-400">Reading columns and validating rows</p>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-[#111e38] border border-[#1d3058] flex items-center justify-center text-blue-400 shadow-xl">
                    <UploadCloud className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-200">
                      Click to choose spreadsheet or drag &amp; drop file here
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Supports Excel (<code className="text-slate-300">.xlsx</code>, <code className="text-slate-300">.xls</code>) and CSV (<code className="text-slate-300">.csv</code>) files up to 25MB
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* STEP 2: Live Preview & Review */}
        {/* ================================================================= */}
        {step === "preview" && (
          <div className="p-6 space-y-4 overflow-y-auto flex-1">
            {/* File Info Bar */}
            {selectedFile && (
              <div className="flex items-center justify-between px-3.5 py-2 rounded-lg bg-[#0e192f] border border-[#1b2b48] text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <FileSpreadsheet className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="font-semibold text-white">{selectedFile.name}</span>
                  <span className="text-slate-500">•</span>
                  <span className="text-slate-400">{(selectedFile.size / 1024).toFixed(1)} KB</span>
                </div>
                <button
                  type="button"
                  onClick={() => setStep("upload")}
                  className="text-xs text-blue-400 hover:text-blue-300 hover:underline cursor-pointer"
                >
                  Change file
                </button>
              </div>
            )}

            {/* Top KPI Metrics Banner */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="p-3 rounded-xl bg-[#0e1a32] border border-[#1b2f56]">
                <p className="text-[11px] text-slate-400 font-medium">Total Rows Found</p>
                <p className="text-xl font-bold text-white mt-0.5">{totalRows}</p>
              </div>

              <div className="p-3 rounded-xl bg-[#07271e] border border-[#0f533f]">
                <p className="text-[11px] text-emerald-400 font-medium">Valid to Import</p>
                <p className="text-xl font-bold text-emerald-300 mt-0.5">{validRowsCount}</p>
              </div>

              <div className="p-3 rounded-xl bg-[#0c1f3d] border border-[#1b3e75]">
                <p className="text-[11px] text-sky-400 font-medium">Existing Lead IDs</p>
                <p className="text-xl font-bold text-sky-300 mt-0.5">{existingIdCount}</p>
                <p className="text-[10px] text-slate-400 mt-0.5">Will preserve original IDs</p>
              </div>

              <div className="p-3 rounded-xl bg-[#201538] border border-[#48287e]">
                <p className="text-[11px] text-purple-400 font-medium">Auto-Generate IDs</p>
                <p className="text-xl font-bold text-purple-300 mt-0.5">{autoIdCount}</p>
                <p className="text-[10px] text-slate-400 mt-0.5">Assigned next LD-XXXX</p>
              </div>
            </div>

            {/* Import Settings: Mode Selector */}
            <div className="p-3.5 rounded-xl bg-[#091222] border border-[#172748] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2">
                <Info className="w-4 h-4 text-cyan-400 shrink-0" />
                <span className="font-semibold text-slate-200">If Lead ID already exists in database:</span>
              </div>
              <div className="flex items-center gap-3">
                <label className="flex items-center gap-1.5 text-slate-300 cursor-pointer">
                  <input
                    type="radio"
                    name="importMode"
                    value="update_existing"
                    checked={importMode === "update_existing"}
                    onChange={() => setImportMode("update_existing")}
                    className="text-blue-600 focus:ring-0"
                  />
                  <span>Update &amp; Sync Record (Backup)</span>
                </label>
                <label className="flex items-center gap-1.5 text-slate-400 cursor-pointer">
                  <input
                    type="radio"
                    name="importMode"
                    value="skip_existing"
                    checked={importMode === "skip_existing"}
                    onChange={() => setImportMode("skip_existing")}
                    className="text-blue-600 focus:ring-0"
                  />
                  <span>Skip Duplicate</span>
                </label>
              </div>
            </div>

            {invalidRowsCount > 0 && (
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center gap-2.5 text-xs text-amber-300">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>
                  {invalidRowsCount} row(s) are missing Company Name or Contact Person. These will be skipped automatically during import.
                </span>
              </div>
            )}

            {/* Parsed Rows Preview Table */}
            <div className="rounded-xl border border-[#162544] bg-[#070e1c] overflow-hidden">
              <div className="overflow-x-auto max-h-72">
                <table className="w-full text-left border-collapse text-xs">
                  <thead className="bg-[#050b16] sticky top-0 border-b border-[#14233e] text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                    <tr>
                      <th className="py-2.5 px-3 w-8 text-center">#</th>
                      <th className="py-2.5 px-3">LEAD ID</th>
                      <th className="py-2.5 px-3">COMPANY</th>
                      <th className="py-2.5 px-3">CONTACT PERSON</th>
                      <th className="py-2.5 px-3">CONTACT</th>
                      <th className="py-2.5 px-3">SOURCE</th>
                      <th className="py-2.5 px-3">STATUS</th>
                      <th className="py-2.5 px-3">ASSIGNED TO</th>
                      <th className="py-2.5 px-3 text-center">VALIDATION</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#101c31]">
                    {parsedRows.map((row) => (
                      <tr
                        key={row.index}
                        className={`hover:bg-[#0c1628] transition-colors ${
                          !row.isValid ? "bg-rose-950/20" : ""
                        }`}
                      >
                        <td className="py-2.5 px-3 text-center text-slate-500">{row.index}</td>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          {row.hasCustomLeadId ? (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-sky-950/60 text-sky-300 border border-sky-700/50">
                              {row.customLeadId}
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-purple-950/50 text-purple-300 border border-purple-800/40">
                              Auto-Generate
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 px-3 font-semibold text-white">{row.companyName || "-"}</td>
                        <td className="py-2.5 px-3 text-slate-300">{row.contactPerson || "-"}</td>
                        <td className="py-2.5 px-3 text-slate-400 whitespace-nowrap">
                          {row.phone || row.email || "-"}
                        </td>
                        <td className="py-2.5 px-3 text-slate-300 whitespace-nowrap">
                          {row.sourceName || "Website"}
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-800 text-slate-300 border border-slate-700">
                            {row.status || "New"}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-slate-300 whitespace-nowrap">
                          {row.assignedStaffName || "Unassigned"}
                        </td>
                        <td className="py-2.5 px-3 text-center whitespace-nowrap">
                          {row.isValid ? (
                            <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 font-medium">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Ready
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[11px] text-rose-400 font-medium" title={row.validationError}>
                              <AlertCircle className="w-3.5 h-3.5" />
                              {row.validationError}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* STEP 3: Success Confirmation */}
        {/* ================================================================= */}
        {step === "success" && importResult && (
          <div className="p-8 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.25)]">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white tracking-tight">Leads Imported Successfully!</h3>
              <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
                All records have been synchronized with your live database and are now available in your pipeline.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 w-full max-w-md pt-2">
              <div className="p-3 rounded-xl bg-[#091f18] border border-[#105641]">
                <p className="text-[11px] text-emerald-400 font-medium">Created</p>
                <p className="text-xl font-bold text-emerald-300 mt-0.5">{importResult.createdCount}</p>
              </div>

              <div className="p-3 rounded-xl bg-[#0a1e3b] border border-[#1b437f]">
                <p className="text-[11px] text-sky-400 font-medium">Updated / Backup</p>
                <p className="text-xl font-bold text-sky-300 mt-0.5">{importResult.updatedCount}</p>
              </div>

              <div className="p-3 rounded-xl bg-[#141b2b] border border-[#1f2e4b]">
                <p className="text-[11px] text-slate-400 font-medium">Skipped</p>
                <p className="text-xl font-bold text-slate-300 mt-0.5">{importResult.skippedCount}</p>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[#162544] bg-[#080f1e] flex items-center justify-between gap-3 shrink-0">
          <div>
            {step === "preview" && (
              <button
                type="button"
                onClick={() => setStep("upload")}
                className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Upload Different File</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            {step !== "success" ? (
              <>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={onClose}
                  className="text-xs border-[#1b2b4b] text-slate-300 hover:text-white"
                >
                  Cancel
                </Button>

                {step === "preview" && (
                  <Button
                    type="button"
                    variant="default"
                    size="sm"
                    disabled={validRowsCount === 0 || isUploading}
                    onClick={handleExecuteImport}
                    className="bg-blue-600 hover:bg-blue-500 text-white text-xs px-5 shadow-lg shadow-blue-600/30 flex items-center gap-1.5 cursor-pointer"
                  >
                    {isUploading ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Importing {validRowsCount} Leads...</span>
                      </>
                    ) : (
                      <>
                        <span>Import {validRowsCount} Leads</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </Button>
                )}
              </>
            ) : (
              <Button
                type="button"
                variant="default"
                size="sm"
                onClick={onClose}
                className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs px-6 shadow-lg shadow-emerald-600/30 cursor-pointer"
              >
                Done &amp; View Leads
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
