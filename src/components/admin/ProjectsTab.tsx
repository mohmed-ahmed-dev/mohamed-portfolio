import { useState, useMemo } from "react";
import {
  Search,
  Plus,
  Star,
  CheckCircle2,
  FileEdit,
  Trash2,
  ExternalLink,
  ArrowUp,
  ArrowDown,
  Eye,
  Filter,
} from "lucide-react";
import type { Project, Category } from "@/lib/types";
import { DataRepository } from "@/lib/data-repository";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface ProjectsTabProps {
  projects: Project[];
  categories: Category[];
  onOpenProjectForm: (project?: Project) => void;
  onRefresh: () => void;
}

export function ProjectsTab({
  projects,
  categories,
  onOpenProjectForm,
  onRefresh,
}: ProjectsTabProps) {
  const { lang, tr } = useLang();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "draft" | "featured">("all");
  const [projectToDelete, setProjectToDelete] = useState<Project | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Filtered and searched list
  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      // Search match
      const query = search.toLowerCase().trim();
      const matchSearch =
        !query ||
        p.name.en.toLowerCase().includes(query) ||
        p.name.ar.includes(query) ||
        p.tagline?.en.toLowerCase().includes(query) ||
        p.tagline?.ar.includes(query) ||
        p.tech.some((t) => t.toLowerCase().includes(query));

      // Category match
      const matchCategory = selectedCategory === "all" || p.category === selectedCategory;

      // Status match
      let matchStatus = true;
      if (statusFilter === "published") matchStatus = p.status === "published";
      if (statusFilter === "draft") matchStatus = p.status === "draft";
      if (statusFilter === "featured") matchStatus = Boolean(p.featured);

      return matchSearch && matchCategory && matchStatus;
    });
  }, [projects, search, selectedCategory, statusFilter]);

  // Quick toggle publication status
  const handleToggleStatus = async (p: Project) => {
    const nextStatus = p.status === "published" ? "draft" : "published";
    await DataRepository.saveProject({
      ...p,
      status: nextStatus,
    });
    onRefresh();
  };

  // Quick toggle featured status
  const handleToggleFeatured = async (p: Project) => {
    await DataRepository.saveProject({
      ...p,
      featured: !p.featured,
    });
    onRefresh();
  };

  // Move project order up / down
  const handleMoveOrder = async (index: number, direction: "up" | "down") => {
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= projects.length) return;

    const list = [...projects];
    const itemA = list[index]!;
    const itemB = list[targetIndex]!;

    list[index] = itemB;
    list[targetIndex] = itemA;

    const ids = list.map((p) => p.id);
    await DataRepository.reorderProjects(ids);
    onRefresh();
  };

  // Confirm delete handler
  const handleDelete = async () => {
    if (!projectToDelete) return;
    try {
      setIsDeleting(true);
      await DataRepository.deleteProject(projectToDelete.id);
      setProjectToDelete(null);
      onRefresh();
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
            {lang === "ar" ? "إدارة المشاريع (CRUD)" : "Project Management"}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {lang === "ar"
              ? "إضافة وتعديل وحذف المشاريع، وتغيير الترتيب وحالة النشر فورياً."
              : "Create, edit, reorder, feature, and publish your showcased projects."}
          </p>
        </div>

        <button
          onClick={() => onOpenProjectForm()}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-md hover:opacity-90 active:scale-95 transition-all self-start sm:self-auto"
        >
          <Plus className="size-4" />
          <span>{lang === "ar" ? "إضافة مشروع" : "Add Project"}</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 p-4 rounded-2xl border border-border/80 bg-card/50 backdrop-blur-sm">
        {/* Search */}
        <div className="md:col-span-5 relative">
          <Search className="absolute start-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={lang === "ar" ? "ابحث باسم المشروع أو التقنية..." : "Search title, tagline, or tech..."}
            className="w-full rounded-xl border border-border bg-background ps-9 pe-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary"
          />
        </div>

        {/* Category Filter */}
        <div className="md:col-span-4">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary"
          >
            <option value="all">
              {lang === "ar" ? "جميع التصنيفات" : "All Categories"} ({projects.length})
            </option>
            {categories
              .filter((c) => c.id !== "all")
              .map((c) => {
                const count = projects.filter((p) => p.category === c.id).length;
                return (
                  <option key={c.id} value={c.id}>
                    {c.label.en} / {c.label.ar} ({count})
                  </option>
                );
              })}
          </select>
        </div>

        {/* Status Filter */}
        <div className="md:col-span-3">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary"
          >
            <option value="all">All Statuses</option>
            <option value="published">Published Only</option>
            <option value="draft">Drafts Only</option>
            <option value="featured">Featured Only</option>
          </select>
        </div>
      </div>

      {/* Projects List View */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border p-12 text-center bg-card/30">
          <p className="text-muted-foreground text-sm">
            {lang === "ar"
              ? "لم يتم العثور على أي مشاريع مطابقة لمعايير البحث."
              : "No projects match the selected filters or search terms."}
          </p>
          <button
            onClick={() => {
              setSearch("");
              setSelectedCategory("all");
              setStatusFilter("all");
            }}
            className="mt-3 text-xs text-primary font-medium hover:underline"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="rounded-2xl border border-border/80 bg-card/40 overflow-hidden backdrop-blur-sm divide-y divide-border/60">
          {filteredProjects.map((p, idx) => (
            <div
              key={p.id}
              className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors hover:bg-card/70"
            >
              {/* Left Column: Image, Info, Tech */}
              <div className="flex items-start gap-4 min-w-0">
                <div className="size-16 sm:size-20 rounded-xl overflow-hidden border border-border bg-background shrink-0 shadow-sm relative group">
                  <img
                    src={p.image}
                    alt={tr(p.name)}
                    className="size-full object-cover object-top"
                  />
                  {p.featured && (
                    <div className="absolute top-1 start-1 size-5 rounded-full bg-accent text-accent-foreground grid place-items-center shadow">
                      <Star className="size-3 fill-current" />
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display font-semibold text-base sm:text-lg text-foreground truncate">
                      {tr(p.name)}
                    </span>
                    <span className="text-xs font-mono text-muted-foreground opacity-70">
                      ({p.slug})
                    </span>
                    <span className="rounded-full border border-border bg-background px-2 py-0.5 text-[11px] text-muted-foreground">
                      {categories.find((c) => c.id === p.category)?.label.en || p.category}
                    </span>
                  </div>

                  <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                    {tr(p.tagline)}
                  </p>

                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {p.tech.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-border/70 bg-card px-2 py-0.5 text-[10px] font-mono text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                    {p.tech.length > 4 && (
                      <span className="text-[10px] font-mono text-muted-foreground opacity-75 self-center">
                        +{p.tech.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column: Order, Status Toggle, Actions */}
              <div className="flex items-center justify-between md:justify-end gap-3 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-border/40">
                {/* Order mover */}
                <div className="flex items-center gap-1 border border-border rounded-lg bg-background p-0.5">
                  <button
                    onClick={() => handleMoveOrder(idx, "up")}
                    disabled={idx === 0}
                    className="p-1 rounded hover:bg-muted text-muted-foreground disabled:opacity-30"
                    title="Move Up"
                  >
                    <ArrowUp className="size-3.5" />
                  </button>
                  <button
                    onClick={() => handleMoveOrder(idx, "down")}
                    disabled={idx === filteredProjects.length - 1}
                    className="p-1 rounded hover:bg-muted text-muted-foreground disabled:opacity-30"
                    title="Move Down"
                  >
                    <ArrowDown className="size-3.5" />
                  </button>
                </div>

                {/* Featured Toggle */}
                <button
                  onClick={() => handleToggleFeatured(p)}
                  className={cn(
                    "p-2 rounded-lg border transition-colors",
                    p.featured
                      ? "border-accent/40 bg-accent/15 text-accent"
                      : "border-border text-muted-foreground hover:text-foreground",
                  )}
                  title={p.featured ? "Unmark as Featured" : "Mark as Featured"}
                >
                  <Star className={cn("size-4", p.featured && "fill-current")} />
                </button>

                {/* Publication Status Toggle */}
                <button
                  onClick={() => handleToggleStatus(p)}
                  className={cn(
                    "px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors inline-flex items-center gap-1.5",
                    p.status === "published"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                      : "border-muted-foreground/30 bg-muted/40 text-muted-foreground",
                  )}
                  title="Click to toggle publication"
                >
                  <span className={cn("size-2 rounded-full", p.status === "published" ? "bg-emerald-400" : "bg-muted-foreground")} />
                  <span>{p.status === "published" ? "Live" : "Draft"}</span>
                </button>

                {/* Dedicated Case Study View Link */}
                <a
                  href={`/projects/${p.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg border border-border hover:border-primary text-muted-foreground hover:text-primary transition-colors"
                  title="View Dedicated Project Page"
                >
                  <Eye className="size-4" />
                </a>

                {/* Edit Button */}
                <button
                  onClick={() => onOpenProjectForm(p)}
                  className="p-2 rounded-lg border border-border hover:bg-muted text-foreground transition-colors"
                  title="Edit Project Details"
                >
                  <FileEdit className="size-4" />
                </button>

                {/* Delete Button */}
                <button
                  onClick={() => setProjectToDelete(p)}
                  className="p-2 rounded-lg border border-destructive/30 hover:bg-destructive hover:text-destructive-foreground text-destructive transition-colors"
                  title="Delete Project"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {projectToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl">
            <h3 className="font-display text-lg font-bold text-foreground">
              {lang === "ar" ? "تأكيد حذف المشروع" : "Delete Project Confirmation"}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              {lang === "ar"
                ? `هل أنت متأكد من حذف مشروع "${tr(projectToDelete.name)}" نهائياً؟ لن يظهر في الموقع العام.`
                : `Are you sure you want to permanently delete "${tr(projectToDelete.name)}"? This action removes it from your live portfolio.`}
            </p>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setProjectToDelete(null)}
                className="rounded-xl border border-border px-4 py-2 text-xs font-medium hover:bg-muted"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={isDeleting}
                className="rounded-xl bg-destructive px-4 py-2 text-xs font-medium text-destructive-foreground hover:opacity-90 disabled:opacity-50"
              >
                {isDeleting ? "Deleting..." : "Delete Permanently"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

