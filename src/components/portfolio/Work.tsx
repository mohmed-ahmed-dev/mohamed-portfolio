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
        className={cn("h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]", className)}
      />
    );
  // Typographic cover when no screenshot is available
  return (
    <div className={cn("bg-studio flex h-full w-full flex-col justify-between bg-card p-8", className)}>
      <span className="eyebrow text-cyan">ebtekar3.com</span>
      <span className="font-display text-5xl font-semibold text-foreground md:text-6xl">{tr(p.name)}</span>
    </div>
  );
}

function Browser({ p, className }: { p: Project; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-lg bg-card shadow-shot", className)}>
      <div className="flex items-center gap-1.5 border-b border-border px-3 py-2" dir="ltr">
        <span className="size-2 rounded-full bg-muted-foreground/40" />
        <span className="size-2 rounded-full bg-muted-foreground/40" />
        <span className="size-2 rounded-full bg-muted-foreground/40" />
        <span className="ms-3 truncate font-mono text-[10px] text-muted-foreground">{p.demo.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
      </div>
      <div className="aspect-[16/10] overflow-hidden">
        <Shot p={p} />
      </div>
    </div>
  );
}

export function Work() {
  const { tr } = useLang();
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]["id"]>("all");
  const [open, setOpen] = useState<Project | null>(null);
  const list = PROJECTS.filter((p) => cat === "all" || p.category === cat);
  const [lead, ...rest] = list;

  return (
    <section id="work" className="bg-studio grain relative overflow-hidden py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6">
        <div className="reveal grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow text-cyan">{tr(t.work.eyebrow)}</p>
            <h2 className="font-display mt-5 text-5xl font-semibold leading-[0.95] md:text-7xl">
              {tr(t.work.title)} <span className="font-serif-accent text-primary">{tr(t.work.titleEm)}</span>
            </h2>
          </div>
          <p className="max-w-sm text-muted-foreground md:col-span-5 md:justify-self-end">{tr(t.work.sub)}</p>
        </div>

        <div role="tablist" className="reveal mt-14 flex flex-wrap gap-2 border-b border-border pb-4">
          {CATEGORIES.map((c) => {
            const count = c.id === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.category === c.id).length;
            return (
              <button
                key={c.id}
                role="tab"
                aria-selected={cat === c.id}
                onClick={() => setCat(c.id)}
                className={cn(
                  "rounded-full px-5 py-2.5 text-sm transition-colors",
                  cat === c.id ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {tr(c.label)} <sup className="font-mono text-[10px] opacity-60">{count}</sup>
              </button>
            );
          })}
        </div>

        <div key={cat} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          {lead && (
            <button onClick={() => setOpen(lead)} className="group mt-14 grid w-full gap-8 text-start md:grid-cols-12 md:items-center">
              <Browser p={lead} className="md:col-span-8" />
              <div className="md:col-span-4">
                <span className="font-mono text-xs text-accent">01 / {String(list.length).padStart(2, "0")}</span>
                <h3 className="font-display mt-3 text-4xl font-semibold md:text-5xl">{tr(lead.name)}</h3>
                <p className="mt-3 text-muted-foreground">{tr(lead.tagline)}</p>
                <span className="mt-6 inline-flex items-center gap-2 border-b border-primary pb-1 text-sm text-foreground">
                  {tr(t.work.view)} <ArrowUpRight className="size-4 rtl:-scale-x-100" />
                </span>
              </div>
            </button>
          )}

          <div className="mt-20 grid gap-x-8 gap-y-16 md:grid-cols-2">
            {rest.map((p, i) => (
              <button
                key={p.id}
                onClick={() => setOpen(p)}
                className={cn("group text-start", i % 2 === 1 && "md:mt-24")}
              >
                <Browser p={p} />
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-xs text-muted-foreground">{String(i + 2).padStart(2, "0")}</span>
                    <h3 className="font-display mt-1 text-2xl font-semibold">{tr(p.name)}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{tr(p.tagline)}</p>
                  </div>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-border transition-colors group-hover:border-primary group-hover:bg-primary">
                    <ArrowUpRight className="size-4 rtl:-scale-x-100" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-h-[92vh] max-w-4xl overflow-y-auto border-border bg-popover p-0 sm:rounded-xl [&>button]:hidden">
          {open && (
            <>
              <div className="relative aspect-[16/9] overflow-hidden">
                <Shot p={open} />
                <DialogClose className="absolute end-4 top-4 grid size-10 place-items-center rounded-full bg-background/80 backdrop-blur">
                  <X className="size-4" />
                </DialogClose>
              </div>
              <div className="grid gap-8 p-8 md:grid-cols-5">
                <div className="md:col-span-3">
                  <p className="eyebrow text-cyan">{tr(open.tagline)}</p>
                  <DialogTitle className="font-display mt-3 text-4xl font-semibold">{tr(open.name)}</DialogTitle>
                  <DialogDescription className="mt-4 leading-relaxed text-muted-foreground">{tr(open.description)}</DialogDescription>
                  {open.features && (
                    <>
                      <p className="eyebrow mt-8 text-muted-foreground">{tr(t.work.features)}</p>
                      <ul className="mt-3 space-y-2">
                        {open.features[useLangKey()].map((f) => (
                          <li key={f} className="flex gap-3 text-sm"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />{f}</li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
                <div className="md:col-span-2">
                  <p className="eyebrow text-muted-foreground">{tr(t.work.tech)}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {open.tech.map((x) => (
                      <span key={x} className="rounded-full border border-border px-3 py-1 font-mono text-xs">{x}</span>
                    ))}
                  </div>
                  <div className="mt-8 flex flex-col gap-3">
                    <a href={open.demo} target="_blank" rel="noreferrer" className="inline-flex items-center justify-between rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground hover:opacity-90">
                      {tr(t.work.demo)} <ArrowUpRight className="size-4 rtl:-scale-x-100" />
                    </a>
                    <a href={CONTACT.github} target="_blank" rel="noreferrer" className="inline-flex items-center justify-between rounded-full border border-border px-6 py-3.5 text-sm hover:border-foreground">
                      {tr(t.work.github)} <Github className="size-4" />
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

function useLangKey() {
  return useLang().lang;
}
