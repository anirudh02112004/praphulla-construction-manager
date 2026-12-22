import { ArrowDownLeft, ArrowUpRight, ClipboardList } from "lucide-react";
import { demonstrationTransactions } from "@/lib/dashboard-data";
import { formatCurrency } from "@/lib/utils";

export function RecentTransactions() {
  return (
    <section
      aria-labelledby="recent-transactions-heading"
      className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
        <div>
          <h2
            className="text-sm font-semibold text-slate-800"
            id="recent-transactions-heading"
          >
            Recent transactions
          </h2>
          <p className="mt-1 text-[11px] text-slate-500">
            Illustrative examples only — not business records
          </p>
        </div>
        <span className="rounded-md bg-slate-100 px-2.5 py-1 text-[10px] font-medium text-slate-600">
          Sample data
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <thead>
            <tr className="bg-slate-50/80 text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-500">
              <th className="px-5 py-3 font-medium sm:px-6">Date</th>
              <th className="px-4 py-3 font-medium">Description</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Project</th>
              <th className="px-4 py-3 font-medium">Payment mode</th>
              <th className="px-5 py-3 text-right font-medium sm:px-6">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {demonstrationTransactions.map((transaction) => {
              const isCredit = transaction.direction === "credit";
              const DirectionIcon = isCredit ? ArrowDownLeft : ArrowUpRight;

              return (
                <tr
                  className="text-[11px] text-slate-600"
                  key={`${transaction.date}-${transaction.description}`}
                >
                  <td className="whitespace-nowrap px-5 py-3.5 text-slate-500 sm:px-6">
                    {transaction.date}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 font-medium text-slate-700">
                    {transaction.description}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">{transaction.category}</td>
                  <td className="whitespace-nowrap px-4 py-3.5">{transaction.project}</td>
                  <td className="whitespace-nowrap px-4 py-3.5">{transaction.paymentMode}</td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-right sm:px-6">
                    <span
                      className={`inline-flex items-center justify-end gap-1 font-semibold ${
                        isCredit ? "text-emerald-700" : "text-rose-700"
                      }`}
                    >
                      <DirectionIcon aria-hidden="true" size={13} />
                      {isCredit ? "+" : "−"}
                      {formatCurrency(transaction.amount)}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="flex items-center gap-2 border-t border-slate-100 px-5 py-3 text-[10px] text-slate-500 sm:px-6">
        <ClipboardList aria-hidden="true" size={13} />
        Credit and debit examples are not connected to an accounting ledger.
      </div>
    </section>
  );
}
