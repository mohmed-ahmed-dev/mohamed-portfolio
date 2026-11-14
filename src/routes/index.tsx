import { useState, useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  MessageCircle,
  X,
  Lock,
} from "lucide-react";
import portrait from "@/assets/portrait.jpg.asset.json";
import studio from "@/assets/studio.jpg.asset.json";
import { t } from "@/lib/content";
import { LangProvider, useLang, useReveal } from "@/lib/i18n";
import {
  useProfile,
  useExperiences,
  useSkills,
} from "@/lib/data-repository";
import { Work } from "@/components/portfolio/Work";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mohamed Ahmed Badr Eldin | Front-End Developer & UI Specialist" },
      {
        name: "description",
        content:
          "Front-end developer and founder of Varixo Technology. Building fast, Arabic-first web applications, operations dashboards, and automated workflows for businesses globally and across the MENA region.",
      },
      { property: "og:title", content: "Mohamed Ahmed Badr Eldin | Front-End Developer & UI Specialist" },
      {
        property: "og:description",
        content:
          "Production Arabic-first web systems, business dashboards, and automated workflows. Founder of Varixo Technology.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Mohamed Ahmed Badr Eldin Portfolio" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Mohamed Ahmed Badr Eldin | Front-End Developer" },
      {
        name: "twitter:description",
        content:
          "Front-end engineering, business dashboards, and automations for clients globally and regionally.",
      },
      { name: "author", content: "Mohamed Ahmed Badr Eldin" },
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
    <main className="min-h-screen overflow-x-hidden selection:bg-primary selection:text-primary-foreground">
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
  const profile = useProfile();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const navItems = [
    { key: "story", href: "#story", label: tr(t.nav.story) },
    { key: "journey", href: "#journey", label: tr(t.nav.journey) },
    { key: "work", href: "#work", label: tr(t.nav.work) },
    { key: "capabilities", href: "#capabilities", label: tr(t.nav.capabilities) },
    { key: "contact", href: "#contact", label: tr(t.nav.contact) },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto mt-3 max-w-7xl px-4 sm:mt-4 sm:px-6">
        <div className="flex items-center justify-between rounded-full border border-border/80 bg-background/85 px-4 py-2.5 shadow-lg backdrop-blur-md transition-all sm:px-6">
          <a
            href="#top"
            className="font-display text-base font-bold tracking-tight text-foreground transition-transform hover:scale-105 sm:text-lg"
            aria-label="Mohamed Ahmed - Home"
          >
            M<span className="text-primary">.</span>Ahmed
          </a>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="relative py-1 transition-colors hover:text-foreground after:absolute after:bottom-0 after:start-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {/* Language Switcher */}
            <div
              className="flex items-center rounded-full border border-border/80 bg-card/60 p-1 text-xs"
              dir="ltr"
              aria-label="Language switcher"
            >
              {(["en", "ar"] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={cn(
                    "cursor-pointer rounded-full px-2.5 py-1 font-medium transition-colors sm:px-3 sm:py-1.5",
                    lang === l
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                  aria-pressed={lang === l}
                >
                  {l === "en" ? "EN" : "عربي"}
                </button>
              ))}
            </div>

            {/* Admin shortcut button */}
            <Link
              to="/admin"
              className="hidden sm:grid size-8 place-items-center rounded-full border border-border/80 bg-card/60 text-muted-foreground hover:text-foreground hover:border-primary transition-colors"
              title="CMS Admin Dashboard"
              aria-label="Admin Dashboard"
            >
              <Lock className="size-3.5" />
            </Link>

            {/* Mobile menu toggle button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="grid size-9 place-items-center rounded-full border border-border bg-card/60 text-foreground transition-colors hover:border-primary md:hidden"
              aria-label={mobileOpen ? tr(t.nav.close) : tr(t.nav.menu)}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        {/* Mobile slide-down menu */}
        {mobileOpen && (
          <div className="mt-2 overflow-hidden rounded-2xl border border-border bg-background/95 p-5 shadow-2xl backdrop-blur-xl md:hidden animate-in fade-in slide-in-from-top-2 duration-200">
            <nav className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-base font-medium text-muted-foreground transition-colors hover:bg-card hover:text-foreground active:bg-secondary"
                >
                  {item.label}
                </a>
              ))}
              <div className="border-t border-border/60 pt-3 flex items-center justify-between">
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-medium text-accent"
                >
                  <MessageCircle className="size-4" /> WhatsApp
                </a>
                <Link
                  to="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground"
                >
                  <Lock className="size-3" /> Admin CMS
                </Link>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground hover:text-foreground"
                >
                  <Github className="size-4" /> GitHub
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

function HeroTypewriter() {
  const { lang } = useLang();
  const profile = useProfile();
  const words = profile.roles?.[lang] || t.hero.roles[lang];
  const [wordIdx, setWordIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    setWordIdx(0);
    setDisplayed("");
    setIsDeleting(false);
  }, [lang]);

  useEffect(() => {
    const currentWord = words[wordIdx % words.length] ?? "";
    let timer: NodeJS.Timeout;

    if (!isDeleting) {
      if (displayed.length < currentWord.length) {
        timer = setTimeout(() => {
          setDisplayed(currentWord.slice(0, displayed.length + 1));
        }, 85);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 2000);
      }
    } else {
      if (displayed.length > 0) {
        timer = setTimeout(() => {
          setDisplayed(currentWord.slice(0, displayed.length - 1));
        }, 40);
      } else {
        setIsDeleting(false);
        setWordIdx((prev) => (prev + 1) % words.length);
      }
    }

    return () => clearTimeout(timer);
  }, [displayed, isDeleting, wordIdx, words]);

  const prefix = profile.greetingPrefix?.[lang] || t.hero.greetingPrefix[lang];

  return (
    <div className="mt-8 flex min-h-[44px] flex-wrap items-baseline gap-x-2 text-2xl sm:text-3xl md:text-4xl">
      <span className="font-serif-accent text-accent">{prefix}</span>
      <span className="font-display font-bold text-foreground tracking-tight">
        {displayed}
      </span>
      <span
        aria-hidden="true"
        className="inline-block h-[0.8em] w-[3px] rounded-full bg-primary animate-cursor ms-1 align-baseline self-center"
      />
    </div>
  );
}

