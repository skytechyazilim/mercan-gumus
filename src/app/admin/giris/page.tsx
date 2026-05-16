import { redirect } from "next/navigation";
import { adminPassword, getSession, setSession } from "@/lib/admin/auth";

export const dynamic = "force-dynamic";

async function loginAction(formData: FormData) {
  "use server";
  const pwd = String(formData.get("password") ?? "");
  if (pwd === adminPassword()) {
    await setSession();
    redirect("/admin");
  }
  redirect("/admin/giris?error=1");
}

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { authenticated } = await getSession();
  if (authenticated) redirect("/admin");
  const { error } = await searchParams;

  return (
    <div className="flex min-h-screen items-center justify-center bg-[color:var(--color-paper-warm)] px-6">
      <div
        className="w-full max-w-sm bg-white p-10 shadow-sm"
        style={{ borderRadius: "var(--radius-md)" }}
      >
        <div className="text-center">
          <p className="text-[10px] tracking-[0.35em] text-[color:var(--color-ink-muted)] uppercase">
            Mercan Gümüş
          </p>
          <h1 className="font-[family-name:var(--font-bodoni)] mt-2 text-3xl text-[color:var(--color-ink)]">
            Yönetim Girişi
          </h1>
          <p className="font-[family-name:var(--font-italic)] mt-2 text-sm text-[color:var(--color-ink-muted)] italic">
            Atölyenin kapısı.
          </p>
        </div>

        <form action={loginAction} className="mt-8 space-y-4">
          <label className="block">
            <span className="mb-1.5 block text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
              Şifre
            </span>
            <input
              type="password"
              name="password"
              required
              autoFocus
              className="w-full border border-[color:var(--color-line)] bg-white px-4 py-3 text-sm focus:border-[color:var(--color-ink)] focus:outline-none"
              style={{ borderRadius: "var(--radius-xs)" }}
            />
          </label>

          {error && (
            <p className="text-xs text-red-600">Hatalı şifre. Tekrar deneyin.</p>
          )}

          <button
            type="submit"
            className="w-full cursor-pointer bg-[color:var(--color-ink)] px-6 py-3 text-xs font-medium tracking-[0.25em] text-white uppercase transition-colors hover:bg-[color:var(--color-accent-deep)]"
            style={{ borderRadius: "var(--radius-xs)" }}
          >
            Giriş Yap
          </button>
        </form>

        <p className="mt-6 text-center text-[10px] tracking-[0.2em] text-[color:var(--color-ink-muted)] uppercase">
          Yetkisiz erişim KVKK kapsamında kayıt altındadır
        </p>
      </div>
    </div>
  );
}
