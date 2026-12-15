"use client";

import { useEffect, useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useAdminMode } from "@/components/AdminModeContext";
import {
  ChevronDown,
  ChevronRight,
  Edit3,
  FolderTree,
  Lock,
  LogOut,
  Plus,
  Search,
  Trash2,
  Upload,
  X,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";
import { ConfirmModal } from "@/components/ConfirmModal";
import {
  CATALOG_HIERARCHY,
  getMainCategoryForSubcategory,
  getSubcategoriesForMain,
  type MainCategoryKey,
} from "@/lib/catalogSchema";
import {
  composeFragranceDescription,
  formatPKR,
  matchesCategory,
  parseFragranceDescription,
  parseScentFamilies,
  SCENT_FAMILY_OPTIONS,
  type Audience,
  type Product,
  type ProductSizeOption,
  type ScentFamily,
} from "@/lib/products";
import type { CategorySlug } from "@/lib/brand";

interface AdminDashboardProps {
  initialAuthenticated: boolean;
  initialProducts: Product[];
  initialEditId?: string;
}

const MAX_UPLOAD_DIM = 1600;
const UPLOAD_QUALITY = 0.85;

/**
 * Resize large photos and encode to WebP in-browser so uploads are ~10x smaller
 * and finish in ~1s without sacrificing visual sharpness.
 */
async function compressImageForUpload(file: File): Promise<File> {
  if (!file.type.startsWith("image/") || file.type === "image/svg+xml") {
    return file;
  }
  try {
    const bitmap = await createImageBitmap(file);
    const { width, height } = bitmap;
    const scale = Math.min(1, MAX_UPLOAD_DIM / Math.max(width, height));
    const targetW = Math.max(1, Math.round(width * scale));
    const targetH = Math.max(1, Math.round(height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      bitmap.close();
      return file;
    }
    ctx.drawImage(bitmap, 0, 0, targetW, targetH);
    bitmap.close();

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/webp", UPLOAD_QUALITY)
    );
    if (!blob || blob.size >= file.size) {
      return file;
    }

    const baseName = file.name.replace(/\.[^.]+$/, "") || "product";
    return new File([blob], `${baseName}.webp`, { type: "image/webp" });
  } catch {
    return file;
  }
}

interface FormState {
  id?: string;
  name: string;
  urduName: string;
  mainCategory: MainCategoryKey;
  category: CategorySlug;
  price: string;
  oldPrice: string;
  size: string;
  sizes: ProductSizeOption[];
  audience: Audience;
  scentFamily: ScentFamily;
  longevity: string;
  topNotes: string;
  middleNotes: string;
  baseNotes: string;
  bestFor: string;
  description: string;
  images: string[];
  bestSeller: boolean;
  newArrival: boolean;
  featured: boolean;
  inStock: boolean;
}

function emptyForm(): FormState {
  return {
    name: "",
    urduName: "",
    mainCategory: "attars",
    category: "attars",
    price: "",
    oldPrice: "",
    size: "",
    sizes: [],
    audience: "",
    scentFamily: "",
    longevity: "",
    topNotes: "",
    middleNotes: "",
    baseNotes: "",
    bestFor: "",
    description: "",
    images: [],
    bestSeller: false,
    newArrival: true,
    featured: false,
    inStock: true,
  };
}

function productToForm(p: Product): FormState {
  const { mainKey, sub } = getMainCategoryForSubcategory(p.category);
  const isTopSellingSlug = sub.slug === "top-selling-ittars";
  const parsedNotes = parseFragranceDescription(p.description || "");
  return {
    id: p.id,
    name: p.name,
    urduName: p.urduName || "",
    mainCategory: mainKey,
    category: isTopSellingSlug ? "attars" : sub.slug,
    price: p.price !== null ? String(p.price) : "",
    oldPrice: p.oldPrice !== null ? String(p.oldPrice) : "",
    size: p.size || "",
    sizes: p.sizes || [],
    audience: p.audience || "",
    scentFamily: p.scentFamily || "",
    longevity: p.longevity || "",
    topNotes: parsedNotes.topNotes,
    middleNotes: parsedNotes.middleNotes,
    baseNotes: parsedNotes.baseNotes,
    bestFor: parsedNotes.bestFor,
    description: parsedNotes.story || p.description || "",
    images: p.images || [],
    bestSeller: Boolean(p.bestSeller),
    newArrival: Boolean(p.newArrival),
    featured: Boolean(p.featured),
    inStock: p.inStock !== false,
  };
}

function MultiSelectScentDropdown({
  value,
  onChange,
}: {
  value: string;
  onChange: (val: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const selected = parseScentFamilies(value);

  const toggleOption = (optVal: string) => {
    const next = selected.includes(optVal)
      ? selected.filter((v) => v !== optVal)
      : [...selected, optVal];
    onChange(next.join(", "));
  };

  const displayLabel =
    selected.length === 0
      ? "Select scent families (multi-select)..."
      : selected
          .map((v) => SCENT_FAMILY_OPTIONS.find((o) => o.value === v)?.label || v)
          .join(", ");

  return (
    <div className="relative w-full">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full px-3 py-2.5 bg-ivory border border-warm-border text-xs text-espresso flex items-center justify-between gap-2 text-left focus:outline-none focus:border-gold-deep"
      >
        <span className="truncate">{displayLabel}</span>
        <ChevronDown
          className={`w-4 h-4 text-umber shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-20" onClick={() => setOpen(false)} aria-hidden="true" />
          <div className="absolute left-0 right-0 top-full mt-1 z-30 bg-ivory border border-warm-border shadow-xl max-h-60 overflow-y-auto p-1">
            {SCENT_FAMILY_OPTIONS.map((opt) => {
              const checked = selected.includes(opt.value);
              return (
                <label
                  key={opt.value}
                  className={`flex items-center gap-2.5 px-2.5 py-2 text-xs cursor-pointer transition-colors ${
                    checked ? "bg-espresso text-gold-light font-semibold" : "text-espresso hover:bg-sand"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleOption(opt.value)}
                    className="accent-gold-deep"
                  />
                  <span>{opt.label}</span>
                </label>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

function CustomSelect({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (val: string) => void;
  options: { value: string; label: string; urdu?: string }[];
}) {
  const [open, setOpen] = useState(false);
  const selected = options.find((o) => o.value === value) || options[0];

  return (
    <div className="relative w-full">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full px-3 py-2.5 bg-ivory border border-warm-border text-xs text-espresso flex items-center justify-between gap-2 text-left focus:outline-none focus:border-gold-deep"
      >
        <span className="truncate">{selected?.label}</span>
        <ChevronDown
          className={`w-4 h-4 text-umber shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-20" onClick={() => setOpen(false)} aria-hidden="true" />
          <div className="absolute left-0 right-0 top-full mt-1 z-30 bg-ivory border border-warm-border shadow-xl max-h-56 overflow-y-auto">
            {options.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`w-full px-3 py-2 text-xs flex items-center justify-between gap-2 text-left transition-colors ${
                  opt.value === value
                    ? "bg-espresso text-gold-light font-semibold"
                    : "text-espresso hover:bg-sand"
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {opt.urdu && (
                  <span className="font-urdu text-xs opacity-85 shrink-0" dir="rtl">
                    {opt.urdu}
                  </span>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function AdminDashboard({
  initialAuthenticated,
  initialProducts,
  initialEditId,
}: AdminDashboardProps) {
  const { setIsAdmin } = useAdminMode();
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [selectedMain, setSelectedMain] = useState<MainCategoryKey | "all">("all");
  const [selectedSub, setSelectedSub] = useState<string>("all");
  const [selectedHomeSection, setSelectedHomeSection] = useState<
    "bestSeller" | "newArrival" | "featured" | null
  >(null);
  const [search, setSearch] = useState("");

  const [formOpen, setFormOpen] = useState(() =>
    Boolean(initialEditId && initialProducts.some((p) => p.id === initialEditId))
  );
  const [form, setForm] = useState<FormState>(() => {
    const match = initialEditId ? initialProducts.find((p) => p.id === initialEditId) : undefined;
    return match ? productToForm(match) : emptyForm();
  });
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [pendingDeleteProduct, setPendingDeleteProduct] = useState<Product | null>(null);
  const [deletingProduct, setDeletingProduct] = useState(false);
  const [pendingDeleteImageIdx, setPendingDeleteImageIdx] = useState<number | null>(null);
  const [successPopup, setSuccessPopup] = useState<{
    title: string;
    message: string;
    detail?: string;
  } | null>(null);

  useEffect(() => {
    setIsAdmin(authenticated);
  }, [authenticated, setIsAdmin]);

  useEffect(() => {
    if (!formOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [formOpen]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Invalid email or password.");
        return;
      }
      const listRes = await fetch("/api/admin/products");
      const listData = await listRes.json();
      if (listRes.ok && Array.isArray(listData.products)) {
        setProducts(listData.products);
      }
      setAuthenticated(true);
      setPassword("");
    } catch {
      setAuthError("Network error while signing in.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
  };

  const handleRemoveFromHomeSection = async (
    product: Product,
    section: "bestSeller" | "newArrival" | "featured"
  ) => {
    const labelMap = {
      bestSeller: "Best Sellers",
      newArrival: "New Arrivals",
      featured: "Shop Collection",
    } as const;
    setStatusMsg(null);
    try {
      const res = await fetch(`/api/admin/products/${product.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [section]: false }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update section.");
      if (Array.isArray(data.products)) setProducts(data.products);
      setSuccessPopup({
        title: `Removed from ${labelMap[section]}`,
        message: `"${product.name}" has been removed from the homepage ${labelMap[section]} section. It remains in its category & subcategory.`,
        detail: data.persist?.message,
      });
    } catch (err) {
      setStatusMsg({
        type: "err",
        text: err instanceof Error ? err.message : "Failed to update homepage section.",
      });
    }
  };

  const filteredProducts = useMemo(() => {
    let list = [...products];
    if (selectedHomeSection) {
      list = list.filter((p) => Boolean(p[selectedHomeSection]));
    } else if (selectedSub !== "all") {
      list = list.filter((p) => matchesCategory(p, selectedSub));
    } else if (selectedMain !== "all") {
      const subs = getSubcategoriesForMain(selectedMain).map((s) => s.slug);
      list = list.filter((p) => subs.some((slug) => matchesCategory(p, slug)));
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.urduName && p.urduName.toLowerCase().includes(q)) ||
          p.category.toLowerCase().includes(q)
      );
    }
    return list;
  }, [products, selectedMain, selectedSub, selectedHomeSection, search]);

  const activeSubDef = useMemo(() => {
    return getMainCategoryForSubcategory(form.category).sub;
  }, [form.category]);

  const dependentSubcategories = useMemo(() => {
    return getSubcategoriesForMain(form.mainCategory);
  }, [form.mainCategory]);

  const handleMainCategoryChange = (mainKey: MainCategoryKey) => {
    const subs = getSubcategoriesForMain(mainKey);
    const nextSub = subs[0]?.slug || "attars";
    setForm((prev) => ({
      ...prev,
      mainCategory: mainKey,
      category: nextSub,
      audience: mainKey === "accessories" ? "" : prev.audience,
    }));
  };

  const handleSubcategoryChange = (subSlug: CategorySlug) => {
    setForm((prev) => {
      let nextAudience = prev.audience;
      if (subSlug === "mens-perfumes" || subSlug === "mens-attars") nextAudience = "men";
      else if (subSlug === "womens-perfumes" || subSlug === "womens-attars") nextAudience = "women";
      else if (subSlug === "unisex-perfumes" || subSlug === "unisex-attars") nextAudience = "unisex";
      return {
        ...prev,
        category: subSlug,
        audience: nextAudience,
        bestSeller: subSlug === "top-selling-ittars" ? true : prev.bestSeller,
      };
    });
  };

  const handleImageUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    setStatusMsg(null);
    try {
      const uploadOne = async (rawFile: File): Promise<string> => {
        const file = await compressImageForUpload(rawFile);

        // Try direct signed upload to Supabase Storage first (skips Vercel double-hop)
        try {
          const signRes = await fetch("/api/admin/upload", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ category: form.category, fileName: file.name }),
          });
          if (signRes.ok) {
            const signData = (await signRes.json()) as {
              direct?: boolean;
              signedUrl?: string;
              publicUrl?: string;
            };
            if (signData.direct && signData.signedUrl && signData.publicUrl) {
              const directFd = new FormData();
              directFd.append("cacheControl", "3600");
              directFd.append("", file);
              const putRes = await fetch(signData.signedUrl, {
                method: "PUT",
                body: directFd,
              });
              if (putRes.ok) {
                return signData.publicUrl;
              }
            }
          }
        } catch {
          // Fall back to server upload below
        }

        const fd = new FormData();
        fd.append("file", file);
        fd.append("category", form.category);
        const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Upload failed");
        return data.url;
      };

      const uploadedUrls = await Promise.all(Array.from(files).map(uploadOne));
      setForm((prev) => ({ ...prev, images: [...prev.images, ...uploadedUrls] }));
      setFormError(null);
    } catch (err) {
      setStatusMsg({
        type: "err",
        text: err instanceof Error ? err.message : "Image upload failed.",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setStatusMsg(null);

    if (!form.name.trim()) {
      setFormError("Product Name (English) is required.");
      return;
    }
    if (!form.price.trim() || Number(form.price) <= 0) {
      setFormError("Price (PKR) is required and must be greater than 0.");
      return;
    }
    if (form.images.length === 0) {
      setFormError("Please upload at least one product image before saving.");
      return;
    }

    setSaving(true);
    try {
      const normalizedSizes = activeSubDef.fieldGroup === "fragrance" ? form.sizes : [];
      const effectiveSize =
        normalizedSizes.length > 0 ? normalizedSizes[0].label || form.size : form.size;

      const composedDescription =
        activeSubDef.fieldGroup === "fragrance"
          ? composeFragranceDescription({
              story: form.description,
              topNotes: form.topNotes,
              middleNotes: form.middleNotes,
              baseNotes: form.baseNotes,
              bestFor: form.bestFor,
            })
          : form.description;

      const payload = {
        name: form.name,
        urduName: form.urduName,
        category: form.category,
        price: form.price.trim() ? Number(form.price) : null,
        oldPrice: form.oldPrice.trim() ? Number(form.oldPrice) : null,
        size: effectiveSize,
        sizes: normalizedSizes,
        audience: activeSubDef.fieldGroup === "fragrance" ? form.audience : "",
        scentFamily: activeSubDef.fieldGroup === "fragrance" ? form.scentFamily : "",
        longevity: activeSubDef.fieldGroup === "fragrance" ? form.longevity : "",
        description: composedDescription,
        images: form.images,
        bestSeller: form.bestSeller,
        newArrival: form.newArrival,
        featured: form.featured,
        inStock: form.inStock,
      };

      const isEdit = Boolean(form.id);
      const res = await fetch(isEdit ? `/api/admin/products/${form.id}` : "/api/admin/products", {
        method: isEdit ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save product.");

      if (Array.isArray(data.products)) {
        setProducts(data.products);
      }
      setFormOpen(false);
      setStatusMsg({
        type: "ok",
        text: data.persist?.message || "Product saved successfully.",
      });
      setSuccessPopup({
        title: isEdit ? "Product Updated" : "Product Uploaded",
        message: isEdit
          ? `"${form.name}" has been updated and is now live in ${activeSubDef.name}.`
          : `"${form.name}" has been uploaded and added to ${activeSubDef.name}.`,
        detail: data.persist?.message,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Save failed.";
      setFormError(msg);
      setStatusMsg({
        type: "err",
        text: msg,
      });
    } finally {
      setSaving(false);
    }
  };

  const confirmDeleteProduct = async () => {
    if (!pendingDeleteProduct) return;
    setDeletingProduct(true);
    setStatusMsg(null);
    try {
      const res = await fetch(`/api/admin/products/${pendingDeleteProduct.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Delete failed.");
      if (Array.isArray(data.products)) setProducts(data.products);
      const deletedName = pendingDeleteProduct.name;
      setStatusMsg({
        type: "ok",
        text: data.persist?.message || `Deleted "${deletedName}".`,
      });
      setPendingDeleteProduct(null);
      setSuccessPopup({
        title: "Product Deleted",
        message: `"${deletedName}" has been permanently removed from your storefront.`,
        detail: data.persist?.message,
      });
    } catch (err) {
      setStatusMsg({
        type: "err",
        text: err instanceof Error ? err.message : "Delete failed.",
      });
    } finally {
      setDeletingProduct(false);
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 bg-ivory">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md bg-alabaster border border-warm-border p-8 space-y-6 shadow-sm"
        >
          <div className="text-center space-y-2">
            <div className="w-12 h-12 mx-auto rounded-full bg-espresso text-gold-light flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <h1 className="font-serif-display text-3xl text-espresso font-semibold uppercase tracking-wide">
              Admin Panel
            </h1>
            <p className="text-xs text-umber">
              Sign in to manage products, categories, sizes, and pricing.
            </p>
          </div>

          {authError && (
            <p className="text-xs text-sale bg-sale/10 border border-sale/30 px-3 py-2 text-center">
              {authError}
            </p>
          )}

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="block text-[11px] uppercase tracking-[0.16em] text-espresso font-medium">
                Admin Email
              </label>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter admin email"
                className="w-full px-3.5 py-2.5 bg-ivory border border-warm-border text-sm focus:outline-none focus:border-gold-deep"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-[11px] uppercase tracking-[0.16em] text-espresso font-medium">
                Admin Password
              </label>
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full px-3.5 py-2.5 bg-ivory border border-warm-border text-sm focus:outline-none focus:border-gold-deep"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={authLoading}
            className="w-full py-3 bg-espresso text-gold-light hover:bg-gold-deep hover:text-ivory text-xs uppercase tracking-[0.2em] font-semibold transition-colors disabled:opacity-60"
          >
            {authLoading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-warm-border">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold-deep">
            Ali Bhai Attar House
          </p>
          <h1 className="font-serif-display text-3xl sm:text-4xl text-espresso font-semibold uppercase tracking-wide">
            Product &amp; Category Admin
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              const base = emptyForm();
              if (selectedHomeSection === "bestSeller") base.bestSeller = true;
              if (selectedHomeSection === "newArrival") base.newArrival = true;
              if (selectedHomeSection === "featured") base.featured = true;
              setForm(base);
              setFormError(null);
              setFormOpen(true);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-espresso text-gold-light hover:bg-gold-deep hover:text-ivory text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Upload New Product</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-warm-border bg-alabaster hover:border-espresso text-xs uppercase tracking-[0.16em] text-espresso transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {statusMsg && (
        <div
          className={`px-4 py-3 border text-xs flex items-center justify-between ${
            statusMsg.type === "ok"
              ? "bg-[#1e7e48]/10 border-[#1e7e48]/40 text-[#145832]"
              : "bg-sale/10 border-sale/40 text-sale"
          }`}
        >
          <span>{statusMsg.text}</span>
          <button type="button" onClick={() => setStatusMsg(null)} className="p-1">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Hierarchical Tree Sidebar (matching real website structure) */}
        <aside className="bg-alabaster border border-warm-border p-5 space-y-4">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-espresso pb-2 border-b border-warm-border">
            <FolderTree className="w-4 h-4 text-gold-deep" />
            <span>Website Hierarchy</span>
          </div>

          <button
            type="button"
            onClick={() => {
              setSelectedHomeSection(null);
              setSelectedMain("all");
              setSelectedSub("all");
            }}
            className={`w-full text-left px-3 py-2 text-xs uppercase tracking-wider border transition-colors ${
              !selectedHomeSection && selectedMain === "all" && selectedSub === "all"
                ? "bg-espresso text-gold-light border-espresso"
                : "bg-ivory text-espresso border-warm-border hover:border-gold-deep"
            }`}
          >
            All Products ({products.length})
          </button>

          {/* Home Page Sections */}
          <div className="space-y-1.5 pt-2 border-t border-warm-border">
            <p className="text-[10px] uppercase tracking-[0.18em] font-semibold text-gold-deep px-1">
              Home Page Sections
            </p>
            {(
              [
                ["bestSeller", "Best Sellers"],
                ["newArrival", "New Arrivals"],
                ["featured", "Shop Collection"],
              ] as const
            ).map(([key, label]) => {
              const count = products.filter((p) => Boolean(p[key])).length;
              const active = selectedHomeSection === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setSelectedHomeSection(key);
                    setSelectedMain("all");
                    setSelectedSub("all");
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 text-[11px] uppercase tracking-wider border transition-colors ${
                    active
                      ? "bg-espresso text-gold-light border-espresso"
                      : "bg-ivory text-espresso border-warm-border hover:border-gold-deep"
                  }`}
                >
                  <span>{label}</span>
                  <span className="text-[10px] opacity-80">({count})</span>
                </button>
              );
            })}
          </div>

          <div className="space-y-4 pt-2 border-t border-warm-border">
            {CATALOG_HIERARCHY.map((main) => (
              <div key={main.key} className="space-y-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedHomeSection(null);
                    setSelectedMain(main.key);
                    setSelectedSub("all");
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 text-xs uppercase tracking-[0.14em] font-semibold border transition-colors ${
                    !selectedHomeSection && selectedMain === main.key && selectedSub === "all"
                      ? "bg-espresso text-gold-light border-espresso"
                      : "bg-sand/60 text-espresso border-warm-border hover:border-gold"
                  }`}
                >
                  <span>{main.name}</span>
                  <span className="font-urdu text-xs" dir="rtl">
                    {main.urduName}
                  </span>
                </button>

                <div className="pl-3 space-y-1">
                  {main.subcategories.map((sub) => {
                    const count = products.filter((p) => matchesCategory(p, sub.slug)).length;
                    const active = !selectedHomeSection && selectedSub === sub.slug;
                    return (
                      <button
                        key={sub.slug}
                        type="button"
                        onClick={() => {
                          setSelectedHomeSection(null);
                          setSelectedMain(main.key);
                          setSelectedSub(sub.slug);
                        }}
                        className={`w-full flex items-center justify-between px-2.5 py-1.5 text-[11px] border transition-colors ${
                          active
                            ? "bg-espresso text-ivory border-espresso"
                            : "bg-ivory text-umber border-transparent hover:border-warm-border hover:text-espresso"
                        }`}
                      >
                        <span className="inline-flex items-center gap-1">
                          <ChevronRight className="w-3 h-3 text-gold-deep" />
                          {sub.name}
                        </span>
                        <span className="text-[10px] opacity-75">({count})</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Product List */}
        <div className="lg:col-span-3 space-y-5">
          <div className="relative">
            <Search className="w-4 h-4 text-umber absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products in this section..."
              className="w-full pl-10 pr-4 py-2.5 bg-alabaster border border-warm-border text-xs sm:text-sm focus:outline-none focus:border-gold-deep"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredProducts.map((p) => (
              <div
                key={p.id}
                className="bg-alabaster border border-warm-border p-4 flex flex-col justify-between gap-4"
              >
                <div className="flex gap-3.5">
                  <div className="relative w-16 h-20 shrink-0 bg-sand border border-warm-border overflow-hidden">
                    {p.images[0] ? (
                      <Image
                        src={p.images[0]}
                        alt={p.name}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="text-[10px] uppercase tracking-[0.16em] text-gold-deep">
                      {p.category}
                    </p>
                    <h3 className="text-sm font-semibold text-espresso truncate">{p.name}</h3>
                    {p.urduName && (
                      <p className="font-urdu text-xs text-umber truncate" dir="rtl">
                        {p.urduName}
                      </p>
                    )}
                    <p className="text-xs font-semibold text-espresso">{formatPKR(p.price)}</p>
                    {(p.bestSeller || p.newArrival || p.featured) && (
                      <div className="flex flex-wrap gap-1 pt-0.5">
                        {p.bestSeller && (
                          <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 bg-espresso text-gold-light">
                            Best Seller
                          </span>
                        )}
                        {p.newArrival && (
                          <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 bg-gold/20 text-espresso border border-gold/40">
                            New Arrival
                          </span>
                        )}
                        {p.featured && (
                          <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 bg-sand text-espresso border border-warm-border">
                            Shop Collection
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {selectedHomeSection && (
                  <button
                    type="button"
                    onClick={() => handleRemoveFromHomeSection(p, selectedHomeSection)}
                    className="w-full py-1.5 px-2.5 border border-sale/40 bg-ivory text-sale hover:bg-sale hover:text-white text-[10px] uppercase tracking-wider font-medium transition-colors"
                  >
                    Remove from{" "}
                    {selectedHomeSection === "bestSeller"
                      ? "Best Sellers"
                      : selectedHomeSection === "newArrival"
                        ? "New Arrivals"
                        : "Shop Collection"}
                  </button>
                )}

                <div className="flex items-center gap-2 pt-2 border-t border-warm-border">
                  <button
                    type="button"
                    onClick={() => {
                      setForm(productToForm(p));
                      setFormError(null);
                      setFormOpen(true);
                    }}
                    className="flex-1 py-2 px-3 bg-espresso text-ivory hover:bg-gold-deep text-[11px] uppercase tracking-wider inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  <Link
                    href={`/products/${p.slug}`}
                    target="_blank"
                    className="p-2 border border-warm-border bg-ivory text-espresso hover:border-espresso"
                    title="View on live site"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setPendingDeleteProduct(p)}
                    className="p-2 border border-warm-border bg-ivory text-sale hover:bg-sale hover:text-white transition-colors"
                    title="Delete product"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Dynamic Category-Aware Create / Edit Modal */}
      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-espresso/65 backdrop-blur-xs"
            onClick={() => setFormOpen(false)}
          />
          <div className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto overscroll-contain bg-ivory border border-warm-border shadow-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-warm-border">
              <h2 className="font-serif-display text-2xl sm:text-3xl text-espresso font-semibold uppercase">
                {form.id ? `Edit: ${form.name}` : "Upload New Product"}
              </h2>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="p-1.5 text-espresso hover:text-gold-deep"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-5">
              {/* 1. Dependent Main Category & Subcategory */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-alabaster border border-warm-border p-4">
                <div className="space-y-1.5 text-xs">
                  <span className="block uppercase tracking-[0.14em] font-semibold text-espresso">
                    1. Main Category *
                  </span>
                  <CustomSelect
                    value={form.mainCategory}
                    onChange={(val) => handleMainCategoryChange(val as MainCategoryKey)}
                    options={CATALOG_HIERARCHY.map((m) => ({
                      value: m.key,
                      label: m.name,
                      urdu: m.urduName,
                    }))}
                  />
                </div>

                <div className="space-y-1.5 text-xs">
                  <span className="block uppercase tracking-[0.14em] font-semibold text-espresso">
                    2. Subcategory *
                  </span>
                  <CustomSelect
                    value={form.category}
                    onChange={(val) => handleSubcategoryChange(val as CategorySlug)}
                    options={dependentSubcategories
                      .filter((sub) => sub.slug !== "top-selling-ittars")
                      .map((sub) => ({
                        value: sub.slug,
                        label: sub.name,
                        urdu: sub.urduName,
                      }))}
                  />
                </div>
              </div>

              {/* 2. Core Product Identity & Pricing */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-1.5 text-xs">
                  <span className="block uppercase tracking-wider font-medium text-espresso">
                    Product Name (English) *
                  </span>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    className="w-full px-3 py-2.5 bg-alabaster border border-warm-border text-xs"
                  />
                </label>

                <label className="space-y-1.5 text-xs">
                  <span className="block uppercase tracking-wider font-medium text-espresso">
                    Urdu Name (اردو نام)
                  </span>
                  <input
                    type="text"
                    dir="rtl"
                    value={form.urduName}
                    onChange={(e) => setForm((p) => ({ ...p, urduName: e.target.value }))}
                    className="w-full px-3 py-2.5 bg-alabaster border border-warm-border text-xs font-urdu"
                  />
                </label>

                <label className="space-y-1.5 text-xs">
                  <span className="block uppercase tracking-wider font-medium text-espresso">
                    Price (PKR) *
                  </span>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={form.price}
                    onChange={(e) => {
                      const clean = e.target.value.replace(/[^0-9]/g, "");
                      setForm((p) => ({ ...p, price: clean }));
                    }}
                    placeholder="e.g. 1200"
                    className="w-full px-3 py-2.5 bg-alabaster border border-warm-border text-xs"
                  />
                </label>

                <label className="space-y-1.5 text-xs">
                  <span className="block uppercase tracking-wider font-medium text-espresso">
                    Old Price (Optional — shows Sale)
                  </span>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={form.oldPrice}
                    onChange={(e) => {
                      const clean = e.target.value.replace(/[^0-9]/g, "");
                      setForm((p) => ({ ...p, oldPrice: clean }));
                    }}
                    placeholder="e.g. 1500"
                    className="w-full px-3 py-2.5 bg-alabaster border border-warm-border text-xs"
                  />
                </label>
              </div>

              {/* 3. Dynamic Fields WRT Selected Subcategory Only */}
              {activeSubDef.fieldGroup === "fragrance" && (
                <div className="space-y-4 bg-alabaster border border-warm-border p-4">
                  <p className="text-[11px] uppercase tracking-[0.16em] font-semibold text-gold-deep">
                    Fragrance Specifications
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1 text-xs">
                      <span className="block uppercase tracking-wider text-espresso">
                        Scent Family (Multi-Select)
                      </span>
                      <MultiSelectScentDropdown
                        value={form.scentFamily}
                        onChange={(val) => setForm((p) => ({ ...p, scentFamily: val }))}
                      />
                    </div>

                    {form.sizes.length === 0 && (
                      <label className="space-y-1 text-xs">
                        <span className="block uppercase tracking-wider text-espresso">
                          Size / Volume
                        </span>
                        <input
                          type="text"
                          value={form.size}
                          onChange={(e) => setForm((p) => ({ ...p, size: e.target.value }))}
                          placeholder="e.g. 12 ml / 1 Tola or 100ml"
                          className="w-full px-3 py-2 bg-ivory border border-warm-border text-xs"
                        />
                      </label>
                    )}

                    <label className="space-y-1 text-xs">
                      <span className="block uppercase tracking-wider text-espresso">
                        Longevity
                      </span>
                      <input
                        type="text"
                        value={form.longevity}
                        onChange={(e) => setForm((p) => ({ ...p, longevity: e.target.value }))}
                        placeholder="e.g. 8–12 hours"
                        className="w-full px-3 py-2 bg-ivory border border-warm-border text-xs"
                      />
                    </label>

                    <label className="space-y-1 text-xs">
                      <span className="block uppercase tracking-wider text-espresso">
                        Top Notes (ابتدائی نوٹس)
                      </span>
                      <input
                        type="text"
                        dir="auto"
                        value={form.topNotes}
                        onChange={(e) => setForm((p) => ({ ...p, topNotes: e.target.value }))}
                        placeholder="e.g. Bergamot, Green Mandarin"
                        className="w-full px-3 py-2 bg-ivory border border-warm-border text-xs"
                      />
                    </label>

                    <label className="space-y-1 text-xs">
                      <span className="block uppercase tracking-wider text-espresso">
                        Middle Notes (درمیانی نوٹس)
                      </span>
                      <input
                        type="text"
                        dir="auto"
                        value={form.middleNotes}
                        onChange={(e) => setForm((p) => ({ ...p, middleNotes: e.target.value }))}
                        placeholder="e.g. Rose, Jasmine, Lavender"
                        className="w-full px-3 py-2 bg-ivory border border-warm-border text-xs"
                      />
                    </label>

                    <label className="space-y-1 text-xs">
                      <span className="block uppercase tracking-wider text-espresso">
                        Base Notes (بنیادی نوٹس)
                      </span>
                      <input
                        type="text"
                        dir="auto"
                        value={form.baseNotes}
                        onChange={(e) => setForm((p) => ({ ...p, baseNotes: e.target.value }))}
                        placeholder="e.g. Sandalwood, Amber, Musk"
                        className="w-full px-3 py-2 bg-ivory border border-warm-border text-xs"
                      />
                    </label>

                    <label className="space-y-1 text-xs sm:col-span-2">
                      <span className="block uppercase tracking-wider text-espresso">
                        Best For / Occasion
                      </span>
                      <input
                        type="text"
                        dir="auto"
                        value={form.bestFor}
                        onChange={(e) => setForm((p) => ({ ...p, bestFor: e.target.value }))}
                        placeholder="e.g. Daily wear, office & evening occasions"
                        className="w-full px-3 py-2 bg-ivory border border-warm-border text-xs"
                      />
                    </label>
                  </div>

                  {/* Multi-size options */}
                  <div className="space-y-2 pt-2 border-t border-warm-border">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] uppercase tracking-wider font-medium text-espresso">
                        Available Sizes (3ml, 6ml, 12ml, etc.)
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        {form.sizes.length === 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              const tola = Number(form.price) || 0;
                              setForm((p) => ({
                                ...p,
                                sizes: [
                                  { label: "3ml", price: tola ? Math.round(tola / 4) : 0 },
                                  { label: "6ml", price: tola ? Math.round(tola / 2) : 0 },
                                  { label: "12ml (1 Tola)", price: tola },
                                ],
                              }));
                            }}
                            className="text-[11px] px-2.5 py-1 border border-gold-deep text-gold-deep hover:bg-gold-deep hover:text-ivory"
                          >
                            + 3ml / 6ml / 12ml (1 Tola)
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            setForm((p) => ({
                              ...p,
                              sizes: [...p.sizes, { label: "6ml", price: Number(p.price) || 0 }],
                            }))
                          }
                          className="text-[11px] px-2.5 py-1 border border-espresso text-espresso hover:bg-espresso hover:text-ivory"
                        >
                          + Add Size
                        </button>
                      </div>
                    </div>
                    {form.sizes.map((sz, idx) => (
                      <div key={idx} className="grid grid-cols-3 gap-2 items-center">
                        <input
                          type="text"
                          value={sz.label}
                          placeholder="Label (e.g. 6ml)"
                          onChange={(e) => {
                            const next = [...form.sizes];
                            next[idx] = { ...next[idx], label: e.target.value };
                            setForm((p) => ({ ...p, sizes: next }));
                          }}
                          className="px-2.5 py-1.5 bg-ivory border border-warm-border text-xs"
                        />
                        <input
                          type="text"
                          inputMode="numeric"
                          value={sz.price ? String(sz.price) : ""}
                          placeholder="Price PKR"
                          onChange={(e) => {
                            const clean = e.target.value.replace(/[^0-9]/g, "");
                            const next = [...form.sizes];
                            next[idx] = { ...next[idx], price: clean ? Number(clean) : 0 };
                            setForm((p) => ({ ...p, sizes: next }));
                          }}
                          className="px-2.5 py-1.5 bg-ivory border border-warm-border text-xs"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setForm((p) => ({
                              ...p,
                              sizes: p.sizes.filter((_, i) => i !== idx),
                            }))
                          }
                          className="px-2.5 py-1.5 text-xs text-sale border border-warm-border bg-ivory"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSubDef.fieldGroup === "tasbeeh" && (
                <div className="bg-alabaster border border-warm-border p-4 space-y-2">
                  <p className="text-[11px] uppercase tracking-[0.16em] font-semibold text-gold-deep">
                    Tasbeeh Specifications
                  </p>
                  <label className="block space-y-1 text-xs">
                    <span className="block uppercase tracking-wider text-espresso">Bead Size</span>
                    <input
                      type="text"
                      value={form.size}
                      onChange={(e) => setForm((p) => ({ ...p, size: e.target.value }))}
                      placeholder="e.g. 8MM, 10MM, 12MM"
                      className="w-full px-3 py-2 bg-ivory border border-warm-border text-xs"
                    />
                  </label>
                </div>
              )}

              {activeSubDef.fieldGroup === "bottle" && (
                <div className="bg-alabaster border border-warm-border p-4 space-y-2">
                  <p className="text-[11px] uppercase tracking-[0.16em] font-semibold text-gold-deep">
                    Bottle Specifications
                  </p>
                  <label className="block space-y-1 text-xs">
                    <span className="block uppercase tracking-wider text-espresso">
                      Bottle Capacity
                    </span>
                    <input
                      type="text"
                      value={form.size}
                      onChange={(e) => setForm((p) => ({ ...p, size: e.target.value }))}
                      placeholder="e.g. 35 ML, 50 ML, 100 ML"
                      className="w-full px-3 py-2 bg-ivory border border-warm-border text-xs"
                    />
                  </label>
                </div>
              )}

              {/* Description */}
              <label className="block space-y-1.5 text-xs">
                <span className="block uppercase tracking-wider font-medium text-espresso">
                  Description (English or Urdu)
                </span>
                <textarea
                  rows={4}
                  dir="auto"
                  value={form.description}
                  onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                  className="w-full px-3 py-2.5 bg-alabaster border border-warm-border text-xs resize-none focus:outline-none focus:border-gold-deep"
                />
              </label>

              {/* Images */}
              <div className="space-y-2">
                <span className="block text-xs uppercase tracking-wider font-medium text-espresso">
                  Product Images *
                </span>
                <div className="flex flex-wrap gap-3">
                  {form.images.map((img, idx) => (
                    <div
                      key={`${img}-${idx}`}
                      className="relative w-16 h-20 border border-warm-border bg-sand overflow-hidden"
                    >
                      <Image src={img} alt="" fill sizes="64px" className="object-cover" />
                      <button
                        type="button"
                        onClick={() => setPendingDeleteImageIdx(idx)}
                        aria-label="Remove product image"
                        className="absolute top-0.5 right-0.5 bg-espresso/80 text-white p-0.5 hover:bg-sale"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                  <label className="w-24 h-20 border border-dashed border-gold-deep bg-alabaster flex flex-col items-center justify-center gap-1 cursor-pointer text-[10px] uppercase tracking-wider text-espresso hover:bg-sand">
                    <Upload className="w-4 h-4 text-gold-deep" />
                    <span>{uploading ? "Uploading..." : "Upload"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      disabled={uploading}
                      onChange={(e) => handleImageUpload(e.target.files)}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* Home Page Sections & Availability */}
              <div className="space-y-2 bg-alabaster border border-warm-border p-3.5">
                <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-gold-deep">
                  Home Page Sections &amp; Availability
                </p>
                <div className="flex flex-wrap gap-4 text-xs">
                  {(
                    [
                      [
                        "bestSeller",
                        form.mainCategory === "attars"
                          ? "Best Seller (also Top Selling Ittar)"
                          : "Best Seller",
                      ],
                      ["newArrival", "New Arrival"],
                      ["featured", "Shop Collection"],
                      ["inStock", "In Stock"],
                    ] as const
                  ).map(([key, label]) => (
                    <label key={key} className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form[key]}
                        onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.checked }))}
                      />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {formError && (
                <div className="px-4 py-3 text-xs border border-sale bg-red-50 text-sale font-medium">
                  {formError}
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-warm-border">
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="px-5 py-2.5 border border-warm-border text-xs uppercase tracking-wider"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving || uploading}
                  className="px-7 py-2.5 bg-espresso text-gold-light hover:bg-gold-deep hover:text-ivory text-xs uppercase tracking-[0.18em] font-semibold transition-colors disabled:opacity-60"
                >
                  {saving ? "Saving..." : form.id ? "Save Changes" : "Upload Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        open={Boolean(pendingDeleteProduct)}
        title="Delete Product"
        message={`Are you sure you want to permanently delete "${pendingDeleteProduct?.name || ""}"? This will remove it from your live storefront.`}
        confirmLabel="Yes, Delete Product"
        loading={deletingProduct}
        onCancel={() => setPendingDeleteProduct(null)}
        onConfirm={confirmDeleteProduct}
      />

      <ConfirmModal
        open={pendingDeleteImageIdx !== null}
        title="Remove Image"
        message="Are you sure you want to remove this product image?"
        confirmLabel="Yes, Remove Image"
        onCancel={() => setPendingDeleteImageIdx(null)}
        onConfirm={() => {
          if (pendingDeleteImageIdx !== null) {
            setForm((p) => ({
              ...p,
              images: p.images.filter((_, i) => i !== pendingDeleteImageIdx),
            }));
            setPendingDeleteImageIdx(null);
          }
        }}
      />

      {successPopup && (
        <div
          className="fixed inset-0 z-[130] bg-black/60 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setSuccessPopup(null)}
        >
          <div
            className="w-full max-w-md bg-ivory border border-gold/60 shadow-2xl p-6 sm:p-7 text-center space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-emerald-700" />
            </div>
            <div className="space-y-1.5">
              <p className="text-[11px] uppercase tracking-[0.2em] text-gold-deep font-semibold">
                Action Completed
              </p>
              <h3 className="font-serif text-xl uppercase tracking-[0.06em] text-espresso">
                {successPopup.title}
              </h3>
              <p className="text-sm text-espresso-light leading-relaxed">
                {successPopup.message}
              </p>
              {successPopup.detail && (
                <p className="text-[11px] text-taupe pt-1">{successPopup.detail}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => setSuccessPopup(null)}
              className="w-full sm:w-auto px-8 py-2.5 bg-espresso text-gold-light hover:bg-gold-deep hover:text-ivory text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
            >
              OK, Got It
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
