import { ArrowDownLeft, ArrowUpRight, ReceiptText } from "lucide-react";
import { ModulePage } from "@/components/modules/ModulePage";

export default function BillsInvoicesPage() {
  return (
    <ModulePage
      description="Keep incoming supplier bills and customer invoices organised, with a clear view of amounts due in and out."
      emptyDescription="No bills or invoices are displayed yet. Document management and due-date tracking are planned for a later phase."
      emptyTitle="Bills and invoices will be organised here"
      icon={ReceiptText}
      notice="Receivables and payables will be tracked separately from paid transactions."
      planningDescription="Incoming and outgoing documents will have distinct lists and follow-up states."
      planningTitle="Know what is due"
      resources={[
        {
          title: "Customer invoices",
          description: "Follow billed project work and outstanding receivables.",
          icon: ArrowDownLeft,
        },
        {
          title: "Supplier bills",
          description: "Organise vendor bills and outstanding payables.",
          icon: ArrowUpRight,
        },
        {
          title: "Due-date overview",
          description: "Keep document dates and payment status visible.",
          icon: ReceiptText,
        },
      ]}
      title="Bills & Invoices"
    />
  );
}
