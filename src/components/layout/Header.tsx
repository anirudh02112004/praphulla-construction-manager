"use client";

import { Bell, ChevronDown, Menu } from "lucide-react";
import { financialYears, modulePageTitles } from "@/lib/constants";
import { useFinancialYear } from "@/lib/financial-year-context";

type HeaderProps = {
  isNavigationOpen: boolean;
  pathname: string;
  onMenuClick: () => void;
};

export function Header({
  isNavigationOpen,
  pathname,
  onMenuClick,
}: HeaderProps) {
  const { financialYear, setFinancialYear } = useFinancialYear();
  const title = modulePageTitles[pathname] ?? "Workspace";

  return (
    <header className="sticky top-0 z-30 flex min-h-[76px] items-center justify-between gap-4 border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur sm:px-7 lg:px-9">
      <div className="flex min-w-0 items-center gap-3">
        <button
          aria-label="Open navigation"
          aria-controls="primary-navigation"
          aria-expanded={isNavigationOpen}
          className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 lg:hidden"
          onClick={onMenuClick}
          type="button"
        >
          <Menu aria-hidden="true" size={18} />
        </button>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-slate-800">{title}</p>
          <p className="hidden text-[11px] text-slate-500 sm:block">
            Praphulla Kumar · Construction Management
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2.5 sm:gap-4">
        <label className="relative flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white pl-3 pr-2 text-xs font-medium text-slate-700">
          <span className="hidden text-slate-500 sm:inline">Financial year</span>
          <select
            aria-label="Select financial year"
            className="max-w-[98px] appearance-none bg-transparent py-1 pr-5 text-xs font-semibold text-slate-700 outline-none sm:max-w-none"
            onChange={(event) => {
              const selectedYear = financialYears.find(
                (year) => year.value === event.target.value,
              );
              if (selectedYear) setFinancialYear(selectedYear.value);
            }}
            value={financialYear}
          >
            {financialYears.map((year) => (
              <option key={year.value} value={year.value}>
                {year.label}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-2 text-slate-400"
            size={13}
          />
        </label>

        <span className="hidden h-8 w-px bg-slate-200 sm:block" />
        <button
          aria-label="Notifications (coming soon)"
          className="flex size-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500"
          disabled
          title="Notifications are not available yet"
          type="button"
        >
          <Bell aria-hidden="true" size={17} />
        </button>
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-full bg-[#e9f0f8] text-[11px] font-semibold text-[#244a72]"
          >
            PK
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block text-xs font-semibold text-slate-700">
              Praphulla Kumar
            </span>
            <span className="mt-1 block text-[10px] text-slate-500">
              Administrator
            </span>
          </span>
        </div>
      </div>
    </header>
  );
}
