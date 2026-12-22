import Link from "next/link";
import { ArrowRight, FolderKanban } from "lucide-react";
import type { DemonstrationProject } from "@/lib/dashboard-data";
import { formatCurrency } from "@/lib/utils";

const statusStyles: Record<DemonstrationProject["status"], string> = {
  "In progress": "bg-blue-50 text-blue-700 ring-blue-200",
  Planning: "bg-amber-50 text-amber-700 ring-amber-200",
  "On hold": "bg-slate-100 text-slate-600 ring-slate-200",
};

export function ProjectCard({ project }: { project: DemonstrationProject }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-slate-600">
            <FolderKanban aria-hidden="true" size={17} />
          </span>
          <h3 className="truncate text-sm font-semibold text-slate-800">
            {project.name}
          </h3>
        </div>
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-medium ring-1 ring-inset ${statusStyles[project.status]}`}
        >
          {project.status}
        </span>
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between text-[11px] text-slate-500">
          <span>Demonstration progress</span>
          <span className="font-medium text-slate-700">{project.progress}%</span>
        </div>
        <div
          aria-label={`${project.progress}% demonstration progress`}
          aria-valuemax={100}
          aria-valuemin={0}
          aria-valuenow={project.progress}
          className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100"
          role="progressbar"
        >
          <div
            className="h-full rounded-full bg-[#3976b8]"
            style={{ width: `${project.progress}%` }}
          />
        </div>
      </div>

      <dl className="mt-5 space-y-3 border-t border-slate-100 pt-4">
        <div className="flex items-center justify-between gap-2 text-xs">
          <dt className="text-slate-500">Total received</dt>
          <dd className="font-medium text-emerald-700">{formatCurrency(project.received)}</dd>
        </div>
        <div className="flex items-center justify-between gap-2 text-xs">
          <dt className="text-slate-500">Total expenses</dt>
          <dd className="font-medium text-rose-700">{formatCurrency(project.expenses)}</dd>
        </div>
        <div className="flex items-center justify-between gap-2 text-xs">
          <dt className="text-slate-500">Outstanding amount</dt>
          <dd className="font-medium text-slate-800">{formatCurrency(project.outstanding)}</dd>
        </div>
      </dl>

      <Link
        className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-medium text-[#285989] hover:text-[#173b63]"
        href="/projects"
      >
        View project
        <ArrowRight aria-hidden="true" size={14} />
      </Link>
    </article>
  );
}
