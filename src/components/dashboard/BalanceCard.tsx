import type { LucideIcon } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

type BalanceCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  tone: "blue" | "green";
};

export function BalanceCard({
  title,
  description,
  icon: Icon,
  tone,
}: BalanceCardProps) {
  const iconStyle =
    tone === "blue"
      ? "bg-blue-50 text-blue-700"
      : "bg-emerald-50 text-emerald-700";

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)] sm:p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[13px] font-medium text-slate-600">{title}</p>
          <p className="mt-3 text-[27px] font-semibold tracking-tight text-slate-900 sm:text-[30px]">
            {formatCurrency(0)}
          </p>
        </div>
        <span className={`flex size-10 items-center justify-center rounded-xl ${iconStyle}`}>
          <Icon aria-hidden="true" size={19} strokeWidth={1.8} />
        </span>
      </div>
      <div className="mt-4 flex items-center gap-1.5 border-t border-slate-100 pt-3 text-[11px] text-slate-500">
        <span className="size-1.5 rounded-full bg-slate-300" />
        {description}
      </div>
    </article>
  );
}
