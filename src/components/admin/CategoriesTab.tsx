import { useState } from "react";
import { Plus, Tags, FileEdit, Trash2, Check, X, AlertCircle } from "lucide-react";
import type { Category, Project } from "@/lib/types";
import { DataRepository } from "@/lib/data-repository";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface CategoriesTabProps {
  categories: Category[];
  projects: Project[];
  onRefresh: () => void;
}

export function CategoriesTab({ categories, projects, onRefresh }: CategoriesTabProps) {
  const { lang, tr } = useLang();
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  // Form State
  const [id, setId] = useState("");
  const [labelEn, setLabelEn] = useState("");
  const [labelAr, setLabelAr] = useState("");
  const [descEn, setDescEn] = useState("");
  const [descAr, setDescAr] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const startCreate = () => {
    setEditingCategory(null);
    setId("");
    setLabelEn("");
    setLabelAr("");
    setDescEn("");
    setDescAr("");
    setErrorMessage(null);
    setIsCreating(true);
  };

  const startEdit = (cat: Category) => {
    setIsCreating(false);
    setEditingCategory(cat);
    setId(cat.id);
    setLabelEn(cat.label.en);
    setLabelAr(cat.label.ar);
    setDescEn(cat.description?.en || "");
    setDescAr(cat.description?.ar || "");
    setErrorMessage(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!labelEn.trim() || !labelAr.trim()) {
      setErrorMessage("Please enter labels in both English and Arabic.");
      return;
    }
    const catId = editingCategory ? editingCategory.id : id.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "-");
    if (!catId) {
      setErrorMessage("Please specify a category identifier/slug.");
      return;
    }

    try {
      setSubmitting(true);
      setErrorMessage(null);
      await DataRepository.saveCategory({
        id: catId,
        slug: catId,
        label: { en: labelEn.trim(), ar: labelAr.trim() },
        description: { en: descEn.trim(), ar: descAr.trim() },
        orderIndex: editingCategory ? editingCategory.orderIndex : categories.length,
      });

      setIsCreating(false);
      setEditingCategory(null);
      onRefresh();
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to save category.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (catId: string) => {
    if (catId === "all") return;
    if (confirm(`Are you sure you want to delete category "${catId}"? Projects in this category will keep their current data.`)) {
      await DataRepository.deleteCategory(catId);
      onRefresh();
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
            {lang === "ar" ? "إدارة التصنيفات" : "Categories Management"}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {lang === "ar"
              ? "تنظيم أقسام وتصنيفات الأعمال في المعرض وتحديد مسمياتها ثنائية اللغة."
              : "Group your projects into distinct client-facing classifications."}
          </p>
        </div>

        <button
          onClick={startCreate}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-md hover:opacity-90 active:scale-95 transition-all self-start sm:self-auto"
        >
          <Plus className="size-4" />
          <span>{lang === "ar" ? "إضافة تصنيف" : "Add Category"}</span>
        </button>
      </div>

      {/* Inline Create / Edit Modal */}
      {(isCreating || editingCategory) && (
        <div className="rounded-2xl border border-primary/40 bg-card p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-border/80 pb-3">
            <h3 className="font-display font-semibold text-base text-foreground">
              {editingCategory ? "Edit Category" : "Create New Category"}
            </h3>
            <button
              onClick={() => {
                setIsCreating(false);
                setEditingCategory(null);
              }}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          </div>

          {errorMessage && (
            <div className="rounded-lg border border-destructive/40 bg-destructive/10 p-2.5 text-xs text-destructive flex items-center gap-2">
              <AlertCircle className="size-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-mono uppercase text-muted-foreground block mb-1">
                  Category ID / Slug *
                </label>
                <input
                  type="text"
                  required
                  disabled={Boolean(editingCategory)}
                  value={id}
                  onChange={(e) => setId(e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, "-"))}
                  placeholder="e.g. mobile-apps"
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs font-mono text-foreground focus:outline-none focus:border-primary disabled:opacity-50"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-foreground block mb-1">
                  Label (English) *
                </label>
                <input
                  type="text"
                  required
                  value={labelEn}
                  onChange={(e) => setLabelEn(e.target.value)}
                  placeholder="e.g. Mobile Apps"
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary"
                />
              </div>

              <div dir="rtl">
                <label className="text-xs font-medium text-foreground block mb-1">
                  الاسم (بالعربية) *
                </label>
                <input
                  type="text"
                  required
                  value={labelAr}
                  onChange={(e) => setLabelAr(e.target.value)}
                  placeholder="مثال: تطبيقات الجوال"
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary font-sans"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-foreground block mb-1">
                  Description (English)
                </label>
                <input
                  type="text"
                  value={descEn}
                  onChange={(e) => setDescEn(e.target.value)}
                  placeholder="Short description of this category"
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary"
                />
              </div>
              <div dir="rtl">
                <label className="text-xs font-medium text-foreground block mb-1">
                  الوصف (بالعربية)
                </label>
                <input
                  type="text"
                  value={descAr}
                  onChange={(e) => setDescAr(e.target.value)}
                  placeholder="وصف مختصر لمجال هذا التصنيف"
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setIsCreating(false);
                  setEditingCategory(null);
                }}
                className="rounded-lg border border-border px-3 py-1.5 text-xs text-muted-foreground hover:bg-muted"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-1.5 text-xs font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50"
              >
                <Check className="size-3.5" />
                <span>{submitting ? "Saving..." : "Save Category"}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((c) => {
          const count = c.id === "all" ? projects.length : projects.filter((p) => p.category === c.id).length;
          return (
            <div
              key={c.id}
              className="rounded-2xl border border-border/80 bg-card/50 p-5 backdrop-blur-sm flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Tags className="size-4 text-cyan" />
                    <span className="font-mono text-xs text-muted-foreground">#{c.id}</span>
                  </div>
                  <span className="rounded-full bg-primary/10 text-primary px-2 py-0.5 font-mono text-xs font-semibold">
                    {count} {count === 1 ? "project" : "projects"}
                  </span>
                </div>

                <h3 className="font-display font-semibold text-base sm:text-lg text-foreground mt-3">
                  {c.label.en} · <span className="font-normal font-sans text-sm">{c.label.ar}</span>
                </h3>

                {c.description?.en && (
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                    {lang === "ar" ? c.description.ar : c.description.en}
                  </p>
                )}
              </div>

              {c.id !== "all" && (
                <div className="flex items-center justify-end gap-2 border-t border-border/60 pt-3">
                  <button
                    onClick={() => startEdit(c)}
                    className="p-1.5 rounded-lg border border-border hover:bg-muted text-foreground transition-colors"
                    title="Edit category"
                  >
                    <FileEdit className="size-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(c.id)}
                    className="p-1.5 rounded-lg border border-destructive/30 hover:bg-destructive hover:text-destructive-foreground text-destructive transition-colors"
                    title="Delete category"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