function Hero() {
  const { tr, lang } = useLang();
  const profile = useProfile();

  return (
    <section id="top" className="bg-studio grain relative min-h-screen overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20 md:pt-36">
      {/* Decorative ambient gradient orbs */}
      <div className="pointer-events-none absolute -top-40 end-0 size-[450px] rounded-full bg-accent/10 blur-[130px] animate-pulse-subtle" />
      <div className="pointer-events-none absolute top-1/2 start-0 size-[500px] rounded-full bg-primary/15 blur-[150px] animate-pulse-subtle" />

      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 md:grid-cols-12 md:items-center">
        <div className="relative z-10 md:col-span-7 md:pt-6">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-border/80 bg-card/60 px-3.5 py-1.5 text-xs text-muted-foreground backdrop-blur-sm sm:text-sm">
            <span className="size-2 animate-pulse-dot rounded-full bg-accent" />
            <span>{tr(profile.location || t.hero.location)}</span>
          </div>

          <HeroTypewriter />

          <h1 className="font-display text-hero mt-3 font-semibold tracking-tight">
            <span className="block">{tr(profile.line1 || t.hero.line1)}</span>
            <span className="block text-outline">{tr(profile.line2 || t.hero.line2)}</span>
            <span className="block">
              {tr(profile.line3 || t.hero.line3).split(" ")[0]}{" "}
              <span className="font-serif-accent text-primary">
                {tr(profile.line3 || t.hero.line3).split(" ").slice(1).join(" ")}
              </span>
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg sm:leading-relaxed">
            {tr(profile.intro || t.hero.intro)}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="group inline-flex min-h-[48px] items-center justify-center gap-3 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-lg transition-all hover:opacity-90 active:scale-[0.98] sm:text-base"
            >
              <span>{tr(t.hero.cta1)}</span>
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100" />
            </a>
            <a
              href="#work"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-border/80 bg-card/40 px-6 py-3.5 text-sm font-medium text-foreground backdrop-blur-sm transition-colors hover:border-foreground/40 hover:bg-card active:scale-[0.98] sm:text-base"
            >
              <span>{tr(t.hero.cta2)}</span>
              <ArrowDown className="size-4" />
            </a>
          </div>
        </div>

        <div className="relative md:col-span-5">
          <div className="relative mx-auto max-w-xs sm:max-w-sm md:mt-4 md:max-w-none">
            {/* Responsive decorative offset border */}
            <div className="absolute -inset-2 translate-x-2.5 translate-y-2.5 rounded-[1.75rem] border border-primary/50 rtl:-translate-x-2.5 sm:-inset-3 sm:translate-x-4 sm:translate-y-4 sm:rounded-[2rem] transition-transform duration-500 hover:translate-x-1 hover:translate-y-1" />

            {/* Visual studio badge element */}
            <div className="group relative overflow-hidden rounded-[1.75rem] sm:rounded-[2rem] shadow-2xl">
              <img
                src={portrait.url}
                alt="Mohamed Ahmed Badr Eldin at his workstation"
                className="aspect-[4/5] w-full object-cover object-[50%_60%] transition-transform duration-700 group-hover:scale-105"
                loading="eager"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-80" />
            </div>

            <div className="absolute -bottom-5 start-4 rounded-xl border border-border/80 bg-paper px-4 py-3 text-paper-foreground shadow-paper sm:-bottom-6 sm:start-6 sm:px-5 sm:py-4 transition-transform duration-300 hover:scale-105">
              <p className="eyebrow text-paper-muted">Varixo Technology</p>
              <p className="font-display mt-0.5 text-sm font-semibold sm:text-base md:text-lg">
                {tr(profile.motto || t.hero.motto)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee ticker */}
      <div className="mt-20 w-full overflow-hidden border-y border-border/70 py-4 sm:mt-24 sm:py-5" dir="ltr">
        <div className="flex w-max animate-marquee gap-8 whitespace-nowrap font-display text-xl text-muted-foreground sm:gap-12 sm:text-2xl">
          {[...Array(2)].flatMap((_, k) =>
            [
              "Vue.js",
              "✦",
              "n8n Automation",
              "✦",
              "Arabic RTL Perfection",
              "✦",
              "PHP · MySQL",
              "✦",
              "Operations Dashboards",
              "✦",
              "Tailwind CSS",
              "✦",
              "Progressive Web Apps",
              "✦",
              "Cloud Deployment",
              "✦",
            ].map((w, i) => (
              <span key={`${k}-${i}`} className={w === "✦" ? "text-primary" : "text-foreground/85"}>
                {w}
              </span>
            )),
          )}
        </div>
      </div>
    </section>
  );
}

