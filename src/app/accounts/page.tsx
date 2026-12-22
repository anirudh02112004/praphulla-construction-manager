import { Banknote, Landmark, Wallet } from "lucide-react";
import { ModulePage } from "@/components/modules/ModulePage";

export default function AccountsPage() {
  return (
    <ModulePage
      description="A central view of business money movement, with bank accounts and physical cash kept as separate balances."
      emptyDescription="No account activity is available yet. Account balances and transactions will appear here after the central ledger is implemented."
      emptyTitle="Your account workspace is not set up yet"
      icon={Landmark}
      notice="Bank-to-cash transfers will be recorded as transfers, not expenses."
      planningDescription="Account records will use one ledger while keeping each payment method distinct."
      planningTitle="A clear picture of business funds"
      resources={[
        {
          title: "Online / bank accounts",
          description: "Track balances and transactions for business bank accounts.",
          icon: Landmark,
        },
        {
          title: "Cash in hand",
          description: "Maintain a separate record of physical cash movements.",
          icon: Wallet,
        },
        {
          title: "Account transfers",
          description: "Reconcile transfers without recording them as spending.",
          icon: Banknote,
        },
      ]}
      title="Accounts"
    />
  );
}
