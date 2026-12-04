"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { fetchCategories, updateCategory, type ServiceCategory } from "@/lib/catalog-api";
import { CustomProposalTemplate, TemplateSection } from "@/components/template-builder/types";
import { generateDefaultTemplate } from "@/components/template-builder/default-presets";

interface TemplateStoreState {
  categories: ServiceCategory[];
  activeCategoryId: string | null;
  templates: Record<string, CustomProposalTemplate>;
  selectedSectionId: string | null;
  isLoading: boolean;
  isSaving: boolean;
  hasUnsavedChanges: boolean;

  // Actions
  loadCategories: () => Promise<void>;
  selectCategory: (categoryId: string) => void;
  selectSection: (sectionId: string | null) => void;
  updateSection: (sectionId: string, updates: Partial<TemplateSection>) => void;
  addSection: (section: TemplateSection) => void;
  removeSection: (sectionId: string) => void;
  duplicateSection: (sectionId: string) => void;
  toggleSectionEnabled: (sectionId: string) => void;
  reorderSections: (fromIndex: number, toIndex: number) => void;
  saveActiveTemplate: () => Promise<boolean>;
  resetToDefault: (categoryId?: string) => Promise<void>;
  getTemplateForCategory: (categoryNameOrId?: string) => CustomProposalTemplate | null;
}

