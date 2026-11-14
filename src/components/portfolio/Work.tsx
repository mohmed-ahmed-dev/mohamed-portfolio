import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Github, X, Eye, Sparkles } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/dialog";
import { useProjects, useCategories } from "@/lib/data-repository";
import type { Project } from "@/lib/types";
import { t } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

function Shot({ p, className }: { p: Project; className?: string }) {
  const { tr } = useLang();
  if (p.image) {
    return (
      <img
        src={p.image}
        alt={tr(p.name)}
        loading="lazy"
        className={cn(
          "h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]",
          className,
        )}
      />
    );
  }
  // Typographic fallback cover
  const domain = p.demo ? p.demo.replace(/^https?:\/\//, "").replace(/\/$/, "") : "";
  return (
    <div className={cn("bg-studio flex h-full w-full flex-col justify-between bg-card p-6 sm:p-8", className)}>
      <span className="eyebrow text-cyan" dir="ltr">{domain}</span>
      <span className="font-display text-3xl font-semibold text-foreground sm:text-5xl md:text-6xl">
        {tr(p.name)}
      </span>
      <span className="font-mono text-xs text-muted-foreground">{p.tech.slice(0, 3).join(" · ")}</span>
    </div>
  );
}

function Browser({ p, className }: { p: Project; className?: string }) {
  const domain = p.demo ? p.demo.replace(/^https?:\/\//, "").replace(/\/$/, "") : "";
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl bg-card border border-border/80 shadow-shot transition-all duration-500 hover:shadow-2xl hover:border-primary/40",
        className,
      )}
    >
      <div
        className="flex items-center gap-1.5 border-b border-border/80 bg-background/60 px-3.5 py-2.5 backdrop-blur-sm"
        dir="ltr"
      >
        <span className="size-2.5 rounded-full bg-destructive/60" />
        <span className="size-2.5 rounded-full bg-accent/60" />
        <span className="size-2.5 rounded-full bg-cyan/60" />
        <span className="ms-3 truncate font-mono text-[11px] text-muted-foreground">{domain}</span>
      </div>
      <div className="aspect-[16/10] overflow-hidden bg-background">
        <Shot p={p} />
      </div>
    </div>
  );
}

