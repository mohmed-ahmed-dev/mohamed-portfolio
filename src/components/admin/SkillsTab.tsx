import { useState } from "react";
import { Plus, Cpu, FileEdit, Trash2, Check, X } from "lucide-react";
import type { SkillGroup } from "@/lib/types";
import { DataRepository } from "@/lib/data-repository";
import { useLang } from "@/lib/i18n";

interface SkillsTabProps {
  skills: SkillGroup[];
  onRefresh: () => void;
}

export function SkillsTab({ skills, onRefresh }: SkillsTabProps) {
  const { lang, tr } = useLang();
  const [editingGroup, setEditingGroup] = useState<SkillGroup | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  // Form State
  const [groupEn, setGroupEn] = useState("");
  const [groupAr, setGroupAr] = useState("");
  const [items, setItems] = useState<string[]>([]);
  const [newItem, setNewItem] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const startCreate = () => {
    setEditingGroup(null);
    setGroupEn("");
    setGroupAr("");
    setItems([]);
    setNewItem("");
    setIsCreating(true);
  };

  const startEdit = (g: SkillGroup) => {
    setIsCreating(false);
    setEditingGroup(g);
    setGroupEn(g.group.en);
    setGroupAr(g.group.ar);
    setItems([...g.items]);
    setNewItem("");
  };

  const addItem = () => {
    if (newItem.trim() && !items.includes(newItem.trim())) {
      setItems([...items, newItem.trim()]);
      setNewItem("");
    }
  };

  const removeItem = (item: string) => {
    setItems(items.filter((i) => i !== item));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!groupEn.trim() || !groupAr.trim()) return;

    try {
      setSubmitting(true);
      const id = editingGroup ? editingGroup.id : `skill-${Date.now()}`;
      await DataRepository.saveSkillGroup({
        id,
        orderIndex: editingGroup ? editingGroup.orderIndex : skills.length,
        group: { en: groupEn.trim(), ar: groupAr.trim() },
        items,
      });

      setIsCreating(false);
      setEditingGroup(null);
      onRefresh();
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this technical skill group?")) {
      await DataRepository.deleteSkillGroup(id);
      onRefresh();
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
            {lang === "ar" ? "المهارات والقدرات التقنية" : "Skills & Technical Stack"}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {lang === "ar"
              ? "إدارة مجموعات المهارات البرمجية والأدوات التي تظهر في قسم القدرات التقنية."
              : "Organize technologies into functional groups displayed in the capabilities section."}
          </p>
        </div>

        <button
          onClick={startCreate}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-md hover:opacity-90 active:scale-95 transition-all self-start sm:self-auto"
        >
          <Plus className="size-4" />
          <span>{lang === "ar" ? "إضافة مجموعة مهارات" : "Add Skill Group"}</span>
        </button>
      </div>

      {/* Inline Create / Edit Box */}
      {(isCreating || editingGroup) && (
        <div className="rounded-2xl border border-primary/40 bg-card p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-border/80 pb-3">
            <h3 className="font-display font-semibold text-base text-foreground">
              {editingGroup ? "Edit Skill Group" : "Create Skill Group"}
            </h3>
            <button
              onClick={() => {
                setIsCreating(false);
                setEditingGroup(null);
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
                  Group Title (English) *
                </label>
                <input
                  type="text"
                  required
                  value={groupEn}
                  onChange={(e) => setGroupEn(e.target.value)}
                  placeholder="e.g. Front-end engineering"
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary"
                />
              </div>
              <div dir="rtl">
                <label className="text-xs font-medium text-foreground block mb-1">
                  عنوان المجموعة (بالعربية) *
                </label>
                <input
                  type="text"
                  required
                  value={groupAr}
                  onChange={(e) => setGroupAr(e.target.value)}
                  placeholder="مثال: تطوير الواجهات"
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary font-sans"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-foreground block mb-1">
                Add Skill Items
              </label>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={newItem}
                  onChange={(e) => setNewItem(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addItem();
                    }
                  }}
                  placeholder="e.g. TypeScript, Vue.js, Tailwind CSS..."
                  className="flex-1 rounded-lg border border-border bg-background px-3 py-1.5 text-xs text-foreground focus:outline-none focus:border-primary"
                />
                <button
                  type="button"
                  onClick={addItem}
                  className="rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:opacity-90"
                >
                  Add
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {items.map((i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 text-xs text-foreground"
                  >
                    <span>{i}</span>
                    <button
                      type="button"
                      onClick={() => removeItem(i)}
                      className="hover:text-destructive"
                    >
                      <X className="size-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setIsCreating(false);
                  setEditingGroup(null);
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
                <span>{submitting ? "Saving..." : "Save Group"}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Skill Groups Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {skills.map((sg) => (
          <div
            key={sg.id}
            className="rounded-2xl border border-border/80 bg-card/40 p-5 backdrop-blur-sm flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-border/60 pb-3">
                <div className="flex items-center gap-2">
                  <Cpu className="size-4 text-accent" />
                  <h3 className="font-display font-semibold text-sm text-foreground">
                    {tr(sg.group)}
                  </h3>
                </div>
              </div>

              <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
                {sg.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-foreground/85">
                    <span className="size-1 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-border/60 pt-3">
              <button
                onClick={() => startEdit(sg)}
                className="p-1.5 rounded-lg border border-border hover:bg-muted text-foreground transition-colors"
                title="Edit Skill Group"
              >
                <FileEdit className="size-3.5" />
              </button>
              <button
                onClick={() => handleDelete(sg.id)}
                className="p-1.5 rounded-lg border border-destructive/30 hover:bg-destructive hover:text-destructive-foreground text-destructive transition-colors"
                title="Delete Skill Group"
              >
                <Trash2 className="size-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

