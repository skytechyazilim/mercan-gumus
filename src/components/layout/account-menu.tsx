import { Link } from "@/i18n/navigation";
import { getCustomerSession } from "@/lib/customer/auth";

export async function AccountMenu({ label }: { label: string }) {
  const session = await getCustomerSession();

  if (!session) {
    return (
      <Link
        href="/giris"
        aria-label={label}
        className="p-2 text-[color:var(--color-ink)] transition-colors hover:text-[color:var(--color-accent-deep)]"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <circle
            cx="9"
            cy="6"
            r="3"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M3 16c0-3.3 2.7-6 6-6s6 2.7 6 6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </Link>
    );
  }

  const initial = session.name.charAt(0).toUpperCase();

  return (
    <Link
      href="/hesabim"
      aria-label={`${label} · ${session.name}`}
      className="relative inline-flex p-1 text-[color:var(--color-ink)] transition-colors hover:text-[color:var(--color-accent-deep)]"
    >
      <span
        className="bg-iridescent flex h-7 w-7 items-center justify-center text-[11px] font-medium uppercase ring-1 ring-[color:var(--color-line)]"
        style={{ borderRadius: "9999px" }}
      >
        {initial}
      </span>
    </Link>
  );
}
