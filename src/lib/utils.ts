import type { FinancialYear } from "@/lib/constants";

const rupeeFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatCurrency(amount: number): string {
  return rupeeFormatter.format(amount);
}

export function getFinancialYearPeriod(year: FinancialYear): string {
  const [startYear, endYear] = year.split("-");
  const fullStartYear = Number(startYear);
  const fullEndYear = Number(`20${endYear}`);

  return `1 April ${fullStartYear} – 31 March ${fullEndYear}`;
}
