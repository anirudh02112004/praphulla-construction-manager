import { Suspense } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarDays,
  CircleDollarSign,
  Landmark,
  Wallet,
} from "lucide-react";
import { BalanceCard } from "@/components/dashboard/BalanceCard";
import { CurrentDate } from "@/components/dashboard/CurrentDate";
import { FinancialYearPeriod } from "@/components/dashboard/FinancialYearPeriod";
import { ProjectCard } from "@/components/dashboard/ProjectCard";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { RecentTransactions } from "@/components/dashboard/RecentTransactions";
import { SummaryCard } from "@/components/dashboard/SummaryCard";
import { demonstrationProjects } from "@/lib/dashboard-data";

const summaryCards = [
  { title: "Total project income", icon: ArrowUpRight, tone: "green" },
  { title: "Total project expenses", icon: ArrowDownRight, tone: "red" },
  { title: "Outstanding receivables", icon: CircleDollarSign, tone: "blue" },
  { title: "Outstanding payables", icon: Wallet, tone: "orange" },
] as const;

export function DashboardOverview() {
  return (
    <div className="space-y-8">
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-[23px] font-semibold tracking-tight text-slate-900 sm:text-[26px]">
              Welcome to Praphulla Kumar
            </h1>
            <span className="rounded-md border border-amber-200 bg-amber-50 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.08em] text-amber-800">
              Demonstration data
            </span>
          </div>
          <p className="mt-1.5 text-sm text-slate-500">
            Construction business overview
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays aria-hidden="true" size={14} />
              <Suspense fallback={<span>Current date</span>}>
                <CurrentDate />
              </Suspense>
            </span>
            <span className="hidden text-slate-300 sm:inline">|</span>
            <span className="font-medium text-slate-600">
              <FinancialYearPeriod />
            </span>
          </div>
        </div>
        <p className="max-w-[300px] text-[11px] leading-5 text-slate-500 sm:text-right">
          Financial balances are placeholders until the central accounting ledger
          is connected.
        </p>
      </section>

      <section aria-label="Account balances">
        <div className="mb-3">
          <h2 className="text-sm font-semibold text-slate-800">Account balances</h2>
          <p className="mt-1 text-[11px] text-slate-500">
            Bank and cash are shown separately
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <BalanceCard
            description="Placeholder · ledger not connected"
            icon={Landmark}
            title="Online / Bank Balance"
            tone="blue"
          />
          <BalanceCard
            description="Placeholder · ledger not connected"
            icon={Wallet}
            title="Cash in Hand"
            tone="green"
          />
        </div>
      </section>

      <section aria-labelledby="financial-overview-heading">
        <div className="mb-3">
          <h2 className="text-sm font-semibold text-slate-800" id="financial-overview-heading">
            Financial overview
          </h2>
          <p className="mt-1 text-[11px] text-slate-500">
            FY totals · placeholder values, not calculated
          </p>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {summaryCards.map((card) => (
            <SummaryCard
              icon={card.icon}
              key={card.title}
              title={card.title}
              tone={card.tone}
            />
          ))}
        </div>
      </section>

      <section aria-labelledby="active-projects-heading">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-sm font-semibold text-slate-800" id="active-projects-heading">
              Project overview
            </h2>
            <p className="mt-1 text-[11px] text-slate-500">
              Illustrative project figures — not actual business data
            </p>
          </div>
          <span className="rounded-md bg-slate-100 px-2.5 py-1 text-[10px] font-medium text-slate-600">
            Sample projects
          </span>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {demonstrationProjects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </section>

      <RecentTransactions />
      <QuickActions />
    </div>
  );
}
