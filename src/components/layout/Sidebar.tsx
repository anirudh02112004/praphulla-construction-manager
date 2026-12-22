"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, X } from "lucide-react";
import { navigationItems } from "@/lib/constants";
import { useFinancialYear } from "@/lib/financial-year-context";

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { financialYear } = useFinancialYear();

  return (
    <>
      {isOpen && (
        <button
          aria-label="Close navigation drawer"
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
          onClick={onClose}
          type="button"
        />
      )}
      <aside
        aria-label="Main navigation"
        aria-hidden={!isOpen}
        className={`fixed inset-y-0 left-0 z-50 flex w-[272px] flex-col bg-[#142b46] text-white transition-transform duration-200 lg:sticky lg:top-0 lg:z-20 lg:h-screen lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        id="primary-navigation"
      >
        <div className="flex h-[76px] items-center justify-between border-b border-white/10 px-6">
          <Link
            aria-label="Praphulla Kumar dashboard"
            className="flex items-center gap-3"
            href="/"
            onClick={onClose}
          >
            <span className="flex size-10 items-center justify-center rounded-xl bg-white text-[#173b63]">
              <Building2 aria-hidden="true" size={21} strokeWidth={2.2} />
            </span>
            <span className="leading-tight">
              <span className="block text-[14px] font-semibold tracking-wide">
                Praphulla Kumar
              </span>
              <span className="mt-1 block text-[11px] text-slate-300">
                Construction Management
              </span>
            </span>
          </Link>
          <button
            aria-label="Close navigation"
            className="rounded-lg p-2 text-slate-300 hover:bg-white/10 lg:hidden"
            onClick={onClose}
            type="button"
          >
            <X aria-hidden="true" size={18} />
          </button>
        </div>

        <nav aria-label="Application" className="flex-1 overflow-y-auto px-4 py-6">
          <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
            Workspace
          </p>
          <ul className="space-y-1">
            {navigationItems.map(({ label, href, icon: Icon }) => {
              const isActive =
                href === "/" ? pathname === "/" : pathname.startsWith(href);

              return (
                <li key={href}>
                  <Link
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-lg px-3 py-[10px] text-[13px] font-medium transition-colors ${
                      isActive
                        ? "bg-white text-[#173b63] shadow-sm"
                        : "text-slate-300 hover:bg-white/10 hover:text-white"
                    }`}
                    href={href}
                    onClick={onClose}
                  >
                    <Icon aria-hidden="true" size={17} strokeWidth={1.9} />
                    <span>{label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="border-t border-white/10 px-5 py-5">
          <div className="rounded-xl border border-white/10 bg-white/[0.06] p-3.5">
            <p className="text-xs font-semibold text-white">Financial year</p>
            <p className="mt-1 text-[11px] text-slate-300">
              1 April – 31 March
            </p>
            <p className="mt-3 flex items-center gap-2 text-[11px] text-slate-300">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              FY {financialYear.replace("-", "–")} selected
            </p>
          </div>
          <p className="mt-4 text-center text-[10px] text-slate-500">
            Praphulla Kumar · Business workspace
          </p>
        </div>
      </aside>
    </>
  );
}
