import { useState } from "react";
import { ArrowUpRight, Github, X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/dialog";
import { CATEGORIES, CONTACT, PROJECTS, t, type Project } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

function Shot({ p, className }: { p: Project; className?: string }) {
  const { tr } = useLang();
  if (p.image)
    return (
      <img
        src={p.image}
        alt={tr(p.name)}
        loading="lazy"
        className={cn("h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]", className)}
      />
    );
  // Typographic cover when no screenshot is available
  const domain = p.demo.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <div className={cn("bg-studio flex h-full w-full flex-col justify-between bg-card p-6 sm:p-8", className)}>
      <span className="eyebrow text-cyan" dir="ltr">{domain}</span>
      <span className="font-display text-3xl font-semibold text-foreground sm:text-5xl md:text-6xl">{tr(p.name)}</span>
      <span className="font-mono text-xs text-muted-foreground">{p.tech.slice(0, 3).join(" · ")}</span>
    </div>
  );
}

function Browser({ p, className }: { p: Project; className?: string }) {
  const domain = p.demo.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <div className={cn("overflow-hidden rounded-xl bg-card shadow-shot transition-shadow duration-300 hover:shadow-2xl", className)}>
      <div className="flex items-center gap-1.5 border-b border-border/80 bg-background/50 px-3.5 py-2.5 backdrop-blur-sm" dir="ltr">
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
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]["id"]>("all");
  const [open, setOpen] = useState<Project | null>(null);
  const list = PROJECTS.filter((p) => cat === "all" || p.category === cat);
  const [lead, ...rest] = list;

  return (
    <section id="work" className="bg-studio grain relative overflow-hidden py-24 sm:py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="reveal grid gap-6 md:grid-cols-12 md:items-end md:gap-10">
          <div className="md:col-span-7">
            <p className="eyebrow text-cyan">{tr(t.work.eyebrow)}</p>
            <h2 className="font-display text-section mt-4 font-semibold">
              {tr(t.work.title)} <span className="font-serif-accent text-primary">{tr(t.work.titleEm)}</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base md:col-span-5 md:justify-self-end">
            {tr(t.work.sub)}
          </p>
        </div>

        <div role="tablist" aria-label="Project categories" className="reveal mt-10 flex flex-wrap gap-2 border-b border-border/70 pb-4 sm:mt-14">
          {CATEGORIES.map((c) => {
            const count = c.id === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.category === c.id).length;
            return (
              <button
                key={c.id}
                role="tab"
                aria-selected={cat === c.id}
                onClick={() => setCat(c.id)}
                className={cn(
                  "cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors sm:px-5 sm:py-2.5 sm:text-sm",
                  cat === c.id
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:bg-card hover:text-foreground",
                )}
              >
                {tr(c.label)} <sup className="font-mono text-[10px] opacity-75">{count}</sup>
              </button>
            );
          })}
        </div>

        <div key={cat} className="animate-in fade-in slide-in-from-bottom-3 duration-500">
          {lead && (
            <button
              onClick={() => setOpen(lead)}
              className="group mt-10 grid w-full cursor-pointer gap-6 text-start sm:mt-14 md:grid-cols-12 md:items-center md:gap-10"
            >
              <Browser p={lead} className="md:col-span-8" />
              <div className="md:col-span-4">
                <span className="font-mono text-xs font-medium text-accent">
                  01 / {String(list.length).padStart(2, "0")} · {tr(t.work.featured)}
                </span>
                <h3 className="font-display mt-3 text-2xl font-semibold text-foreground sm:text-3xl md:text-4xl">
                  {tr(lead.name)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {tr(lead.tagline)}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 border-b border-primary pb-1 text-sm font-medium text-foreground transition-colors group-hover:border-accent group-hover:text-accent">
                  {tr(t.work.view)} <ArrowUpRight className="size-4 rtl:-scale-x-100" />
                </span>
              </div>
            </button>
          )}

          <div className="mt-14 grid gap-x-8 gap-y-12 sm:mt-20 sm:gap-y-16 md:grid-cols-2">
            {rest.map((p, i) => (
              <button
                key={p.id}
                onClick={() => setOpen(p)}
                className={cn("group cursor-pointer text-start", i % 2 === 1 && "md:mt-20")}
              >
                <Browser p={p} />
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
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-border bg-card/60 transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground sm:size-11">
                    <ArrowUpRight className="size-4 rtl:-scale-x-100" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-h-[92vh] max-w-4xl overflow-y-auto border-border bg-popover p-0 shadow-2xl sm:rounded-2xl [&>button]:hidden">
          {open && (
            <>
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-background">
                <Shot p={open} />
                <DialogClose
                  aria-label={lang === "ar" ? "إغلاق النافذة" : "Close modal"}
                  className="absolute end-4 top-4 grid size-10 place-items-center rounded-full bg-background/85 text-foreground backdrop-blur transition-transform hover:scale-105 active:scale-95"
                >
                  <X className="size-5" />
                </DialogClose>
              </div>
              <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-5 md:gap-10">
                <div className="md:col-span-3">
                  <p className="eyebrow text-cyan">{tr(open.tagline)}</p>
                  <DialogTitle className="font-display mt-3 text-2xl font-semibold text-foreground sm:text-3xl md:text-4xl">
                    {tr(open.name)}
                  </DialogTitle>
                  <DialogDescription className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {tr(open.description)}
                  </DialogDescription>
                  {open.features && (
                    <div className="mt-8 border-t border-border/70 pt-6">
                      <p className="eyebrow text-accent">{tr(t.work.features)}</p>
                      <ul className="mt-4 space-y-2.5">
                        {open.features[lang].map((f) => (
                          <li key={f} className="flex items-start gap-3 text-xs leading-relaxed text-foreground sm:text-sm">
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
                      {open.tech.map((x) => (
                        <span key={x} className="rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-foreground">
                          {x}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-8 flex flex-col gap-3">
                    <a
                      href={open.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-between rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground shadow-md transition-all hover:opacity-90 active:scale-[0.98]"
                    >
                      <span>{tr(t.work.demo)}</span>
                      <ArrowUpRight className="size-4 rtl:-scale-x-100" />
                    </a>
                    <a
                      href={CONTACT.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-between rounded-full border border-border bg-card/60 px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-foreground active:scale-[0.98]"
                    >
                      <span>{tr(t.work.github)}</span>
                      <Github className="size-4" />
                    </a>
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