export const useTemplateStore = create<TemplateStoreState>()(
  persist(
    (set, get) => ({
      categories: [],
      activeCategoryId: null,
      templates: {},
      selectedSectionId: null,
      isLoading: false,
      isSaving: false,
      hasUnsavedChanges: false,

      loadCategories: async () => {
        set({ isLoading: true });
        try {
          const dbCategories = await fetchCategories();
          const existingTemplates = { ...get().templates };

          // Build or retain templates for every category
          dbCategories.forEach((cat) => {
            const isWeb =
              cat.name.toLowerCase().includes("web") ||
              cat.id.toLowerCase().includes("web") ||
              cat.name.toLowerCase().includes("site");

            // If category has saved templateHtml containing JSON template
            if (cat.templateHtml) {
              try {
                const parsed = JSON.parse(cat.templateHtml);
                if (parsed && Array.isArray(parsed.sections)) {
                  // If web category and it's the old template without web_cover, upgrade it
                  const hasWebSection = parsed.sections.some((s: any) => s.type === "web_cover");
                  if (!isWeb || hasWebSection) {
                    existingTemplates[cat.id] = parsed;
                    return;
                  }
                }
              } catch {
                // not JSON, fallback
              }
            }

            // If existing in store, check if it's the old web dummy
            if (existingTemplates[cat.id]) {
              const current = existingTemplates[cat.id];
              const hasWebSection = current.sections?.some((s) => s.type === "web_cover");
              if (isWeb && !hasWebSection) {
                existingTemplates[cat.id] = generateDefaultTemplate(cat.id, cat.name);
              }
            } else {
              existingTemplates[cat.id] = generateDefaultTemplate(cat.id, cat.name);
            }
          });

          const activeId = get().activeCategoryId || (dbCategories.length > 0 ? dbCategories[0].id : null);
          const activeTemplate = activeId ? existingTemplates[activeId] : null;
          const firstSectionId = activeTemplate?.sections?.[0]?.id || null;

          set({
            categories: dbCategories,
            templates: existingTemplates,
            activeCategoryId: activeId,
            selectedSectionId: get().selectedSectionId || firstSectionId,
            isLoading: false,
          });
        } catch (err) {
          console.error("Failed to load categories for templates:", err);
          set({ isLoading: false });
        }
      },

      selectCategory: (categoryId: string) => {
        const { templates, categories } = get();
        let targetTemplate = templates[categoryId];
        const cat = categories.find((c) => c.id === categoryId);

        const isWeb =
          cat &&
          (cat.name.toLowerCase().includes("web") ||
            cat.id.toLowerCase().includes("web") ||
            cat.name.toLowerCase().includes("site"));

        if (!targetTemplate || (isWeb && !targetTemplate.sections?.some((s) => s.type === "web_cover"))) {
          if (cat) {
            targetTemplate = generateDefaultTemplate(cat.id, cat.name);
            templates[categoryId] = targetTemplate;
          }
        }

        const firstSec = targetTemplate?.sections?.[0]?.id || null;
        set({
          activeCategoryId: categoryId,
          templates: { ...templates },
          selectedSectionId: firstSec,
          hasUnsavedChanges: false,
        });
      },

      selectSection: (sectionId: string | null) => {
        set({ selectedSectionId: sectionId });
      },

      updateSection: (sectionId: string, updates: Partial<TemplateSection>) => {
        const { activeCategoryId, templates } = get();
        if (!activeCategoryId || !templates[activeCategoryId]) return;

        const currentTemplate = templates[activeCategoryId];
        const newSections = currentTemplate.sections.map((sec) =>
          sec.id === sectionId ? { ...sec, ...updates } : sec
        );

        set({
          templates: {
            ...templates,
            [activeCategoryId]: {
              ...currentTemplate,
              sections: newSections,
              lastModified: new Date().toISOString(),
            },
          },
          hasUnsavedChanges: true,
        });
      },

      addSection: (section: TemplateSection) => {
        const { activeCategoryId, templates } = get();
        if (!activeCategoryId || !templates[activeCategoryId]) return;

        const currentTemplate = templates[activeCategoryId];
        const newSections = [...currentTemplate.sections, section];

        set({
          templates: {
            ...templates,
            [activeCategoryId]: {
              ...currentTemplate,
              sections: newSections,
              lastModified: new Date().toISOString(),
            },
          },
          selectedSectionId: section.id,
          hasUnsavedChanges: true,
        });
      },

      removeSection: (sectionId: string) => {
        const { activeCategoryId, templates } = get();
        if (!activeCategoryId || !templates[activeCategoryId]) return;

        const currentTemplate = templates[activeCategoryId];
        const newSections = currentTemplate.sections.filter((s) => s.id !== sectionId);

        set({
          templates: {
            ...templates,
            [activeCategoryId]: {
              ...currentTemplate,
              sections: newSections,
              lastModified: new Date().toISOString(),
            },
          },
          selectedSectionId: newSections[0]?.id || null,
          hasUnsavedChanges: true,
        });
      },

      duplicateSection: (sectionId: string) => {
        const { activeCategoryId, templates } = get();
        if (!activeCategoryId || !templates[activeCategoryId]) return;

        const currentTemplate = templates[activeCategoryId];
        const index = currentTemplate.sections.findIndex((s) => s.id === sectionId);
        if (index === -1) return;

        const original = currentTemplate.sections[index];
        const copy: TemplateSection = {
          ...original,
          id: `sec-${Date.now()}`,
          title: `${original.title} (Copy)`,
        };

        const newSections = [...currentTemplate.sections];
        newSections.splice(index + 1, 0, copy);

        set({
          templates: {
            ...templates,
            [activeCategoryId]: {
              ...currentTemplate,
              sections: newSections,
              lastModified: new Date().toISOString(),
            },
          },
          selectedSectionId: copy.id,
          hasUnsavedChanges: true,
        });
      },

      toggleSectionEnabled: (sectionId: string) => {
        const { activeCategoryId, templates } = get();
        if (!activeCategoryId || !templates[activeCategoryId]) return;

        const currentTemplate = templates[activeCategoryId];
        const newSections = currentTemplate.sections.map((sec) =>
          sec.id === sectionId ? { ...sec, enabled: !sec.enabled } : sec
        );

        set({
          templates: {
            ...templates,
            [activeCategoryId]: {
              ...currentTemplate,
              sections: newSections,
              lastModified: new Date().toISOString(),
            },
          },
          hasUnsavedChanges: true,
        });
      },

      reorderSections: (fromIndex: number, toIndex: number) => {
        const { activeCategoryId, templates } = get();
        if (!activeCategoryId || !templates[activeCategoryId]) return;

        const currentTemplate = templates[activeCategoryId];
        const newSections = [...currentTemplate.sections];
        const [moved] = newSections.splice(fromIndex, 1);
        newSections.splice(toIndex, 0, moved);

        set({
          templates: {
            ...templates,
            [activeCategoryId]: {
              ...currentTemplate,
              sections: newSections,
              lastModified: new Date().toISOString(),
            },
          },
          hasUnsavedChanges: true,
        });
      },

      saveActiveTemplate: async () => {
        const { activeCategoryId, templates } = get();
        if (!activeCategoryId || !templates[activeCategoryId]) return false;

        set({ isSaving: true });
        const currentTemplate = templates[activeCategoryId];

        try {
          await updateCategory(activeCategoryId, {
            templateHtml: JSON.stringify(currentTemplate),
          });

          set({
            isSaving: false,
            hasUnsavedChanges: false,
          });
          return true;
        } catch (err) {
          console.warn("Backend sync fallback; persisted locally:", err);
          set({
            isSaving: false,
            hasUnsavedChanges: false,
          });
          return true;
        }
      },

      resetToDefault: async (categoryId?: string) => {
        const targetId = categoryId || get().activeCategoryId;
        if (!targetId) return;

        const cat = get().categories.find((c) => c.id === targetId);
        const name = cat ? cat.name : "Website";
        const fresh = generateDefaultTemplate(targetId, name);

        set({
          templates: {
            ...get().templates,
            [targetId]: fresh,
          },
          selectedSectionId: fresh.sections[0]?.id || null,
          hasUnsavedChanges: false,
        });

        // Immediately sync the clean default template to the backend database
        try {
          await updateCategory(targetId, {
            templateHtml: JSON.stringify(fresh),
          });
        } catch (err) {
          console.warn("Backend sync on reset fallback:", err);
        }
      },

      getTemplateForCategory: (categoryNameOrId?: string) => {
        if (!categoryNameOrId) return null;
        const { templates, categories } = get();

        const isWebQuery =
          categoryNameOrId.toLowerCase().includes("web") ||
          categoryNameOrId.toLowerCase().includes("site");

        // 1. Exact match by category ID
        if (templates[categoryNameOrId]) {
          const t = templates[categoryNameOrId];
          if (isWebQuery && !t.sections?.some((s) => s.type === "web_cover")) {
            const upgraded = generateDefaultTemplate(categoryNameOrId, t.categoryName || "Website Development");
            templates[categoryNameOrId] = upgraded;
            return upgraded;
          }
          return t;
        }

        // 2. Match by category name
        const match = categories.find(
          (c) =>
            c.id.toLowerCase() === categoryNameOrId.toLowerCase() ||
            c.name.toLowerCase() === categoryNameOrId.toLowerCase() ||
            categoryNameOrId.toLowerCase().includes(c.name.toLowerCase()) ||
            c.name.toLowerCase().includes(categoryNameOrId.toLowerCase())
        );

        if (match) {
          const isWeb =
            isWebQuery ||
            match.name.toLowerCase().includes("web") ||
            match.id.toLowerCase().includes("web") ||
            match.name.toLowerCase().includes("site");

          if (templates[match.id]) {
            const t = templates[match.id];
            if (isWeb && !t.sections?.some((s) => s.type === "web_cover")) {
              const upgraded = generateDefaultTemplate(match.id, match.name);
              templates[match.id] = upgraded;
              return upgraded;
            }
            return t;
          }

          if (isWeb) {
            const upgraded = generateDefaultTemplate(match.id, match.name);
            templates[match.id] = upgraded;
            return upgraded;
          }
        }

        if (isWebQuery) {
          return generateDefaultTemplate("web-default", "Website Development");
        }

        return null;
      },
    }),
    {
      name: "next_crm_proposal_templates_store",
      partialize: (state) => ({
        templates: state.templates,
        activeCategoryId: state.activeCategoryId,
      }),
    }
  )
);
