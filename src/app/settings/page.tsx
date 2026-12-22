import { CalendarDays, CircleUserRound, Settings2 } from "lucide-react";
import { ModulePage } from "@/components/modules/ModulePage";

export default function SettingsPage() {
  return (
    <ModulePage
      description="Business preferences and workspace options for Praphulla Kumar’s construction management system."
      emptyDescription="There are no configurable preferences yet. Workspace settings will be introduced in a later development phase."
      emptyTitle="Workspace settings are coming soon"
      icon={Settings2}
      notice="Authentication and business data configuration are intentionally out of scope for this phase."
      planningDescription="Future settings will support the business's working conventions and workspace needs."
      planningTitle="Preferences for your business"
      resources={[
        {
          title: "Financial year",
          description: "Use the Indian 1 April–31 March reporting convention.",
          icon: CalendarDays,
        },
        {
          title: "Business profile",
          description: "Keep organisation details consistent throughout the app.",
          icon: CircleUserRound,
        },
        {
          title: "Workspace preferences",
          description: "Manage operational choices as the system grows.",
          icon: Settings2,
        },
      ]}
      title="Settings"
    />
  );
}
