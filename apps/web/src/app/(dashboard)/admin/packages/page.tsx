"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  RotateCcw,
  Eye,
  Edit2,
  Trash2,
  Globe,
  ShoppingCart,
  TrendingUp,
  Share2,
  Video,
  CheckCircle2,
  Package as PackageIcon,
  Sparkles,
  X,
  AlertCircle,
  HelpCircle,
  Loader2,
  Smartphone,
} from "lucide-react";
import {
  fetchPackages,
  fetchAddons,
  createPackage,
  updatePackage,
  deletePackage,
  createAddon,
  updateAddon,
  deleteAddon,
  ServiceCategory,
  PackageItem,
  AddonItem,
  PackageFeature,
} from "@/lib/catalog-api";
import { cn } from "@/lib/utils";
import { useCategoryStore } from "@/stores";
import { useToast } from "@/hooks/useToast";
import { TableRowsSkeleton } from "@/components/ui/Skeleton";

// Category color badges matching modern design aesthetic
const CATEGORY_COLORS: Record<string, string> = {
  Website: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  "E-commerce & Mini Website": "bg-purple-500/15 text-purple-400 border-purple-500/30",
  "Digital Marketing": "bg-amber-500/15 text-amber-400 border-amber-500/30",
  "Social Media": "bg-pink-500/15 text-pink-400 border-pink-500/30",
  "Video Production": "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  SEO: "bg-indigo-500/15 text-indigo-400 border-indigo-500/30",
  "Mobile App Development": "bg-cyan-500/15 text-cyan-400 border-cyan-500/30",
};

const CATEGORY_ICONS: Record<string, typeof Globe> = {
  Website: Globe,
  "E-commerce & Mini Website": ShoppingCart,
  "Digital Marketing": TrendingUp,
  "Social Media": Share2,
  "Video Production": Video,
  SEO: Sparkles,
  "Mobile App Development": Smartphone,
};

function getCategoryIcon(name: string) {
  if (CATEGORY_ICONS[name]) return CATEGORY_ICONS[name];
  const lower = name.toLowerCase();
  if (lower.includes("mobile") || lower.includes("app") || lower.includes("ios") || lower.includes("android")) return Smartphone;
  if (lower.includes("web") || lower.includes("site")) return Globe;
  if (lower.includes("market")) return TrendingUp;
  if (lower.includes("social")) return Share2;
  if (lower.includes("video")) return Video;
  if (lower.includes("seo")) return Sparkles;
  if (lower.includes("commerce") || lower.includes("shop")) return ShoppingCart;
  return PackageIcon;
}

function getCategoryColor(name: string) {
  if (CATEGORY_COLORS[name]) return CATEGORY_COLORS[name];
  const lower = name.toLowerCase();
  if (lower.includes("mobile") || lower.includes("app") || lower.includes("ios") || lower.includes("android")) return "bg-cyan-500/15 text-cyan-400 border-cyan-500/30";
  if (lower.includes("web") || lower.includes("site")) return "bg-blue-500/15 text-blue-400 border-blue-500/30";
  if (lower.includes("market")) return "bg-amber-500/15 text-amber-400 border-amber-500/30";
  if (lower.includes("social")) return "bg-pink-500/15 text-pink-400 border-pink-500/30";
  if (lower.includes("video")) return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
  if (lower.includes("seo")) return "bg-indigo-500/15 text-indigo-400 border-indigo-500/30";
  return "bg-surface-800 text-surface-400 border-surface-700";
}

