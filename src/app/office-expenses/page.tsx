import { BriefcaseBusiness, Building, Receipt } from "lucide-react";
import { ModulePage } from "@/components/modules/ModulePage";

export default function OfficeExpensesPage() {
  return (
    <ModulePage
      description="Organise business administration costs separately from expenses incurred on construction projects."
      emptyDescription="Office expense records are not available yet. Expense entry and categorisation will be implemented in a later development phase."
      emptyTitle="Office expense tracking is coming soon"
      icon={BriefcaseBusiness}
      notice="These costs are distinct from project expenses and household expenditure."
      planningDescription="A dedicated space for business running costs that are not project-specific."
      planningTitle="Business costs, clearly classified"
      resources={[
        {
          title: "Office overheads",
          description: "Keep recurring premises and administration costs together.",
          icon: Building,
        },
        {
          title: "Expense records",
          description: "Organise supporting bills and payment information.",
          icon: Receipt,
        },
        {
          title: "Business categories",
          description: "Group costs consistently for future reporting.",
          icon: BriefcaseBusiness,
        },
      ]}
      title="Office Expenses"
    />
  );
}
