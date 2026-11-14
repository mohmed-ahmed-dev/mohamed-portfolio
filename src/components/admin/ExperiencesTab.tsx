import { useState } from "react";
import { Plus, Milestone, FileEdit, Trash2, ArrowUp, ArrowDown, Check, X, Sparkles } from "lucide-react";
import type { Experience } from "@/lib/types";
import { DataRepository } from "@/lib/data-repository";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface ExperiencesTabProps {
  experiences: Experience[];
  onRefresh: () => void;
}

export function ExperiencesTab({ experiences, onRefresh }: ExperiencesTabProps) {
  const { lang, tr } = useLang();
  const [editingItem, setEditingItem] = useState<Experience | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  // Form State
  const [dateEn, setDateEn] = useState("");
  const [dateAr, setDateAr] = useState("");
  const [roleEn, setRoleEn] = useState("");
  const [roleAr, setRoleAr] = useState("");
  const [orgEn, setOrgEn] = useState("");
  const [orgAr, setOrgAr] = useState("");
  const [textEn, setTextEn] = useState("");
  const [textAr, setTextAr] = useState("");
  const [highlight, setHighlight] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const startCreate = () => {
    setEditingItem(null);
    setDateEn("");
    setDateAr("");
    setRoleEn("");
    setRoleAr("");
    setOrgEn("");
    setOrgAr("");
    setTextEn("");
    setTextAr("");
    setHighlight(false);
    setIsCreating(true);
  };

  const startEdit = (item: Experience) => {
    setIsCreating(false);
    setEditingItem(item);
    setDateEn(item.date.en);
    setDateAr(item.date.ar);
    setRoleEn(item.role.en);
    setRoleAr(item.role.ar);
    setOrgEn(item.org.en);
    setOrgAr(item.org.ar);
    setTextEn(item.text.en);
    setTextAr(item.text.ar);
    setHighlight(Boolean(item.highlight));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!roleEn.trim() || !roleAr.trim()) return;

    try {
      setSubmitting(true);
      const id = editingItem ? editingItem.id : `exp-${Date.now()}`;
      await DataRepository.saveExperience({
        id,
        orderIndex: editingItem ? editingItem.orderIndex : experiences.length,
        date: { en: dateEn.trim(), ar: dateAr.trim() },
        role: { en: roleEn.trim(), ar: roleAr.trim() },
        org: { en: orgEn.trim(), ar: orgAr.trim() },
        text: { en: textEn.trim(), ar: textAr.trim() },
        highlight,
      });

      setIsCreating(false);
      setEditingItem(null);
      onRefresh();
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this career milestone?")) {
      await DataRepository.deleteExperience(id);
      onRefresh();
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
            {lang === "ar" ? "المسيرة المهنية والخبرات" : "Career Journey Timeline"}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {lang === "ar"
              ? "إدارة المحطات المهنية، الأدوار الوظيفية، الشركات والمؤسسات والسنوات."
              : "Manage the milestones, roles, and narrative that shaped your craft."}
          </p>
        </div>

        <button
          onClick={startCreate}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-md hover:opacity-90 active:scale-95 transition-all self-start sm:self-auto"
        >
          <Plus className="size-4" />
          <span>{lang === "ar" ? "إضافة محطة" : "Add Milestone"}</span>
        </button>
      </div>

      {/* Inline Create / Edit Box */}
      {(isCreating || editingItem) && (
        <div className="rounded-2xl border border-primary/40 bg-card p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-border/80 pb-3">
            <h3 className="font-display font-semibold text-base text-foreground">
              {editingItem ? "Edit Career Milestone" : "Add Career Milestone"}
            </h3>
            <button
              onClick={() => {
                setIsCreating(false);
                setEditingItem(null);
              }}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-foreground block mb-1">
                  Date Range (English) *
                </label>
                <input
                  type="text"
                  required
                  value={dateEn}
                  onChange={(e) => setDateEn(e.target.value)}
                  placeholder="e.g. Jan 2023 — present"
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary"
                />
              </div>
              <div dir="rtl">
                <label className="text-xs font-medium text-foreground block mb-1">
                  الفترة الزمنية (بالعربية) *
                </label>
                <input
                  type="text"
                  required
                  value={dateAr}
                  onChange={(e) => setDateAr(e.target.value)}
                  placeholder="مثال: يناير ٢٠٢٣ — الآن"
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary font-sans"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-foreground block mb-1">
                  Role / Title (English) *
                </label>
                <input
                  type="text"
                  required
                  value={roleEn}
                  onChange={(e) => setRoleEn(e.target.value)}
                  placeholder="e.g. Independent Front-End Developer"
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary"
                />
              </div>
              <div dir="rtl">
                <label className="text-xs font-medium text-foreground block mb-1">
                  المسمى / الدور (بالعربية) *
                </label>
                <input
                  type="text"
                  required
                  value={roleAr}
                  onChange={(e) => setRoleAr(e.target.value)}
                  placeholder="مثال: مطوّر واجهات مستقل"
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary font-sans"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-foreground block mb-1">
                  Organization / Company (English)
                </label>
                <input
                  type="text"
                  value={orgEn}
                  onChange={(e) => setOrgEn(e.target.value)}
                  placeholder="e.g. Varixo Technology"
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary"
                />
              </div>
              <div dir="rtl">
                <label className="text-xs font-medium text-foreground block mb-1">
                  الشركة / المؤسسة (بالعربية)
                </label>
                <input
                  type="text"
                  value={orgAr}
                  onChange={(e) => setOrgAr(e.target.value)}
                  placeholder="مثال: Varixo Technology"
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary font-sans"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-foreground block mb-1">
                  Description & Impact (English)
                </label>
                <textarea
                  rows={3}
                  value={textEn}
                  onChange={(e) => setTextEn(e.target.value)}
                  placeholder="Summary of responsibilities and achievements..."
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary"
                />
              </div>
              <div dir="rtl">
                <label className="text-xs font-medium text-foreground block mb-1">
                  التفاصيل والإنجاز (بالعربية)
                </label>
                <textarea
                  rows={3}
                  value={textAr}
                  onChange={(e) => setTextAr(e.target.value)}
                  placeholder="شرح للمهام والمسؤوليات وأثر العمل المنجز..."
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary font-sans"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="highlight"
                checked={highlight}
                onChange={(e) => setHighlight(e.target.checked)}
                className="size-4 rounded border-border text-primary focus:ring-primary"
              />
              <label htmlFor="highlight" className="text-xs font-medium text-foreground cursor-pointer flex items-center gap-1.5">
                <Sparkles className="size-3.5 text-accent" />
                <span>Highlight Card on Public Website (Distinctive Glow Styling)</span>
              </label>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setIsCreating(false);
                  setEditingItem(null);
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
                <span>{submitting ? "Saving..." : "Save Milestone"}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Timeline Steps */}
      <div className="space-y-3">
        {experiences.map((exp, idx) => (
          <div
            key={exp.id}
            className={cn(
              "rounded-2xl border p-5 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4",
              exp.highlight
                ? "border-primary/50 bg-primary/5 shadow-md"
                : "border-border/80 bg-card/40 hover:bg-card/70",
            )}
          >
            <div className="space-y-1 min-w-0 flex-1">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-medium text-accent">
                  {tr(exp.date)}
                </span>
                {exp.highlight && (
                  <span className="rounded-full bg-accent/20 text-accent px-2 py-0.5 text-[10px] font-semibold">
                    Current Milestone
                  </span>
                )}
              </div>

              <h3 className="font-display font-semibold text-lg text-foreground">
                {tr(exp.role)} · <span className="font-sans text-sm text-primary font-normal">{tr(exp.org)}</span>
              </h3>

              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                {tr(exp.text)}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
              <button
                onClick={() => startEdit(exp)}
                className="p-2 rounded-lg border border-border hover:bg-muted text-foreground transition-colors"
                title="Edit Milestone"
              >
                <FileEdit className="size-4" />
              </button>
              <button
                onClick={() => handleDelete(exp.id)}
                className="p-2 rounded-lg border border-destructive/30 hover:bg-destructive hover:text-destructive-foreground text-destructive transition-colors"
                title="Delete Milestone"
              >
                <Trash2 className="size-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

