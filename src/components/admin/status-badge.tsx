import type { OrderStatus } from "@/lib/admin/orders-store";
import { ORDER_STATUS_LABEL } from "@/lib/admin/orders-store";

const STYLES: Record<OrderStatus, string> = {
  PENDING: "bg-[color:var(--color-silver-200)] text-[color:var(--color-ink)]",
  PAID: "bg-[color:var(--color-iris-blue)]/50 text-[color:var(--color-ink)]",
  PREP: "bg-[color:var(--color-iris-cream)]/70 text-[color:var(--color-ink)]",
  SHIPPED: "bg-[color:var(--color-iris-lavender)]/60 text-[color:var(--color-ink)]",
  DELIVERED: "bg-[color:var(--color-iris-mint)]/80 text-[color:var(--color-ink)]",
  CANCELED: "bg-red-50 text-red-700 ring-1 ring-red-200",
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-medium tracking-[0.15em] uppercase ${STYLES[status]}`}
      style={{ borderRadius: "var(--radius-xs)" }}
    >
      {ORDER_STATUS_LABEL[status]}
    </span>
  );
}
