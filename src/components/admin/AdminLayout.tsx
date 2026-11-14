import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  LayoutDashboard,
  FolderKanban,
  Tags,
  Milestone,
  Cpu,
  User,
  Settings,
  ExternalLink,
  LogOut,
  Database,
  HardDrive,
  Menu,
  X,
  Globe,
  Sparkles,
} from "lucide-react";
import { useAdminAuth } from "@/lib/auth";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export type AdminTab =
  | "overview"
  | "projects"
  | "categories"
  | "experiences"
  | "skills"
  | "profile"
  | "settings";

interface AdminLayoutProps {
  currentTab: AdminTab;
  onSelectTab: (tab: AdminTab) => void;
  children: ReactNode;
}

export function AdminLayout({ currentTab, onSelectTab, children }: AdminLayoutProps) {
  const { userEmail, authProvider, logout } = useAdminAuth();
  const { lang, setLang } = useLang();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "overview" as AdminTab, labelEn: "Overview", labelAr: "نظرة عامة", icon: LayoutDashboard },
    { id: "projects" as AdminTab, labelEn: "Projects (CRUD)", labelAr: "إدارة المشاريع", icon: FolderKanban },
    { id: "categories" as AdminTab, labelEn: "Categories", labelAr: "التصنيفات", icon: Tags },
    { id: "experiences" as AdminTab, labelEn: "Journey / Experience", labelAr: "المسيرة والخبرات", icon: Milestone },
    { id: "skills" as AdminTab, labelEn: "Skills & Tech Stack", labelAr: "المهارات والتقنيات", icon: Cpu },
    { id: "profile" as AdminTab, labelEn: "Profile & Story", labelAr: "الملف التعريفي والقصة", icon: User },
    { id: "settings" as AdminTab, labelEn: "Settings & Backup", labelAr: "الإعدادات والنسخ الاحتياطي", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-border/80 bg-card/90 backdrop-blur-md px-4 py-3 sm:px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="grid size-9 place-items-center rounded-lg border border-border text-foreground hover:bg-muted md:hidden"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>

            <Link to="/admin" className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight">
              <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground text-xs font-mono">
                CMS
              </span>
              <span>Mohamed Ahmed</span>
              <span className="hidden sm:inline-block text-xs font-normal text-muted-foreground font-mono">
                v2.0
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-4">
            {/* Storage status badge */}
            <div
              className={cn(
                "hidden sm:inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium border",
                authProvider === "supabase"
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                  : "border-cyan/30 bg-cyan/10 text-cyan",
              )}
              title={
                authProvider === "supabase"
                  ? "Connected to remote Supabase database"
                  : "Running on Resilient Local Persistence (LocalStorage/IndexedDB)"
              }
            >
              {authProvider === "supabase" ? (
                <>
                  <Database className="size-3" />
                  <span>Supabase Live</span>
                </>
              ) : (
                <>
                  <HardDrive className="size-3" />
                  <span>Local Engine Active</span>
                </>
              )}
            </div>

            {/* Language switch */}
            <div className="flex items-center rounded-full border border-border bg-background p-0.5 text-xs">
              <button
                onClick={() => setLang("en")}
                className={cn(
                  "rounded-full px-2 py-0.5 transition-colors font-medium",
                  lang === "en" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                EN
              </button>
              <button
                onClick={() => setLang("ar")}
                className={cn(
                  "rounded-full px-2 py-0.5 transition-colors font-medium",
                  lang === "ar" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                عربي
              </button>
            </div>

            {/* View public site link */}
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
              title="Open Public Portfolio in new tab"
            >
              <Globe className="size-3.5" />
              <span className="hidden md:inline">View Live Site</span>
              <ExternalLink className="size-3 rtl:-scale-x-100" />
            </a>

            {/* Logout button */}
            <button
              onClick={() => logout()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-1.5 text-xs font-medium text-destructive hover:bg-destructive hover:text-destructive-foreground transition-colors"
              title="Sign Out"
            >
              <LogOut className="size-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>

        {/* Mobile dropdown navigation */}
        {mobileMenuOpen && (
          <nav className="mt-3 grid gap-1.5 border-t border-border/60 pt-3 md:hidden">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onSelectTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors text-start",
                  currentTab === item.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <item.icon className="size-4" />
                <span>{lang === "ar" ? item.labelAr : item.labelEn}</span>
              </button>
            ))}
          </nav>
        )}
      </header>

      {/* Main Admin Workspace with Sidebar */}
      <div className="flex-1 flex max-w-[1600px] w-full mx-auto">
        {/* Desktop Sidebar */}
        <aside className="hidden md:flex w-64 flex-col border-e border-border/80 bg-card/40 p-4 shrink-0">
          <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground px-3 mb-2">
            Navigation
          </div>
          <nav className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all text-start",
                  currentTab === item.id
                    ? "bg-primary text-primary-foreground shadow-sm font-semibold"
                    : "text-muted-foreground hover:bg-card hover:text-foreground",
                )}
              >
                <item.icon className="size-4 shrink-0" />
                <span className="truncate">{lang === "ar" ? item.labelAr : item.labelEn}</span>
              </button>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-border/60">
            <div className="rounded-xl border border-border/80 bg-background/50 p-3 text-xs">
              <div className="flex items-center gap-2 text-foreground font-medium">
                <Sparkles className="size-3.5 text-accent" />
                <span>Admin Session</span>
              </div>
              <p className="mt-1 text-muted-foreground truncate">{userEmail || "Administrator"}</p>
              <p className="mt-1 font-mono text-[11px] text-accent">Status: Active</p>
            </div>
          </div>
        </aside>

        {/* Dynamic Tab Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

