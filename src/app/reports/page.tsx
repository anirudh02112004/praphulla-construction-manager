import { CalendarDays, ChartNoAxesCombined, FileBarChart } from "lucide-react";
import { ModulePage } from "@/components/modules/ModulePage";

export default function ReportsPage() {
  return (
    <ModulePage
      description="Prepare clear business and project reports using actual transaction dates and the Indian financial year."
      emptyDescription="Reports will become available after financial records and reporting workflows have been implemented."
      emptyTitle="Financial reporting is planned for a later phase"
      icon={ChartNoAxesCombined}
      notice="Indian financial years run from 1 April through 31 March."
      planningDescription="Reports will be shaped around project performance and the Indian financial year."
      planningTitle="Business reporting, made useful"
      resources={[
        {
          title: "Financial year reports",
          description: "Review periods from 1 April to 31 March.",
          icon: CalendarDays,
        },
        {
          title: "Project performance",
          description: "Understand project income and costs independently.",
          icon: ChartNoAxesCombined,
        },
        {
          title: "Business summaries",
          description: "Bring ledger-backed figures into clear summaries.",
          icon: FileBarChart,
        },
      ]}
      title="Reports"
    />
  );
}