export function Work() {
  const { tr, lang } = useLang();
  const [selectedCat, setSelectedCat] = useState("all");
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  // Dynamic Data Repository Fetching (Only published projects on public site)
  const { projects: allPublishedProjects, loading } = useProjects({ includeDrafts: false });
  const categories = useCategories();

  // Filter list
  const list = allPublishedProjects.filter(
    (p) => selectedCat === "all" || p.category === selectedCat,
  );

  // Featured lead project (or first project)
  const lead = list.find((p) => p.featured) || list[0];
  const rest = lead ? list.filter((p) => p.id !== lead.id) : list;

  return (
    <section id="work" className="bg-studio grain relative overflow-hidden py-24 sm:py-28 md:py-36">
      {/* Decorative ambient gradients */}
      <div className="pointer-events-none absolute -top-40 end-0 size-[450px] rounded-full bg-accent/10 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-10 start-0 size-[500px] rounded-full bg-primary/10 blur-[150px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        {/* Section Header */}
        <div className="reveal grid gap-6 md:grid-cols-12 md:items-end md:gap-10">
          <div className="md:col-span-7">
            <p className="eyebrow text-cyan">{tr(t.work.eyebrow)}</p>
            <h2 className="font-display text-section mt-4 font-semibold text-foreground">
              {tr(t.work.title)} <span className="font-serif-accent text-primary">{tr(t.work.titleEm)}</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base md:col-span-5 md:justify-self-end">
            {tr(t.work.sub)}
          </p>
        </div>

        {/* Categories Tablist */}
        <div
          role="tablist"
          aria-label="Project categories"
          className="reveal mt-10 flex flex-wrap gap-2 border-b border-border/70 pb-4 sm:mt-14"
        >
          {categories.map((c) => {
            const count =
              c.id === "all"
                ? allPublishedProjects.length
                : allPublishedProjects.filter((p) => p.category === c.id).length;
            const isSelected = selectedCat === c.id;

            return (
              <button
                key={c.id}
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCat(c.id)}
                className={cn(
                  "cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-all sm:px-5 sm:py-2.5 sm:text-sm",
                  isSelected
                    ? "bg-foreground text-background shadow-md scale-105"
                    : "text-muted-foreground hover:bg-card hover:text-foreground",
                )}
              >
                {tr(c.label)} <sup className="font-mono text-[10px] opacity-75">{count}</sup>
              </button>
            );
          })}
        </div>

        {/* Loading state */}
        {loading && (
          <div className="py-20 text-center">
            <div className="size-8 rounded-full border-2 border-primary border-t-transparent animate-spin mx-auto mb-3" />
            <p className="text-xs font-mono text-muted-foreground">Loading showcase projects...</p>
          </div>
        )}

        {/* Empty state */}
        {!loading && list.length === 0 && (
          <div className="rounded-2xl border border-dashed border-border p-12 text-center my-12 bg-card/20">
            <p className="text-sm text-muted-foreground">
              {lang === "ar"
                ? "لا توجد مشاريع منشورة حالياً في هذا القسم."
                : "No published projects found in this category yet."}
            </p>
          </div>
        )}

        {/* Projects Gallery */}
        {!loading && list.length > 0 && (
          <div key={selectedCat} className="animate-in fade-in slide-in-from-bottom-3 duration-500">
            {/* Featured Lead Project Banner */}
            {lead && (
              <div className="group mt-10 grid w-full gap-6 text-start sm:mt-14 md:grid-cols-12 md:items-center md:gap-10 rounded-3xl border border-border/60 bg-card/20 p-4 sm:p-6 backdrop-blur-sm transition-all duration-300 hover:border-primary/40">
                <button
                  type="button"
                  onClick={() => setActiveModalProject(lead)}
                  className="cursor-pointer md:col-span-8 text-start"
                >
                  <Browser p={lead} />
                </button>

                <div className="md:col-span-4 flex flex-col justify-between h-full py-2">
                  <div>
                    <span className="font-mono text-xs font-medium text-accent flex items-center gap-1.5">
                      <Sparkles className="size-3.5 fill-current" />
                      <span>01 / {String(list.length).padStart(2, "0")} · {tr(t.work.featured)}</span>
                    </span>

                    <h3 className="font-display mt-3 text-2xl font-semibold text-foreground sm:text-3xl md:text-4xl">
                      {tr(lead.name)}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {tr(lead.tagline)}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {lead.tech.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-border bg-card px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveModalProject(lead)}
                      className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs sm:text-sm font-semibold text-primary-foreground shadow-md transition-all hover:opacity-90 active:scale-95"
                    >
                      <span>{tr(t.work.view)}</span>
                      <ArrowUpRight className="size-4 rtl:-scale-x-100" />
                    </button>

                    <Link
                      to="/projects/$slug"
                      params={{ slug: lead.slug || lead.id }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/50 px-4 py-2.5 text-xs font-medium text-foreground hover:bg-card transition-colors"
                    >
                      <Eye className="size-3.5" />
                      <span>{lang === "ar" ? "صفحة المشروع" : "Case Study"}</span>
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Rest of the Projects Grid (Balanced Responsive Columns) */}
            {rest.length > 0 && (
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
                {rest.map((p, i) => (
                  <div
                    key={p.id}
                    className="group rounded-2xl border border-border/60 bg-card/20 p-4 sm:p-5 backdrop-blur-sm transition-all duration-300 hover:border-primary/40 hover:-translate-y-1 flex flex-col justify-between"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => setActiveModalProject(p)}
                        className="w-full cursor-pointer text-start"
                      >
                        <Browser p={p} />
                      </button>

                      <div className="mt-4 flex items-start justify-between gap-4 sm:mt-5">
                        <div className="min-w-0 flex-1">
                          <span className="font-mono text-xs text-muted-foreground">
                            {String(i + 2).padStart(2, "0")}
                          </span>
                          <h3 className="font-display mt-1 text-xl font-semibold text-foreground sm:text-2xl">
                            {tr(p.name)}
                          </h3>
                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                            {tr(p.tagline)}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => setActiveModalProject(p)}
                          className="grid size-10 shrink-0 place-items-center rounded-full border border-border bg-card/60 transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground sm:size-11 cursor-pointer"
                          aria-label={`View ${tr(p.name)}`}
                        >
                          <ArrowUpRight className="size-4 rtl:-scale-x-100" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-border/60 pt-3">
                      <div className="flex flex-wrap gap-1.5">
                        {p.tech.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-border/70 bg-card px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <Link
                        to="/projects/$slug"
                        params={{ slug: p.slug || p.id }}
                        className="inline-flex items-center gap-1 text-xs font-medium text-cyan hover:underline"
                      >
                        <span>{lang === "ar" ? "التفاصيل" : "Case Study"}</span>
                        <ArrowUpRight className="size-3 rtl:-scale-x-100" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Interactive Project Quick Detail Modal */}
      <Dialog open={!!activeModalProject} onOpenChange={(o) => !o && setActiveModalProject(null)}>
        <DialogContent className="max-h-[92vh] max-w-4xl overflow-y-auto border-border bg-popover p-0 shadow-2xl sm:rounded-2xl [&>button]:hidden">
          {activeModalProject && (
            <>
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-background">
                <Shot p={activeModalProject} />
                <DialogClose
                  aria-label={lang === "ar" ? "إغلاق النافذة" : "Close modal"}
                  className="absolute end-4 top-4 grid size-10 place-items-center rounded-full bg-background/85 text-foreground backdrop-blur transition-transform hover:scale-105 active:scale-95"
                >
                  <X className="size-5" />
                </DialogClose>
              </div>

              <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-5 md:gap-10">
                <div className="md:col-span-3">
                  <p className="eyebrow text-cyan">{tr(activeModalProject.tagline)}</p>
                  <DialogTitle className="font-display mt-3 text-2xl font-semibold text-foreground sm:text-3xl md:text-4xl">
                    {tr(activeModalProject.name)}
                  </DialogTitle>
                  <DialogDescription className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {tr(activeModalProject.description)}
                  </DialogDescription>

                  {activeModalProject.features && activeModalProject.features[lang]?.length > 0 && (
                    <div className="mt-8 border-t border-border/70 pt-6">
                      <p className="eyebrow text-accent">{tr(t.work.features)}</p>
                      <ul className="mt-4 space-y-2.5">
                        {activeModalProject.features[lang].map((f) => (
                          <li
                            key={f}
                            className="flex items-start gap-3 text-xs leading-relaxed text-foreground sm:text-sm"
                          >
                            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="flex flex-col justify-between border-t border-border/70 pt-6 md:col-span-2 md:border-t-0 md:pt-0">
                  <div>
                    <p className="eyebrow text-muted-foreground">{tr(t.work.tech)}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {activeModalProject.tech.map((x) => (
                        <span
                          key={x}
                          className="rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-foreground"
                        >
                          {x}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col gap-3">
                    {activeModalProject.demo && activeModalProject.demo !== "#" && (
                      <a
                        href={activeModalProject.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-between rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground shadow-md transition-all hover:opacity-90 active:scale-[0.98]"
                      >
                        <span>{tr(t.work.demo)}</span>
                        <ArrowUpRight className="size-4 rtl:-scale-x-100" />
                      </a>
                    )}

                    <Link
                      to="/projects/$slug"
                      params={{ slug: activeModalProject.slug || activeModalProject.id }}
                      onClick={() => setActiveModalProject(null)}
                      className="inline-flex items-center justify-between rounded-full border border-primary/40 bg-primary/10 px-6 py-3.5 text-sm font-medium text-primary transition-all hover:bg-primary/20"
                    >
                      <span>{lang === "ar" ? "عرض دراسة الحالة كاملة" : "Full Case Study"}</span>
                      <Eye className="size-4" />
                    </Link>

                    {activeModalProject.github && (
                      <a
                        href={activeModalProject.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-between rounded-full border border-border bg-card/60 px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-foreground active:scale-[0.98]"
                      >
                        <span>{tr(t.work.github)}</span>
                        <Github className="size-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
