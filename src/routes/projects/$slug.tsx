import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  Github,
  Globe,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Layers,
  Code2,
  Calendar,
  Share2,
} from "lucide-react";
import { useProject, useProjects } from "@/lib/data-repository";
import { LangProvider, useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/projects/$slug")({
  component: () => (
    <LangProvider>
      <ProjectDetailPage />
    </LangProvider>
  ),
});

function ProjectDetailPage() {
  const { slug } = useParams({ from: "/projects/$slug" });
  const { project, loading } = useProject(slug);
  const { projects } = useProjects();
  const { lang, setLang, tr } = useLang();

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="size-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
          <span className="font-mono text-xs text-muted-foreground">Loading project showcase...</span>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <h1 className="font-display text-4xl font-bold">Project Not Found</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            The project "{slug}" could not be found or has not been published yet.
          </p>
          <div className="mt-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              <ArrowLeft className="size-4 rtl:rotate-180" />
              <span>Back to Portfolio</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const domain = project.demo.replace(/^https?:\/\//, "").replace(/\/$/, "");

  // Next / Previous projects
  const currentIndex = projects.findIndex((p) => p.slug === project.slug || p.id === project.id);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-primary-foreground">
      {/* Top Floating Navigation */}
      <nav className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto mt-3 max-w-6xl px-4 sm:mt-4 sm:px-6">
          <div className="flex items-center justify-between rounded-full border border-border/80 bg-background/85 px-4 py-2.5 shadow-lg backdrop-blur-md sm:px-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground transition-colors group"
            >
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1 rtl:rotate-180 rtl:group-hover:translate-x-1" />
              <span>{lang === "ar" ? "العودة إلى المعرض" : "Back to All Projects"}</span>
            </Link>

            <div className="flex items-center gap-3">
              {/* Language toggle */}
              <div className="flex items-center rounded-full border border-border bg-card/60 p-0.5 text-xs">
                <button
                  onClick={() => setLang("en")}
                  className={cn(
                    "rounded-full px-2.5 py-1 font-medium transition-colors",
                    lang === "en" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  EN
                </button>
                <button
                  onClick={() => setLang("ar")}
                  className={cn(
                    "rounded-full px-2.5 py-1 font-medium transition-colors",
                    lang === "ar" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  عربي
                </button>
              </div>

              {project.demo && project.demo !== "#" && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground shadow-sm hover:opacity-90"
                >
                  <span>{lang === "ar" ? "زيارة الموقع الحي" : "Live Demo"}</span>
                  <ArrowUpRight className="size-3.5 rtl:-scale-x-100" />
                </a>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Case Study Header */}
      <section className="bg-studio grain relative pt-32 pb-16 sm:pt-40 sm:pb-24 overflow-hidden border-b border-border/80">
        <div className="pointer-events-none absolute -top-40 end-0 size-[450px] rounded-full bg-accent/10 blur-[130px]" />
        <div className="pointer-events-none absolute top-1/2 start-0 size-[500px] rounded-full bg-primary/10 blur-[150px]" />

        <div className="mx-auto max-w-5xl px-5 sm:px-6">
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="font-mono text-xs font-semibold text-accent uppercase tracking-wider">
              Case Study
            </span>
            <span className="text-muted-foreground">·</span>
            <span className="rounded-full border border-border/80 bg-card/60 px-3 py-1 text-xs text-muted-foreground font-mono">
              {project.category}
            </span>
            {project.featured && (
              <span className="rounded-full bg-accent/20 text-accent px-2.5 py-1 text-xs font-semibold">
                ★ Featured System
              </span>
            )}
          </div>

          <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground">
            {tr(project.name)}
          </h1>

          <p className="mt-4 max-w-3xl text-lg sm:text-xl text-muted-foreground leading-relaxed">
            {tr(project.tagline)}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {project.demo && project.demo !== "#" && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-lg hover:opacity-90 active:scale-95 transition-all"
              >
                <span>{lang === "ar" ? "تشغيل النظام التجريبي" : "Explore Live Application"}</span>
                <ArrowUpRight className="size-4 rtl:-scale-x-100" />
              </a>
            )}

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-border/80 bg-card/40 px-6 py-3 text-sm font-medium text-foreground hover:bg-card active:scale-95 transition-colors"
              >
                <Github className="size-4" />
                <span>{lang === "ar" ? "المستودع البرمجي" : "View Source on GitHub"}</span>
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Main Visual Showcase (Browser View) */}
      <section className="relative -mt-10 sm:-mt-14 max-w-5xl mx-auto px-5 sm:px-6 z-10">
        <div className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-shot">
          <div className="flex items-center gap-2 border-b border-border/80 bg-background/70 px-4 py-3 backdrop-blur-sm" dir="ltr">
            <span className="size-3 rounded-full bg-destructive/70" />
            <span className="size-3 rounded-full bg-accent/70" />
            <span className="size-3 rounded-full bg-cyan/70" />
            <span className="ms-3 truncate font-mono text-xs text-muted-foreground">{domain}</span>
          </div>
          <div className="aspect-[16/10] overflow-hidden bg-background">
            <img
              src={project.image}
              alt={tr(project.name)}
              className="size-full object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* Overview & Core Architecture */}
      <section className="py-16 sm:py-24 max-w-5xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 sm:gap-14">
          {/* Main narrative */}
          <div className="md:col-span-8 space-y-10">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-cyan block mb-2">
                01 — Architecture & Overview
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                {lang === "ar" ? "عن المنصة البرمجية" : "About the System"}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
                {tr(project.description)}
              </p>
            </div>

            {/* Problem & Solution block */}
            {(project.problem?.en || project.solution?.en) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-6 rounded-2xl border border-border/80 bg-card/30">
                {project.problem?.en && (
                  <div>
                    <h3 className="font-display font-semibold text-base text-accent mb-2 flex items-center gap-2">
                      <AlertCircle className="size-4" />
                      <span>{lang === "ar" ? "المشكلة والتحدي" : "The Challenge"}</span>
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {tr(project.problem)}
                    </p>
                  </div>
                )}

                {project.solution?.en && (
                  <div>
                    <h3 className="font-display font-semibold text-base text-cyan mb-2 flex items-center gap-2">
                      <CheckCircle2 className="size-4" />
                      <span>{lang === "ar" ? "الحل الهندسي" : "The Engineering Solution"}</span>
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {tr(project.solution)}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Key Features */}
            {project.features && project.features[lang]?.length > 0 && (
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-accent block mb-2">
                  02 — Key Capabilities
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                  {lang === "ar" ? "المزايا والمخرجات التقنية" : "Key Features & Modules"}
                </h2>

                <ul className="mt-6 space-y-3">
                  {project.features[lang].map((f, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3.5 rounded-xl border border-border/60 bg-card/30 p-3.5 sm:p-4 text-xs sm:text-sm text-foreground/90 leading-relaxed"
                    >
                      <span className="mt-1 size-2 rounded-full bg-primary shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Sidebar Metadata */}
          <aside className="md:col-span-4 space-y-6">
            <div className="rounded-2xl border border-border/80 bg-card/40 p-6 backdrop-blur-sm space-y-6">
              {project.role?.en && (
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1">
                    My Role
                  </span>
                  <p className="font-display font-semibold text-sm sm:text-base text-foreground">
                    {tr(project.role)}
                  </p>
                </div>
              )}

              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-2">
                  Technologies Used
                </span>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-border bg-background px-3 py-1 font-mono text-xs text-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-border/60 space-y-3">
                {project.demo && project.demo !== "#" && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full flex items-center justify-between rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground shadow hover:opacity-90 transition-opacity"
                  >
                    <span>Launch Live Demo</span>
                    <ExternalLink className="size-3.5" />
                  </a>
                )}

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full flex items-center justify-between rounded-xl border border-border bg-background px-4 py-2.5 text-xs font-medium text-foreground hover:bg-muted transition-colors"
                  >
                    <span>Source Repository</span>
                    <Github className="size-3.5" />
                  </a>
                )}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Bottom Navigation: Previous / Next Project */}
      <footer className="border-t border-border/80 bg-card/30 py-12">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          {prevProject ? (
            <Link
              to="/projects/$slug"
              params={{ slug: prevProject.slug }}
              className="flex items-center gap-3 text-start hover:text-primary transition-colors group"
            >
              <ArrowLeft className="size-5 transition-transform group-hover:-translate-x-1 rtl:rotate-180" />
              <div>
                <span className="text-[11px] font-mono text-muted-foreground uppercase">Previous Project</span>
                <p className="font-display font-semibold text-sm">{tr(prevProject.name)}</p>
              </div>
            </Link>
          ) : (
            <div />
          )}

          <Link
            to="/"
            className="rounded-full border border-border px-5 py-2 text-xs font-medium text-muted-foreground hover:text-foreground hover:border-foreground"
          >
            {lang === "ar" ? "العودة للرئيسية" : "Back to Home"}
          </Link>

          {nextProject ? (
            <Link
              to="/projects/$slug"
              params={{ slug: nextProject.slug }}
              className="flex items-center gap-3 text-end hover:text-primary transition-colors group"
            >
              <div>
                <span className="text-[11px] font-mono text-muted-foreground uppercase">Next Project</span>
                <p className="font-display font-semibold text-sm">{tr(nextProject.name)}</p>
              </div>
              <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-1 rtl:-scale-x-100" />
            </Link>
          ) : (
            <div />
          )}
        </div>
      </footer>
    </main>
  );
}

