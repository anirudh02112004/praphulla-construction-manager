import { Boxes, ClipboardList, PackageSearch } from "lucide-react";
import { ModulePage } from "@/components/modules/ModulePage";

export default function InventoryPage() {
  return (
    <ModulePage
      description="Keep a practical view of construction materials, equipment and stock movements across project sites."
      emptyDescription="Material and equipment records will appear here once inventory tracking is introduced."
      emptyTitle="Your inventory workspace is ready for a later phase"
      icon={Boxes}
      notice="Material purchases and issues will be recorded separately and linked to projects where relevant."
      planningDescription="Inventory records will make it easier to understand what is held and where it is used."
      planningTitle="Materials, tracked with context"
      resources={[
        {
          title: "Materials catalogue",
          description: "Organise construction material types and units.",
          icon: Boxes,
        },
        {
          title: "Stock movements",
          description: "Record receipts, site issues and adjustments clearly.",
          icon: ClipboardList,
        },
        {
          title: "Current stock",
          description: "Review material availability across business locations.",
          icon: PackageSearch,
        },
      ]}
      title="Inventory"
    />
  );
}
