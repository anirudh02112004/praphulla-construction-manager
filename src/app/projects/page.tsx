import { ClipboardCheck, FolderKanban, MapPinned } from "lucide-react";
import { ModulePage } from "@/components/modules/ModulePage";

export default function ProjectsPage() {
  return (
    <ModulePage
      description="Organise railway construction work by project, from initial setup through delivery and financial review."
      emptyDescription="Project records, progress and project-linked financial activity will be available here when project management is implemented."
      emptyTitle="Your project register is coming soon"
      icon={FolderKanban}
      notice="Project costs and receipts will remain linked to their respective projects."
      planningDescription="Each project will have its own operational context and financial trail."
      planningTitle="Project work, in one place"
      resources={[
        {
          title: "Project register",
          description: "Keep project names, locations and status organised.",
          icon: FolderKanban,
        },
        {
          title: "Site information",
          description: "Keep essential railway site details close to the project.",
          icon: MapPinned,
        },
        {
          title: "Progress and records",
          description: "Follow project milestones and supporting records.",
          icon: ClipboardCheck,
        },
      ]}
      title="Projects"
    />
  );
}
