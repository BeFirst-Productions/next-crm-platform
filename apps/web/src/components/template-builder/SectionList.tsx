"use client";

import * as React from "react";
import {
  GripVertical,
  ChevronUp,
  ChevronDown,
  Eye,
  EyeOff,
  Copy,
  Trash2,
  Plus,
  Layers,
  FileText,
  Table,
  CheckSquare,
  Milestone,
  Cpu,
  DollarSign,
  ShieldCheck,
  Lock,
  PenTool,
  Sparkles,
  Package,
  Puzzle,
} from "lucide-react";
import { TemplateSection, TemplateSectionType } from "./types";

interface SectionListProps {
  sections: TemplateSection[];
  selectedSectionId: string | null;
  onSelectSection: (id: string) => void;
  onReorder: (fromIndex: number, toIndex: number) => void;
  onToggleEnabled: (id: string) => void;
  onDuplicate: (id: string) => void;
  onRemove: (id: string) => void;
  onOpenAddModal: () => void;
}

const SECTION_ICONS: Record<TemplateSectionType, React.ElementType> = {
  cover: Layers,
  executive_summary: FileText,
  package_specification: Package,
  scope_matrix: Table,
  deliverables_grid: CheckSquare,
  methodology: Milestone,
  tech_stack: Cpu,
  addons_breakdown: Puzzle,
  pricing_commercials: DollarSign,
  support_sla: ShieldCheck,
  security_terms: Lock,
  signatures: PenTool,
  custom_content: Sparkles,
  web_cover: Layers,
  web_about_services: FileText,
  web_project_overview: CheckSquare,
  web_package_scope: Table,
  web_development_delivery: Milestone,
};

export function SectionList({
  sections,
  selectedSectionId,
  onSelectSection,
  onReorder,
  onToggleEnabled,
  onDuplicate,
  onRemove,
  onOpenAddModal,
}: SectionListProps) {
  const [draggedIndex, setDraggedIndex] = React.useState<number | null>(null);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    if (draggedIndex !== null && draggedIndex !== targetIndex) {
      onReorder(draggedIndex, targetIndex);
    }
    setDraggedIndex(null);
  };

  return (
    <div className="flex flex-col h-full bg-[#06101f] border-r border-[#142848] select-none">
      {/* Top Header */}
      <div className="p-4 border-b border-[#142848] flex items-center justify-between shrink-0 bg-[#071329]">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
            Slide Sections ({sections.length})
          </h3>
          <p className="text-[11px] text-slate-400">Drag or reorder presentation pages</p>
        </div>
        <button
          onClick={onOpenAddModal}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#00a3ff] to-[#0080e0] hover:from-[#0092e0] hover:to-[#0070c0] text-white text-xs font-bold shadow-md shadow-sky-500/20 transition cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Block</span>
        </button>
      </div>

      {/* Reorderable Section Items */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2 scrollbar-thin scrollbar-thumb-slate-800">
        {sections.map((sec, index) => {
          const Icon = SECTION_ICONS[sec.type] || Layers;
          const isSelected = sec.id === selectedSectionId;

          return (
            <div
              key={sec.id}
              draggable
              onDragStart={(e) => handleDragStart(e, index)}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, index)}
              onClick={() => onSelectSection(sec.id)}
              className={`p-2.5 rounded-xl border transition-all cursor-pointer group flex items-center justify-between gap-2.5 ${
                isSelected
                  ? "bg-[#0b244d] border-sky-400/60 shadow-lg shadow-sky-500/10 text-white"
                  : sec.enabled
                  ? "bg-[#091830] hover:bg-[#0c1f3d] border-[#142c54] text-slate-200"
                  : "bg-[#06101f]/60 border-slate-800/60 text-slate-500 opacity-60"
              } ${draggedIndex === index ? "opacity-40 border-dashed border-sky-400" : ""}`}
            >
              {/* Drag Handle & Icon */}
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <span
                  className="cursor-grab active:cursor-grabbing text-slate-500 hover:text-slate-300 p-0.5 shrink-0"
                  title="Drag to reorder"
                >
                  <GripVertical className="w-3.5 h-3.5" />
                </span>

                <span className="w-6 h-6 rounded-lg bg-sky-950/80 border border-sky-800/40 text-sky-400 flex items-center justify-center shrink-0 text-xs">
                  <Icon className="w-3.5 h-3.5" />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-mono font-bold text-slate-400">
                      #{index + 1}
                    </span>
                    <span className="text-xs font-bold truncate">
                      {sec.title || "Untitled Section"}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono uppercase block">
                    {sec.type.replace("_", " ")}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div
                className="flex items-center gap-1 shrink-0 opacity-70 group-hover:opacity-100 transition"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Move Up */}
                <button
                  type="button"
                  onClick={() => index > 0 && onReorder(index, index - 1)}
                  disabled={index === 0}
                  className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white disabled:opacity-20 cursor-pointer"
                  title="Move Up"
                >
                  <ChevronUp className="w-3.5 h-3.5" />
                </button>

                {/* Move Down */}
                <button
                  type="button"
                  onClick={() => index < sections.length - 1 && onReorder(index, index + 1)}
                  disabled={index === sections.length - 1}
                  className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white disabled:opacity-20 cursor-pointer"
                  title="Move Down"
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>

                {/* Visibility Toggle */}
                <button
                  type="button"
                  onClick={() => onToggleEnabled(sec.id)}
                  className={`p-1 rounded hover:bg-slate-800 transition cursor-pointer ${
                    sec.enabled ? "text-sky-400" : "text-slate-600"
                  }`}
                  title={sec.enabled ? "Hide from deck" : "Show in deck"}
                >
                  {sec.enabled ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                </button>

                {/* Duplicate */}
                <button
                  type="button"
                  onClick={() => onDuplicate(sec.id)}
                  className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition cursor-pointer"
                  title="Duplicate block"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>

                {/* Delete */}
                <button
                  type="button"
                  onClick={() => onRemove(sec.id)}
                  disabled={sections.length <= 1}
                  className="p-1 rounded hover:bg-rose-950/60 text-slate-400 hover:text-rose-400 disabled:opacity-20 transition cursor-pointer"
                  title="Remove block"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
