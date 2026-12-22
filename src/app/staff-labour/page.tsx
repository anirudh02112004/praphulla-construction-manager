import { CalendarDays, HardHat, UsersRound } from "lucide-react";
import { ModulePage } from "@/components/modules/ModulePage";

export default function StaffLabourPage() {
  return (
    <ModulePage
      description="Plan for staff and site labour records, with attendance and wage details organised for construction teams."
      emptyDescription="There are no staff or labour records yet. Worker and attendance workflows are planned for a later development phase."
      emptyTitle="Staff and labour records will appear here"
      icon={UsersRound}
      notice="Labour costs will be associated with the relevant project when applicable."
      planningDescription="Workforce records will help keep attendance and wage information clear."
      planningTitle="A workforce view for every site"
      resources={[
        {
          title: "Staff directory",
          description: "Organise team and staff information for the business.",
          icon: UsersRound,
        },
        {
          title: "Site labour",
          description: "Keep construction crew details connected to project sites.",
          icon: HardHat,
        },
        {
          title: "Attendance and wages",
          description: "Plan daily attendance and wage records by calendar date.",
          icon: CalendarDays,
        },
      ]}
      title="Staff & Labour"
    />
  );
}