export default function PackageAddonManagerPage() {
  const {
    categories,
    fetchCategories: storeFetchCategories,
    createCategory: storeCreateCategory,
    updateCategory: storeUpdateCategory,
    deleteCategory: storeDeleteCategory,
  } = useCategoryStore();
  const toast = useToast();
  const [packages, setPackages] = useState<PackageItem[]>([]);
  const [addons, setAddons] = useState<AddonItem[]>([]);

  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"packages" | "addons" | "overview">("packages");
  const [selectedCategory, setSelectedCategory] = useState<string>("");

  // Filter Bar state
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "ACTIVE" | "INACTIVE">("ALL");
  const [categoryFilter, setCategoryFilter] = useState<string>("");

  // Modal States
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<ServiceCategory | null>(null);

  const [isPackageModalOpen, setIsPackageModalOpen] = useState(false);
  const [editingPackage, setEditingPackage] = useState<PackageItem | null>(null);

  const [isAddonModalOpen, setIsAddonModalOpen] = useState(false);
  const [editingAddon, setEditingAddon] = useState<AddonItem | null>(null);
  const [isSubmittingAddon, setIsSubmittingAddon] = useState(false);

  const [viewItem, setViewItem] = useState<{ type: "package" | "addon"; data: PackageItem | AddonItem } | null>(null);
  const [deleteConfirmation, setDeleteConfirmation] = useState<{
    type: "category" | "package" | "addon";
    id: string;
    name: string;
  } | null>(null);

  // Form Fields State
  const [categoryForm, setCategoryForm] = useState({
    name: "",
    description: "",
    hasAddons: false,
    status: true,
  });

  const [packageForm, setPackageForm] = useState({
    categoryId: "",
    name: "",
    description: "",
    price: "",
    billingType: "ONE_TIME",
    duration: "1 Month",
    status: true,
    isPopular: false,
    features: [] as PackageFeature[],
  });

  const [addonForm, setAddonForm] = useState({
    categoryId: "",
    name: "",
    description: "",
    price: "",
    taxPercentage: "5.0",
    pricingType: "ONE_TIME",
    status: true,
  });

  const [formError, setFormError] = useState<string | null>(null);
  const [addonErrors, setAddonErrors] = useState<{
    categoryId?: string;
    name?: string;
    price?: string;
    taxPercentage?: string;
  }>({});
  const [categoryErrors, setCategoryErrors] = useState<{
    name?: string;
  }>({});
  const [packageErrors, setPackageErrors] = useState<{
    categoryId?: string;
    name?: string;
    price?: string;
  }>({});

  // Load initial data
  const loadData = async () => {
    try {
      setLoading(true);
      const [, pkgList, addonList] = await Promise.all([
        storeFetchCategories(true),
        fetchPackages(),
        fetchAddons(),
      ]);
      setPackages(pkgList);
      setAddons(addonList);
    } catch (err: unknown) {
      // Error handles in UI toast or inline
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Automatically select the first category by default
  useEffect(() => {
    if (categories.length > 0) {
      const exists = categories.some((c) => c.id === selectedCategory);
      if (!exists) {
        setSelectedCategory(categories[0].id);
        setCategoryFilter(categories[0].id);
      }
    }
  }, [categories, selectedCategory]);

  // Lock window scroll on desktop so left category list and right packages table scroll completely independently without affecting each other
  useEffect(() => {
    const handleResize = () => {
      if (typeof window !== "undefined") {
        if (window.innerWidth >= 1024) {
          document.documentElement.style.overflow = "hidden";
          document.body.style.overflow = "hidden";
        } else {
          document.documentElement.style.overflow = "";
          document.body.style.overflow = "";
        }
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Filtered packages
  const filteredPackages = useMemo(() => {
    const activeCat = categoryFilter || selectedCategory;
    return packages.filter((pkg) => {
      const matchCat =
        !activeCat || activeCat === "ALL"
          ? true
          : pkg.categoryId === activeCat;

      const matchSearch =
        !searchQuery ||
        pkg.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (pkg.description && pkg.description.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchStatus =
        statusFilter === "ALL"
          ? true
          : statusFilter === "ACTIVE"
            ? pkg.status
            : !pkg.status;

      return matchCat && matchSearch && matchStatus;
    });
  }, [packages, selectedCategory, categoryFilter, searchQuery, statusFilter]);

  // Filtered addons
  const filteredAddons = useMemo(() => {
    const activeCat = categoryFilter || selectedCategory;
    return addons.filter((addon) => {
      const matchCat =
        !activeCat || activeCat === "ALL"
          ? true
          : addon.categoryId === activeCat;

      const matchSearch =
        !searchQuery ||
        addon.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (addon.description && addon.description.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchStatus =
        statusFilter === "ALL"
          ? true
          : statusFilter === "ACTIVE"
            ? addon.status
            : !addon.status;

      return matchCat && matchSearch && matchStatus;
    });
  }, [addons, selectedCategory, categoryFilter, searchQuery, statusFilter]);

  // Categories that have Add-ons enabled
  const addonEnabledCategories = useMemo(() => {
    return categories.filter((c) => c.hasAddons);
  }, [categories]);

  // Determine currently active category and whether it supports add-ons
  const activeCategoryId = categoryFilter !== "ALL" ? categoryFilter : selectedCategory;
  const currentCategory = useMemo(() => {
    if (activeCategoryId === "ALL") return null;
    return categories.find((c) => c.id === activeCategoryId) || null;
  }, [categories, activeCategoryId]);

  const hasAddonsForSelectedCategory = useMemo(() => {
    if (!currentCategory) {
      return addonEnabledCategories.length > 0;
    }
    return Boolean(currentCategory.hasAddons);
  }, [currentCategory, addonEnabledCategories]);

  // If the selected category doesn't have add-ons and user is on addons tab, automatically switch to packages
  useEffect(() => {
    if (!hasAddonsForSelectedCategory && activeTab === "addons") {
      setActiveTab("packages");
    }
  }, [hasAddonsForSelectedCategory, activeTab]);

  // Handlers for Category Modal
  const openAddCategoryModal = () => {
    setEditingCategory(null);
    setCategoryForm({ name: "", description: "", hasAddons: false, status: true });
    setFormError(null);
    setCategoryErrors({});
    setIsCategoryModalOpen(true);
  };

  const openEditCategoryModal = (cat: ServiceCategory) => {
    setEditingCategory(cat);
    setCategoryForm({
      name: cat.name,
      description: cat.description || "",
      hasAddons: cat.hasAddons,
      status: cat.status,
    });
    setFormError(null);
    setCategoryErrors({});
    setIsCategoryModalOpen(true);
  };

  const handleSaveCategory = async () => {
    const errors: { name?: string } = {};
    if (!categoryForm.name.trim()) {
      errors.name = "Category name is required";
    } else if (categoryForm.name.trim().length < 2) {
      errors.name = "Category name must be at least 2 characters";
    }

    if (Object.keys(errors).length > 0) {
      setCategoryErrors(errors);
      setFormError("Please fix the validation error(s) below");
      return;
    }

    setCategoryErrors({});
    setFormError(null);

    try {
      if (editingCategory) {
        await storeUpdateCategory(editingCategory.id, categoryForm);
      } else {
        await storeCreateCategory(categoryForm);
      }
      setIsCategoryModalOpen(false);
      loadData();
    } catch (err: unknown) {
      setFormError((err as Error).message || "Failed to save category");
    }
  };

  const handleToggleCategoryStatus = async (cat: ServiceCategory) => {
    try {
      const newStatus = !cat.status;
      await storeUpdateCategory(cat.id, { status: newStatus });
      toast.success(
        `Category ${newStatus ? "Enabled" : "Disabled"}`,
        `"${cat.name}" is now ${newStatus ? "active" : "disabled"}.`
      );
      await loadData();
    } catch (err: unknown) {
      console.error("Failed to toggle category status:", err);
      toast.error("Status Update Failed", "Could not update category status.");
    }
  };

  // Handlers for Package Modal
  const openAddPackageModal = () => {
    setEditingPackage(null);
    const defaultCatId =
      selectedCategory !== "ALL" ? selectedCategory : categories[0]?.id || "";
    setPackageForm({
      categoryId: defaultCatId,
      name: "",
      description: "",
      price: "",
      billingType: "ONE_TIME",
      duration: "1 Month",
      status: true,
      isPopular: false,
      features: [
        { featureName: "Responsive Design", included: true },
        { featureName: "SEO Basics", included: true },
      ],
    });
    setFormError(null);
    setPackageErrors({});
    setIsPackageModalOpen(true);
  };
  void openAddPackageModal;

  const openEditPackageModal = (pkg: PackageItem) => {
    setEditingPackage(pkg);
    setPackageForm({
      categoryId: pkg.categoryId,
      name: pkg.name,
      description: pkg.description || "",
      price: String(pkg.price),
      billingType: pkg.billingType || "ONE_TIME",
      duration: pkg.duration || "1 Month",
      status: pkg.status,
      isPopular: pkg.isPopular,
      features: pkg.features ? [...pkg.features] : [],
    });
    setFormError(null);
    setPackageErrors({});
    setIsPackageModalOpen(true);
  };
  void openEditPackageModal;

  const handleSavePackage = async () => {
    const errors: { categoryId?: string; name?: string; price?: string } = {};
    if (!packageForm.categoryId) {
      errors.categoryId = "Please select a category";
    }
    if (!packageForm.name.trim()) {
      errors.name = "Package name is required";
    } else if (packageForm.name.trim().length < 2) {
      errors.name = "Package name must be at least 2 characters";
    }
    if (!packageForm.price.trim()) {
      errors.price = "Price is required";
    } else {
      const parsedPrice = parseFloat(packageForm.price);
      if (isNaN(parsedPrice)) {
        errors.price = "Price must be a valid number";
      } else if (parsedPrice < 0) {
        errors.price = "Price cannot be negative";
      }
    }

    if (Object.keys(errors).length > 0) {
      setPackageErrors(errors);
      setFormError("Please fix the validation error(s) below");
      return;
    }

    setPackageErrors({});
    setFormError(null);

    try {
      const payload = {
        ...packageForm,
        price: parseFloat(packageForm.price),
      };
      if (editingPackage) {
        await updatePackage(editingPackage.id, payload);
      } else {
        await createPackage(payload);
      }
      setIsPackageModalOpen(false);
      loadData();
    } catch (err: unknown) {
      setFormError((err as Error).message || "Failed to save package");
    }
  };

  // Handlers for Addon Modal
  const openAddAddonModal = () => {
    setEditingAddon(null);
    // Auto-select category: if the currently selected category in sidebar/filter has add-ons enabled, use it!
    const activeEnabledCat =
      activeCategoryId !== "ALL" && categories.find((c) => c.id === activeCategoryId && c.hasAddons)
        ? activeCategoryId
        : addonEnabledCategories[0]?.id || "";

    setAddonForm({
      categoryId: activeEnabledCat,
      name: "",
      description: "",
      price: "",
      taxPercentage: "5.0",
      pricingType: "ONE_TIME",
      status: true,
    });
    setFormError(null);
    setAddonErrors({});
    setIsAddonModalOpen(true);
  };

  const openEditAddonModal = (addon: AddonItem) => {
    setEditingAddon(addon);
    setAddonForm({
      categoryId: addon.categoryId || "",
      name: addon.name,
      description: addon.description || "",
      price: String(addon.price),
      taxPercentage: String(addon.taxPercentage ?? "5.0"),
      pricingType: addon.pricingType || "ONE_TIME",
      status: addon.status,
    });
    setFormError(null);
    setAddonErrors({});
    setIsAddonModalOpen(true);
  };

  const handleSaveAddon = async () => {
    const errors: {
      categoryId?: string;
      name?: string;
      price?: string;
      taxPercentage?: string;
    } = {};

    if (!addonForm.categoryId) {
      errors.categoryId = "Please select a category";
    }

    if (!addonForm.name.trim()) {
      errors.name = "Add-on name is required";
    } else if (addonForm.name.trim().length < 2) {
      errors.name = "Add-on name must be at least 2 characters";
    }

    if (!addonForm.price.trim()) {
      errors.price = "Price is required";
    } else {
      const parsedPrice = parseFloat(addonForm.price);
      if (isNaN(parsedPrice)) {
        errors.price = "Price must be a valid number";
      } else if (parsedPrice < 0) {
        errors.price = "Price cannot be negative";
      }
    }

    if (!addonForm.taxPercentage.trim()) {
      errors.taxPercentage = "Tax / VAT percentage is required";
    } else {
      const parsedTax = parseFloat(addonForm.taxPercentage);
      if (isNaN(parsedTax)) {
        errors.taxPercentage = "Tax percentage must be a valid number";
      } else if (parsedTax < 0 || parsedTax > 100) {
        errors.taxPercentage = "Tax percentage must be between 0 and 100%";
      }
    }

    if (Object.keys(errors).length > 0) {
      setAddonErrors(errors);
      setFormError("Please fix the validation error(s) below");
      return;
    }

    const parsedPrice = parseFloat(addonForm.price);
    const parsedTax = parseFloat(addonForm.taxPercentage);

    setAddonErrors({});
    setIsSubmittingAddon(true);
    setFormError(null);

    try {
      const payload = {
        categoryId: addonForm.categoryId,
        name: addonForm.name.trim(),
        description: addonForm.description?.trim() || undefined,
        price: parsedPrice,
        taxPercentage: isNaN(parsedTax) ? 5.0 : parsedTax,
        pricingType: (addonForm.pricingType || "ONE_TIME") as "ONE_TIME" | "MONTHLY" | "YEARLY" | "CUSTOM",
        status: addonForm.status,
      };

      if (editingAddon) {
        await updateAddon(editingAddon.id, payload);
        toast.success("Add-on updated", `"${payload.name}" was successfully updated.`);
      } else {
        const created = await createAddon(payload);
        toast.success("Add-on saved to database", `"${created.name}" was saved in the database.`);
      }

      setIsAddonModalOpen(false);

      // Auto-switch to addons tab so user immediately sees their new/updated add-on
      setActiveTab("addons");

      // Set category to the saved addon's category so it shows in the table
      if (selectedCategory !== "ALL" && selectedCategory !== payload.categoryId) {
        setSelectedCategory(payload.categoryId);
        setCategoryFilter(payload.categoryId);
      }

      await loadData();
    } catch (err: unknown) {
      const errorMsg = (err as Error).message || "Failed to save add-on to database";
      setFormError(errorMsg);
      toast.error("Database Save Failed", errorMsg);
    } finally {
      setIsSubmittingAddon(false);
    }
  };

  // Delete Handler
  const handleConfirmDelete = async () => {
    if (!deleteConfirmation) return;
    try {
      if (deleteConfirmation.type === "category") {
        await storeDeleteCategory(deleteConfirmation.id);
      } else if (deleteConfirmation.type === "package") {
        await deletePackage(deleteConfirmation.id);
      } else if (deleteConfirmation.type === "addon") {
        await deleteAddon(deleteConfirmation.id);
      }
      setDeleteConfirmation(null);
      loadData();
    } catch (err: unknown) {
      // error notice
    }
  };

  // Feature list helper for Package Modal
  const addFeatureRow = () => {
    setPackageForm((prev) => ({
      ...prev,
      features: [...prev.features, { featureName: "", included: true }],
    }));
  };

  const removeFeatureRow = (index: number) => {
    setPackageForm((prev) => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index),
    }));
  };

  const updateFeatureRow = (index: number, field: string, value: unknown) => {
    setPackageForm((prev) => {
      const updated = [...prev.features];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, features: updated };
    });
  };

  return (
    <div className="flex flex-col lg:h-[calc(100vh-108px)] lg:max-h-[calc(100vh-108px)] lg:overflow-hidden gap-3 min-h-0">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-surface-800/80 pb-3 shrink-0">
        <div>
          <h1 className="text-xl font-bold text-surface-100 tracking-tight flex items-center gap-2">
            <PackageIcon className="w-5 h-5 text-brand-400" />
            Package & Add-ons Manager
          </h1>
          <p className="text-xs text-surface-400 mt-1">
            Dashboard &gt; Package & Add-ons Manager
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href={`/admin/packages/manage?type=${selectedCategory === "ALL"
                ? "website"
                : categories
                  .find((c) => c.id === selectedCategory)
                  ?.name.toLowerCase()
                  .includes("market")
                  ? "digital-marketing"
                  : categories
                    .find((c) => c.id === selectedCategory)
                    ?.name.toLowerCase()
                    .includes("seo")
                    ? "seo"
                    : "website"
              }`}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-medium text-xs shadow-glow transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Package</span>
          </Link>
          {hasAddonsForSelectedCategory && (
            <button
              onClick={openAddAddonModal}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs shadow-glow transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Add-on</span>
            </button>
          )}
        </div>
      </div>

      {/* Two-Column Independent Workspace */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row gap-4 items-stretch lg:overflow-hidden">
        {/* Left Column: Categories List (compact sidebar layout with individual scroll) */}
        <div className="w-full lg:w-[240px] xl:w-[260px] shrink-0 flex flex-col min-h-0 h-auto lg:h-full">
          <div className="p-3 rounded-2xl bg-surface-950/80 border border-surface-800/80 backdrop-blur-xl shadow-xl flex flex-col h-full min-h-0 overflow-hidden">
            <div className="flex items-center justify-between pb-2.5 border-b border-surface-800/60 mb-2 shrink-0">
              <div className="flex items-center gap-2">
                <h2 className="text-xs font-bold uppercase tracking-wider text-surface-300">
                  Categories
                </h2>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-surface-800 text-surface-400 font-semibold border border-surface-700/60">
                  {categories.length}
                </span>
              </div>
              <button
                onClick={openAddCategoryModal}
                className="p-1 rounded-lg text-surface-400 hover:text-brand-300 hover:bg-surface-800 transition-colors"
                title="Add New Category"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Individual Scrollable Category List with overscroll-contain */}
            <div className="space-y-1.5 overflow-y-auto overscroll-contain pr-1.5 flex-1 min-h-0">
              {/* Dynamic Categories */}
              {categories.map((cat) => {
                const IconComp = getCategoryIcon(cat.name);
                const catPkgCount = packages.filter((p) => p.categoryId === cat.id).length;
                const isSelected = selectedCategory === cat.id;
                const colorClass = getCategoryColor(cat.name);

                return (
                  <div
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setCategoryFilter(cat.id);
                    }}
                    className={cn(
                      "group/item relative rounded-xl border p-2.5 transition-all duration-150 cursor-pointer select-none",
                      isSelected
                        ? "bg-brand-600/15 border-brand-500/50 shadow-glow text-brand-200"
                        : "bg-surface-900/30 border-surface-800/60 hover:bg-surface-900/70 hover:border-surface-700/70 text-surface-300",
                      !cat.status && "opacity-75",
                    )}
                  >
                    {/* Top Row: Icon + Category Name + Count Badge & Edit */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2 min-w-0 flex-1">
                        <div
                          className={cn(
                            "w-7 h-7 rounded-lg flex items-center justify-center border shrink-0 mt-0.5",
                            colorClass
                          )}
                        >
                          <IconComp className="w-3.5 h-3.5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="text-xs font-semibold text-surface-100 group-hover:text-white leading-tight block break-words">
                            {cat.name}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openEditCategoryModal(cat);
                          }}
                          className="opacity-0 group-hover/item:opacity-100 p-1 rounded-md text-surface-400 hover:text-white hover:bg-surface-800 transition-all"
                          title="Edit Category"
                        >
                          <Edit2 className="w-3 h-3" />
                        </button>
                        <span
                          className="text-[11px] font-mono px-1.5 py-0.5 rounded-md bg-surface-800/90 text-surface-300 border border-surface-700/60 font-bold"
                          title={`${catPkgCount} packages`}
                        >
                          {String(catPkgCount).padStart(2, "0")}
                        </span>
                      </div>
                    </div>

                    {/* Bottom Row: Status Toggle with Label + Add-ons Badge */}
                    <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-surface-800/50">
                      {/* Category Status Toggle Switch */}
                      <div
                        className="flex items-center gap-1.5"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={() => handleToggleCategoryStatus(cat)}
                          className={cn(
                            "relative inline-flex h-[16px] w-7 shrink-0 cursor-pointer rounded-full border border-transparent transition-colors duration-200 ease-in-out focus:outline-none",
                            cat.status
                              ? "bg-emerald-500 shadow-sm shadow-emerald-500/40"
                              : "bg-surface-700/80 hover:bg-surface-600"
                          )}
                          title={cat.status ? "Status: Active (Click to disable)" : "Status: Disabled (Click to enable)"}
                        >
                          <span
                            className={cn(
                              "pointer-events-none inline-block h-3 w-3 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out my-auto ml-[1px]",
                              cat.status ? "translate-x-3" : "translate-x-0"
                            )}
                          />
                        </button>
                        <span
                          className={cn(
                            "text-[10px] font-medium transition-colors",
                            cat.status ? "text-emerald-400" : "text-surface-500"
                          )}
                        >
                          {cat.status ? "Active" : "Inactive"}
                        </span>
                      </div>

                      {/* + Add-ons Badge */}
                      {cat.hasAddons && (
                        <span
                          className="text-[9px] font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-1.5 py-0.5 rounded-md flex items-center gap-1 shadow-sm"
                          title="Add-ons enabled for this category"
                        >
                          <Sparkles className="w-2.5 h-2.5 text-emerald-400" />
                          <span>+ Add-ons</span>
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Main Content Table Area */}
        <div className="flex-1 min-w-0 w-full flex flex-col min-h-0 h-auto lg:h-full gap-3">
          {/* Main Navigation Tabs */}
          <div className="flex items-center gap-2 border-b border-surface-800/80 pb-2 shrink-0">
            <button
              onClick={() => setActiveTab("packages")}
              className={cn(
                "px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2",
                activeTab === "packages"
                  ? "bg-brand-600/20 text-brand-300 border border-brand-500/40 shadow-glow"
                  : "text-surface-400 hover:text-surface-200 hover:bg-surface-900/50",
              )}
            >
              <PackageIcon className="w-4 h-4" />
              <span>Packages ({filteredPackages.length})</span>
            </button>
            {hasAddonsForSelectedCategory && (
              <button
                onClick={() => setActiveTab("addons")}
                className={cn(
                  "px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2",
                  activeTab === "addons"
                    ? "bg-brand-600/20 text-brand-300 border border-brand-500/40 shadow-glow"
                    : "text-surface-400 hover:text-surface-200 hover:bg-surface-900/50",
                )}
              >
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>Add-ons ({filteredAddons.length})</span>
              </button>
            )}
          </div>

          {/* Filter Bar */}
          <div className="p-3 sm:p-3.5 rounded-2xl bg-surface-950/80 border border-surface-800/80 backdrop-blur-xl flex flex-wrap items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2.5 flex-1 min-w-[240px]">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-surface-500 pointer-events-none" />
                <input
                  type="text"
                  placeholder={
                    activeTab === "packages" ? "Search packages by name..." : "Search add-ons by name..."
                  }
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3.5 py-2 bg-surface-900/80 border border-surface-800 rounded-xl text-xs sm:text-sm text-surface-100 placeholder-surface-500 focus:outline-none focus:border-brand-500"
                />
              </div>

              {/* Category Dropdown Filter */}
              <select
                value={categoryFilter || selectedCategory}
                onChange={(e) => {
                  setCategoryFilter(e.target.value);
                  setSelectedCategory(e.target.value);
                }}
                className="bg-surface-900/80 border border-surface-800 text-surface-200 text-xs sm:text-sm rounded-xl px-2.5 py-2 focus:outline-none focus:border-brand-500"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} {!c.status ? "[Disabled]" : ""}
                  </option>
                ))}
              </select>

              {/* Status Filter */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as "ALL" | "ACTIVE" | "INACTIVE")}
                className="bg-surface-900/80 border border-surface-800 text-surface-200 text-xs sm:text-sm rounded-xl px-2.5 py-2 focus:outline-none focus:border-brand-500"
              >
                <option value="ALL">All Status</option>
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setSearchQuery("");
                  setStatusFilter("ALL");
                  const defaultCatId = categories[0]?.id || "";
                  setCategoryFilter(defaultCatId);
                  setSelectedCategory(defaultCatId);
                }}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-surface-900/80 hover:bg-surface-800 border border-surface-800 text-surface-400 hover:text-surface-100 text-xs sm:text-sm font-medium transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* TAB 1: PACKAGES TABLE */}
          {activeTab === "packages" && (
            <div className="flex-1 min-h-0 rounded-2xl bg-surface-950/80 border border-surface-800/80 backdrop-blur-xl shadow-2xl flex flex-col overflow-hidden">
              <div className="overflow-x-auto overflow-y-auto overscroll-contain flex-1 min-h-0">
                <table className="w-full text-left text-sm border-separate border-spacing-0 min-w-[760px]">
                  <thead className="sticky top-0 z-10 bg-surface-900/95 backdrop-blur-md shadow-sm border-b border-surface-800/80">
                    <tr className="text-surface-400 font-semibold uppercase tracking-wider text-[11px]">
                      <th className="py-3 px-3.5 min-w-[170px] border-b border-surface-800/80 bg-surface-900">Package</th>
                      <th className="py-3 px-3 whitespace-nowrap border-b border-surface-800/80 bg-surface-900">Category</th>
                      <th className="py-3 px-3 whitespace-nowrap border-b border-surface-800/80 bg-surface-900">Price (AED)</th>
                      <th className="py-3 px-3 whitespace-nowrap border-b border-surface-800/80 bg-surface-900">Duration</th>
                      <th className="py-3 px-3 whitespace-nowrap border-b border-surface-800/80 bg-surface-900">Features</th>
                      <th className="py-3 px-3 whitespace-nowrap border-b border-surface-800/80 bg-surface-900">Status</th>
                      <th className="py-3 px-3 text-right whitespace-nowrap min-w-[110px] w-[110px] sticky right-0 z-30 bg-surface-900 border-b border-surface-800/80 border-l border-surface-800 shadow-[-4px_0_12px_-2px_rgba(0,0,0,0.5)]">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-800/40 text-surface-200">
                    {loading ? (
                      <TableRowsSkeleton columns={7} rows={6} stickyLastColumn />
                    ) : filteredPackages.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-8 text-center text-surface-400 text-xs sm:text-sm border-b border-surface-800/40">
                          No packages found. Click "Add New Package" to create one.
                        </td>
                      </tr>
                    ) : (
                      filteredPackages.map((pkg) => {
                        const catName = pkg.category?.name || "Unassigned";
                        return (
                          <tr key={pkg.id} className="hover:bg-surface-900/40 transition-colors group">
                            <td className="py-3 px-3.5 border-b border-surface-800/40">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600/30 to-indigo-600/30 border border-brand-500/30 flex items-center justify-center text-brand-300 font-bold shrink-0">
                                  <PackageIcon className="w-4 h-4" />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <span className="font-bold text-surface-100 block text-xs sm:text-sm truncate" title={pkg.name}>
                                    {pkg.name}
                                  </span>
                                  <span className="text-[11px] text-surface-400 block truncate" title={pkg.description || ""}>
                                    {pkg.description || "No description"}
                                  </span>
                                </div>
                              </div>
                            </td>
                            <td className="py-3 px-3 whitespace-nowrap border-b border-surface-800/40">
                              <span
                                className={cn(
                                  "inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold border",
                                  CATEGORY_COLORS[catName] || "bg-surface-800 text-surface-300 border-surface-700",
                                )}
                              >
                                {catName}
                              </span>
                            </td>
                            <td className="py-3 px-3 font-mono font-bold text-surface-100 text-xs sm:text-sm whitespace-nowrap border-b border-surface-800/40">
                              {Number(pkg.price).toLocaleString()}
                            </td>
                            <td className="py-3 px-3 text-surface-300 font-medium text-xs sm:text-sm whitespace-nowrap border-b border-surface-800/40">
                              {pkg.duration || "N/A"}
                            </td>
                            <td className="py-3 px-3 whitespace-nowrap border-b border-surface-800/40">
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-surface-900 border border-surface-800 text-surface-300 font-mono text-[11px]">
                                <Sparkles className="w-3 h-3 text-amber-400 shrink-0" />
                                {pkg.features?.length || 0} Features
                              </span>
                            </td>
                            <td className="py-3 px-3 whitespace-nowrap border-b border-surface-800/40">
                              {pkg.status ? (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950/60 text-emerald-400 border border-emerald-500/30 text-[11px] font-semibold">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                  Active
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-950/60 text-rose-400 border border-rose-500/30 text-[11px] font-semibold">
                                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                                  Inactive
                                </span>
                              )}
                            </td>
                            <td className="py-3 px-3 text-right whitespace-nowrap min-w-[110px] w-[110px] sticky right-0 z-20 bg-surface-950 group-hover:bg-surface-900 border-b border-surface-800/40 border-l border-surface-800 shadow-[-4px_0_12px_-2px_rgba(0,0,0,0.5)] transition-colors">
                              <div className="flex items-center justify-end gap-1">
                                <button
                                  onClick={() => setViewItem({ type: "package", data: pkg })}
                                  className="p-1.5 rounded-lg bg-surface-900 border border-surface-800 text-surface-400 hover:text-surface-100 hover:border-surface-700 transition-colors"
                                  title="View Details"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                </button>
                                <Link
                                  href={`/admin/packages/manage?id=${pkg.id}&type=${pkg.category?.name?.toLowerCase().includes("market")
                                    ? "digital-marketing"
                                    : pkg.category?.name?.toLowerCase().includes("seo")
                                      ? "seo"
                                      : "website"
                                  }`}
                                  className="p-1.5 rounded-lg bg-surface-900 border border-surface-800 text-blue-400 hover:text-blue-300 hover:border-blue-500/40 transition-colors"
                                  title="Edit Package Manager"
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </Link>
                                <button
                                  onClick={() =>
                                    setDeleteConfirmation({
                                      type: "package",
                                      id: pkg.id,
                                      name: pkg.name,
                                    })
                                  }
                                  className="p-1.5 rounded-lg bg-surface-900 border border-surface-800 text-rose-400 hover:text-rose-300 hover:border-rose-500/40 transition-colors"
                                  title="Delete Package"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: ADD-ONS TABLE */}
          {activeTab === "addons" && (
            <div className="flex-1 min-h-0 rounded-2xl bg-surface-950/80 border border-surface-800/80 backdrop-blur-xl shadow-2xl flex flex-col overflow-hidden p-3.5 space-y-2.5">
              <div className="flex items-center justify-between border-b border-surface-800/80 pb-2.5 shrink-0">
                <h3 className="text-xs sm:text-sm font-bold text-surface-100 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  Add-ons Catalog
                </h3>
                <span className="text-xs text-surface-400">
                  Showing {filteredAddons.length} category-specific add-ons
                </span>
              </div>

              <div className="overflow-x-auto overflow-y-auto overscroll-contain flex-1 min-h-0">
                <table className="w-full text-left text-sm border-separate border-spacing-0 min-w-[760px]">
                  <thead className="sticky top-0 z-10 bg-surface-900/95 backdrop-blur-md shadow-sm border-b border-surface-800/80">
                    <tr className="text-surface-400 font-semibold uppercase tracking-wider text-[11px]">
                      <th className="py-3 px-3.5 min-w-[150px] border-b border-surface-800/80 bg-surface-900">Add-on Name</th>
                      <th className="py-3 px-3 whitespace-nowrap border-b border-surface-800/80 bg-surface-900">Category</th>
                      <th className="py-3 px-3 min-w-[150px] border-b border-surface-800/80 bg-surface-900">Description</th>
                      <th className="py-3 px-3 whitespace-nowrap border-b border-surface-800/80 bg-surface-900">Price (AED)</th>
                      <th className="py-3 px-3 whitespace-nowrap border-b border-surface-800/80 bg-surface-900">Tax / VAT</th>
                      <th className="py-3 px-3 whitespace-nowrap border-b border-surface-800/80 bg-surface-900">Status</th>
                      <th className="py-3 px-3 text-right whitespace-nowrap min-w-[110px] w-[110px] sticky right-0 z-30 bg-surface-900 border-b border-surface-800/80 border-l border-surface-800 shadow-[-4px_0_12px_-2px_rgba(0,0,0,0.5)]">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-800/40 text-surface-200">
                    {loading ? (
                      <TableRowsSkeleton columns={7} rows={6} stickyLastColumn />
                    ) : filteredAddons.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-8 text-center text-surface-400 text-xs sm:text-sm border-b border-surface-800/40">
                          No add-ons found for selected category. Click "Add New Add-on" to create one.
                        </td>
                      </tr>
                    ) : (
                      filteredAddons.map((addon) => {
                        const catName = addon.category?.name || "General";
                        return (
                          <tr key={addon.id} className="hover:bg-surface-900/40 transition-colors group">
                            <td className="py-3 px-3.5 font-bold text-surface-100 text-xs sm:text-sm border-b border-surface-800/40">
                              <div className="flex items-center gap-2">
                                <Sparkles className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                                <span className="truncate">{addon.name}</span>
                              </div>
                            </td>
                            <td className="py-3 px-3 whitespace-nowrap border-b border-surface-800/40">
                              <span
                                className={cn(
                                  "inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold border",
                                  CATEGORY_COLORS[catName] || "bg-surface-800 text-surface-300 border-surface-700",
                                )}
                              >
                                {catName}
                              </span>
                            </td>
                            <td className="py-3 px-3 text-surface-400 text-xs max-w-xs truncate border-b border-surface-800/40">
                              {addon.description || "N/A"}
                            </td>
                            <td className="py-3 px-3 font-mono font-bold text-surface-100 text-xs sm:text-sm whitespace-nowrap border-b border-surface-800/40">
                              {Number(addon.price).toLocaleString()}
                            </td>
                            <td className="py-3 px-3 font-mono text-surface-300 text-xs sm:text-sm whitespace-nowrap border-b border-surface-800/40">
                              {addon.taxPercentage}%
                            </td>
                            <td className="py-3 px-3 whitespace-nowrap border-b border-surface-800/40">
                              {addon.status ? (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950/60 text-emerald-400 border border-emerald-500/30 text-[11px] font-semibold">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                  Active
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-950/60 text-rose-400 border border-rose-500/30 text-[11px] font-semibold">
                                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                                  Inactive
                                </span>
                              )}
                            </td>
                            <td className="py-3 px-3 text-right whitespace-nowrap min-w-[110px] w-[110px] sticky right-0 z-20 bg-surface-950 group-hover:bg-surface-900 border-b border-surface-800/40 border-l border-surface-800 shadow-[-4px_0_12px_-2px_rgba(0,0,0,0.5)] transition-colors">
                              <div className="flex items-center justify-end gap-1">
                                <button
                                  onClick={() => setViewItem({ type: "addon", data: addon })}
                                  className="p-1.5 rounded-lg bg-surface-900 border border-surface-800 text-surface-400 hover:text-surface-100 hover:border-surface-700 transition-colors"
                                  title="View Details"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => openEditAddonModal(addon)}
                                  className="p-1.5 rounded-lg bg-surface-900 border border-surface-800 text-blue-400 hover:text-blue-300 hover:border-blue-500/40 transition-colors"
                                  title="Edit Add-on"
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() =>
                                    setDeleteConfirmation({
                                      type: "addon",
                                      id: addon.id,
                                      name: addon.name,
                                    })
                                  }
                                  className="p-1.5 rounded-lg bg-surface-900 border border-surface-800 text-rose-400 hover:text-rose-300 hover:border-rose-500/40 transition-colors"
                                  title="Delete Add-on"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* MODAL 1: CREATE / EDIT CATEGORY */}
      {isCategoryModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fade-in"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsCategoryModalOpen(false);
          }}
        >
          <div
            className="relative w-full max-w-md mx-auto my-auto rounded-2xl bg-surface-900/90 backdrop-blur-2xl border border-surface-700/60 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8),0_0_35px_rgba(99,102,241,0.15)] overflow-hidden flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Glowing Sheen */}
            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-brand-500/50 to-transparent pointer-events-none" />

            {/* Header */}
            <div className="px-6 py-4 border-b border-surface-800/80 flex items-center justify-between shrink-0 bg-surface-950/40">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-brand-500/15 border border-brand-500/30 flex items-center justify-center text-brand-300">
                  <PackageIcon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-surface-100">
                    {editingCategory ? "Edit Category" : "Add New Category"}
                  </h3>
                  <p className="text-[11px] text-surface-400">
                    Configure service category and options
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsCategoryModalOpen(false)}
                className="p-1.5 rounded-lg text-surface-400 hover:text-surface-100 hover:bg-surface-800/80 transition-colors"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="px-6 py-5 overflow-y-auto flex-1 space-y-4">
              {formError && (
                <div className="p-3 rounded-xl bg-rose-950/50 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2.5 shadow-sm">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                  <span>{formError}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-surface-200 mb-1.5">
                  Category Name <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Website, SEO, Mobile App"
                  value={categoryForm.name}
                  onChange={(e) => {
                    setCategoryForm({ ...categoryForm, name: e.target.value });
                    if (categoryErrors.name) setCategoryErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  className={cn(
                    "w-full px-3.5 py-2.5 bg-surface-950/70 border rounded-xl text-xs text-surface-100 placeholder-surface-500 focus:outline-none transition-all shadow-inner",
                    categoryErrors.name
                      ? "border-rose-500/80 focus:border-rose-500 bg-rose-950/20"
                      : "border-surface-800 hover:border-surface-700 focus:border-brand-500 focus:ring-1 focus:ring-brand-500/30"
                  )}
                />
                {categoryErrors.name && (
                  <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{categoryErrors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-surface-200 mb-1.5">
                  Description
                </label>
                <textarea
                  rows={3}
                  placeholder="Brief summary of packages in this category"
                  value={categoryForm.description}
                  onChange={(e) => setCategoryForm({ ...categoryForm, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-surface-950/70 border border-surface-800 hover:border-surface-700 focus:border-brand-500 focus:ring-1 focus:ring-brand-500/30 rounded-xl text-xs text-surface-100 placeholder-surface-500 focus:outline-none transition-all shadow-inner"
                />
              </div>

              {/* CRITICAL FEATURE: Enable Add-ons Toggle */}
              <div
                onClick={() => setCategoryForm({ ...categoryForm, hasAddons: !categoryForm.hasAddons })}
                className="p-3.5 rounded-xl bg-surface-950/60 border border-surface-800 hover:border-surface-700/90 transition-all flex items-center justify-between cursor-pointer group shadow-sm"
              >
                <div className="pr-3">
                  <label className="text-xs font-bold text-surface-100 block group-hover:text-white transition-colors cursor-pointer">
                    Enable Add-ons for this Category
                  </label>
                  <span className="text-[10px] text-surface-400 block mt-0.5 leading-relaxed">
                    When enabled, add-ons can be created &amp; linked specifically under this category.
                  </span>
                </div>
                <button
                  type="button"
                  className={cn(
                    "relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none",
                    categoryForm.hasAddons ? "bg-indigo-600 shadow-sm shadow-indigo-500/40" : "bg-surface-800"
                  )}
                >
                  <span
                    className={cn(
                      "pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out my-auto",
                      categoryForm.hasAddons ? "translate-x-4" : "translate-x-0"
                    )}
                  />
                </button>
              </div>

              {/* Category Status Toggle (Active / Disabled) */}
              <div
                onClick={() => setCategoryForm({ ...categoryForm, status: !categoryForm.status })}
                className="p-3.5 rounded-xl bg-surface-950/60 border border-surface-800 hover:border-surface-700/90 transition-all flex items-center justify-between cursor-pointer group shadow-sm"
              >
                <div className="pr-3">
                  <label className="text-xs font-bold text-surface-100 flex items-center gap-1.5 group-hover:text-white transition-colors cursor-pointer">
                    <span className={cn("w-2 h-2 rounded-full", categoryForm.status ? "bg-emerald-400 animate-pulse" : "bg-rose-400")} />
                    Category Status ({categoryForm.status ? "Active" : "Disabled"})
                  </label>
                  <span className="text-[10px] text-surface-400 block mt-0.5 leading-relaxed">
                    {categoryForm.status
                      ? "Category is active and visible across catalog and proposals."
                      : "Category is disabled and marked as inactive."}
                  </span>
                </div>
                <button
                  type="button"
                  className={cn(
                    "relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none",
                    categoryForm.status ? "bg-emerald-500 shadow-sm shadow-emerald-500/40" : "bg-surface-800"
                  )}
                >
                  <span
                    className={cn(
                      "pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out my-auto",
                      categoryForm.status ? "translate-x-4" : "translate-x-0"
                    )}
                  />
                </button>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-surface-800/80 flex items-center justify-end gap-2.5 shrink-0 bg-surface-950/40">
              <button
                onClick={() => setIsCategoryModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-medium text-surface-300 hover:text-white hover:bg-surface-800/80 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveCategory}
                className="px-5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white shadow-glow transition-all"
              >
                {editingCategory ? "Update Category" : "Create Category"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: CREATE / EDIT PACKAGE */}
      {isPackageModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fade-in"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsPackageModalOpen(false);
          }}
        >
          <div
            className="relative w-full max-w-lg mx-auto my-auto rounded-2xl bg-surface-900/90 backdrop-blur-2xl border border-surface-700/60 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8),0_0_35px_rgba(99,102,241,0.15)] overflow-hidden flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-brand-500/50 to-transparent pointer-events-none" />

            <div className="px-6 py-4 border-b border-surface-800/80 flex items-center justify-between shrink-0 bg-surface-950/40">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-brand-500/15 border border-brand-500/30 flex items-center justify-center text-brand-300">
                  <PackageIcon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-surface-100">
                    {editingPackage ? "Edit Package" : "Add New Package"}
                  </h3>
                  <p className="text-[11px] text-surface-400">
                    Configure package details and features
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsPackageModalOpen(false)}
                className="p-1.5 rounded-lg text-surface-400 hover:text-surface-100 hover:bg-surface-800/80 transition-colors"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {formError && (
              <div className="mx-6 mt-4 p-3 rounded-xl bg-rose-950/50 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2.5 shadow-sm">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                <span>{formError}</span>
              </div>
            )}

            <div className="px-6 py-5 overflow-y-auto flex-1 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-surface-200 mb-1.5">
                  Category <span className="text-rose-400">*</span>
                </label>
                <select
                  value={packageForm.categoryId}
                  onChange={(e) => {
                    setPackageForm({ ...packageForm, categoryId: e.target.value });
                    if (packageErrors.categoryId) setPackageErrors((prev) => ({ ...prev, categoryId: undefined }));
                  }}
                  className={cn(
                    "w-full px-3.5 py-2.5 bg-surface-950/70 border rounded-xl text-xs text-surface-100 focus:outline-none transition-all shadow-inner",
                    packageErrors.categoryId
                      ? "border-rose-500/80 focus:border-rose-500 bg-rose-950/20"
                      : "border-surface-800 hover:border-surface-700 focus:border-brand-500 focus:ring-1 focus:ring-brand-500/30"
                  )}
                >
                  <option value="">Select Category...</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                {packageErrors.categoryId && (
                  <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{packageErrors.categoryId}</span>
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-surface-200 mb-1.5">
                  Package Name <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Static Website, Professional SEO"
                  value={packageForm.name}
                  onChange={(e) => {
                    setPackageForm({ ...packageForm, name: e.target.value });
                    if (packageErrors.name) setPackageErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  className={cn(
                    "w-full px-3.5 py-2.5 bg-surface-950/70 border rounded-xl text-xs text-surface-100 placeholder-surface-500 focus:outline-none transition-all shadow-inner",
                    packageErrors.name
                      ? "border-rose-500/80 focus:border-rose-500 bg-rose-950/20"
                      : "border-surface-800 hover:border-surface-700 focus:border-brand-500 focus:ring-1 focus:ring-brand-500/30"
                  )}
                />
                {packageErrors.name && (
                  <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{packageErrors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-surface-200 mb-1.5">
                  Description
                </label>
                <textarea
                  rows={2}
                  placeholder="Subtitle or short description"
                  value={packageForm.description}
                  onChange={(e) => setPackageForm({ ...packageForm, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-surface-950/70 border border-surface-800 hover:border-surface-700 focus:border-brand-500 focus:ring-1 focus:ring-brand-500/30 rounded-xl text-xs text-surface-100 placeholder-surface-500 focus:outline-none transition-all shadow-inner"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-surface-200 mb-1.5">
                    Price (AED) <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="number"
                    placeholder="2999"
                    value={packageForm.price}
                    onChange={(e) => {
                      setPackageForm({ ...packageForm, price: e.target.value });
                      if (packageErrors.price) setPackageErrors((prev) => ({ ...prev, price: undefined }));
                    }}
                    className={cn(
                      "w-full px-3.5 py-2.5 bg-surface-950/70 border rounded-xl text-xs text-surface-100 placeholder-surface-500 focus:outline-none transition-all shadow-inner",
                      packageErrors.price
                        ? "border-rose-500/80 focus:border-rose-500 bg-rose-950/20"
                        : "border-surface-800 hover:border-surface-700 focus:border-brand-500 focus:ring-1 focus:ring-brand-500/30"
                    )}
                  />
                  {packageErrors.price && (
                    <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1 font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{packageErrors.price}</span>
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-surface-200 mb-1.5">
                    Duration
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 1 Month, 3 Months"
                    value={packageForm.duration}
                    onChange={(e) => setPackageForm({ ...packageForm, duration: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-surface-950/70 border border-surface-800 hover:border-surface-700 focus:border-brand-500 focus:ring-1 focus:ring-brand-500/30 rounded-xl text-xs text-surface-100 placeholder-surface-500 focus:outline-none transition-all shadow-inner"
                  />
                </div>
              </div>

              {/* Dynamic Features List */}
              <div className="p-3.5 rounded-xl bg-surface-950/60 border border-surface-800 space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-surface-200">
                    Included Features ({packageForm.features.length})
                  </label>
                  <button
                    type="button"
                    onClick={addFeatureRow}
                    className="text-[11px] text-brand-400 hover:text-brand-300 font-semibold transition-colors"
                  >
                    + Add Feature
                  </button>
                </div>

                <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                  {packageForm.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="text"
                        placeholder="Feature name..."
                        value={feat.featureName}
                        onChange={(e) => updateFeatureRow(idx, "featureName", e.target.value)}
                        className="flex-1 px-3 py-1.5 bg-surface-950/80 border border-surface-800 rounded-lg text-xs text-surface-100 focus:outline-none focus:border-brand-500"
                      />
                      <button
                        type="button"
                        onClick={() => removeFeatureRow(idx)}
                        className="p-1.5 text-rose-400 hover:text-rose-300 rounded-lg hover:bg-rose-950/30 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-surface-800/80 flex items-center justify-end gap-2.5 shrink-0 bg-surface-950/40">
              <button
                onClick={() => setIsPackageModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-medium text-surface-300 hover:text-white hover:bg-surface-800/80 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSavePackage}
                className="px-5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white shadow-glow transition-all"
              >
                {editingPackage ? "Update Package" : "Create Package"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: CREATE / EDIT ADD-ON (FILTERED TO ADDON-ENABLED CATEGORIES ONLY) */}
      {isAddonModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fade-in"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsAddonModalOpen(false);
          }}
        >
          <div
            className="relative w-full max-w-xl mx-auto my-auto rounded-2xl bg-surface-900/90 backdrop-blur-2xl border border-surface-700/60 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8),0_0_35px_rgba(147,51,234,0.15)] overflow-hidden flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-purple-500/50 to-transparent pointer-events-none" />

            <div className="px-6 py-4 border-b border-surface-800/80 flex items-center justify-between shrink-0 bg-surface-950/40">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-300">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-surface-100">
                    {editingAddon ? "Edit Add-on" : "Add New Add-on"}
                  </h3>
                  <p className="text-[11px] text-surface-400">
                    Configure add-on item, pricing and tax
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsAddonModalOpen(false)}
                className="p-1.5 rounded-lg text-surface-400 hover:text-surface-100 hover:bg-surface-800/80 transition-colors"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {formError && (
              <div className="mx-6 mt-4 p-3 rounded-xl bg-rose-950/50 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2.5 shadow-sm">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                <span>{formError}</span>
              </div>
            )}

            {addonEnabledCategories.length === 0 ? (
              <div className="p-6">
                <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-500/30 text-amber-300 text-xs space-y-2">
                  <div className="flex items-center gap-2 font-bold">
                    <HelpCircle className="w-4 h-4" />
                    <span>No Add-on Enabled Categories Found</span>
                  </div>
                  <p>
                    Per workflow rules, Add-ons can only be added to categories that have "Enable Add-ons" checked.
                    Please edit a Category first to enable add-ons.
                  </p>
                </div>
              </div>
            ) : (
              <div className="px-6 py-5 overflow-y-auto flex-1 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-surface-200 mb-1.5">
                    Category <span className="text-rose-400">*</span>
                  </label>
                  <select
                    value={addonForm.categoryId}
                    onChange={(e) => {
                      setAddonForm({ ...addonForm, categoryId: e.target.value });
                      if (addonErrors.categoryId) setAddonErrors((prev) => ({ ...prev, categoryId: undefined }));
                    }}
                    className={cn(
                      "w-full px-3.5 py-2.5 bg-surface-950/70 border rounded-xl text-xs text-surface-100 focus:outline-none transition-all shadow-inner",
                      addonErrors.categoryId
                        ? "border-rose-500/80 focus:border-rose-500 bg-rose-950/20"
                        : "border-surface-800 hover:border-surface-700 focus:border-brand-500 focus:ring-1 focus:ring-brand-500/30"
                    )}
                  >
                    <option value="">Select Category...</option>
                    {addonEnabledCategories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  {addonErrors.categoryId && (
                    <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1 font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{addonErrors.categoryId}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-surface-200 mb-1.5">
                    Add-on Name <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Additional Page, E-commerce Integration"
                    value={addonForm.name}
                    onChange={(e) => {
                      setAddonForm({ ...addonForm, name: e.target.value });
                      if (addonErrors.name) setAddonErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    className={cn(
                      "w-full px-3.5 py-2.5 bg-surface-950/70 border rounded-xl text-xs text-surface-100 placeholder-surface-500 focus:outline-none transition-all shadow-inner",
                      addonErrors.name
                        ? "border-rose-500/80 focus:border-rose-500 bg-rose-950/20"
                        : "border-surface-800 hover:border-surface-700 focus:border-brand-500 focus:ring-1 focus:ring-brand-500/30"
                    )}
                  />
                  {addonErrors.name && (
                    <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1 font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{addonErrors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-surface-200 mb-1.5">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Add extra page to your website"
                    value={addonForm.description}
                    onChange={(e) => setAddonForm({ ...addonForm, description: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-surface-950/70 border border-surface-800 hover:border-surface-700 focus:border-brand-500 focus:ring-1 focus:ring-brand-500/30 rounded-xl text-xs text-surface-100 placeholder-surface-500 focus:outline-none transition-all shadow-inner"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-surface-200 mb-1.5">
                      Price (AED) <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="number"
                      placeholder="499"
                      value={addonForm.price}
                      onChange={(e) => {
                        setAddonForm({ ...addonForm, price: e.target.value });
                        if (addonErrors.price) setAddonErrors((prev) => ({ ...prev, price: undefined }));
                      }}
                      className={cn(
                        "w-full px-3.5 py-2.5 bg-surface-950/70 border rounded-xl text-xs text-surface-100 placeholder-surface-500 focus:outline-none transition-all shadow-inner",
                        addonErrors.price
                          ? "border-rose-500/80 focus:border-rose-500 bg-rose-950/20"
                          : "border-surface-800 hover:border-surface-700 focus:border-brand-500 focus:ring-1 focus:ring-brand-500/30"
                      )}
                    />
                    {addonErrors.price && (
                      <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{addonErrors.price}</span>
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-surface-200 mb-1.5">
                      Tax / VAT % <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="number"
                      placeholder="5.0"
                      value={addonForm.taxPercentage}
                      onChange={(e) => {
                        setAddonForm({ ...addonForm, taxPercentage: e.target.value });
                        if (addonErrors.taxPercentage) setAddonErrors((prev) => ({ ...prev, taxPercentage: undefined }));
                      }}
                      className={cn(
                        "w-full px-3.5 py-2.5 bg-surface-950/70 border rounded-xl text-xs text-surface-100 placeholder-surface-500 focus:outline-none transition-all shadow-inner",
                        addonErrors.taxPercentage
                          ? "border-rose-500/80 focus:border-rose-500 bg-rose-950/20"
                          : "border-surface-800 hover:border-surface-700 focus:border-brand-500 focus:ring-1 focus:ring-brand-500/30"
                      )}
                    />
                    {addonErrors.taxPercentage && (
                      <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{addonErrors.taxPercentage}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div
                  onClick={() => setAddonForm({ ...addonForm, status: !addonForm.status })}
                  className="p-3.5 rounded-xl bg-surface-950/60 border border-surface-800 hover:border-surface-700/90 transition-all flex items-center justify-between cursor-pointer group shadow-sm"
                >
                  <div className="pr-3">
                    <label className="text-xs font-bold text-surface-100 flex items-center gap-1.5 group-hover:text-white transition-colors cursor-pointer">
                      <span className={cn("w-2 h-2 rounded-full", addonForm.status ? "bg-emerald-400 animate-pulse" : "bg-rose-400")} />
                      Add-on Status ({addonForm.status ? "Active" : "Inactive"})
                    </label>
                    <span className="text-[10px] text-surface-400 block mt-0.5 leading-relaxed">
                      Enable or disable availability for this add-on item in catalog
                    </span>
                  </div>
                  <button
                    type="button"
                    className={cn(
                      "relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none",
                      addonForm.status ? "bg-emerald-500 shadow-sm shadow-emerald-500/40" : "bg-surface-800"
                    )}
                  >
                    <span
                      className={cn(
                        "pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out my-auto",
                        addonForm.status ? "translate-x-4" : "translate-x-0"
                      )}
                    />
                  </button>
                </div>
              </div>
            )}

            <div className="px-6 py-4 border-t border-surface-800/80 flex items-center justify-end gap-2.5 shrink-0 bg-surface-950/40">
              <button
                onClick={() => setIsAddonModalOpen(false)}
                disabled={isSubmittingAddon}
                className="px-4 py-2 rounded-xl text-xs font-medium text-surface-300 hover:text-white hover:bg-surface-800/80 disabled:opacity-50 transition-colors"
              >
                Cancel
              </button>
              {addonEnabledCategories.length > 0 && (
                <button
                  onClick={handleSaveAddon}
                  disabled={isSubmittingAddon}
                  className="px-5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:opacity-50 disabled:cursor-not-allowed text-white shadow-glow transition-all flex items-center gap-2"
                >
                  {isSubmittingAddon && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>
                    {isSubmittingAddon
                      ? editingAddon
                        ? "Updating..."
                        : "Saving..."
                      : editingAddon
                        ? "Update Add-on"
                        : "Create Add-on"}
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL 4: DELETE CONFIRMATION */}
      {deleteConfirmation && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fade-in"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDeleteConfirmation(null);
          }}
        >
          <div
            className="relative w-full max-w-sm mx-auto my-auto rounded-2xl bg-surface-900/90 backdrop-blur-2xl border border-surface-700/60 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8),0_0_35px_rgba(244,63,94,0.15)] p-6 space-y-4 text-center overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-rose-500/50 to-transparent pointer-events-none" />
            <div className="w-12 h-12 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-400 flex items-center justify-center mx-auto shadow-sm">
              <Trash2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-surface-100">
                Delete {deleteConfirmation.type.toUpperCase()}?
              </h3>
              <p className="text-xs text-surface-400 mt-1.5 leading-relaxed">
                Are you sure you want to delete{" "}
                <span className="text-surface-100 font-semibold">"{deleteConfirmation.name}"</span>?
                This action cannot be undone.
              </p>
            </div>
            <div className="flex items-center justify-center gap-2.5 pt-2">
              <button
                onClick={() => setDeleteConfirmation(null)}
                className="px-4 py-2 rounded-xl text-xs font-medium text-surface-300 hover:text-white hover:bg-surface-800/80 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-5 py-2 rounded-xl text-xs font-semibold bg-rose-600 hover:bg-rose-500 text-white shadow-glow transition-all"
              >
                Delete Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 5: VIEW DETAILS MODAL */}
      {viewItem && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fade-in"
          onClick={(e) => {
            if (e.target === e.currentTarget) setViewItem(null);
          }}
        >
          <div
            className="relative w-full max-w-md mx-auto my-auto rounded-2xl bg-surface-900/90 backdrop-blur-2xl border border-surface-700/60 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8),0_0_35px_rgba(99,102,241,0.15)] overflow-hidden flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent pointer-events-none" />

            <div className="px-6 py-4 border-b border-surface-800/80 flex items-center justify-between shrink-0 bg-surface-950/40">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-300">
                  <Eye className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-surface-100">
                    {viewItem.type === "package" ? "Package Details" : "Add-on Details"}
                  </h3>
                  <p className="text-[11px] text-surface-400">
                    Complete catalog specification
                  </p>
                </div>
              </div>
              <button
                onClick={() => setViewItem(null)}
                className="p-1.5 rounded-lg text-surface-400 hover:text-surface-100 hover:bg-surface-800/80 transition-colors"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="px-6 py-5 overflow-y-auto flex-1 space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-surface-950/50 border border-surface-800/80">
                <span className="text-surface-400 block text-[10px] uppercase font-bold tracking-wider mb-1">Name</span>
                <span className="font-bold text-surface-100 text-sm block">{viewItem.data.name}</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-surface-950/50 border border-surface-800/80">
                  <span className="text-surface-400 block text-[10px] uppercase font-bold tracking-wider mb-1">Category</span>
                  <span className="text-surface-200 font-medium">{viewItem.data.category?.name || "Unassigned"}</span>
                </div>
                <div className="p-3 rounded-xl bg-surface-950/50 border border-surface-800/80">
                  <span className="text-surface-400 block text-[10px] uppercase font-bold tracking-wider mb-1">Price</span>
                  <span className="font-mono text-brand-300 font-bold text-sm block">
                    AED {Number(viewItem.data.price).toLocaleString()}
                  </span>
                </div>
              </div>
              {viewItem.data.description && (
                <div className="p-3 rounded-xl bg-surface-950/50 border border-surface-800/80">
                  <span className="text-surface-400 block text-[10px] uppercase font-bold tracking-wider mb-1">Description</span>
                  <span className="text-surface-300 leading-relaxed block">{viewItem.data.description}</span>
                </div>
              )}

              {viewItem.type === "package" && (viewItem.data as PackageItem).features?.length > 0 && (
                <div className="p-3.5 rounded-xl bg-surface-950/50 border border-surface-800/80 space-y-2">
                  <span className="text-surface-400 block text-[10px] uppercase font-bold tracking-wider">
                    Included Features ({(viewItem.data as PackageItem).features.length})
                  </span>
                  <ul className="space-y-1.5 pt-1">
                    {(viewItem.data as PackageItem).features.map((f, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-surface-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{f.featureName}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="px-6 py-3.5 border-t border-surface-800/80 flex items-center justify-end shrink-0 bg-surface-950/40">
              <button
                onClick={() => setViewItem(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-surface-800 hover:bg-surface-700 text-surface-100 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
