"use client";

import * as React from "react";
import Link from "next/link";
import {
  FileText,
  Save,
  RotateCcw,
  Eye,
  CheckCircle2,
  Sparkles,
  Layers,
  ExternalLink,
  Loader2,
} from "lucide-react";
import { useTemplateStore } from "@/stores";
import { SectionList } from "@/components/template-builder/SectionList";
import { SectionEditor } from "@/components/template-builder/SectionEditor";
import { TemplateLiveSlidePreview } from "@/components/template-builder/TemplateLiveSlidePreview";
import { AddSectionModal } from "@/components/template-builder/AddSectionModal";
import { ProposalDeckView } from "@/components/proposal/ProposalDeckView";

export default function ProposalTemplatesPage() {
  const {
    categories,
    activeCategoryId,
    templates,
    selectedSectionId,
    isLoading,
    isSaving,
    hasUnsavedChanges,
    loadCategories,
    selectCategory,
    selectSection,
    updateSection,
    addSection,
    removeSection,
    duplicateSection,
    toggleSectionEnabled,
    reorderSections,
    saveActiveTemplate,
    resetToDefault,
  } = useTemplateStore();

  const [isAddModalOpen, setIsAddModalOpen] = React.useState(false);
  const [isPreviewModalOpen, setIsPreviewModalOpen] = React.useState(false);
  const [leftTab, setLeftTab] = React.useState<"sections" | "edit">("sections");
  const [saveSuccessMessage, setSaveSuccessMessage] = React.useState<string | null>(null);

  // Initialize on mount
  React.useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  const activeCategory = React.useMemo(() => {
    return categories.find((c) => c.id === activeCategoryId) || categories[0] || null;
  }, [categories, activeCategoryId]);

  const activeTemplate = React.useMemo(() => {
    if (!activeCategoryId) return null;
    return templates[activeCategoryId] || null;
  }, [templates, activeCategoryId]);

  const activeSection = React.useMemo(() => {
    if (!activeTemplate || !selectedSectionId) return null;
    return activeTemplate.sections.find((s) => s.id === selectedSectionId) || activeTemplate.sections[0] || null;
  }, [activeTemplate, selectedSectionId]);

  const currentSectionIndex = React.useMemo(() => {
    if (!activeTemplate || !activeSection) return 0;
    return activeTemplate.sections.findIndex((s) => s.id === activeSection.id);
  }, [activeTemplate, activeSection]);

  const handleSave = async () => {
    const success = await saveActiveTemplate();
    if (success) {
      setSaveSuccessMessage("Template changes saved successfully!");
      setTimeout(() => setSaveSuccessMessage(null), 3000);
    }
  };

  const handleReset = async () => {
    await resetToDefault();
    setSaveSuccessMessage("Template reset to default preset! All changes cleared.");
    setTimeout(() => setSaveSuccessMessage(null), 3500);
  };

  if (isLoading && categories.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-8 text-center text-slate-400">
        <Loader2 className="w-8 h-8 animate-spin text-sky-400 mb-3" />
        <p className="text-sm font-semibold">Loading proposal category templates...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#040914] text-slate-100 flex flex-col font-sans select-none antialiased">
      {/* ─── PAGE HEADER BAR ─── */}
      <div className="border-b border-[#112440] bg-[#06101f] px-4 sm:px-6 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 sticky top-0 z-30 shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-sky-950/80 border border-sky-800/50 text-sky-400">
              <FileText className="w-4 h-4" />
            </span>
            <span className="text-[11px] font-bold uppercase tracking-wider text-sky-400 font-mono">
              PROPOSAL TEMPLATES MODULE
            </span>
            {hasUnsavedChanges && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-950/80 border border-amber-800/40 text-amber-300">
                Unsaved Changes
              </span>
            )}
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-1">
            Category Proposal Deck Builder
          </h1>
          <p className="text-xs text-slate-400">
            Customize modular proposal slides for each service category with drag-and-drop &amp; dynamic client tokens.
          </p>
        </div>

        {/* Global Action Buttons */}
        <div className="flex items-center gap-2.5 flex-wrap shrink-0">
          {saveSuccessMessage && (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800/40 px-3 py-1.5 rounded-xl animate-fade-in">
              <CheckCircle2 className="w-4 h-4" />
              <span>{saveSuccessMessage}</span>
            </span>
          )}

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#091830] hover:bg-[#0c2042] border border-[#162f59] text-slate-300 hover:text-white text-xs font-semibold transition cursor-pointer"
            title="Reset to default preset"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset Preset</span>
          </button>

          <button
            type="button"
            onClick={() => setIsPreviewModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-950/70 hover:bg-sky-900/70 border border-sky-700/50 text-sky-300 hover:text-white text-xs font-bold transition cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Full Deck Preview</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#00a3ff] to-[#0080e0] hover:from-[#0092e0] hover:to-[#0070c0] text-white text-xs font-black shadow-lg shadow-sky-500/25 transition cursor-pointer disabled:opacity-50"
          >
            {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>Save Template</span>
          </button>
        </div>
      </div>

      {/* ─── CATEGORY SELECTOR PILLS BAR ─── */}
      <div className="bg-[#050e1c] border-b border-[#10223d] px-4 sm:px-6 py-2.5 flex items-center gap-2 overflow-x-auto scrollbar-thin scrollbar-thumb-slate-800">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider shrink-0 mr-1">
          Categories ({categories.length}):
        </span>

        {categories.map((cat) => {
          const isSelected = cat.id === activeCategoryId;
          const sectionCount = templates[cat.id]?.sections?.length || 10;

          return (
            <button
              key={cat.id}
              onClick={() => {
                selectCategory(cat.id);
                setLeftTab("sections");
              }}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition shrink-0 cursor-pointer ${
                isSelected
                  ? "bg-gradient-to-r from-[#00a3ff] to-[#007fdc] text-white shadow-md shadow-sky-500/20"
                  : "bg-[#08152b] hover:bg-[#0c1f3d] text-slate-300 hover:text-white border border-[#142d54]"
              }`}
            >
              <span>{cat.name}</span>
              <span
                className={`text-[10px] font-mono px-1.5 py-0.2 rounded-md ${
                  isSelected ? "bg-black/30 text-sky-100" : "bg-[#040c18] text-slate-400"
                }`}
              >
                {sectionCount} slides
              </span>
            </button>
          );
        })}

        <Link
          href="/admin/packages"
          className="ml-auto inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-sky-400 shrink-0 px-2 py-1 transition"
        >
          <span>Manage Categories &amp; Packages</span>
          <ExternalLink className="w-3 h-3" />
        </Link>
      </div>

      {/* ─── MAIN BUILDER WORKSPACE (SPLIT LAYOUT) ─── */}
      <div className="flex-1 grid grid-cols-1 xl:grid-cols-12 overflow-hidden">
        {/* LEFT COLUMN: SECTIONS LIST & ACTIVE BLOCK EDITOR (5 cols) */}
        <div className="xl:col-span-5 border-r border-[#142848] flex flex-col h-[calc(100vh-140px)] min-h-[620px] bg-[#06101f]">
          {/* Sub-Tabs: Section List vs Section Editor */}
          <div className="flex items-center border-b border-[#142848] bg-[#071329] px-3 pt-2 shrink-0">
            <button
              type="button"
              onClick={() => setLeftTab("sections")}
              className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold border-b-2 transition cursor-pointer ${
                leftTab === "sections"
                  ? "border-[#00a3ff] text-white"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-sky-400" />
              <span>Slide Outline ({activeTemplate?.sections?.length || 0})</span>
            </button>

            <button
              type="button"
              onClick={() => setLeftTab("edit")}
              className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold border-b-2 transition cursor-pointer ${
                leftTab === "edit"
                  ? "border-[#00a3ff] text-white"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-sky-400" />
              <span>Customize Selected Block</span>
            </button>
          </div>

          {/* Sub-Tab Contents */}
          <div className="flex-1 overflow-hidden">
            {leftTab === "sections" ? (
              <SectionList
                sections={activeTemplate?.sections || []}
                selectedSectionId={selectedSectionId}
                onSelectSection={(id) => {
                  selectSection(id);
                  setLeftTab("edit");
                }}
                onReorder={reorderSections}
                onToggleEnabled={toggleSectionEnabled}
                onDuplicate={duplicateSection}
                onRemove={removeSection}
                onOpenAddModal={() => setIsAddModalOpen(true)}
              />
            ) : (
              <SectionEditor
                section={activeSection}
                onUpdate={(updates) => {
                  if (activeSection) {
                    updateSection(activeSection.id, updates);
                  }
                }}
              />
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: REAL-TIME SLIDE PRESENTATION PREVIEW (7 cols) */}
        <div className="xl:col-span-7 flex flex-col h-[calc(100vh-140px)] min-h-[620px] bg-[#040914] p-4 sm:p-6 overflow-y-auto">
          <div className="max-w-4xl mx-auto w-full space-y-4">
            <TemplateLiveSlidePreview
              section={activeSection}
              slideNumber={currentSectionIndex + 1}
              totalSlides={activeTemplate?.sections?.length || 1}
              categoryName={activeCategory?.name || "Website Development"}
              onUpdateSection={(updates) => {
                if (activeSection) {
                  updateSection(activeSection.id, updates);
                }
              }}
              isEditable={true}
            />

            {/* Slide Navigation Thumbnails Bar */}
            <div className="p-3 rounded-2xl bg-[#06101f] border border-[#142848] space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block px-1">
                Click Slide Thumbnail to Preview &amp; Edit
              </span>

              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-slate-800">
                {(activeTemplate?.sections || []).map((sec, idx) => {
                  const isSelected = sec.id === selectedSectionId;

                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => {
                        selectSection(sec.id);
                        setLeftTab("edit");
                      }}
                      className={`px-3 py-2 rounded-xl text-left transition shrink-0 cursor-pointer border ${
                        isSelected
                          ? "bg-sky-500/20 border-sky-400/60 text-white shadow-md shadow-sky-500/10"
                          : "bg-[#091730] hover:bg-[#0c1f3d] border-[#152e57] text-slate-300"
                      }`}
                    >
                      <div className="flex items-center gap-1.5 text-[10px] font-mono text-sky-400 font-bold">
                        <span>Slide #{idx + 1}</span>
                      </div>
                      <span className="text-xs font-semibold block truncate max-w-[130px]">
                        {sec.title || sec.type}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── ADD SECTION MODAL ─── */}
      <AddSectionModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddSection={(section) => {
          addSection(section);
          setLeftTab("edit");
        }}
        categoryName={activeCategory?.name || "Selected Category"}
      />

      {/* ─── FULL DECK PREVIEW MODAL ─── */}
      {isPreviewModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-6 animate-fade-in select-none">
          <div className="relative w-full max-w-7xl h-[92vh] bg-[#030812] rounded-3xl overflow-hidden border border-[#1b2f56] shadow-2xl flex flex-col">
            <ProposalDeckView
              data={{
                clientName: "Quis a quia atque te",
                companyName: "Suthan and Devi Associates",
                email: "info@suthandevi.com",
                phone: "+971 50 123 4567",
                location: "Dubai, UAE",
                industry: "E-Commerce",
                packageName: "Business Growth Package",
                packagePrice: 2499,
                packageFeatures: [
                  "Up to 10 Custom Pages",
                  "Responsive Mobile-First UI/UX",
                  "WhatsApp & Social Integration",
                  "Lead Generation Funnel",
                  "Speed & Security Optimisation",
                  "30 Days Post-Launch Warranty",
                ],
                selectedAddons: [
                  { id: "addon-1", name: "Arabic & English Dual Language", price: 800 },
                  { id: "addon-2", name: "WhatsApp Direct Chat & Lead Bot", price: 350 },
                ],
                subTotal: 3649,
                vatAmount: 182.45,
                grandTotal: 3831.45,
                proposalNumber: "PROP-2026-0003",
                proposalDate: new Date().toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                }),
                expectedDeliveryDate: "15 - 20 Working Days",
                serviceCategory: activeCategory?.name || "Website Development",
              }}
              onClose={() => setIsPreviewModalOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
