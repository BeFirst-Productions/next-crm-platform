"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Users,
  Building2,
  Mail,
  Phone,
  Link as LinkIcon,
  User,
  ShieldAlert,
  DollarSign,
  MapPin,
  Settings,
  FileText,
  Paperclip,
  UploadCloud,
  Save,
  X,
  ChevronDown,
  Check,
  Trash2,
  Briefcase,
} from "lucide-react";
import { DatePicker } from "@/components/ui/DatePicker";
import type {
  LeadDto,
  CreateLeadPayload,
  UpdateLeadPayload,
  LeadStatus,
  ContactMethod,
} from "@next-digital-crm/shared-types";
import { useToast } from "@/hooks/useToast";
import {
  createLead,
  updateLead,
  fetchLeadSources,
  fetchStaffMembers,
} from "@/lib/leads-api";

interface LeadEditorFormProps {
  initialLead?: LeadDto | null;
  mode: "create" | "edit";
}

interface AttachedFile {
  id: string;
  name: string;
  size: string;
  type: string;
}

const COUNTRY_CODES = [
  { code: "+971", country: "United Arab Emirates", flag: "🇦🇪" },
  { code: "+966", country: "Saudi Arabia", flag: "🇸🇦" },
  { code: "+974", country: "Qatar", flag: "🇶🇦" },
  { code: "+968", country: "Oman", flag: "🇴🇲" },
  { code: "+973", country: "Bahrain", flag: "🇧🇭" },
  { code: "+965", country: "Kuwait", flag: "🇰🇼" },
  { code: "+1", country: "United States / Canada", flag: "🇺🇸" },
  { code: "+44", country: "United Kingdom", flag: "🇬🇧" },
  { code: "+91", country: "India", flag: "🇮🇳" },
];

const EMIRATES_LIST = [
  "Dubai",
  "Abu Dhabi",
  "Sharjah",
  "Ajman",
  "Ras Al Khaimah",
  "Fujairah",
  "Umm Al Quwain",
];

const LEAD_STATUS_OPTIONS: Array<{ value: LeadStatus; label: string; color: string }> = [
  { value: "NEW", label: "New", color: "bg-blue-500" },
  { value: "CONTACTED", label: "Contacted", color: "bg-sky-500" },
  { value: "QUALIFIED", label: "Qualified", color: "bg-cyan-500" },
  { value: "INTERESTED", label: "Interested", color: "bg-teal-500" },
  { value: "FOLLOW_UP", label: "Follow-up", color: "bg-indigo-500" },
  { value: "PROPOSAL_SENT", label: "Proposal Sent", color: "bg-purple-500" },
  { value: "NEGOTIATION", label: "Negotiation", color: "bg-amber-500" },
  { value: "WON", label: "Won", color: "bg-emerald-500" },
  { value: "LOST", label: "Lost", color: "bg-rose-500" },
  { value: "NOT_INTERESTED", label: "Not Interested", color: "bg-slate-500" },
];

const PRIORITY_OPTIONS = [
  { value: "LOW", label: "Low", color: "text-emerald-400" },
  { value: "MEDIUM", label: "Medium", color: "text-amber-400" },
  { value: "HIGH", label: "High", color: "text-rose-400" },
  { value: "URGENT", label: "Urgent", color: "text-red-500" },
];

const SERVICE_OPTIONS = [
  "Website Development",
  "SEO Services",
  "Digital Marketing",
  "Branding & Creative",
  "Video Production",
  "Other Services",
];

const LEAD_TYPES = [
  "Inbound",
  "Outbound",
  "Referral",
  "Partner / Agency",
  "Enterprise",
  "Direct Client",
];

const CONTACT_METHOD_OPTIONS: Array<{ value: ContactMethod; label: string }> = [
  { value: "CALL", label: "Phone Call" },
  { value: "WHATSAPP", label: "WhatsApp" },
  { value: "EMAIL", label: "Email" },
  { value: "IN_PERSON_MEETING", label: "In-Person Meeting" },
  { value: "OTHER", label: "Other" },
];

