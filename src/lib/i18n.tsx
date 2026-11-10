import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Lang } from "./content";

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; tr: (v: { en: string; ar: string }) => string }>({
  lang: "en",
  setLang: () => { },
  tr: (v) => v.en,
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  useEffect(() => {
    const saved = localStorage.getItem("lang");
    if (saved === "ar" || saved === "en") setLang(saved);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    localStorage.setItem("lang", lang);
  }, [lang]);
  return <Ctx.Provider value={{ lang, setLang, tr: (v) => v[lang] }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);

export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal:not(.is-in)");
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -30px 0px", threshold: 0.06 },
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
}
