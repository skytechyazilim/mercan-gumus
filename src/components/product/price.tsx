import { formatPrice } from "@/lib/utils";

type PriceProps = {
  amount: number;
  compareAt?: number;
  locale?: string;
  size?: "sm" | "md" | "lg";
};

const SIZES = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-xl",
};

export function Price({ amount, compareAt, locale = "tr", size = "md" }: PriceProps) {
  const hasDiscount = compareAt && compareAt > amount;

  return (
    <div className={`tabular ${SIZES[size]} flex items-baseline gap-2`}>
      <span className="text-[color:var(--color-ink)] font-medium">
        {formatPrice(amount, locale, "TRY")}
      </span>
      {hasDiscount && (
        <span className="text-[color:var(--color-ink-muted)] text-xs line-through">
          {formatPrice(compareAt!, locale, "TRY")}
        </span>
      )}
    </div>
  );
}