export function LeadEditorForm({ initialLead, mode }: LeadEditorFormProps) {
  const router = useRouter();
  const toast = useToast();

  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [sources, setSources] = React.useState<Array<{ id: string; name: string }>>([
    { id: "Website", name: "Website" },
    { id: "Referral", name: "Referral" },
    { id: "Social Media", name: "Social Media" },
    { id: "Google Ads", name: "Google Ads" },
    { id: "Walk-in", name: "Walk-in" },
    { id: "Exhibition", name: "Exhibition" },
    { id: "Cold Call", name: "Cold Call" },
  ]);
  const [staffList, setStaffList] = React.useState<Array<{ id: string; name: string; avatarUrl?: string }>>([]);

  // Form Fields State
  const [leadName, setLeadName] = React.useState("");
  const [companyName, setCompanyName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phoneCountryCode, setPhoneCountryCode] = React.useState("+971");
  const [phoneNumber, setPhoneNumber] = React.useState("");
  const [whatsappCountryCode, setWhatsappCountryCode] = React.useState("+971");
  const [whatsappNumber, setWhatsappNumber] = React.useState("");
  const [jobTitle, setJobTitle] = React.useState("");
  const [website, setWebsite] = React.useState("");
  const [selectedSource, setSelectedSource] = React.useState("Website");
  const [leadType, setLeadType] = React.useState("Inbound");

  // Status & Priority State
  const [status, setStatus] = React.useState<LeadStatus>("NEW");
  const [priority, setPriority] = React.useState("MEDIUM");
  const [assignedStaffId, setAssignedStaffId] = React.useState("");
  const [expectedClosingDate, setExpectedClosingDate] = React.useState("");
  const [estimatedValue, setEstimatedValue] = React.useState("");
  const [followUpDate, setFollowUpDate] = React.useState("");
  const [firstContactDate, setFirstContactDate] = React.useState("");
  const [meetingDate, setMeetingDate] = React.useState("");
  const [contactMethod, setContactMethod] = React.useState<ContactMethod>("CALL");

  // Address Information State
  const [addressLine1, setAddressLine1] = React.useState("");
  const [addressLine2, setAddressLine2] = React.useState("");
  const [city, setCity] = React.useState("");
  const [emirate, setEmirate] = React.useState("Dubai");
  const [country, setCountry] = React.useState("United Arab Emirates");
  const [postalCode, setPostalCode] = React.useState("");

  // Services Interest State
  const [selectedServices, setSelectedServices] = React.useState<string[]>([
    "Website Development",
  ]);

  // Additional Information & Tags
  const [notes, setNotes] = React.useState("");
  const [tags, setTags] = React.useState<string[]>(["Hot", "UAE", "Website"]);
  const [tagInput, setTagInput] = React.useState("");

  // Attachments State
  const [attachments, setAttachments] = React.useState<AttachedFile[]>([]);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  // Load sources and staff on mount
  React.useEffect(() => {
    async function loadAuxData() {
      try {
        const [sourceRes, staffRes] = await Promise.all([
          fetchLeadSources(),
          fetchStaffMembers(),
        ]);
        if (sourceRes && sourceRes.length > 0) {
          setSources(sourceRes);
        }
        if (staffRes && staffRes.length > 0) {
          setStaffList(staffRes);
        }
      } catch (err) {
        console.error("Auxiliary data load error:", err);
      }
    }
    loadAuxData();
  }, []);

  // Pre-fill form when in edit mode or initialLead changes
  React.useEffect(() => {
    if (initialLead) {
      setLeadName(initialLead.contactPerson || "");
      setCompanyName(initialLead.companyName || "");
      setEmail(initialLead.email || "");

      // Parse phone
      const rawPhone = initialLead.phone || "";
      const matchPhoneCode = COUNTRY_CODES.find((c) => rawPhone.startsWith(c.code));
      if (matchPhoneCode) {
        setPhoneCountryCode(matchPhoneCode.code);
        setPhoneNumber(rawPhone.replace(matchPhoneCode.code, "").trim());
      } else {
        setPhoneNumber(rawPhone);
      }

      // Parse WhatsApp
      const rawWa = initialLead.whatsapp || "";
      const matchWaCode = COUNTRY_CODES.find((c) => rawWa.startsWith(c.code));
      if (matchWaCode) {
        setWhatsappCountryCode(matchWaCode.code);
        setWhatsappNumber(rawWa.replace(matchWaCode.code, "").trim());
      } else {
        setWhatsappNumber(rawWa);
      }

      setJobTitle(initialLead.designation || "");
      setWebsite(initialLead.websiteUrl || "");
      setSelectedSource(initialLead.source?.name || initialLead.sourceId || "Website");
      setLeadType(initialLead.industry || "Inbound");

      setStatus(initialLead.status || "NEW");
      setPriority(initialLead.priority || "MEDIUM");
      setAssignedStaffId(initialLead.assignedStaffId || "");
      setExpectedClosingDate(
        initialLead.expectedDeliveryDate ? initialLead.expectedDeliveryDate.split("T")[0] : ""
      );
      setEstimatedValue(
        initialLead.value ? String(initialLead.value) : initialLead.proposalValue ? String(initialLead.proposalValue) : ""
      );
      setFollowUpDate(
        initialLead.followUpDate ? initialLead.followUpDate.split("T")[0] : ""
      );
      setFirstContactDate(
        initialLead.firstContactDate ? initialLead.firstContactDate.split("T")[0] : ""
      );
      setMeetingDate(
        initialLead.meetingDate ? initialLead.meetingDate.split("T")[0] : ""
      );
      setContactMethod(initialLead.contactMethod || "CALL");

      // Address parsing from location
      if (initialLead.location) {
        const parts = initialLead.location.split(",").map((s) => s.trim());
        if (parts.length > 0) setAddressLine1(parts[0] || "");
        if (parts.length > 1) setAddressLine2(parts[1] || "");
        if (parts.length > 2) setCity(parts[2] || "");
        const matchedEmirate = EMIRATES_LIST.find((em) => initialLead.location?.includes(em));
        if (matchedEmirate) setEmirate(matchedEmirate);
      }

      // Services parsing
      if (initialLead.servicesRequired) {
        const parsedServices = initialLead.servicesRequired
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
        if (parsedServices.length > 0) {
          setSelectedServices(parsedServices);
        }
      }

      // Notes and tags
      setNotes(initialLead.additionalNotes || initialLead.remarks || "");
    }
  }, [initialLead]);

  // Toggle Services Checkbox
  const toggleService = (srv: string) => {
    setSelectedServices((prev) =>
      prev.includes(srv) ? prev.filter((s) => s !== srv) : [...prev, srv]
    );
  };

  // Tag Handlers
  const handleAddTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      const val = tagInput.trim().replace(/^,+|,+$/g, "");
      if (val && !tags.includes(val)) {
        setTags([...tags, val]);
        setTagInput("");
      }
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((t) => t !== tagToRemove));
  };

  // File Upload Handlers
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const filesArr = Array.from(e.target.files);
      const newFiles: AttachedFile[] = filesArr.map((f) => {
        const sizeMb = (f.size / (1024 * 1024)).toFixed(2);
        return {
          id: Math.random().toString(36).substring(2, 9),
          name: f.name,
          size: `${sizeMb} MB`,
          type: f.type || "file",
        };
      });
      setAttachments((prev) => [...prev, ...newFiles]);
      toast.success("File Selected", `${filesArr.length} file(s) attached.`);
    }
  };

  const handleRemoveFile = (fileId: string) => {
    setAttachments(attachments.filter((a) => a.id !== fileId));
  };

  // Submit Handler
  const handleSave = async (isDraft = false) => {
    // Validation
    if (!leadName.trim()) {
      toast.error("Missing Field", "Lead Name is required.");
      return;
    }
    if (!companyName.trim()) {
      toast.error("Missing Field", "Company Name is required.");
      return;
    }
    if (!email.trim() && !phoneNumber.trim()) {
      toast.error("Contact Required", "Please provide at least an Email Address or Phone Number.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Build location string
      const fullLocation = [
        addressLine1,
        addressLine2,
        city,
        emirate,
        country,
        postalCode ? `Postal Code: ${postalCode}` : "",
      ]
        .filter(Boolean)
        .join(", ");

      const fullPhone = phoneNumber.trim() ? `${phoneCountryCode} ${phoneNumber.trim()}` : "";
      const fullWhatsapp = whatsappNumber.trim() ? `${whatsappCountryCode} ${whatsappNumber.trim()}` : "";

      const targetStatus: LeadStatus = isDraft ? "NEW" : status;

      const payload: CreateLeadPayload = {
        contactPerson: leadName.trim(),
        companyName: companyName.trim(),
        email: email.trim() || undefined,
        phone: fullPhone || undefined,
        whatsapp: fullWhatsapp || undefined,
        designation: jobTitle.trim() || undefined,
        websiteUrl: website.trim() || undefined,
        hasWebsite: Boolean(website.trim()),
        sourceId: selectedSource,
        industry: leadType,
        status: targetStatus,
        priority: priority,
        assignedStaffId: assignedStaffId || undefined,
        expectedDeliveryDate: expectedClosingDate ? new Date(expectedClosingDate).toISOString() : undefined,
        value: estimatedValue ? parseFloat(estimatedValue) : undefined,
        proposalValue: estimatedValue ? parseFloat(estimatedValue) : undefined,
        followUpDate: followUpDate ? new Date(followUpDate).toISOString() : undefined,
        firstContactDate: firstContactDate ? new Date(firstContactDate).toISOString() : undefined,
        meetingDate: meetingDate ? new Date(meetingDate).toISOString() : undefined,
        contactMethod: contactMethod,
        location: fullLocation || undefined,
        servicesRequired: selectedServices.join(", "),
        additionalNotes: notes.trim() || undefined,
        remarks: tags.length > 0 ? `Tags: ${tags.join(", ")}` : undefined,
      };

      if (mode === "edit" && initialLead?.id) {
        await updateLead(initialLead.id, payload as UpdateLeadPayload);
        toast.success("Lead Updated", "Lead details successfully updated.");
      } else {
        await createLead(payload);
        toast.success("Lead Created", "New lead has been added to your pipeline.");
      }

      router.push("/dashboard/leads");
    } catch (err: any) {
      console.error("Save lead error:", err);
      toast.error("Save Failed", err.message || "Failed to save lead. Please check the values.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 pb-20 animate-fade-in text-slate-100 max-w-[1600px] mx-auto select-none">
      {/* -------------------------------------------------------------------- */}
      {/* Page Header & Breadcrumbs matching screenshot */}
      {/* -------------------------------------------------------------------- */}
      <div className="space-y-3 pt-1">
        {/* Breadcrumb line */}
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <button
            onClick={() => router.push("/dashboard/leads")}
            className="hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Lead Management</span>
          </button>
          <span className="text-slate-600">&gt;</span>
          <span className="text-slate-200 font-medium">
            {mode === "edit" ? `Edit Lead (${initialLead?.customLeadId || initialLead?.companyName})` : "Add New Lead"}
          </span>
        </div>

        {/* Title row with circular back button */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push("/dashboard/leads")}
            className="w-9 h-9 rounded-xl bg-[#0b1424] hover:bg-[#121f38] border border-[#182846] text-slate-300 hover:text-white flex items-center justify-center transition-all cursor-pointer shadow-md"
            title="Back to leads"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              <span>{mode === "edit" ? "Edit Lead Information" : "Add New Lead"}</span>
              {mode === "edit" && initialLead?.customLeadId && (
                <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/30 text-blue-400">
                  {initialLead.customLeadId}
                </span>
              )}
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">
              {mode === "edit"
                ? "Update prospect details, deal parameters, and pipeline status."
                : "Create a new lead and capture all relevant information."}
            </p>
          </div>
        </div>
      </div>

      {/* -------------------------------------------------------------------- */}
      {/* Main Grid: 2 Columns of Cards */}
      {/* -------------------------------------------------------------------- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* ================================================================== */}
        {/* CARD 1: Basic Information */}
        {/* ================================================================== */}
        <div className="bg-[#080f1d] border border-[#15233c] rounded-2xl p-5 shadow-xl space-y-4">
          {/* Card Header */}
          <div className="flex items-center gap-3 pb-2 border-b border-[#121d33]">
            <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/40 text-blue-400 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
            <h2 className="text-sm font-semibold text-white tracking-wide">
              Basic Information
            </h2>
          </div>

          {/* Form Fields Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            {/* Lead Name (Required) */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Lead Name <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter full name"
                  value={leadName}
                  onChange={(e) => setLeadName(e.target.value)}
                  className="w-full bg-[#0a1222] border border-[#162544] hover:border-[#22375e] focus:border-blue-500 focus:outline-none text-xs text-white placeholder:text-slate-500 rounded-xl pl-9 pr-3 py-2.5 transition-colors"
                />
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Company Name (Required) */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Company Name <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter company name"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full bg-[#0a1222] border border-[#162544] hover:border-[#22375e] focus:border-blue-500 focus:outline-none text-xs text-white placeholder:text-slate-500 rounded-xl pl-9 pr-3 py-2.5 transition-colors"
                />
                <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Email Address (Required) */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Email Address <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#0a1222] border border-[#162544] hover:border-[#22375e] focus:border-blue-500 focus:outline-none text-xs text-white placeholder:text-slate-500 rounded-xl pl-9 pr-3 py-2.5 transition-colors"
                />
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Phone Number (Required) with Country Code Picker */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Phone Number <span className="text-rose-500">*</span>
              </label>
              <div className="flex items-center gap-1.5">
                {/* Flag + Dial code */}
                <div className="relative w-28 shrink-0">
                  <select
                    value={phoneCountryCode}
                    onChange={(e) => setPhoneCountryCode(e.target.value)}
                    className="w-full appearance-none bg-[#0a1222] border border-[#162544] text-xs text-slate-200 rounded-xl pl-2.5 pr-6 py-2.5 focus:border-blue-500 focus:outline-none cursor-pointer"
                  >
                    {COUNTRY_CODES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.flag} {c.code}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>

                <div className="relative flex-1">
                  <input
                    type="tel"
                    placeholder="Enter phone number"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full bg-[#0a1222] border border-[#162544] hover:border-[#22375e] focus:border-blue-500 focus:outline-none text-xs text-white placeholder:text-slate-500 rounded-xl px-3 py-2.5 transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* WhatsApp Number with Country Code Picker */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                WhatsApp Number
              </label>
              <div className="flex items-center gap-1.5">
                <div className="relative w-28 shrink-0">
                  <select
                    value={whatsappCountryCode}
                    onChange={(e) => setWhatsappCountryCode(e.target.value)}
                    className="w-full appearance-none bg-[#0a1222] border border-[#162544] text-xs text-slate-200 rounded-xl pl-2.5 pr-6 py-2.5 focus:border-blue-500 focus:outline-none cursor-pointer"
                  >
                    {COUNTRY_CODES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.flag} {c.code}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>

                <div className="relative flex-1">
                  <input
                    type="tel"
                    placeholder="Enter WhatsApp number"
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    className="w-full bg-[#0a1222] border border-[#162544] hover:border-[#22375e] focus:border-blue-500 focus:outline-none text-xs text-white placeholder:text-slate-500 rounded-xl px-3 py-2.5 transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Job Title / Designation */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Job Title / Designation
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter job title"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  className="w-full bg-[#0a1222] border border-[#162544] hover:border-[#22375e] focus:border-blue-500 focus:outline-none text-xs text-white placeholder:text-slate-500 rounded-xl pl-9 pr-3 py-2.5 transition-colors"
                />
                <Briefcase className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Website (Optional) */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Website (Optional)
              </label>
              <div className="relative">
                <input
                  type="url"
                  placeholder="Enter website URL (e.g. https://company.com)"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="w-full bg-[#0a1222] border border-[#162544] hover:border-[#22375e] focus:border-blue-500 focus:outline-none text-xs text-white placeholder:text-slate-500 rounded-xl pl-9 pr-3 py-2.5 transition-colors"
                />
                <LinkIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Lead Source (Required) */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Lead Source <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <select
                  value={selectedSource}
                  onChange={(e) => setSelectedSource(e.target.value)}
                  className="w-full appearance-none bg-[#0a1222] border border-[#162544] hover:border-[#22375e] text-xs text-slate-200 rounded-xl pl-3 pr-8 py-2.5 focus:border-blue-500 focus:outline-none cursor-pointer"
                >
                  <option value="" disabled>
                    Select lead source
                  </option>
                  {sources.map((src) => (
                    <option key={src.id} value={src.name}>
                      {src.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Lead Type (Required) */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Lead Type <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <select
                  value={leadType}
                  onChange={(e) => setLeadType(e.target.value)}
                  className="w-full appearance-none bg-[#0a1222] border border-[#162544] hover:border-[#22375e] text-xs text-slate-200 rounded-xl pl-3 pr-8 py-2.5 focus:border-blue-500 focus:outline-none cursor-pointer"
                >
                  <option value="" disabled>
                    Select lead type
                  </option>
                  {LEAD_TYPES.map((lt) => (
                    <option key={lt} value={lt}>
                      {lt}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================== */}
        {/* CARD 2: Lead Status & Priority */}
        {/* ================================================================== */}
        <div className="bg-[#080f1d] border border-[#15233c] rounded-2xl p-5 shadow-xl space-y-4">
          {/* Card Header */}
          <div className="flex items-center gap-3 pb-2 border-b border-[#121d33]">
            <div className="w-8 h-8 rounded-lg bg-purple-600/20 border border-purple-500/40 text-purple-400 flex items-center justify-center">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <h2 className="text-sm font-semibold text-white tracking-wide">
              Lead Status &amp; Priority
            </h2>
          </div>

          {/* Form Fields Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            {/* Status (Required) */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Status <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as LeadStatus)}
                  className="w-full appearance-none bg-[#0a1222] border border-[#162544] hover:border-[#22375e] text-xs text-slate-200 rounded-xl pl-3 pr-8 py-2.5 focus:border-blue-500 focus:outline-none cursor-pointer font-medium"
                >
                  {LEAD_STATUS_OPTIONS.map((st) => (
                    <option key={st.value} value={st.value}>
                      {st.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Priority (Required) */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Priority <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full appearance-none bg-[#0a1222] border border-[#162544] hover:border-[#22375e] text-xs text-slate-200 rounded-xl pl-3 pr-8 py-2.5 focus:border-blue-500 focus:outline-none cursor-pointer font-medium"
                >
                  {PRIORITY_OPTIONS.map((pr) => (
                    <option key={pr.value} value={pr.value}>
                      {pr.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Assigned To (Required) */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Assigned To <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <select
                  value={assignedStaffId}
                  onChange={(e) => setAssignedStaffId(e.target.value)}
                  className="w-full appearance-none bg-[#0a1222] border border-[#162544] hover:border-[#22375e] text-xs text-slate-200 rounded-xl pl-9 pr-8 py-2.5 focus:border-blue-500 focus:outline-none cursor-pointer"
                >
                  <option value="">Select staff member</option>
                  {staffList.map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.name}
                    </option>
                  ))}
                </select>
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* First Contact Date */}
            <div>
              <DatePicker
                label="First Contact Date"
                value={firstContactDate}
                onChange={setFirstContactDate}
                placeholder="YYYY-MM-DD"
              />
            </div>

            {/* Follow-up Date */}
            <div>
              <DatePicker
                label="Follow-up Date"
                value={followUpDate}
                onChange={setFollowUpDate}
                placeholder="YYYY-MM-DD"
              />
            </div>

            {/* Scheduled Meeting Date */}
            <div>
              <DatePicker
                label="Scheduled Meeting Date"
                value={meetingDate}
                onChange={setMeetingDate}
                placeholder="YYYY-MM-DD"
              />
            </div>

            {/* Expected Closing Date */}
            <div>
              <DatePicker
                label="Expected Closing Date"
                value={expectedClosingDate}
                onChange={setExpectedClosingDate}
                placeholder="YYYY-MM-DD"
              />
            </div>

            {/* Estimated Value (AED) */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Estimated Value (AED)
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.01"
                  placeholder="Enter estimated value"
                  value={estimatedValue}
                  onChange={(e) => setEstimatedValue(e.target.value)}
                  className="w-full bg-[#0a1222] border border-[#162544] hover:border-[#22375e] focus:border-blue-500 focus:outline-none text-xs text-white placeholder:text-slate-500 rounded-xl pl-9 pr-3 py-2.5 transition-colors"
                />
                <DollarSign className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Contact Method (Required for Listing's Last Follow-Up Column) */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Contact Method
              </label>
              <div className="relative">
                <select
                  value={contactMethod}
                  onChange={(e) => setContactMethod(e.target.value as ContactMethod)}
                  className="w-full appearance-none bg-[#0a1222] border border-[#162544] hover:border-[#22375e] text-xs text-slate-200 rounded-xl pl-9 pr-8 py-2.5 focus:border-blue-500 focus:outline-none cursor-pointer"
                >
                  {CONTACT_METHOD_OPTIONS.map((cm) => (
                    <option key={cm.value} value={cm.value}>
                      {cm.label}
                    </option>
                  ))}
                </select>
                <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================== */}
        {/* CARD 3: Address Information */}
        {/* ================================================================== */}
        <div className="bg-[#080f1d] border border-[#15233c] rounded-2xl p-5 shadow-xl space-y-4">
          {/* Card Header */}
          <div className="flex items-center gap-3 pb-2 border-b border-[#121d33]">
            <div className="w-8 h-8 rounded-lg bg-sky-600/20 border border-sky-500/40 text-sky-400 flex items-center justify-center">
              <MapPin className="w-4 h-4" />
            </div>
            <h2 className="text-sm font-semibold text-white tracking-wide">
              Address Information
            </h2>
          </div>

          {/* Form Fields Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            {/* Address Line 1 */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Address Line 1
              </label>
              <input
                type="text"
                placeholder="Enter address line 1"
                value={addressLine1}
                onChange={(e) => setAddressLine1(e.target.value)}
                className="w-full bg-[#0a1222] border border-[#162544] hover:border-[#22375e] focus:border-blue-500 focus:outline-none text-xs text-white placeholder:text-slate-500 rounded-xl px-3 py-2.5 transition-colors"
              />
            </div>

            {/* Address Line 2 */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Address Line 2
              </label>
              <input
                type="text"
                placeholder="Enter address line 2"
                value={addressLine2}
                onChange={(e) => setAddressLine2(e.target.value)}
                className="w-full bg-[#0a1222] border border-[#162544] hover:border-[#22375e] focus:border-blue-500 focus:outline-none text-xs text-white placeholder:text-slate-500 rounded-xl px-3 py-2.5 transition-colors"
              />
            </div>

            {/* City */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                City
              </label>
              <input
                type="text"
                placeholder="Enter city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full bg-[#0a1222] border border-[#162544] hover:border-[#22375e] focus:border-blue-500 focus:outline-none text-xs text-white placeholder:text-slate-500 rounded-xl px-3 py-2.5 transition-colors"
              />
            </div>

            {/* Emirate Dropdown */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Emirate
              </label>
              <div className="relative">
                <select
                  value={emirate}
                  onChange={(e) => setEmirate(e.target.value)}
                  className="w-full appearance-none bg-[#0a1222] border border-[#162544] hover:border-[#22375e] text-xs text-slate-200 rounded-xl pl-3 pr-8 py-2.5 focus:border-blue-500 focus:outline-none cursor-pointer"
                >
                  <option value="" disabled>
                    Select emirate
                  </option>
                  {EMIRATES_LIST.map((em) => (
                    <option key={em} value={em}>
                      {em}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Country Selector */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Country
              </label>
              <div className="relative">
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full appearance-none bg-[#0a1222] border border-[#162544] hover:border-[#22375e] text-xs text-slate-200 rounded-xl pl-3 pr-8 py-2.5 focus:border-blue-500 focus:outline-none cursor-pointer"
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.country} value={c.country}>
                      {c.flag} {c.country}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Postal Code */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Postal Code
              </label>
              <input
                type="text"
                placeholder="Enter postal code"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                className="w-full bg-[#0a1222] border border-[#162544] hover:border-[#22375e] focus:border-blue-500 focus:outline-none text-xs text-white placeholder:text-slate-500 rounded-xl px-3 py-2.5 transition-colors"
              />
            </div>
          </div>
        </div>

        {/* ================================================================== */}
        {/* CARD 4: Service Interest */}
        {/* ================================================================== */}
        <div className="bg-[#080f1d] border border-[#15233c] rounded-2xl p-5 shadow-xl space-y-4">
          {/* Card Header */}
          <div className="flex items-center gap-3 pb-2 border-b border-[#121d33]">
            <div className="w-8 h-8 rounded-lg bg-emerald-600/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center">
              <Settings className="w-4 h-4" />
            </div>
            <h2 className="text-sm font-semibold text-white tracking-wide">
              Service Interest
            </h2>
          </div>

          <div className="space-y-3 pt-1">
            <label className="block text-xs font-medium text-slate-300">
              Interested Services <span className="text-rose-500">*</span>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {SERVICE_OPTIONS.map((srv) => {
                const isSelected = selectedServices.includes(srv);
                return (
                  <button
                    key={srv}
                    type="button"
                    onClick={() => toggleService(srv)}
                    className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? "bg-blue-600/10 border-blue-500/60 text-white"
                        : "bg-[#0a1222] border-[#162544] hover:border-[#22375e] text-slate-300"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded flex items-center justify-center border transition-colors shrink-0 ${
                        isSelected
                          ? "bg-blue-600 border-blue-500 text-white"
                          : "border-slate-600 bg-[#060c18]"
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                    <span className="text-xs font-medium tracking-tight">
                      {srv}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ================================================================== */}
        {/* CARD 5: Additional Information */}
        {/* ================================================================== */}
        <div className="bg-[#080f1d] border border-[#15233c] rounded-2xl p-5 shadow-xl space-y-4">
          {/* Card Header */}
          <div className="flex items-center gap-3 pb-2 border-b border-[#121d33]">
            <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/40 text-blue-400 flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
            <h2 className="text-sm font-semibold text-white tracking-wide">
              Additional Information
            </h2>
          </div>

          <div className="space-y-4 pt-1">
            {/* Notes */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Notes
              </label>
              <textarea
                rows={3}
                placeholder="Enter additional notes about this lead..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-[#0a1222] border border-[#162544] hover:border-[#22375e] focus:border-blue-500 focus:outline-none text-xs text-white placeholder:text-slate-500 rounded-xl p-3 transition-colors resize-none"
              />
            </div>

            {/* Tags Input */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Tags
              </label>
              <div className="flex flex-wrap items-center gap-2 p-2 bg-[#0a1222] border border-[#162544] rounded-xl focus-within:border-blue-500 transition-colors">
                {tags.map((tag) => {
                  let tagColor = "bg-[#251214] text-rose-400 border-rose-900/60";
                  if (tag.toLowerCase().includes("uae") || tag.toLowerCase().includes("dubai")) {
                    tagColor = "bg-[#0b1d38] text-sky-400 border-sky-900/60";
                  } else if (tag.toLowerCase().includes("website") || tag.toLowerCase().includes("seo")) {
                    tagColor = "bg-[#21113b] text-purple-400 border-purple-900/60";
                  }

                  return (
                    <span
                      key={tag}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border ${tagColor}`}
                    >
                      <span>{tag}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveTag(tag)}
                        className="hover:opacity-75 cursor-pointer"
                        title="Remove tag"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  );
                })}

                <input
                  type="text"
                  placeholder="Type to add tags (press Enter)"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleAddTag}
                  className="bg-transparent border-none text-xs text-white placeholder:text-slate-500 focus:outline-none flex-1 min-w-[140px] px-1 py-0.5"
                />
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================== */}
        {/* CARD 6: Attachments */}
        {/* ================================================================== */}
        <div className="bg-[#080f1d] border border-[#15233c] rounded-2xl p-5 shadow-xl space-y-4">
          {/* Card Header */}
          <div className="flex items-center gap-3 pb-2 border-b border-[#121d33]">
            <div className="w-8 h-8 rounded-lg bg-sky-600/20 border border-sky-500/40 text-sky-400 flex items-center justify-center">
              <Paperclip className="w-4 h-4" />
            </div>
            <h2 className="text-sm font-semibold text-white tracking-wide">
              Attachments
            </h2>
          </div>

          <div className="space-y-3 pt-1">
            {/* Drag & Drop Upload Zone */}
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-[#1a2f55] hover:border-blue-500/70 bg-[#081122]/60 hover:bg-[#0c1830]/80 rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all group"
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                className="hidden"
                onChange={handleFileUpload}
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
              />

              <div className="w-12 h-12 rounded-full bg-blue-600/10 group-hover:bg-blue-600/20 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-2 transition-colors">
                <UploadCloud className="w-6 h-6 stroke-[1.8]" />
              </div>

              <p className="text-xs text-slate-200 font-medium">
                Drag &amp; drop files here or{" "}
                <span className="text-blue-400 underline font-semibold">
                  click to upload
                </span>
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                Supported files: PDF, DOC, DOCX, JPG, PNG (Max 10MB each)
              </p>
            </div>

            {/* Uploaded File List */}
            {attachments.length > 0 && (
              <div className="space-y-2 pt-1">
                {attachments.map((file) => (
                  <div
                    key={file.id}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-[#0a1222] border border-[#162544] text-xs"
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <Paperclip className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span className="text-slate-200 font-medium truncate">
                        {file.name}
                      </span>
                      <span className="text-slate-500 text-[10px] shrink-0">
                        ({file.size})
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRemoveFile(file.id)}
                      className="p-1 rounded text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                      title="Remove file"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* -------------------------------------------------------------------- */}
      {/* Footer Bottom Bar with Buttons */}
      {/* -------------------------------------------------------------------- */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#14233c] bg-[#070d18]/80 backdrop-blur sticky bottom-0 py-3 z-20">
        <button
          type="button"
          onClick={() => router.push("/dashboard/leads")}
          disabled={isSubmitting}
          className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#0a1222] hover:bg-[#121f38] border border-[#182846] text-slate-300 hover:text-white text-xs font-semibold transition-colors cursor-pointer"
        >
          Cancel
        </button>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          <button
            type="button"
            onClick={() => handleSave(true)}
            disabled={isSubmitting}
            className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0a1426] hover:bg-[#101e38] border border-[#1d3154] text-slate-200 hover:text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            <Save className="w-3.5 h-3.5 text-slate-400" />
            <span>Save as Draft</span>
          </button>

          <button
            type="button"
            onClick={() => handleSave(false)}
            disabled={isSubmitting}
            className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-lg shadow-blue-600/30 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer disabled:opacity-50"
          >
            <Save className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>{isSubmitting ? "Saving..." : mode === "edit" ? "Update Lead" : "Save Lead"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
