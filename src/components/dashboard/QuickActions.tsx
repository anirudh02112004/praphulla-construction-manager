import Link from "next/link";
import {
  ArrowDownToLine,
  Boxes,
  CirclePlus,
  FilePlus2,
  UsersRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const actions: {
  label: string;
  description: string;
  href: string;
  icon: LucideIcon;
}[] = [
  {
    label: "Add project",
    description: "Open project workspace",
    href: "/projects",
    icon: CirclePlus,
  },
  {
    label: "Add expense",
    description: "Open office expenses",
    href: "/office-expenses",
    icon: ArrowDownToLine,
  },
  {
    label: "Record payment",
    description: "Open accounts",
    href: "/accounts",
    icon: FilePlus2,
  },
  {
    label: "Add labour entry",
    description: "Open staff & labour",
    href: "/staff-labour",
    icon: UsersRound,
  },
  {
    label: "Add material purchase",
    description: "Open inventory",
    href: "/inventory",
    icon: Boxes,
  },
];

export function QuickActions() {
  return (
    <section aria-labelledby="quick-actions-heading">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2
            className="text-sm font-semibold text-slate-800"
            id="quick-actions-heading"
          >
            Quick actions
          </h2>
          <p className="mt-1 text-[11px] text-slate-500">
            Open a module to continue
          </p>
        </div>
        <span className="text-[10px] text-slate-400">Entry workflows are coming soon</span>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-5">
        {actions.map(({ label, description, href, icon: Icon }) => (
          <Link
            className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 transition-colors hover:border-blue-200 hover:bg-blue-50/40"
            href={href}
            key={label}
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-slate-600 group-hover:bg-white group-hover:text-blue-700">
              <Icon aria-hidden="true" size={17} strokeWidth={1.9} />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-semibold text-slate-700">{label}</span>
              <span className="mt-1 block truncate text-[10px] text-slate-500">
                {description}
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
