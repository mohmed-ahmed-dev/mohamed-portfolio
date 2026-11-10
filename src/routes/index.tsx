import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import portrait from "@/assets/portrait.jpg.asset.json";
import studio from "@/assets/studio.jpg.asset.json";
import { CONTACT, STACK, t } from "@/lib/content";
import { LangProvider, useLang, useReveal } from "@/lib/i18n";
import { Work } from "@/components/portfolio/Work";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mohamed Ahmed Badr Eldin — Front-End Developer & AI Automation" },
      { name: "description", content: "Front-end developer and founder of Varixo Technology. Arabic-first web apps, dashboards and n8n automation for businesses in Sudan and Saudi Arabia." },
      { property: "og:title", content: "Mohamed Ahmed Badr Eldin — Front-End Developer" },
      { property: "og:description", content: "Arabic-first web apps, business dashboards and n8n automation. Founder of Varixo Technology." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <LangProvider>
      <Page />
    </LangProvider>
  ),
});

function Page() {
  useReveal();
  return (
    <main className="overflow-x-hidden">
      <Nav />
      <Hero />
      <Story />
      <Journey />
      <Work />
      <Capabilities />
      <Beyond />
      <Contact />
    </main>
  );
}

function Nav() {
  const { tr, lang, setLang } = useLang();
  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="mx-auto mt-4 flex max-w-7xl items-center justify-between rounded-full border border-border bg-background/70 px-5 py-2.5 backdrop-blur-md mx-4 md:mx-auto">
        <a href="#top" className="font-display text-lg font-bold">
          M<span className="text-primary">.</span>A<span className="text-primary">.</span>B
        </a>
        <nav className="hidden gap-8 text-sm text-muted-foreground md:flex">
          {(["story", "journey", "work", "contact"] as const).map((k) => (
            <a key={k} href={`#${k}`} className="hover:text-foreground">{tr(t.nav[k])}</a>
          ))}
        </nav>
        <div className="flex items-center rounded-full border border-border p-1 text-xs" dir="ltr">
          {(["en", "ar"] as const).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={cn("rounded-full px-3 py-1.5 transition-colors", lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground")}
            >
              {l === "en" ? "EN" : "عربي"}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const { tr } = useLang();
  return (
    <section id="top" className="bg-studio grain relative min-h-screen overflow-hidden pt-32 pb-16">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-12">
        <div className="relative z-10 md:col-span-7 md:pt-12">
          <p className="flex items-center gap-3 text-sm text-muted-foreground">
            <span className="size-2 animate-pulse-dot rounded-full bg-accent" /> {tr(t.hero.location)}
          </p>
          <p className="font-serif-accent mt-10 text-3xl text-accent md:text-4xl">{tr(t.hero.hello)}</p>
          <h1 className="font-display mt-4 text-[13vw] font-semibold leading-[0.9] md:text-[5.6rem]">
            <span className="block">{tr(t.hero.line1)}</span>
            <span className="block text-outline">{tr(t.hero.line2)}</span>
            <span className="block">
              {tr(t.hero.line3).split(" ")[0]}{" "}
              <span className="font-serif-accent text-primary">{tr(t.hero.line3).split(" ").slice(1).join(" ")}</span>
            </span>
          </h1>
          <p className="mt-10 max-w-lg text-lg leading-relaxed text-muted-foreground">{tr(t.hero.intro)}</p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#contact" className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 font-medium text-primary-foreground hover:opacity-90">
              {tr(t.hero.cta1)} <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100" />
            </a>
            <a href="#work" className="inline-flex items-center gap-2 px-4 py-4 text-foreground underline-offset-8 hover:underline">
              {tr(t.hero.cta2)} <ArrowDown className="size-4" />
            </a>
          </div>
        </div>

        <div className="relative md:col-span-5">
          <div className="relative mx-auto max-w-sm md:mt-4 md:max-w-none">
            <div className="absolute -inset-3 translate-x-4 translate-y-4 rounded-[2rem] border border-primary/60 rtl:-translate-x-4" />
            <img src={portrait.url} alt="Mohamed Ahmed Badr Eldin at his desk" className="relative aspect-[4/5] w-full rounded-[2rem] object-cover object-[50%_60%]" />
            <div className="absolute -bottom-6 start-6 rounded-xl bg-paper px-5 py-4 text-paper-foreground shadow-paper">
              <p className="eyebrow text-paper-muted">Varixo Technology</p>
              <p className="font-display mt-1 text-lg font-semibold">{tr(t.hero.motto)}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-24 border-y border-border py-5" dir="ltr">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap font-display text-2xl text-muted-foreground">
          {[...Array(2)].flatMap((_, k) =>
            ["Vue.js", "✦", "n8n", "✦", "Arabic RTL", "✦", "PHP · MySQL", "✦", "Dashboards", "✦", "Tailwind CSS", "✦", "PWA", "✦", "AI workflows", "✦"].map((w, i) => (
              <span key={`${k}-${i}`} className={w === "✦" ? "text-primary" : ""}>{w}</span>
            )),
          )}
        </div>
      </div>
    </section>
  );
}

function Story() {
  const { tr } = useLang();
  return (
    <section id="story" className="relative bg-paper py-28 text-paper-foreground md:py-40">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 md:grid-cols-12">
        <div className="reveal md:col-span-5">
          <p className="eyebrow text-paper-muted">{tr(t.story.eyebrow)}</p>
          <div className="relative mt-8">
            <img src={studio.url} alt="Varixo studio at night" className="aspect-[3/4] w-full rounded-2xl object-cover shadow-paper md:w-[85%]" />
            <p className="font-serif-accent absolute -bottom-8 end-0 max-w-[16rem] rounded-xl bg-background p-6 text-2xl leading-tight text-foreground">
              “{tr(t.story.quote)}”
            </p>
          </div>
        </div>
        <div className="reveal md:col-span-7 md:pt-16">
          <h2 className="font-display text-5xl font-semibold leading-[0.95] md:text-7xl">
            {tr(t.story.title1)} <span className="font-serif-accent text-primary">{tr(t.story.title2)}</span> {tr(t.story.title3)}
          </h2>
          <div className="mt-12 grid gap-8 text-lg leading-relaxed text-paper-muted md:grid-cols-2">
            <p>{tr(t.story.p1)}</p>
            <p>{tr(t.story.p2)}</p>
          </div>
          <dl className="mt-16 grid grid-cols-3 border-t border-paper-line">
            {t.story.facts.map((f, i) => (
              <div key={i} className="border-e border-paper-line pt-6 pe-4 last:border-e-0">
                <dt className="font-display text-5xl font-semibold md:text-6xl">{tr(f.k)}</dt>
                <dd className="mt-2 text-sm text-paper-muted">{tr(f.v)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Journey() {
  const { tr } = useLang();
  return (
    <section id="journey" className="relative bg-paper pb-32 text-paper-foreground md:pb-40">
      <div className="mx-auto max-w-7xl px-6">
        <div className="reveal flex flex-col justify-between gap-6 border-t border-paper-line pt-20 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-paper-muted">{tr(t.journey.eyebrow)}</p>
            <h2 className="font-display mt-5 text-5xl font-semibold leading-[0.95] md:text-7xl">
              {tr(t.journey.title)} <span className="font-serif-accent text-primary">{tr(t.journey.titleEm)}</span>
            </h2>
          </div>
          <p className="font-mono text-sm text-paper-muted">2022 → 2026</p>
        </div>
        <ol className="mt-16">
          {t.journey.steps.map((s, i) => (
            <li
              key={i}
              className={cn(
                "reveal group grid gap-4 border-b border-paper-line py-10 md:grid-cols-12 md:items-baseline",
                s.highlight && "rounded-2xl border-b-0 bg-background px-6 text-foreground md:px-10",
              )}
            >
              <span className={cn("font-mono text-sm md:col-span-3", s.highlight ? "text-accent" : "text-paper-muted")}>{tr(s.date)}</span>
              <div className="md:col-span-4">
                <h3 className="font-display text-2xl font-semibold md:text-3xl">{tr(s.role)}</h3>
                <p className={cn("mt-1", s.highlight ? "text-cyan" : "text-primary")}>{tr(s.org)}</p>
              </div>
              <p className={cn("leading-relaxed md:col-span-5", s.highlight ? "text-muted-foreground" : "text-paper-muted")}>{tr(s.text)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Capabilities() {
  const { tr } = useLang();
  return (
    <section className="border-t border-border py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <p className="eyebrow reveal text-cyan">{tr(t.capabilities.eyebrow)}</p>
        <div className="mt-12 grid md:grid-cols-4">
          {t.capabilities.items.map((c) => (
            <div key={c.n} className="reveal border-t border-border py-8 md:border-t-0 md:border-s md:px-6 md:first:border-s-0 md:first:ps-0">
              <span className="font-serif-accent text-5xl text-primary">{c.n}</span>
              <h3 className="font-display mt-6 text-xl font-semibold">{tr(c.title)}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{tr(c.text)}</p>
            </div>
          ))}
        </div>
        <div className="reveal mt-20 grid gap-10 rounded-3xl border border-border p-8 md:grid-cols-4 md:p-12">
          {STACK.map((g) => (
            <div key={g.group.en}>
              <p className="eyebrow text-accent">{tr(g.group)}</p>
              <ul className="mt-5 space-y-2 font-display text-lg" dir="ltr">
                {g.items.map((x) => <li key={x} className="text-start rtl:text-end">{x}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Beyond() {
  const { tr } = useLang();
  return (
    <section className="bg-paper py-28 text-paper-foreground md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <p className="eyebrow reveal text-paper-muted">{tr(t.beyond.eyebrow)}</p>
        <h2 className="font-display reveal mt-5 max-w-3xl text-5xl font-semibold leading-[0.95] md:text-6xl">
          {tr(t.beyond.title)} <span className="font-serif-accent text-primary">{tr(t.beyond.titleEm)}</span>
        </h2>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {t.beyond.items.map((b, i) => (
            <div key={i} className={cn("reveal rounded-2xl border border-paper-line p-8", i === 1 && "md:-translate-y-10 bg-background text-foreground border-transparent")}>
              <span className="font-mono text-xs opacity-60">0{i + 1}</span>
              <h3 className="font-serif-accent mt-6 text-3xl">{tr(b.title)}</h3>
              <p className={cn("mt-4 leading-relaxed", i === 1 ? "text-muted-foreground" : "text-paper-muted")}>{tr(b.text)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const { tr } = useLang();
  const links = [
    { href: `mailto:${CONTACT.email}`, label: CONTACT.email, icon: Mail },
    { href: CONTACT.linkedin, label: "LinkedIn", icon: Linkedin },
    { href: CONTACT.github, label: "GitHub", icon: Github },
  ];
  return (
    <section id="contact" className="bg-studio grain relative overflow-hidden pt-32 pb-12">
      <div className="mx-auto max-w-7xl px-6">
        <p className="eyebrow reveal text-cyan">{tr(t.contact.eyebrow)}</p>
        <h2 className="font-display reveal mt-6 text-[11vw] font-semibold leading-[0.9] md:text-[7rem]">
          {tr(t.contact.title1)}<br />
          <span className="text-outline">{tr(t.contact.title2)}</span><br />
          <span className="font-serif-accent text-accent">{tr(t.contact.title3)}</span>
        </h2>
        <div className="reveal mt-14 grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <p className="max-w-md text-xl text-muted-foreground">{tr(t.contact.sub)}</p>
            <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-3 rounded-full bg-primary px-8 py-5 text-lg font-medium text-primary-foreground hover:opacity-90">
              <MessageCircle className="size-5" /> {tr(t.contact.whatsapp)}
            </a>
            <p className="mt-4 font-mono text-sm text-muted-foreground" dir="ltr">{CONTACT.phone}</p>
          </div>
          <ul className="md:col-span-6">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noreferrer" className="group flex items-center justify-between border-b border-border py-5 text-lg hover:text-primary">
                  <span className="flex items-center gap-4"><l.icon className="size-5" /> {l.label}</span>
                  <ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 rtl:-scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <footer className="mt-28 flex flex-col justify-between gap-3 border-t border-border pt-6 text-sm text-muted-foreground md:flex-row">
          <span>© 2026 Mohamed Ahmed Badr Eldin · {tr(t.contact.rights)}</span>
          <span>{tr(t.contact.langs)}</span>
        </footer>
      </div>
    </section>
  );
}
