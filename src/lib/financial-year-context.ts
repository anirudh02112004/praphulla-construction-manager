"use client";

import { createContext, useContext } from "react";
import type { FinancialYear } from "@/lib/constants";

export type FinancialYearContextValue = {
  financialYear: FinancialYear;
  setFinancialYear: (year: FinancialYear) => void;
};

export const FinancialYearContext =
  createContext<FinancialYearContextValue | null>(null);

export function useFinancialYear(): FinancialYearContextValue {
  const context = useContext(FinancialYearContext);

  if (!context) {
    throw new Error("useFinancialYear must be used inside the application shell.");
  }

  return context;
}
