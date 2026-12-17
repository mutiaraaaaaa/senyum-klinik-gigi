import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { ClinicLogo } from "@/components/tooth-logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRedirectSignedIn } from "@/hooks/use-redirect-signed-in";
import { lovable } from "@/integrations/lovable";
import { supabase } from "@/integrations/supabase/client";
import { CLINIC } from "@/lib/clinic-data";

export const Route = createFileRoute("/auth")({
  validateSearch: (s: Record<string, unknown>): { mode?: "daftar" } =>
    s["mode"] === "daftar" ? { mode: "daftar" } : {},
  head: () => ({
    meta: [
      { title: `Masuk — ${CLINIC.name}` },
      { name: "description", content: `Masuk atau daftar akun pasien ${CLINIC.name}.` },
      { property: "og:title", content: `Masuk — ${CLINIC.name}` },
      { property: "og:description", content: `Masuk atau daftar akun pasien ${CLINIC.name}.` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

function GoogleLogo() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" className="size-[18px]">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
      <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
    </svg>
  );
}

function AuthPage() {
  useRedirectSignedIn();
  const { mode } = Route.useSearch();
  const isSignUp = mode === "daftar";
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [confirmSentTo, setConfirmSentTo] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: window.location.origin,
            data: { full_name: fullName.trim(), phone: phone.trim() },
          },
        });
        if (error) {
          toast.error(
            error.message.toLowerCase().includes("already")
              ? "Email ini sudah terdaftar. Silakan masuk."
              : "Pendaftaran gagal. Periksa kembali data Anda.",
          );
          return;
        }
        if (data.session) {
          await navigate({ to: "/beranda", replace: true });
        } else {
          setConfirmSentTo(email.trim());
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) {
          toast.error(
            error.message.toLowerCase().includes("confirm")
              ? "Email Anda belum dikonfirmasi. Buka tautan di email pendaftaran."
              : "Email atau kata sandi salah.",
          );
          return;
        }
        await navigate({ to: "/beranda", replace: true });
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleGoogle() {
    setBusy(true);
    try {
      const result = await lovable.auth.signInWithOAuth("google", {
        redirect_uri: window.location.origin,
      });
      if (result.error) {
        toast.error("Masuk dengan Google gagal. Coba lagi.");
        return;
      }
      if (result.redirected) return;
      await navigate({ to: "/beranda", replace: true });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center bg-background px-5 py-10">
      <Link to="/" aria-label="Kembali ke halaman depan">
        <ClinicLogo />
      </Link>

      <main className="mt-8 w-full max-w-md rounded-3xl border bg-card p-6 shadow-soft sm:p-8">
        {confirmSentTo ? (
          <div className="text-center">
            <h1 className="font-display text-2xl font-semibold text-foreground">Periksa email Anda</h1>
            <p className="mt-3 text-muted-foreground">
              Kami mengirim tautan konfirmasi ke <strong>{confirmSentTo}</strong>. Buka tautan itu,
              lalu masuk dengan email dan kata sandi Anda.
            </p>
            <Button asChild className="mt-6 w-full">
              <Link to="/auth" onClick={() => setConfirmSentTo(null)}>
                Ke halaman masuk
              </Link>
            </Button>
          </div>
        ) : (
          <>
            <h1 className="font-display text-2xl font-semibold text-foreground">
              {isSignUp ? "Daftar akun pasien" : "Masuk ke akun Anda"}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {isSignUp
                ? "Isi data di bawah untuk membuat akun."
                : "Lihat dokter, jam buka, dan harga perawatan."}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {isSignUp && (
                <>
                  <div className="space-y-1.5">
                    <Label htmlFor="fullName">Nama lengkap</Label>
                    <Input
                      id="fullName"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      autoComplete="name"
                      maxLength={100}
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="phone">Nomor telepon</Label>
                    <Input
                      id="phone"
                      type="tel"
                      inputMode="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      autoComplete="tel"
                      pattern="[0-9+ \-]{8,20}"
                      title="8–20 angka"
                      placeholder="08xxxxxxxxxx"
                      required
                    />
                  </div>
                </>
              )}
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  maxLength={255}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="password">Kata sandi</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete={isSignUp ? "new-password" : "current-password"}
                  minLength={6}
                  maxLength={72}
                  required
                />
                {isSignUp && <p className="text-xs text-muted-foreground">Minimal 6 karakter.</p>}
              </div>
              <Button type="submit" className="w-full" disabled={busy}>
                {isSignUp ? "Daftar" : "Masuk"}
              </Button>
            </form>

            <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
              <span className="h-px flex-1 bg-border" />
              atau
              <span className="h-px flex-1 bg-border" />
            </div>

            <button
              type="button"
              onClick={handleGoogle}
              disabled={busy}
              className="flex h-10 w-full cursor-pointer items-center justify-center gap-[10px] rounded-md border border-[#747775] bg-[#FFFFFF] px-3 text-sm font-medium leading-5 text-[#1F1F1F] transition-colors hover:bg-[#F2F2F2] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <GoogleLogo />
              Lanjutkan dengan Google
            </button>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              {isSignUp ? "Sudah punya akun? " : "Belum punya akun? "}
              {isSignUp ? (
                <Link to="/auth" className="font-semibold text-primary hover:underline">
                  Masuk
                </Link>
              ) : (
                <Link
                  to="/auth"
                  search={{ mode: "daftar" }}
                  className="font-semibold text-primary hover:underline"
                >
                  Daftar
                </Link>
              )}
            </p>
          </>
        )}
      </main>
    </div>
  );
}
