"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import {
  defaultFinancialYear,
  type FinancialYear,
} from "@/lib/constants";
import { FinancialYearContext } from "@/lib/financial-year-context";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";

function subscribeToDesktopViewport(onChange: () => void) {
  const mediaQuery = window.matchMedia("(min-width: 1024px)");
  mediaQuery.addEventListener("change", onChange);

  return () => mediaQuery.removeEventListener("change", onChange);
}

function isDesktopViewport(): boolean {
  return window.matchMedia("(min-width: 1024px)").matches;
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isDesktop = useSyncExternalStore(
    subscribeToDesktopViewport,
    isDesktopViewport,
    () => false,
  );
  const [isNavigationOpen, setIsNavigationOpen] = useState(false);
  const [financialYear, setFinancialYear] =
    useState<FinancialYear>(defaultFinancialYear);
  const isSidebarOpen = isDesktop || isNavigationOpen;

  return (
    <FinancialYearContext.Provider value={{ financialYear, setFinancialYear }}>
      <div className="flex min-h-screen bg-[#f6f8fb]">
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsNavigationOpen(false)}
        />
        <div className="flex min-h-screen min-w-0 flex-1 flex-col">
          <Header
            isNavigationOpen={isNavigationOpen}
            onMenuClick={() => setIsNavigationOpen(true)}
            pathname={pathname}
          />
          <main className="mx-auto w-full max-w-[1520px] flex-1 px-4 py-6 sm:px-7 sm:py-8 lg:px-9 lg:py-9">
            {children}
          </main>
          <footer className="px-4 pb-5 text-center text-[10px] text-slate-400 sm:px-7 lg:px-9">
            Praphulla Kumar Construction Management System
          </footer>
        </div>
      </div>
    </FinancialYearContext.Provider>
  );
}
