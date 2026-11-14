import { useState, useEffect } from "react";
import { User, Check, Upload, Mail, Phone, MessageCircle, Github, Linkedin, Sparkles } from "lucide-react";
import type { ProfileData } from "@/lib/types";
import { DataRepository } from "@/lib/data-repository";
import { useLang } from "@/lib/i18n";

interface ProfileTabProps {
  profile: ProfileData;
  onRefresh: () => void;
}

export function ProfileTab({ profile, onRefresh }: ProfileTabProps) {
  const { lang } = useLang();
  const [activeTab, setActiveTab] = useState<"general" | "story" | "contact">("general");
  const [activeLangTab, setActiveLangTab] = useState<"en" | "ar">("en");
  const [submitting, setSubmitting] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Form State
  const [nameEn, setNameEn] = useState(profile.fullName?.en || "");
  const [nameAr, setNameAr] = useState(profile.fullName?.ar || "");
  const [locationEn, setLocationEn] = useState(profile.location?.en || "");
  const [locationAr, setLocationAr] = useState(profile.location?.ar || "");
  const [mottoEn, setMottoEn] = useState(profile.motto?.en || "");
  const [mottoAr, setMottoAr] = useState(profile.motto?.ar || "");
  const [introEn, setIntroEn] = useState(profile.intro?.en || "");
  const [introAr, setIntroAr] = useState(profile.intro?.ar || "");

  const [storyP1En, setStoryP1En] = useState(profile.storyParagraphs?.p1?.en || "");
  const [storyP1Ar, setStoryP1Ar] = useState(profile.storyParagraphs?.p1?.ar || "");
  const [storyP2En, setStoryP2En] = useState(profile.storyParagraphs?.p2?.en || "");
  const [storyP2Ar, setStoryP2Ar] = useState(profile.storyParagraphs?.p2?.ar || "");
  const [quoteEn, setQuoteEn] = useState(profile.storyQuote?.en || "");
  const [quoteAr, setQuoteAr] = useState(profile.storyQuote?.ar || "");

  const [email, setEmail] = useState(profile.email || "");
  const [phone, setPhone] = useState(profile.phone || "");
  const [whatsapp, setWhatsapp] = useState(profile.whatsapp || "");
  const [github, setGithub] = useState(profile.github || "");
  const [linkedin, setLinkedin] = useState(profile.linkedin || "");

  // Sync state when profile updates
  useEffect(() => {
    setNameEn(profile.fullName?.en || "");
    setNameAr(profile.fullName?.ar || "");
    setLocationEn(profile.location?.en || "");
    setLocationAr(profile.location?.ar || "");
    setMottoEn(profile.motto?.en || "");
    setMottoAr(profile.motto?.ar || "");
    setIntroEn(profile.intro?.en || "");
    setIntroAr(profile.intro?.ar || "");

    setStoryP1En(profile.storyParagraphs?.p1?.en || "");
    setStoryP1Ar(profile.storyParagraphs?.p1?.ar || "");
    setStoryP2En(profile.storyParagraphs?.p2?.en || "");
    setStoryP2Ar(profile.storyParagraphs?.p2?.ar || "");
    setQuoteEn(profile.storyQuote?.en || "");
    setQuoteAr(profile.storyQuote?.ar || "");

    setEmail(profile.email || "");
    setPhone(profile.phone || "");
    setWhatsapp(profile.whatsapp || "");
    setGithub(profile.github || "");
    setLinkedin(profile.linkedin || "");
  }, [profile]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      await DataRepository.saveProfile({
        fullName: { en: nameEn, ar: nameAr },
        location: { en: locationEn, ar: locationAr },
        motto: { en: mottoEn, ar: mottoAr },
        intro: { en: introEn, ar: introAr },
        storyParagraphs: {
          p1: { en: storyP1En, ar: storyP1Ar },
          p2: { en: storyP2En, ar: storyP2Ar },
        },
        storyQuote: { en: quoteEn, ar: quoteAr },
        email,
        phone,
        whatsapp,
        github,
        linkedin,
      });

      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
      onRefresh();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
            {lang === "ar" ? "الملف الشخصي والبيانات" : "Profile & Story Management"}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {lang === "ar"
              ? "تعديل النبذة التعريفية، قصة التأسيس، وروابط التواصل المباشر عبر الموقع."
              : "Update your personal story, introduction, location availability, and direct contact details."}
          </p>
        </div>

        <button
          onClick={handleSave}
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-md hover:opacity-90 active:scale-95 disabled:opacity-50 transition-all self-start sm:self-auto"
        >
          <Check className="size-4" />
          <span>{submitting ? "Saving..." : savedSuccess ? "Saved Successfully!" : "Save Changes"}</span>
        </button>
      </div>

      {/* Sub Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab("general")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${activeTab === "general" ? "bg-card text-foreground border border-border" : "text-muted-foreground hover:text-foreground"}`}
          >
            General & Hero
          </button>
          <button
            onClick={() => setActiveTab("story")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${activeTab === "story" ? "bg-card text-foreground border border-border" : "text-muted-foreground hover:text-foreground"}`}
          >
            Story & Philosophy
          </button>
          <button
            onClick={() => setActiveTab("contact")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${activeTab === "contact" ? "bg-card text-foreground border border-border" : "text-muted-foreground hover:text-foreground"}`}
          >
            Contact & Socials
          </button>
        </div>

        {/* Bilingual switch */}
        <div className="flex items-center rounded-lg border border-border bg-background p-0.5 text-xs">
          <button
            type="button"
            onClick={() => setActiveLangTab("en")}
            className={`rounded px-2.5 py-1 font-medium transition-colors ${activeLangTab === "en" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setActiveLangTab("ar")}
            className={`rounded px-2.5 py-1 font-medium transition-colors ${activeLangTab === "ar" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
          >
            عربي
          </button>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* TAB 1: General & Hero */}
        {activeTab === "general" && (
          <div className="space-y-4 rounded-2xl border border-border/80 bg-card/40 p-5 sm:p-6 backdrop-blur-sm">
            <h3 className="font-display font-semibold text-base text-foreground">
              Personal Bio & Introduction ({activeLangTab.toUpperCase()})
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-foreground block mb-1">
                  Full Name ({activeLangTab.toUpperCase()})
                </label>
                <input
                  type="text"
                  value={activeLangTab === "en" ? nameEn : nameAr}
                  onChange={(e) => (activeLangTab === "en" ? setNameEn(e.target.value) : setNameAr(e.target.value))}
                  dir={activeLangTab === "ar" ? "rtl" : "ltr"}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-foreground block mb-1">
                  Availability / Location Badge ({activeLangTab.toUpperCase()})
                </label>
                <input
                  type="text"
                  value={activeLangTab === "en" ? locationEn : locationAr}
                  onChange={(e) =>
                    activeLangTab === "en" ? setLocationEn(e.target.value) : setLocationAr(e.target.value)
                  }
                  dir={activeLangTab === "ar" ? "rtl" : "ltr"}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-foreground block mb-1">
                Studio Motto ({activeLangTab.toUpperCase()})
              </label>
              <input
                type="text"
                value={activeLangTab === "en" ? mottoEn : mottoAr}
                onChange={(e) => (activeLangTab === "en" ? setMottoEn(e.target.value) : setMottoAr(e.target.value))}
                dir={activeLangTab === "ar" ? "rtl" : "ltr"}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-foreground block mb-1">
                Hero Section Intro Paragraph ({activeLangTab.toUpperCase()})
              </label>
              <textarea
                rows={4}
                value={activeLangTab === "en" ? introEn : introAr}
                onChange={(e) => (activeLangTab === "en" ? setIntroEn(e.target.value) : setIntroAr(e.target.value))}
                dir={activeLangTab === "ar" ? "rtl" : "ltr"}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary leading-relaxed"
              />
            </div>
          </div>
        )}

        {/* TAB 2: Story & Philosophy */}
        {activeTab === "story" && (
          <div className="space-y-4 rounded-2xl border border-border/80 bg-card/40 p-5 sm:p-6 backdrop-blur-sm">
            <h3 className="font-display font-semibold text-base text-foreground">
              Story & Narrative Section ({activeLangTab.toUpperCase()})
            </h3>

            <div>
              <label className="text-xs font-medium text-foreground block mb-1">
                Story Paragraph 1 ({activeLangTab.toUpperCase()})
              </label>
              <textarea
                rows={4}
                value={activeLangTab === "en" ? storyP1En : storyP1Ar}
                onChange={(e) =>
                  activeLangTab === "en" ? setStoryP1En(e.target.value) : setStoryP1Ar(e.target.value)
                }
                dir={activeLangTab === "ar" ? "rtl" : "ltr"}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary leading-relaxed"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-foreground block mb-1">
                Story Paragraph 2 ({activeLangTab.toUpperCase()})
              </label>
              <textarea
                rows={4}
                value={activeLangTab === "en" ? storyP2En : storyP2Ar}
                onChange={(e) =>
                  activeLangTab === "en" ? setStoryP2En(e.target.value) : setStoryP2Ar(e.target.value)
                }
                dir={activeLangTab === "ar" ? "rtl" : "ltr"}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary leading-relaxed"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-foreground block mb-1">
                Quote ({activeLangTab.toUpperCase()})
              </label>
              <input
                type="text"
                value={activeLangTab === "en" ? quoteEn : quoteAr}
                onChange={(e) => (activeLangTab === "en" ? setQuoteEn(e.target.value) : setQuoteAr(e.target.value))}
                dir={activeLangTab === "ar" ? "rtl" : "ltr"}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary"
              />
            </div>
          </div>
        )}

        {/* TAB 3: Contact & Links */}
        {activeTab === "contact" && (
          <div className="space-y-4 rounded-2xl border border-border/80 bg-card/40 p-5 sm:p-6 backdrop-blur-sm">
            <h3 className="font-display font-semibold text-base text-foreground">
              Direct Contact & Social Links
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-foreground block mb-1 flex items-center gap-1.5">
                  <Mail className="size-3.5 text-primary" />
                  <span>Email Address</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-foreground block mb-1 flex items-center gap-1.5">
                  <Phone className="size-3.5 text-primary" />
                  <span>Direct Phone Number</span>
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-foreground block mb-1 flex items-center gap-1.5">
                  <MessageCircle className="size-3.5 text-emerald-400" />
                  <span>WhatsApp Direct Link</span>
                </label>
                <input
                  type="url"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-foreground block mb-1 flex items-center gap-1.5">
                  <Github className="size-3.5 text-foreground" />
                  <span>GitHub Profile URL</span>
                </label>
                <input
                  type="url"
                  value={github}
                  onChange={(e) => setGithub(e.target.value)}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-foreground block mb-1 flex items-center gap-1.5">
                  <Linkedin className="size-3.5 text-cyan" />
                  <span>LinkedIn Profile URL</span>
                </label>
                <input
                  type="url"
                  value={linkedin}
                  onChange={(e) => setLinkedin(e.target.value)}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary"
                />
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}