function Story() {
  const { tr } = useLang();
  const profile = useProfile();

  const facts = profile.facts || t.story.facts;

  return (
    <section id="story" className="relative bg-paper py-24 text-paper-foreground sm:py-32 md:py-40">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-6 md:grid-cols-12 md:gap-16">
        <div className="reveal md:col-span-5">
          <p className="eyebrow text-paper-muted">{tr(t.story.eyebrow)}</p>
          <div className="relative mt-6 sm:mt-8 group">
            <div className="overflow-hidden rounded-2xl shadow-paper">
              <img
                src={studio.url}
                alt="Varixo studio workspace at night"
                className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105 md:w-[92%]"
                loading="lazy"
              />
            </div>
            <div className="mt-4 rounded-xl border border-paper-line bg-background p-5 text-foreground shadow-paper sm:absolute sm:-bottom-8 sm:end-0 sm:mt-0 sm:max-w-[17rem] sm:p-6 transition-transform duration-300 hover:-translate-y-1">
              <p className="font-serif-accent text-lg leading-snug sm:text-xl">
                “{tr(profile.storyQuote || t.story.quote)}”
              </p>
            </div>
          </div>
        </div>

        <div className="reveal md:col-span-7 md:pt-8 lg:pt-14">
          <h2 className="font-display text-section font-semibold">
            {tr(t.story.title1)}{" "}
            <span className="font-serif-accent text-primary">{tr(t.story.title2)}</span>{" "}
            {tr(t.story.title3)}
          </h2>
          <div className="mt-8 grid gap-6 text-base leading-relaxed text-paper-muted sm:mt-10 sm:text-lg sm:leading-relaxed md:grid-cols-2 md:gap-8">
            <p>{tr(profile.storyParagraphs?.p1 || t.story.p1)}</p>
            <p>{tr(profile.storyParagraphs?.p2 || t.story.p2)}</p>
          </div>

          <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-paper-line pt-8 sm:mt-16 sm:grid-cols-3 sm:gap-4 sm:pt-10">
            {facts.map((f, i) => (
              <div
                key={i}
                className="border-b border-paper-line pb-4 last:border-b-0 sm:border-b-0 sm:border-e sm:pb-0 sm:pe-4 sm:last:border-e-0 transition-transform duration-300 hover:translate-x-1 rtl:hover:-translate-x-1"
              >
                <dt className="font-display text-4xl font-semibold text-paper-foreground sm:text-5xl md:text-6xl">
                  {tr(f.k)}
                </dt>
                <dd className="mt-1.5 text-xs font-medium leading-relaxed text-paper-muted sm:text-sm">
                  {tr(f.v)}
                </dd>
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
  const experiences = useExperiences();

  return (
    <section id="journey" className="relative bg-paper pb-28 text-paper-foreground sm:pb-36 md:pb-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="reveal flex flex-col justify-between gap-4 border-t border-paper-line pt-14 sm:flex-row sm:items-end sm:pt-20">
          <div>
            <p className="eyebrow text-paper-muted">{tr(t.journey.eyebrow)}</p>
            <h2 className="font-display text-section mt-3 font-semibold">
              {tr(t.journey.title)}{" "}
              <span className="font-serif-accent text-primary">{tr(t.journey.titleEm)}</span>
            </h2>
          </div>
          <p className="font-mono text-xs text-paper-muted sm:text-sm" dir="ltr">
            2022 → Present
          </p>
        </div>

        <ol className="mt-12 sm:mt-16 space-y-2">
          {experiences.map((s, i) => (
            <li
              key={s.id || i}
              className={cn(
                "reveal group grid gap-3 border-b border-paper-line py-7 transition-all duration-300 sm:py-9 md:grid-cols-12 md:items-baseline md:gap-4",
                s.highlight &&
                  "my-4 rounded-2xl border-b-0 bg-background px-5 py-7 text-foreground shadow-2xl ring-1 ring-primary/30 glow-card sm:px-8 sm:py-9 md:px-10",
              )}
            >
              <span
                className={cn(
                  "font-mono text-xs font-medium sm:text-sm md:col-span-3",
                  s.highlight ? "text-accent" : "text-paper-muted",
                )}
              >
                {tr(s.date)}
              </span>
              <div className="md:col-span-4">
                <h3 className="font-display text-xl font-semibold sm:text-2xl md:text-3xl transition-colors group-hover:text-primary">
                  {tr(s.role)}
                </h3>
                <p className={cn("mt-1 text-sm font-medium", s.highlight ? "text-cyan" : "text-primary")}>
                  {tr(s.org)}
                </p>
              </div>
              <p
                className={cn(
                  "text-sm leading-relaxed md:col-span-5 sm:text-base sm:leading-relaxed",
                  s.highlight ? "text-muted-foreground" : "text-paper-muted",
                )}
              >
                {tr(s.text)}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Capabilities() {
  const { tr } = useLang();
  const skills = useSkills();

  return (
    <section id="capabilities" className="relative border-t border-border/80 py-24 sm:py-28 md:py-36">
      {/* Subtle ambient light */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-96 bg-primary/5 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="reveal">
          <p className="eyebrow text-cyan">{tr(t.capabilities.eyebrow)}</p>
          <h2 className="font-display text-section mt-4 font-semibold text-foreground">
            {tr(t.capabilities.title)}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 sm:gap-8">
          {t.capabilities.items.map((c, i) => (
            <div
              key={c.n}
              className={cn(
                "reveal glow-card rounded-2xl border border-border/80 bg-card/40 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:bg-card/80 sm:p-7",
                i === 0 && "delay-100",
                i === 1 && "delay-200",
                i === 2 && "delay-300",
                i === 3 && "delay-400",
              )}
            >
              <div className="flex items-center justify-between">
                <span className="font-serif-accent text-4xl text-primary sm:text-5xl">{c.n}</span>
                <span className="size-2 rounded-full bg-accent/50 animate-pulse-dot" />
              </div>
              <h3 className="font-display mt-5 text-lg font-semibold text-foreground sm:text-xl">
                {tr(c.title)}
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm sm:leading-relaxed">
                {tr(c.text)}
              </p>
            </div>
          ))}
        </div>

        {/* Technical stack grouping */}
        <div className="reveal mt-16 grid grid-cols-1 gap-8 rounded-2xl border border-border/80 bg-card/30 p-6 backdrop-blur-sm sm:mt-20 sm:grid-cols-2 sm:rounded-3xl sm:p-10 lg:grid-cols-4 lg:p-12">
          {skills.map((g) => (
            <div key={g.id || g.group.en} className="border-b border-border/60 pb-6 last:border-b-0 sm:border-b-0 sm:pb-0">
              <p className="eyebrow text-accent">{tr(g.group)}</p>
              <ul className="mt-4 space-y-2 font-display text-sm sm:text-base">
                {g.items.map((x) => (
                  <li key={x} className="flex items-center gap-2 text-foreground/90 transition-colors hover:text-foreground">
                    <span className="size-1 rounded-full bg-primary/70" />
                    <span>{x}</span>
                  </li>
                ))}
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
    <section className="bg-paper py-24 text-paper-foreground sm:py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <p className="eyebrow reveal text-paper-muted">{tr(t.beyond.eyebrow)}</p>
        <h2 className="font-display reveal text-section mt-4 max-w-3xl font-semibold">
          {tr(t.beyond.title)}{" "}
          <span className="font-serif-accent text-primary">{tr(t.beyond.titleEm)}</span>
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-16 md:grid-cols-3 md:gap-8">
          {t.beyond.items.map((b, i) => (
            <div
              key={i}
              className={cn(
                "reveal rounded-2xl border border-paper-line bg-paper/70 p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 sm:p-8",
                i === 1 &&
                  "border-transparent bg-background text-foreground shadow-2xl ring-1 ring-border/50 md:-translate-y-6 lg:-translate-y-8",
              )}
            >
              <span className="font-mono text-xs opacity-60">0{i + 1}</span>
              <h3 className="font-serif-accent mt-5 text-2xl sm:text-3xl">{tr(b.title)}</h3>
              <p
                className={cn(
                  "mt-3 text-sm leading-relaxed sm:text-base sm:leading-relaxed",
                  i === 1 ? "text-muted-foreground" : "text-paper-muted",
                )}
              >
                {tr(b.text)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const { tr, lang } = useLang();
  const profile = useProfile();

  const links = [
    { href: `mailto:${profile.email}`, label: profile.email, icon: Mail },
    { href: profile.linkedin, label: "LinkedIn / Mohamed Ahmed", icon: Linkedin },
    { href: profile.github, label: "GitHub / mohmed-ahmed-dev", icon: Github },
  ];

  return (
    <section id="contact" className="bg-studio grain relative overflow-hidden pt-24 pb-12 sm:pt-28 md:pt-36">
      {/* Decorative background glow */}
      <div className="pointer-events-none absolute bottom-0 start-1/2 -translate-x-1/2 size-[600px] rounded-full bg-primary/10 blur-[160px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <p className="eyebrow reveal text-cyan">{tr(t.contact.eyebrow)}</p>
        <h2 className="font-display reveal text-contact mt-5 font-semibold tracking-tight">
          {tr(t.contact.title1)}
          <br />
          <span className="text-outline">{tr(t.contact.title2)}</span>
          <br />
          <span className="font-serif-accent text-accent">{tr(t.contact.title3)}</span>
        </h2>

        <div className="reveal mt-12 grid gap-10 md:grid-cols-12 md:items-end sm:mt-14">
          <div className="md:col-span-6">
            <p className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-xl sm:leading-relaxed">
              {tr(t.contact.sub)}
            </p>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-[50px] items-center justify-center gap-3 rounded-full bg-primary px-8 py-4 text-base font-medium text-primary-foreground shadow-lg transition-all hover:opacity-90 active:scale-[0.98]"
              >
                <MessageCircle className="size-5 transition-transform group-hover:scale-110" />
                <span>{tr(t.contact.whatsapp)}</span>
              </a>
            </div>
            <p className="mt-4 font-mono text-xs text-muted-foreground sm:text-sm" dir="ltr">
              Direct: {profile.phone}
            </p>
          </div>

          <ul className="md:col-span-6 space-y-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between border-b border-border/80 py-4 text-base transition-colors hover:text-primary sm:py-5 sm:text-lg"
                >
                  <span className="flex items-center gap-3.5 truncate">
                    <l.icon className="size-5 shrink-0 text-primary transition-transform group-hover:scale-110" />
                    <span className="truncate break-all sm:break-normal">{l.label}</span>
                  </span>
                  <ArrowUpRight className="size-5 shrink-0 transition-transform group-hover:-translate-y-0.5 rtl:-scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <footer className="mt-20 flex flex-col justify-between items-center gap-4 border-t border-border/80 pt-6 text-xs text-muted-foreground sm:mt-24 sm:text-sm md:flex-row">
          <span>© 2026 Mohamed Ahmed Badr Eldin · {tr(t.contact.rights)}</span>
          <div className="flex items-center gap-4">
            <span className="opacity-80">{tr(t.contact.langs)}</span>
            <span>·</span>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground font-mono transition-colors"
            >
              <Lock className="size-3 text-accent" />
              <span>{lang === "ar" ? "لوحة الإدارة" : "CMS Dashboard"}</span>
            </Link>
          </div>
        </footer>
      </div>
    </section>
  );
}
