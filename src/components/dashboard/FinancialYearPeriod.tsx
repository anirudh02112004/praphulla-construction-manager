"use client";

import { useFinancialYear } from "@/lib/financial-year-context";
import { getFinancialYearPeriod } from "@/lib/utils";

export function FinancialYearPeriod() {
  const { financialYear } = useFinancialYear();

  return (
    <span>
      FY {financialYear.replace("-", "–")} · {getFinancialYearPeriod(financialYear)}
    </span>
  );
}
