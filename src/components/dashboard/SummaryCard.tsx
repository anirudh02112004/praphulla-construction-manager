import type { LucideIcon } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

type SummaryCardProps = {
  title: string;
  icon: LucideIcon;
  tone: "blue" | "green" | "orange" | "red";
};

const toneStyles = {
  blue: "bg-blue-50 text-blue-700",
  green: "bg-emerald-50 text-emerald-700",
  orange: "bg-amber-50 text-amber-700",
  red: "bg-rose-50 text-rose-700",
};

export function SummaryCard({ title, icon: Icon, tone }: SummaryCardProps) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)] sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium leading-5 text-slate-600">{title}</p>
        <span className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${toneStyles[tone]}`}>
          <Icon aria-hidden="true" size={16} strokeWidth={1.9} />
        </span>
      </div>
      <p className="mt-3 text-xl font-semibold tracking-tight text-slate-900">
        {formatCurrency(0)}
      </p>
      <p className="mt-1 text-[10px] text-slate-400">Placeholder · ledger not connected</p>
    </article>
  );
}
