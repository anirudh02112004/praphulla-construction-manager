import type { LucideIcon } from "lucide-react";
import {
  Archive,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  FolderKanban,
  House,
  LayoutDashboard,
  Landmark,
  ReceiptText,
  Settings2,
  UsersRound,
} from "lucide-react";

export type NavigationItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const navigationItems: NavigationItem[] = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Accounts", href: "/accounts", icon: Landmark },
  { label: "Projects", href: "/projects", icon: FolderKanban },
  { label: "Staff & Labour", href: "/staff-labour", icon: UsersRound },
  { label: "Inventory", href: "/inventory", icon: Archive },
  { label: "Bills & Invoices", href: "/bills-invoices", icon: ReceiptText },
  { label: "Office Expenses", href: "/office-expenses", icon: BriefcaseBusiness },
  { label: "Household", href: "/household", icon: House },
  { label: "Reports", href: "/reports", icon: ChartNoAxesCombined },
  { label: "Settings", href: "/settings", icon: Settings2 },
];

export type FinancialYear = "2026-27" | "2025-26" | "2024-25";

export const financialYears: { value: FinancialYear; label: string }[] = [
  { value: "2026-27", label: "FY 2026–27" },
  { value: "2025-26", label: "FY 2025–26" },
  { value: "2024-25", label: "FY 2024–25" },
];

export const defaultFinancialYear: FinancialYear = "2026-27";

export const modulePageTitles: Record<string, string> = {
  "/": "Dashboard",
  "/accounts": "Accounts",
  "/projects": "Projects",
  "/staff-labour": "Staff & Labour",
  "/inventory": "Inventory",
  "/bills-invoices": "Bills & Invoices",
  "/office-expenses": "Office Expenses",
  "/household": "Household",
  "/reports": "Reports",
  "/settings": "Settings",
};
