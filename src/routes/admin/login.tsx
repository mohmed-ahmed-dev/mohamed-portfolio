import { useState, useEffect } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Lock, ArrowRight, ShieldCheck, Database, HardDrive, AlertCircle } from "lucide-react";
import { useAdminAuth } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase";
import { useLang, LangProvider } from "@/lib/i18n";

export const Route = createFileRoute("/admin/login")({
  head: () => ({
    meta: [
      { title: "Admin Sign In | Mohamed Ahmed CMS" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: () => (
    <LangProvider>
      <AdminLoginPage />
    </LangProvider>
  ),
});

function AdminLoginPage() {
  const navigate = useNavigate();
  const { isAuthenticated, login, authProvider } = useAdminAuth();
  const { lang } = useLang();

  const [passcode, setPasscode] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate({ to: "/admin" });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    let res;
    if (authProvider === "supabase") {
      res = await login(email, password);
    } else {
      res = await login(passcode);
    }

    setLoading(false);
    if (res.success) {
      navigate({ to: "/admin" });
    } else {
      setError(res.error || "Invalid credentials. Please verify and try again.");
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-4 selection:bg-primary selection:text-primary-foreground">
      {/* Decorative ambient gradients */}
      <div className="pointer-events-none fixed -top-40 end-0 size-[450px] rounded-full bg-accent/10 blur-[130px]" />
      <div className="pointer-events-none fixed bottom-0 start-0 size-[500px] rounded-full bg-primary/10 blur-[150px]" />

      <div className="relative w-full max-w-md rounded-2xl border border-border/80 bg-card/60 p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
        {/* Header */}
        <div className="text-center">
          <div className="mx-auto size-12 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center text-primary mb-4 shadow-sm">
            <Lock className="size-6" />
          </div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
            CMS Admin Access
          </h1>
          <p className="mt-1 text-xs text-muted-foreground">
            Mohamed Ahmed Portfolio Management Dashboard
          </p>
        </div>

        {/* Engine mode badge */}
        <div className="mt-4 flex items-center justify-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-[11px] font-mono text-muted-foreground bg-background/50">
            {authProvider === "supabase" ? (
              <>
                <Database className="size-3 text-emerald-400" />
                <span>Supabase Auth Engine</span>
              </>
            ) : (
              <>
                <HardDrive className="size-3 text-cyan" />
                <span>Local Passcode Engine</span>
              </>
            )}
          </span>
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-xs text-destructive flex items-center gap-2">
            <AlertCircle className="size-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {authProvider === "supabase" ? (
            <>
              <div>
                <label className="text-xs font-medium text-foreground block mb-1">
                  Administrator Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-foreground block mb-1">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
                />
              </div>
            </>
          ) : (
            <div>
              <label className="text-xs font-medium text-foreground block mb-1">
                Admin Passcode
              </label>
              <input
                type="password"
                required
                autoFocus
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode (default: admin123)"
                className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
              />
              <p className="mt-1.5 text-[11px] text-muted-foreground">
                Tip: Default local passcode is <code className="text-primary font-mono">admin123</code>. You can change this in Settings.
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground shadow-lg hover:opacity-90 active:scale-98 transition-all disabled:opacity-50"
          >
            <span>{loading ? "Authenticating..." : "Sign In to Dashboard"}</span>
            <ArrowRight className="size-4 rtl:-scale-x-100" />
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-border/60 text-center">
          <a
            href="/"
            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Return to Public Portfolio
          </a>
        </div>
      </div>
    </div>
  );
}

