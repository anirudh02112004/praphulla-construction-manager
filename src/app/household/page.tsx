import { HeartHandshake, House, ShieldCheck } from "lucide-react";
import { ModulePage } from "@/components/modules/ModulePage";

export default function HouseholdPage() {
  return (
    <ModulePage
      description="A separate place for household expenditure, kept apart from construction project costs and business profitability."
      emptyDescription="Household records are not available yet. This module will be implemented separately from the business project ledger."
      emptyTitle="Household tracking is planned for a later phase"
      icon={House}
      notice="Household spending will not be included in project profitability."
      planningDescription="Personal and household records will have a clear boundary from business accounting."
      planningTitle="Keep household and business distinct"
      resources={[
        {
          title: "Household records",
          description: "Organise household spending in its own workspace.",
          icon: House,
        },
        {
          title: "Separate reporting",
          description: "Keep personal expenditure outside project results.",
          icon: ShieldCheck,
        },
        {
          title: "Private context",
          description: "Record household items without mixing business categories.",
          icon: HeartHandshake,
        },
      ]}
      title="Household"
    />
  );
}
