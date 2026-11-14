import { useState } from "react";
import {
  Settings,
  Shield,
  Download,
  Upload,
  RotateCcw,
  Database,
  HardDrive,
  Check,
  AlertTriangle,
  Key,
  Globe,
} from "lucide-react";
import type { SiteSettings } from "@/lib/types";
import { DataRepository } from "@/lib/data-repository";
import { isSupabaseConfigured } from "@/lib/supabase";
import { useLang } from "@/lib/i18n";

interface SettingsTabProps {
  settings: SiteSettings;
  onRefresh: () => void;
}

export function SettingsTab({ settings, onRefresh }: SettingsTabProps) {
  const { lang } = useLang();
  const [siteTitle, setSiteTitle] = useState(settings.siteTitle || "");
  const [seoDesc, setSeoDesc] = useState(settings.seoDescription || "");
  const [author, setAuthor] = useState(settings.author || "");
  const [newPasscode, setNewPasscode] = useState("");
  const [passcodeSuccess, setPasscodeSuccess] = useState(false);
  const [generalSuccess, setGeneralSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [importStatus, setImportStatus] = useState<string | null>(null);

  const handleSaveGeneral = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      await DataRepository.saveSettings({
        siteTitle,
        seoDescription: seoDesc,
        author,
      });
      setGeneralSuccess(true);
      setTimeout(() => setGeneralSuccess(false), 3000);
      onRefresh();
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdatePasscode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPasscode.trim()) return;

    await DataRepository.saveSettings({
      adminPasscodeHash: newPasscode.trim(),
    });
    setNewPasscode("");
    setPasscodeSuccess(true);
    setTimeout(() => setPasscodeSuccess(false), 3000);
  };

  const handleExportBackup = () => {
    const jsonStr = DataRepository.exportBackup();
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `mohamed-portfolio-backup-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const content = evt.target?.result as string;
      const success = DataRepository.importBackup(content);
      if (success) {
        setImportStatus("Backup successfully restored!");
        onRefresh();
      } else {
        setImportStatus("Failed to restore backup: Invalid JSON format.");
      }
      setTimeout(() => setImportStatus(null), 4000);
    };
    reader.readAsText(file);
  };

  const handleResetDefaults = async () => {
    if (
      confirm(
        "Are you sure you want to reset all portfolio data back to the factory seed defaults? Any custom projects created will be overwritten.",
      )
    ) {
      await DataRepository.resetToDefaults();
      onRefresh();
      alert("All data reset to initial portfolio defaults.");
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
          {lang === "ar" ? "إعدادات الموقع والنسخ الاحتياطي" : "Settings & Data Management"}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {lang === "ar"
            ? "التحكم في عنوان الموقع، كلمات المرور الإدارية، والنسخ الاحتياطي وربط السحابة."
            : "Manage site SEO metadata, admin access credentials, backups, and database connectivity."}
        </p>
      </div>

      {/* Database & Cloud Persistence Status */}
      <div className="rounded-2xl border border-border/80 bg-card/40 p-5 sm:p-6 backdrop-blur-sm space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
            {isSupabaseConfigured() ? <Database className="size-5" /> : <HardDrive className="size-5 text-cyan" />}
          </div>
          <div>
            <h3 className="font-display font-semibold text-base text-foreground">
              {isSupabaseConfigured() ? "Supabase Cloud Database (Active)" : "Resilient Local Persistence (Active)"}
            </h3>
            <p className="text-xs text-muted-foreground">
              {isSupabaseConfigured()
                ? "Your portfolio is connected to a remote PostgreSQL Supabase instance and Supabase Storage bucket."
                : "Your portfolio is currently using the high-performance local client engine. All CRUD actions are 100% persistent."}
            </p>
          </div>
        </div>

        {!isSupabaseConfigured() && (
          <div className="rounded-xl border border-cyan/30 bg-cyan/5 p-4 text-xs text-foreground space-y-2">
            <p className="font-medium flex items-center gap-2 text-cyan">
              <Shield className="size-4" />
              <span>How to connect your remote Supabase Project:</span>
            </p>
            <ol className="list-decimal list-inside space-y-1 text-muted-foreground ps-2">
              <li>
                Create a project on{" "}
                <a
                  href="https://supabase.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-cyan underline"
                >
                  supabase.com
                </a>
              </li>
              <li>
                In your Supabase SQL Editor, run the script provided in{" "}
                <code className="text-foreground font-mono">supabase-schema.sql</code> (at the project root).
              </li>
              <li>
                Create a <code className="text-foreground font-mono">.env</code> file from{" "}
                <code className="text-foreground font-mono">.env.example</code> with your{" "}
                <code className="text-foreground font-mono">VITE_SUPABASE_URL</code> and{" "}
                <code className="text-foreground font-mono">VITE_SUPABASE_ANON_KEY</code>.
              </li>
            </ol>
          </div>
        )}
      </div>

      {/* Site Metadata & SEO */}
      <div className="rounded-2xl border border-border/80 bg-card/40 p-5 sm:p-6 backdrop-blur-sm space-y-4">
        <h3 className="font-display font-semibold text-base text-foreground flex items-center gap-2">
          <Globe className="size-4 text-primary" />
          <span>General Metadata & SEO</span>
        </h3>

        <form onSubmit={handleSaveGeneral} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-foreground block mb-1">Website Title</label>
              <input
                type="text"
                value={siteTitle}
                onChange={(e) => setSiteTitle(e.target.value)}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-foreground block mb-1">Author Name</label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-foreground block mb-1">Meta SEO Description</label>
            <textarea
              rows={3}
              value={seoDesc}
              onChange={(e) => setSeoDesc(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary"
            />
          </div>

          <div className="flex items-center justify-end pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50"
            >
              <Check className="size-3.5" />
              <span>{submitting ? "Saving..." : generalSuccess ? "Saved!" : "Save Metadata"}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Admin Passcode Security */}
      <div className="rounded-2xl border border-border/80 bg-card/40 p-5 sm:p-6 backdrop-blur-sm space-y-4">
        <h3 className="font-display font-semibold text-base text-foreground flex items-center gap-2">
          <Key className="size-4 text-accent" />
          <span>Local Admin Passcode</span>
        </h3>
        <p className="text-xs text-muted-foreground">
          The passcode used to authenticate to this private dashboard in local mode (default is{" "}
          <code className="text-foreground font-mono">admin123</code>).
        </p>

        <form onSubmit={handleUpdatePasscode} className="flex flex-col sm:flex-row gap-3 max-w-md">
          <input
            type="password"
            value={newPasscode}
            onChange={(e) => setNewPasscode(e.target.value)}
            placeholder="Enter new admin passcode..."
            className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary"
          />
          <button
            type="submit"
            className="rounded-lg bg-accent px-4 py-2 text-xs font-medium text-accent-foreground hover:opacity-90 transition-opacity"
          >
            {passcodeSuccess ? "Updated!" : "Update Passcode"}
          </button>
        </form>
      </div>

      {/* Backup, Export & Factory Reset */}
      <div className="rounded-2xl border border-border/80 bg-card/40 p-5 sm:p-6 backdrop-blur-sm space-y-4">
        <h3 className="font-display font-semibold text-base text-foreground flex items-center gap-2">
          <Download className="size-4 text-cyan" />
          <span>Backup, Restore & Reset</span>
        </h3>
        <p className="text-xs text-muted-foreground">
          Export your complete database to a portable JSON file, restore from an existing backup, or reset back to default content.
        </p>

        {importStatus && (
          <div className="rounded-lg border border-primary/40 bg-primary/10 p-2.5 text-xs text-primary">
            {importStatus}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            onClick={handleExportBackup}
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2.5 text-xs font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
          >
            <Download className="size-3.5" />
            <span>Export Full JSON Backup</span>
          </button>

          <label className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2.5 text-xs font-medium text-foreground hover:border-primary hover:text-primary transition-colors">
            <Upload className="size-3.5" />
            <span>Import JSON Backup</span>
            <input
              type="file"
              accept=".json,application/json"
              onChange={handleImportBackup}
              className="hidden"
            />
          </label>

          <button
            onClick={handleResetDefaults}
            className="inline-flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-2.5 text-xs font-medium text-destructive hover:bg-destructive hover:text-destructive-foreground transition-colors ms-auto"
          >
            <RotateCcw className="size-3.5" />
            <span>Reset to Default Content</span>
          </button>
        </div>
      </div>
    </div>
  );
}

