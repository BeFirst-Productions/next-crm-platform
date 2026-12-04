"use client";

import * as React from "react";
import {
  Plus,
  Trash2,
  Table,
  Image as ImageIcon,
} from "lucide-react";
import { TemplateSection } from "./types";
import { TokenInserter } from "./TokenInserter";

interface SectionEditorProps {
  section: TemplateSection | null;
  onUpdate: (updates: Partial<TemplateSection>) => void;
}

export function SectionEditor({ section, onUpdate }: SectionEditorProps) {
  const [activeTargetField, setActiveTargetField] = React.useState<string>("title");

  if (!section) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center text-slate-500 bg-[#050d1a]">
        <Table className="w-10 h-10 mb-3 opacity-30 text-sky-400" />
        <h4 className="text-sm font-bold text-slate-300">No Section Selected</h4>
        <p className="text-xs text-slate-500 mt-1 max-w-xs">
          Select any slide from the left section list to customize its text, tables, dynamic tokens, and layout.
        </p>
      </div>
    );
  }

  const handleInsertToken = (token: string) => {
    if (activeTargetField === "title") {
      onUpdate({ title: `${section.title || ""} ${token}`.trim() });
    } else if (activeTargetField === "subtitle") {
      onUpdate({ subtitle: `${section.subtitle || ""} ${token}`.trim() });
    } else if (activeTargetField === "description") {
      onUpdate({ description: `${section.description || ""} ${token}`.trim() });
    } else if (activeTargetField === "customBody") {
      onUpdate({ customBody: `${section.customBody || ""} ${token}`.trim() });
    } else if (activeTargetField === "calloutText") {
      onUpdate({ calloutText: `${section.calloutText || ""} ${token}`.trim() });
    } else if (activeTargetField === "commercialNotes") {
      onUpdate({ commercialNotes: `${section.commercialNotes || ""} ${token}`.trim() });
    } else if (activeTargetField === "aboutText1") {
      onUpdate({ aboutText1: `${section.aboutText1 || ""} ${token}`.trim() });
    } else if (activeTargetField === "aboutText2") {
      onUpdate({ aboutText2: `${section.aboutText2 || ""} ${token}`.trim() });
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#050d1a] overflow-hidden select-none">
      {/* Top Header */}
      <div className="p-4 border-b border-[#142848] bg-[#071329] flex items-center justify-between shrink-0">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full bg-sky-950 text-sky-300 border border-sky-800/40">
              {section.type.replace("_", " ")} Block
            </span>
            <span className="text-xs text-slate-400 font-medium">Editor</span>
          </div>
          <h3 className="text-sm font-black text-white mt-1 truncate max-w-md">
            {section.title || "Custom Section"}
          </h3>
        </div>
      </div>

      {/* Editor Body */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5 scrollbar-thin scrollbar-thumb-slate-800">
        {/* Token Inserter Helper */}
        <TokenInserter onInsert={handleInsertToken} />

        {/* Core Title & Subtitle */}
        <div className="p-4 rounded-2xl bg-[#08152b] border border-[#142d54] space-y-3.5 shadow-sm">
          <div className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center justify-between">
            <span>Header &amp; Subtitle Configuration</span>
            <span className="text-[10px] text-sky-400 font-normal">Supports dynamic {"{{tokens}}"}</span>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Slide Title</label>
            <input
              type="text"
              value={section.title || ""}
              onFocus={() => setActiveTargetField("title")}
              onChange={(e) => onUpdate({ title: e.target.value })}
              placeholder="e.g. SCOPE OF WORK &amp; DELIVERABLES"
              className="w-full bg-[#050d1a] border border-[#1b345f] rounded-xl px-3.5 py-2 text-xs font-semibold text-white focus:outline-none focus:border-sky-400 transition"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Subtitle / Overline Tagline</label>
            <input
              type="text"
              value={section.subtitle || ""}
              onFocus={() => setActiveTargetField("subtitle")}
              onChange={(e) => onUpdate({ subtitle: e.target.value })}
              placeholder="e.g. Prepared exclusively for {{companyName}}"
              className="w-full bg-[#050d1a] border border-[#1b345f] rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-sky-400 transition"
            />
          </div>
        </div>

        {/* ─── COVER SLIDE SPECIFIC ─── */}
        {section.type === "cover" && (
          <div className="p-4 rounded-2xl bg-[#08152b] border border-[#142d54] space-y-3.5">
            <div className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              Cover Slide Branding
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Overline / Kicker</label>
                <input
                  type="text"
                  value={section.overline || ""}
                  onChange={(e) => onUpdate({ overline: e.target.value })}
                  placeholder="e.g. A DIVISION OF"
                  className="w-full bg-[#050d1a] border border-[#1b345f] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-sky-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Brand Name / Headline</label>
                <input
                  type="text"
                  value={section.brandName || ""}
                  onChange={(e) => onUpdate({ brandName: e.target.value })}
                  placeholder="e.g. BEFIRST MEDIA PRODUCTIONS"
                  className="w-full bg-[#050d1a] border border-[#1b345f] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-sky-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Badge Text</label>
                <input
                  type="text"
                  value={section.badgeText || ""}
                  onChange={(e) => onUpdate({ badgeText: e.target.value })}
                  placeholder="e.g. NEXT-GEN WEB PORTAL"
                  className="w-full bg-[#050d1a] border border-[#1b345f] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-sky-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Tagline</label>
                <input
                  type="text"
                  value={section.tagline || ""}
                  onChange={(e) => onUpdate({ tagline: e.target.value })}
                  placeholder="e.g. WEBSITE DESIGN &amp; DEVELOPMENT PROPOSAL"
                  className="w-full bg-[#050d1a] border border-[#1b345f] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-sky-400"
                />
              </div>
            </div>
          </div>
        )}

        {/* ─── WEB CATEGORY: COVER (PAGE 1) ─── */}
        {section.type === "web_cover" && (
          <div className="p-4 rounded-2xl bg-[#08152b] border border-[#142d54] space-y-3.5">
            <div className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              Web Developing Cover Page Configuration
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Overline Organization</label>
                <input
                  type="text"
                  value={section.overline || ""}
                  onChange={(e) => onUpdate({ overline: e.target.value })}
                  placeholder="e.g. A Division of BeFirst Media Productions"
                  className="w-full bg-[#050d1a] border border-[#1b345f] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-sky-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Brand Name</label>
                <input
                  type="text"
                  value={section.brandName || ""}
                  onChange={(e) => onUpdate({ brandName: e.target.value })}
                  placeholder="e.g. Next Media"
                  className="w-full bg-[#050d1a] border border-[#1b345f] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-sky-400"
                />
              </div>
            </div>

            <div className="p-3 rounded-xl bg-sky-950/40 border border-sky-800/40 text-[11px] text-sky-300">
              Company, Selected Package, Investment, Proposal Date, and Proposal No are dynamically populated from CRM client fields.
            </div>
          </div>
        )}

        {/* ─── WEB CATEGORY: ABOUT & OUR SERVICES (PAGE 2) ─── */}
        {section.type === "web_about_services" && (
          <div className="p-4 rounded-2xl bg-[#08152b] border border-[#142d54] space-y-4">
            <div className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              About Next Media &amp; Our Services Configuration
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">About Paragraph 1</label>
              <textarea
                rows={2}
                value={section.aboutText1 || ""}
                onFocus={() => setActiveTargetField("aboutText1")}
                onChange={(e) => onUpdate({ aboutText1: e.target.value })}
                placeholder="Next Media is a Dubai-based creative and digital solutions company..."
                className="w-full bg-[#050d1a] border border-[#1b345f] rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-sky-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">About Paragraph 2</label>
              <textarea
                rows={3}
                value={section.aboutText2 || ""}
                onFocus={() => setActiveTargetField("aboutText2")}
                onChange={(e) => onUpdate({ aboutText2: e.target.value })}
                placeholder="We provide businesses with integrated digital solutions..."
                className="w-full bg-[#050d1a] border border-[#1b345f] rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-sky-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Workspace Image URL</label>
              <input
                type="text"
                value={section.aboutImageUrl || ""}
                onChange={(e) => onUpdate({ aboutImageUrl: e.target.value })}
                placeholder="/proposal-about-desk.jpg"
                className="w-full bg-[#050d1a] border border-[#1b345f] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-sky-400 font-mono"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-slate-300">Services Offered List</label>
                <button
                  type="button"
                  onClick={() => {
                    const list = [...(section.servicesList || []), "New Digital Service"];
                    onUpdate({ servicesList: list });
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-400 hover:text-white transition cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>Add Service</span>
                </button>
              </div>

              <div className="space-y-2">
                {(section.servicesList || []).map((srv, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-sky-400 shrink-0" />
                    <input
                      type="text"
                      value={srv}
                      onChange={(e) => {
                        const list = [...(section.servicesList || [])];
                        list[idx] = e.target.value;
                        onUpdate({ servicesList: list });
                      }}
                      className="flex-1 bg-[#050d1a] border border-[#1b345f] rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-sky-400"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const list = (section.servicesList || []).filter((_, i) => i !== idx);
                        onUpdate({ servicesList: list });
                      }}
                      className="p-1 text-slate-500 hover:text-rose-400 transition cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ─── WEB CATEGORY: PROJECT OVERVIEW (PAGE 3) ─── */}
        {section.type === "web_project_overview" && (
          <div className="p-4 rounded-2xl bg-[#08152b] border border-[#142d54] space-y-4">
            <div className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              Project Overview &amp; 5-Step Process
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Introductory Proposal Statement</label>
              <textarea
                rows={2}
                value={section.description || ""}
                onFocus={() => setActiveTargetField("description")}
                onChange={(e) => onUpdate({ description: e.target.value })}
                placeholder="Based on the selected package, Next Media will design and develop..."
                className="w-full bg-[#050d1a] border border-[#1b345f] rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-sky-400"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-slate-300">Website Objectives Checklist</label>
                <button
                  type="button"
                  onClick={() => {
                    const list = [...(section.objectives || []), "New strategic website objective"];
                    onUpdate({ objectives: list });
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-400 hover:text-white transition cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>Add Objective</span>
                </button>
              </div>

              <div className="space-y-2">
                {(section.objectives || []).map((obj, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-sky-400 shrink-0" />
                    <input
                      type="text"
                      value={obj}
                      onChange={(e) => {
                        const list = [...(section.objectives || [])];
                        list[idx] = e.target.value;
                        onUpdate({ objectives: list });
                      }}
                      className="flex-1 bg-[#050d1a] border border-[#1b345f] rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-sky-400"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const list = (section.objectives || []).filter((_, i) => i !== idx);
                        onUpdate({ objectives: list });
                      }}
                      className="p-1 text-slate-500 hover:text-rose-400 transition cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#050d1a] border border-sky-800/40 text-[11px] text-slate-300">
              <strong className="text-sky-400 block mb-1">5-Step Process Flow:</strong>
              01 Plan → 02 Design → 03 Develop → 04 Launch → 05 Test
            </div>
          </div>
        )}

        {/* ─── WEB CATEGORY: PACKAGE & SCOPE OF WORK (PAGE 4) ─── */}
        {section.type === "web_package_scope" && (
          <div className="p-4 rounded-2xl bg-[#08152b] border border-[#142d54] space-y-4">
            <div className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              Selected Package &amp; Scope Table Rows
            </div>

            <div className="p-3 rounded-xl bg-sky-950/40 border border-sky-800/40 text-[11px] text-sky-300">
              Package name and investment total are dynamically displayed from the CRM package selected for this client.
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-slate-300">Scope Deliverables Matrix</label>
                <button
                  type="button"
                  onClick={() => {
                    const rows = [
                      ...(section.packageScopeRows || []),
                      { scope: "New Scope Feature", included: "Included" },
                    ];
                    onUpdate({ packageScopeRows: rows });
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-400 hover:text-white transition cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>Add Row</span>
                </button>
              </div>

              <div className="space-y-2">
                {(section.packageScopeRows || []).map((row, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={row.scope}
                      onChange={(e) => {
                        const rows = [...(section.packageScopeRows || [])];
                        rows[idx] = { ...rows[idx], scope: e.target.value };
                        onUpdate({ packageScopeRows: rows });
                      }}
                      className="flex-1 bg-[#050d1a] border border-[#1b345f] rounded-lg px-3 py-1.5 text-xs text-white"
                      placeholder="Scope item"
                    />
                    <input
                      type="text"
                      value={row.included}
                      onChange={(e) => {
                        const rows = [...(section.packageScopeRows || [])];
                        rows[idx] = { ...rows[idx], included: e.target.value };
                        onUpdate({ packageScopeRows: rows });
                      }}
                      className="w-32 bg-[#050d1a] border border-[#1b345f] rounded-lg px-3 py-1.5 text-xs text-cyan-300 font-mono text-center"
                      placeholder="Included"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const rows = (section.packageScopeRows || []).filter((_, i) => i !== idx);
                        onUpdate({ packageScopeRows: rows });
                      }}
                      className="p-1 text-slate-500 hover:text-rose-400 transition cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ─── WEB CATEGORY: DEVELOPMENT & DELIVERY (PAGE 5) ─── */}
        {section.type === "web_development_delivery" && (
          <div className="p-4 rounded-2xl bg-[#08152b] border border-[#142d54] space-y-4">
            <div className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              Roadmap Stages &amp; Delivery Timeline
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-2">Roadmap Stages (6 Phased Milestones)</label>
              <div className="space-y-3">
                {(section.stages || []).map((st, idx) => (
                  <div key={st.id || idx} className="p-3 rounded-xl bg-[#050d1a] border border-[#1b345f] space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-md bg-sky-950 border border-sky-800 text-sky-400 font-black text-xs flex items-center justify-center shrink-0">
                        {st.stageNumber}
                      </span>
                      <input
                        type="text"
                        value={st.title}
                        onChange={(e) => {
                          const stages = [...(section.stages || [])];
                          stages[idx] = { ...stages[idx], title: e.target.value };
                          onUpdate({ stages });
                        }}
                        className="flex-1 bg-transparent border-b border-[#1b345f] pb-1 text-xs font-bold text-white focus:outline-none focus:border-sky-400"
                        placeholder="Stage title"
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={st.description}
                      onChange={(e) => {
                        const stages = [...(section.stages || [])];
                        stages[idx] = { ...stages[idx], description: e.target.value };
                        onUpdate({ stages });
                      }}
                      className="w-full bg-[#08152b] border border-[#1b345f] rounded-lg p-2 text-xs text-slate-300 focus:outline-none"
                      placeholder="Stage description..."
                    />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-2">Working Days Timeline Start Conditions</label>
              <div className="space-y-2">
                {(section.timelineConditions || []).map((cond, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-sky-400 shrink-0" />
                    <input
                      type="text"
                      value={cond}
                      onChange={(e) => {
                        const list = [...(section.timelineConditions || [])];
                        list[idx] = e.target.value;
                        onUpdate({ timelineConditions: list });
                      }}
                      className="flex-1 bg-[#050d1a] border border-[#1b345f] rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ─── EXECUTIVE SUMMARY SPECIFIC ─── */}
        {section.type === "executive_summary" && (
          <div className="p-4 rounded-2xl bg-[#08152b] border border-[#142d54] space-y-4">
            <div className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              Executive Description &amp; Objectives
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Overview Description</label>
              <textarea
                rows={3}
                value={section.description || ""}
                onFocus={() => setActiveTargetField("description")}
                onChange={(e) => onUpdate({ description: e.target.value })}
                placeholder="High-level introductory text about the solution..."
                className="w-full bg-[#050d1a] border border-[#1b345f] rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-sky-400"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-slate-300">Key Strategic Objectives</label>
                <button
                  type="button"
                  onClick={() => {
                    const objs = [...(section.objectives || []), "New strategic objective"];
                    onUpdate({ objectives: objs });
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-400 hover:text-white transition cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>Add Objective</span>
                </button>
              </div>

              <div className="space-y-2">
                {(section.objectives || []).map((obj, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-sky-400 shrink-0" />
                    <input
                      type="text"
                      value={obj}
                      onChange={(e) => {
                        const next = [...(section.objectives || [])];
                        next[idx] = e.target.value;
                        onUpdate({ objectives: next });
                      }}
                      className="flex-1 bg-[#050d1a] border border-[#1b345f] rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-sky-400"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const next = (section.objectives || []).filter((_, i) => i !== idx);
                        onUpdate({ objectives: next });
                      }}
                      className="p-1 rounded text-slate-500 hover:text-rose-400 transition"
                      title="Remove objective"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ─── PACKAGE SPECIFICATION & INCLUSIONS (DYNAMIC DB) ─── */}
        {section.type === "package_specification" && (
          <div className="p-4 rounded-2xl bg-[#08152b] border border-[#142d54] space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-[#142d54] pb-2">
              <span className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-sky-400" />
                <span>Package Inclusions &amp; Feature Points</span>
              </span>
              <span className="text-[10px] text-sky-400 font-mono font-bold bg-sky-950/80 px-2 py-0.5 rounded border border-sky-800/40">
                Dynamic Database Fields
              </span>
            </div>

            <div className="p-3 rounded-xl bg-sky-950/30 border border-sky-500/20 text-xs text-slate-300 leading-relaxed">
              <span className="font-bold text-sky-300 block mb-1">⚡ Futuristic Dynamic Values</span>
              This slide automatically extracts the client&apos;s selected contracted package name, official price (AED), billing schedule, and all included feature bullet points directly from the database or proposal items.
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Package Badge Header</label>
                <input
                  type="text"
                  value={section.packageBadgeText || ""}
                  onChange={(e) => onUpdate({ packageBadgeText: e.target.value })}
                  placeholder="e.g. PRIMARY CONTRACTED PACKAGE"
                  className="w-full bg-[#050d1a] border border-[#1b345f] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-sky-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Architecture Sub-Highlight</label>
                <input
                  type="text"
                  value={section.packageHighlight || ""}
                  onChange={(e) => onUpdate({ packageHighlight: e.target.value })}
                  placeholder="e.g. Enterprise Grade Solution Architecture"
                  className="w-full bg-[#050d1a] border border-[#1b345f] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-sky-400"
                />
              </div>
            </div>

            <div className="pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-200">
                <input
                  type="checkbox"
                  checked={section.showPackageFeatures !== false}
                  onChange={(e) => onUpdate({ showPackageFeatures: e.target.checked })}
                  className="rounded border-slate-700 text-sky-500 focus:ring-0 w-4 h-4"
                />
                <span>Display Interactive Inclusions Grid &amp; Checkmark Points</span>
              </label>
            </div>
          </div>
        )}

        {/* ─── SCOPE MATRIX TABLE SPECIFIC ─── */}
        {section.type === "scope_matrix" && (
          <div className="p-4 rounded-2xl bg-[#08152b] border border-[#142d54] space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                Scope Deliverable Table Rows
              </span>
              <button
                type="button"
                onClick={() => {
                  const rows = [
                    ...(section.scopeRows || []),
                    { id: `row-${Date.now()}`, deliverable: "New Deliverable Scope", status: "✓ Included", notes: "Included in package" },
                  ];
                  onUpdate({ scopeRows: rows });
                }}
                className="inline-flex items-center gap-1 text-xs font-bold text-sky-400 hover:text-white transition cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Table Row</span>
              </button>
            </div>

            <div className="space-y-2">
              {(section.scopeRows || []).map((row, idx) => (
                <div
                  key={row.id || idx}
                  className="p-2.5 rounded-xl bg-[#050d1a] border border-[#183057] grid grid-cols-12 gap-2 items-center"
                >
                  <div className="col-span-6">
                    <input
                      type="text"
                      value={row.deliverable}
                      onChange={(e) => {
                        const rows = [...(section.scopeRows || [])];
                        rows[idx] = { ...rows[idx], deliverable: e.target.value };
                        onUpdate({ scopeRows: rows });
                      }}
                      placeholder="Deliverable Name"
                      className="w-full bg-transparent border-0 text-xs font-semibold text-white focus:outline-none"
                    />
                  </div>

                  <div className="col-span-5">
                    <input
                      type="text"
                      value={row.status}
                      onChange={(e) => {
                        const rows = [...(section.scopeRows || [])];
                        rows[idx] = { ...rows[idx], status: e.target.value };
                        onUpdate({ scopeRows: rows });
                      }}
                      placeholder="e.g. ✓ Included"
                      className="w-full bg-[#071326] border border-[#1e3b6d] rounded-lg px-2 py-1 text-xs font-bold text-sky-300 text-center focus:outline-none"
                    />
                  </div>

                  <div className="col-span-1 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        const rows = (section.scopeRows || []).filter((_, i) => i !== idx);
                        onUpdate({ scopeRows: rows });
                      }}
                      className="p-1 rounded text-slate-500 hover:text-rose-400 transition"
                      title="Delete row"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─── DELIVERABLES GRID SPECIFIC ─── */}
        {section.type === "deliverables_grid" && (
          <div className="p-4 rounded-2xl bg-[#08152b] border border-[#142d54] space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                Modules &amp; Feature Cards
              </span>
              <button
                type="button"
                onClick={() => {
                  const items = [
                    ...(section.deliverableItems || []),
                    { id: `item-${Date.now()}`, title: "New Module Title", description: "Module description details." },
                  ];
                  onUpdate({ deliverableItems: items });
                }}
                className="inline-flex items-center gap-1 text-xs font-bold text-sky-400 hover:text-white transition cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Feature</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(section.deliverableItems || []).map((item, idx) => (
                <div key={item.id || idx} className="p-3 rounded-xl bg-[#050d1a] border border-[#183057] space-y-2 relative group">
                  <div className="flex items-center justify-between">
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => {
                        const items = [...(section.deliverableItems || [])];
                        items[idx] = { ...items[idx], title: e.target.value };
                        onUpdate({ deliverableItems: items });
                      }}
                      placeholder="Module title"
                      className="w-full bg-transparent text-xs font-bold text-white focus:outline-none mr-2"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const items = (section.deliverableItems || []).filter((_, i) => i !== idx);
                        onUpdate({ deliverableItems: items });
                      }}
                      className="p-1 rounded text-slate-500 hover:text-rose-400 transition"
                      title="Remove feature"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={item.description || ""}
                    onChange={(e) => {
                      const items = [...(section.deliverableItems || [])];
                      items[idx] = { ...items[idx], description: e.target.value };
                      onUpdate({ deliverableItems: items });
                    }}
                    placeholder="Short description"
                    className="w-full bg-[#08152b] border border-[#1c3969] rounded-lg px-2 py-1 text-[11px] text-slate-300 focus:outline-none"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─── METHODOLOGY ROADMAP SPECIFIC ─── */}
        {section.type === "methodology" && (
          <div className="p-4 rounded-2xl bg-[#08152b] border border-[#142d54] space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                Phased Roadmap Stages
              </span>
              <button
                type="button"
                onClick={() => {
                  const currentLength = (section.stages || []).length;
                  const stages = [
                    ...(section.stages || []),
                    {
                      id: `stage-${Date.now()}`,
                      stageNumber: `0${currentLength + 1}.`,
                      title: "New Stage Title",
                      description: "Stage execution and verification description.",
                    },
                  ];
                  onUpdate({ stages });
                }}
                className="inline-flex items-center gap-1 text-xs font-bold text-sky-400 hover:text-white transition cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Stage</span>
              </button>
            </div>

            <div className="space-y-2">
              {(section.stages || []).map((st, idx) => (
                <div key={st.id || idx} className="p-3 rounded-xl bg-[#050d1a] border border-[#183057] grid grid-cols-12 gap-2 items-center">
                  <div className="col-span-2">
                    <input
                      type="text"
                      value={st.stageNumber}
                      onChange={(e) => {
                        const stages = [...(section.stages || [])];
                        stages[idx] = { ...stages[idx], stageNumber: e.target.value };
                        onUpdate({ stages });
                      }}
                      className="w-full bg-[#071329] border border-[#1b345f] rounded-lg px-2 py-1 text-xs font-mono font-bold text-sky-400 text-center"
                    />
                  </div>
                  <div className="col-span-4">
                    <input
                      type="text"
                      value={st.title}
                      onChange={(e) => {
                        const stages = [...(section.stages || [])];
                        stages[idx] = { ...stages[idx], title: e.target.value };
                        onUpdate({ stages });
                      }}
                      placeholder="Stage Title"
                      className="w-full bg-transparent text-xs font-bold text-white focus:outline-none"
                    />
                  </div>
                  <div className="col-span-5">
                    <input
                      type="text"
                      value={st.description}
                      onChange={(e) => {
                        const stages = [...(section.stages || [])];
                        stages[idx] = { ...stages[idx], description: e.target.value };
                        onUpdate({ stages });
                      }}
                      placeholder="Stage description..."
                      className="w-full bg-transparent text-[11px] text-slate-300 focus:outline-none"
                    />
                  </div>
                  <div className="col-span-1 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        const stages = (section.stages || []).filter((_, i) => i !== idx);
                        onUpdate({ stages });
                      }}
                      className="p-1 rounded text-slate-500 hover:text-rose-400 transition"
                      title="Remove stage"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─── TECH STACK SPECIFIC ─── */}
        {section.type === "tech_stack" && (
          <div className="p-4 rounded-2xl bg-[#08152b] border border-[#142d54] space-y-3.5">
            <div className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              Technologies &amp; Infrastructure
            </div>

            {/* Technologies list */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-slate-300">Core Technologies</label>
                <button
                  type="button"
                  onClick={() => {
                    const techs = [...(section.technologies || []), "• New Technology"];
                    onUpdate({ technologies: techs });
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-400 hover:text-white transition cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>Add Tech</span>
                </button>
              </div>
              <div className="space-y-2">
                {(section.technologies || []).map((tech, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={tech}
                      onChange={(e) => {
                        const next = [...(section.technologies || [])];
                        next[idx] = e.target.value;
                        onUpdate({ technologies: next });
                      }}
                      className="flex-1 bg-[#050d1a] border border-[#1b345f] rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-sky-400"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const next = (section.technologies || []).filter((_, i) => i !== idx);
                        onUpdate({ technologies: next });
                      }}
                      className="p-1 rounded text-slate-500 hover:text-rose-400 transition"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Infrastructure list */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-slate-300">Cloud &amp; Infrastructure</label>
                <button
                  type="button"
                  onClick={() => {
                    const items = [...(section.infrastructureItems || []), "New Infrastructure Item"];
                    onUpdate({ infrastructureItems: items });
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-400 hover:text-white transition cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>Add Item</span>
                </button>
              </div>
              <div className="space-y-2">
                {(section.infrastructureItems || []).map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={item}
                      onChange={(e) => {
                        const next = [...(section.infrastructureItems || [])];
                        next[idx] = e.target.value;
                        onUpdate({ infrastructureItems: next });
                      }}
                      className="flex-1 bg-[#050d1a] border border-[#1b345f] rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-sky-400"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const next = (section.infrastructureItems || []).filter((_, i) => i !== idx);
                        onUpdate({ infrastructureItems: next });
                      }}
                      className="p-1 rounded text-slate-500 hover:text-rose-400 transition"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ─── SUPPORT SLA SPECIFIC ─── */}
        {section.type === "support_sla" && (
          <div className="p-4 rounded-2xl bg-[#08152b] border border-[#142d54] space-y-4">
            <div className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              Support &amp; Warranty Terms
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Support Description</label>
              <textarea
                rows={2}
                value={section.supportDesc || ""}
                onChange={(e) => onUpdate({ supportDesc: e.target.value })}
                placeholder="Describe the post-launch support terms..."
                className="w-full bg-[#050d1a] border border-[#1b345f] rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-sky-400"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-slate-300">Support Inclusions</label>
                <button
                  type="button"
                  onClick={() => {
                    const items = [...(section.supportInclusions || []), "New support inclusion"];
                    onUpdate({ supportInclusions: items });
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-400 hover:text-white transition cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>Add</span>
                </button>
              </div>
              <div className="space-y-2">
                {(section.supportInclusions || []).map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                    <input
                      type="text"
                      value={item}
                      onChange={(e) => {
                        const next = [...(section.supportInclusions || [])];
                        next[idx] = e.target.value;
                        onUpdate({ supportInclusions: next });
                      }}
                      className="flex-1 bg-[#050d1a] border border-[#1b345f] rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-sky-400"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const next = (section.supportInclusions || []).filter((_, i) => i !== idx);
                        onUpdate({ supportInclusions: next });
                      }}
                      className="p-1 rounded text-slate-500 hover:text-rose-400 transition"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-slate-300">Support Exclusions</label>
                <button
                  type="button"
                  onClick={() => {
                    const items = [...(section.supportExclusions || []), "New exclusion item"];
                    onUpdate({ supportExclusions: items });
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-400 hover:text-white transition cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>Add</span>
                </button>
              </div>
              <div className="space-y-2">
                {(section.supportExclusions || []).map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-rose-400 shrink-0" />
                    <input
                      type="text"
                      value={item}
                      onChange={(e) => {
                        const next = [...(section.supportExclusions || [])];
                        next[idx] = e.target.value;
                        onUpdate({ supportExclusions: next });
                      }}
                      className="flex-1 bg-[#050d1a] border border-[#1b345f] rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-sky-400"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const next = (section.supportExclusions || []).filter((_, i) => i !== idx);
                        onUpdate({ supportExclusions: next });
                      }}
                      className="p-1 rounded text-slate-500 hover:text-rose-400 transition"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ─── SECURITY & LEGAL TERMS SPECIFIC ─── */}
        {section.type === "security_terms" && (
          <div className="p-4 rounded-2xl bg-[#08152b] border border-[#142d54] space-y-4">
            <div className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              IP, Security &amp; Legal Points
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-slate-300">Security &amp; Legal Points</label>
                <button
                  type="button"
                  onClick={() => {
                    const pts = [...(section.securityPoints || []), "• New legal or security point."];
                    onUpdate({ securityPoints: pts });
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-400 hover:text-white transition cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>Add Point</span>
                </button>
              </div>
              <div className="space-y-2">
                {(section.securityPoints || []).map((pt, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={pt}
                      onChange={(e) => {
                        const next = [...(section.securityPoints || [])];
                        next[idx] = e.target.value;
                        onUpdate({ securityPoints: next });
                      }}
                      className="flex-1 bg-[#050d1a] border border-[#1b345f] rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-sky-400"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const next = (section.securityPoints || []).filter((_, i) => i !== idx);
                        onUpdate({ securityPoints: next });
                      }}
                      className="p-1 rounded text-slate-500 hover:text-rose-400 transition"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-slate-300">Third-Party Service Notices</label>
                <button
                  type="button"
                  onClick={() => {
                    const items = [...(section.thirdPartyServices || []), "• New third-party service notice."];
                    onUpdate({ thirdPartyServices: items });
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-400 hover:text-white transition cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>Add Notice</span>
                </button>
              </div>
              <div className="space-y-2">
                {(section.thirdPartyServices || []).map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={item}
                      onChange={(e) => {
                        const next = [...(section.thirdPartyServices || [])];
                        next[idx] = e.target.value;
                        onUpdate({ thirdPartyServices: next });
                      }}
                      className="flex-1 bg-[#050d1a] border border-[#1b345f] rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-sky-400"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const next = (section.thirdPartyServices || []).filter((_, i) => i !== idx);
                        onUpdate({ thirdPartyServices: next });
                      }}
                      className="p-1 rounded text-slate-500 hover:text-rose-400 transition"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ─── CUSTOM ADD-ONS BREAKDOWN (DYNAMIC DB) ─── */}
        {section.type === "addons_breakdown" && (
          <div className="p-4 rounded-2xl bg-[#08152b] border border-[#142d54] space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-[#142d54] pb-2">
              <span className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                <span>Custom Add-ons &amp; Extensions</span>
              </span>
              <span className="text-[10px] text-cyan-300 font-mono font-bold bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-800/40">
                Dynamic Database Fields
              </span>
            </div>

            <div className="p-3 rounded-xl bg-cyan-950/30 border border-cyan-500/20 text-xs text-slate-300 leading-relaxed">
              <span className="font-bold text-cyan-300 block mb-1">⚡ Itemized Add-on Modules</span>
              When client or sales staff selects optional add-ons (e.g. SEO boosters, WhatsApp bot, bilingual pack), this slide automatically populates the table with add-on names, prices, quantities, and calculates the total.
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Display Layout Style</label>
                <select
                  value={section.addonsTableStyle || "cards"}
                  onChange={(e) => onUpdate({ addonsTableStyle: e.target.value as any })}
                  className="w-full bg-[#050d1a] border border-[#1b345f] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                >
                  <option value="cards">Glassmorphism Cards Grid</option>
                  <option value="table">Formal Financial Matrix Table</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Zero Add-ons Fallback Note</label>
                <input
                  type="text"
                  value={section.emptyAddonsMessage || ""}
                  onChange={(e) => onUpdate({ emptyAddonsMessage: e.target.value })}
                  placeholder="e.g. No additional add-ons selected."
                  className="w-full bg-[#050d1a] border border-[#1b345f] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-sky-400"
                />
              </div>
            </div>
          </div>
        )}

        {/* ─── COMMERCIALS & PRICING SPECIFIC ─── */}
        {section.type === "pricing_commercials" && (
          <div className="p-4 rounded-2xl bg-[#08152b] border border-[#142d54] space-y-4">
            <div className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center justify-between">
              <span>Pricing Calculation &amp; Milestones</span>
              <span className="text-[10px] text-sky-400 font-mono">Dynamic Package + Add-ons</span>
            </div>

            {/* Mode Switcher */}
            <div className="flex items-center gap-3">
              <label className="text-xs font-semibold text-slate-300">Cost Calculation Mode:</label>
              <div className="bg-[#050d1a] p-1 rounded-xl border border-[#183057] inline-flex items-center text-xs font-bold">
                <button
                  type="button"
                  onClick={() => onUpdate({ pricingMode: "auto" })}
                  className={`px-3 py-1 rounded-lg transition ${
                    section.pricingMode !== "custom"
                      ? "bg-sky-500 text-white shadow-sm"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Dynamic Auto-Calculate (Package + Add-ons)
                </button>
                <button
                  type="button"
                  onClick={() => onUpdate({ pricingMode: "custom" })}
                  className={`px-3 py-1 rounded-lg transition ${
                    section.pricingMode === "custom"
                      ? "bg-sky-500 text-white shadow-sm"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Custom Fixed Override
                </button>
              </div>
            </div>

            {section.pricingMode === "custom" && (
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Custom Investment Override (AED)
                </label>
                <input
                  type="number"
                  value={section.customPriceAmount || 0}
                  onChange={(e) => onUpdate({ customPriceAmount: Number(e.target.value) || 0 })}
                  className="w-full bg-[#050d1a] border border-[#1b345f] rounded-xl px-3.5 py-2 text-xs font-mono font-bold text-sky-400 focus:outline-none"
                />
              </div>
            )}

            {/* Inclusions & Features inside Commercials */}
            <div className="p-3 rounded-xl bg-[#050d1a] border border-[#162f59] space-y-2">
              <div className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">
                Display Options in Commercials Slide
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={section.showAddonsBreakdown !== false}
                    onChange={(e) => onUpdate({ showAddonsBreakdown: e.target.checked })}
                    className="rounded border-slate-700 text-sky-500 focus:ring-0 w-3.5 h-3.5"
                  />
                  <span>Show Dynamic Add-ons List</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={section.showMilestones !== false}
                    onChange={(e) => onUpdate({ showMilestones: e.target.checked })}
                    className="rounded border-slate-700 text-sky-500 focus:ring-0 w-3.5 h-3.5"
                  />
                  <span>Show 50 / 30 / 20 Milestones</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Commercial Notes / Terms</label>
              <textarea
                rows={2}
                value={section.commercialNotes || ""}
                onFocus={() => setActiveTargetField("commercialNotes")}
                onChange={(e) => onUpdate({ commercialNotes: e.target.value })}
                placeholder="Payment terms apply according to milestone deliveries..."
                className="w-full bg-[#050d1a] border border-[#1b345f] rounded-xl p-3 text-xs text-slate-200 focus:outline-none"
              />
            </div>
          </div>
        )}

        {/* ─── CUSTOM CONTENT SPECIFIC ─── */}
        {section.type === "custom_content" && (
          <div className="p-4 rounded-2xl bg-[#08152b] border border-[#142d54] space-y-4">
            <div className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              Freeform Custom Content
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Content Body</label>
              <textarea
                rows={4}
                value={section.customBody || ""}
                onFocus={() => setActiveTargetField("customBody")}
                onChange={(e) => onUpdate({ customBody: e.target.value })}
                placeholder="Custom paragraph text. Supports dynamic {{tokens}}..."
                className="w-full bg-[#050d1a] border border-[#1b345f] rounded-xl p-3 text-xs text-slate-200 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Layout Preset</label>
                <select
                  value={section.layout || "two_column"}
                  onChange={(e) => onUpdate({ layout: e.target.value as any })}
                  className="w-full bg-[#050d1a] border border-[#1b345f] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                >
                  <option value="two_column">Two Column Layout</option>
                  <option value="single">Full Width Single Column</option>
                  <option value="image_text">Text with Graphic / Image</option>
                  <option value="card_grid">Highlighted Cards</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Callout Text Box</label>
                <input
                  type="text"
                  value={section.calloutText || ""}
                  onFocus={() => setActiveTargetField("calloutText")}
                  onChange={(e) => onUpdate({ calloutText: e.target.value })}
                  placeholder="e.g. 100% Quality Assurance Guarantee"
                  className="w-full bg-[#050d1a] border border-[#1b345f] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
                <ImageIcon className="w-3.5 h-3.5 text-sky-400" />
                <span>Optional Graphic / Banner URL</span>
              </label>
              <input
                type="url"
                value={section.imageUrl || ""}
                onChange={(e) => onUpdate({ imageUrl: e.target.value })}
                placeholder="https://images.unsplash.com/... or /assets/..."
                className="w-full bg-[#050d1a] border border-[#1b345f] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>
          </div>
        )}

        {/* ─── SIGNATURES SPECIFIC ─── */}
        {section.type === "signatures" && (
          <div className="p-4 rounded-2xl bg-[#08152b] border border-[#142d54] space-y-3.5">
            <div className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              Authorisation Terms &amp; Rep
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Authorised Representative Title / Name
              </label>
              <input
                type="text"
                value={section.authorisedRepresentative || ""}
                onChange={(e) => onUpdate({ authorisedRepresentative: e.target.value })}
                placeholder="e.g. Next Media / BeFirst Media Productions"
                className="w-full bg-[#050d1a] border border-[#1b345f] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Signature Agreement Clause
              </label>
              <textarea
                rows={3}
                value={section.signatureTerms || ""}
                onChange={(e) => onUpdate({ signatureTerms: e.target.value })}
                placeholder="By signing below, the parties confirm acceptance..."
                className="w-full bg-[#050d1a] border border-[#1b345f] rounded-xl p-3 text-xs text-slate-200 focus:outline-none"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
