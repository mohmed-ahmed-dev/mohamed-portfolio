import { useMemo } from "react";
import {
  FolderKanban,
  CheckCircle2,
  FileEdit,
  Star,
  Tags,
  Plus,
  ArrowRight,
  ExternalLink,
  Milestone,
  ShieldCheck,
  HardDrive,
  Database,
} from "lucide-react";
import type { Project, Category, Experience } from "@/lib/types";
import type { AdminTab } from "./AdminLayout";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { isSupabaseConfigured } from "@/lib/supabase";

interface OverviewTabProps {
  projects: Project[];
  categories: Category[];
  experiences: Experience[];
  onSelectTab: (tab: AdminTab) => void;
  onOpenProjectForm: (project?: Project) => void;
}

export function OverviewTab({
  projects,
  categories,
  experiences,
  onSelectTab,
  onOpenProjectForm,
}: OverviewTabProps) {
  const { lang, tr } = useLang();

  const stats = useMemo(() => {
    const total = projects.length;
    const published = projects.filter((p) => p.status === "published").length;
    const drafts = projects.filter((p) => p.status === "draft").length;
    const featured = projects.filter((p) => p.featured).length;
    const totalCategories = categories.filter((c) => c.id !== "all").length;
    const totalExperiences = experiences.length;

    return { total, published, drafts, featured, totalCategories, totalExperiences };
  }, [projects, categories, experiences]);

  const recentProjects = useMemo(() => {
    return [...projects].slice(0, 5);
  }, [projects]);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
            {lang === "ar" ? "لوحة التحكم والإدارة" : "Dashboard Overview"}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {lang === "ar"
              ? "مرحباً بك! يمكنك إدارة مشاريعك، تصنيفاتها، محتوى سيرتك الذاتية وتحديث الموقع فورياً."
              : "Welcome back! Manage your portfolio projects, categories, journey timeline, and live content."}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onOpenProjectForm()}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-md transition-all hover:opacity-90 active:scale-95"
          >
            <Plus className="size-4" />
            <span>{lang === "ar" ? "إضافة مشروع جديد" : "Add Project"}</span>
          </button>
        </div>
      </div>

      {/* Storage Notification Banner */}
      <div className="rounded-2xl border border-border/80 bg-card/60 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 backdrop-blur-sm">
        <div className="flex items-start sm:items-center gap-3">
          <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0">
            {isSupabaseConfigured() ? <Database className="size-5" /> : <HardDrive className="size-5 text-cyan" />}
          </div>
          <div>
            <h4 className="font-semibold text-sm sm:text-base text-foreground">
              {isSupabaseConfigured()
                ? lang === "ar"
                  ? "متصل بقاعدة بيانات Supabase السحابية"
                  : "Connected to Supabase Cloud Database"
                : lang === "ar"
                  ? "محرك التخزين المحلي النشط (Resilient Local Engine)"
                  : "Resilient Local Persistence Active"}
            </h4>
            <p className="text-xs text-muted-foreground mt-0.5">
              {isSupabaseConfigured()
                ? "Changes persist directly to your remote PostgreSQL tables and Supabase storage."
                : "All edits, additions, and image uploads persist instantly in your browser storage. You can configure Supabase at any time via .env."}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => onSelectTab("settings")}
            className="text-xs font-medium px-3 py-1.5 rounded-lg border border-border hover:bg-muted text-foreground transition-colors"
          >
            {lang === "ar" ? "إعدادات الربط والنسخ" : "Settings & Sync"}
          </button>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="rounded-2xl border border-border/80 bg-card/50 p-5 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
              {lang === "ar" ? "إجمالي المشاريع" : "Total Projects"}
            </span>
            <FolderKanban className="size-4 text-primary" />
          </div>
          <p className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-3">
            {stats.total}
          </p>
          <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="text-emerald-400 font-medium">{stats.published} live</span>
            <span>·</span>
            <span>{stats.drafts} drafts</span>
          </div>
        </div>

        <div className="rounded-2xl border border-border/80 bg-card/50 p-5 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
              {lang === "ar" ? "المشاريع المنشورة" : "Published"}
            </span>
            <CheckCircle2 className="size-4 text-emerald-400" />
          </div>
          <p className="font-display text-3xl sm:text-4xl font-bold text-emerald-400 mt-3">
            {stats.published}
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            {lang === "ar" ? "ظاهرة لزوار الموقع" : "Visible on live portfolio"}
          </p>
        </div>

        <div className="rounded-2xl border border-border/80 bg-card/50 p-5 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
              {lang === "ar" ? "المشاريع المميزة" : "Featured"}
            </span>
            <Star className="size-4 text-accent" />
          </div>
          <p className="font-display text-3xl sm:text-4xl font-bold text-accent mt-3">
            {stats.featured}
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            {lang === "ar" ? "معروضة في الصدارة" : "Highlighted in showcase"}
          </p>
        </div>

        <div className="rounded-2xl border border-border/80 bg-card/50 p-5 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
              {lang === "ar" ? "التصنيفات والمحطات" : "Taxonomy & Journey"}
            </span>
            <Tags className="size-4 text-cyan" />
          </div>
          <p className="font-display text-3xl sm:text-4xl font-bold text-cyan mt-3">
            {stats.totalCategories}
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            {stats.totalExperiences} {lang === "ar" ? "محطات مسيرة مهنية" : "career milestones"}
          </p>
        </div>
      </div>

      {/* Quick Actions & Recent Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        {/* Recent Projects Table */}
        <div className="lg:col-span-2 rounded-2xl border border-border/80 bg-card/40 p-5 sm:p-6 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-lg font-semibold text-foreground">
              {lang === "ar" ? "أحدث المشاريع" : "Recent Projects"}
            </h3>
            <button
              onClick={() => onSelectTab("projects")}
              className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
            >
              <span>{lang === "ar" ? "عرض الكل وتعديل" : "Manage all"}</span>
              <ArrowRight className="size-3 rtl:-scale-x-100" />
            </button>
          </div>

          <div className="divide-y divide-border/60">
            {recentProjects.map((p) => (
              <div
                key={p.id}
                className="py-3 flex items-center justify-between gap-4 transition-colors hover:bg-card/70 px-2 rounded-xl"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="size-11 rounded-lg overflow-hidden border border-border bg-background shrink-0">
                    <img
                      src={p.image}
                      alt={tr(p.name)}
                      className="size-full object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-display font-medium text-sm text-foreground truncate">
                        {tr(p.name)}
                      </span>
                      {p.featured && (
                        <span className="rounded-full bg-accent/15 text-accent px-1.5 py-0.2 text-[10px] font-medium">
                          Featured
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground truncate">{tr(p.tagline)}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[11px] font-medium border",
                      p.status === "published"
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                        : "border-muted-foreground/30 bg-muted/40 text-muted-foreground",
                    )}
                  >
                    {p.status}
                  </span>
                  <button
                    onClick={() => onOpenProjectForm(p)}
                    className="p-1.5 rounded-lg border border-border hover:bg-muted text-foreground transition-colors"
                    title="Edit project"
                  >
                    <FileEdit className="size-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions Panel */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-border/80 bg-card/40 p-5 sm:p-6 backdrop-blur-sm">
            <h3 className="font-display text-lg font-semibold text-foreground mb-4">
              {lang === "ar" ? "إجراءات سريعة" : "Quick Actions"}
            </h3>

            <div className="space-y-2.5">
              <button
                onClick={() => onOpenProjectForm()}
                className="w-full flex items-center justify-between rounded-xl border border-border bg-background/50 p-3 text-sm font-medium hover:border-primary transition-all text-start"
              >
                <div className="flex items-center gap-3">
                  <Plus className="size-4 text-primary" />
                  <span>{lang === "ar" ? "إضافة مشروع جديد" : "Create New Project"}</span>
                </div>
                <ArrowRight className="size-4 text-muted-foreground rtl:-scale-x-100" />
              </button>

              <button
                onClick={() => onSelectTab("categories")}
                className="w-full flex items-center justify-between rounded-xl border border-border bg-background/50 p-3 text-sm font-medium hover:border-primary transition-all text-start"
              >
                <div className="flex items-center gap-3">
                  <Tags className="size-4 text-cyan" />
                  <span>{lang === "ar" ? "إدارة التصنيفات" : "Manage Categories"}</span>
                </div>
                <ArrowRight className="size-4 text-muted-foreground rtl:-scale-x-100" />
              </button>

              <button
                onClick={() => onSelectTab("experiences")}
                className="w-full flex items-center justify-between rounded-xl border border-border bg-background/50 p-3 text-sm font-medium hover:border-primary transition-all text-start"
              >
                <div className="flex items-center gap-3">
                  <Milestone className="size-4 text-accent" />
                  <span>{lang === "ar" ? "تعديل المسيرة والخبرات" : "Edit Career Timeline"}</span>
                </div>
                <ArrowRight className="size-4 text-muted-foreground rtl:-scale-x-100" />
              </button>

              <button
                onClick={() => onSelectTab("profile")}
                className="w-full flex items-center justify-between rounded-xl border border-border bg-background/50 p-3 text-sm font-medium hover:border-primary transition-all text-start"
              >
                <div className="flex items-center gap-3">
                  <ShieldCheck className="size-4 text-emerald-400" />
                  <span>{lang === "ar" ? "تحديث النبذة والبيانات" : "Update Profile & Bio"}</span>
                </div>
                <ArrowRight className="size-4 text-muted-foreground rtl:-scale-x-100" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

