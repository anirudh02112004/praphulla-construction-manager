import type { LucideIcon } from "lucide-react";

export type ModuleResource = {
  title: string;
  description: string;
  icon: LucideIcon;
};

type ModulePageProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  emptyTitle: string;
  emptyDescription: string;
  planningTitle: string;
  planningDescription: string;
  resources: ModuleResource[];
  notice: string;
};

export function ModulePage({
  title,
  description,
  icon: Icon,
  emptyTitle,
  emptyDescription,
  planningTitle,
  planningDescription,
  resources,
  notice,
}: ModulePageProps) {
  return (
    <div className="space-y-7">
      <section className="flex items-start gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-[#285989]">
          <Icon aria-hidden="true" size={22} strokeWidth={1.8} />
        </span>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#49729b]">
            Praphulla Kumar · Workspace
          </p>
          <h1 className="mt-1 text-[24px] font-semibold tracking-tight text-slate-900">
            {title}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm leading-6 text-slate-500">
            {description}
          </p>
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.55fr)_minmax(280px,0.8fr)]">
        <section className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-9 text-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-slate-50 text-slate-500">
            <Icon aria-hidden="true" size={21} strokeWidth={1.7} />
          </span>
          <span className="mt-4 rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-medium text-amber-800">
            Planned for a later development phase
          </span>
          <h2 className="mt-3 text-base font-semibold text-slate-800">
            {emptyTitle}
          </h2>
          <p className="mt-2 max-w-md text-xs leading-5 text-slate-500">
            {emptyDescription}
          </p>
          <p className="mt-4 max-w-md rounded-lg bg-slate-50 px-3 py-2 text-[10px] leading-5 text-slate-500">
            {notice}
          </p>
        </section>

        <aside className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="border-b border-slate-100 pb-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400">
              Module outline
            </p>
            <h2 className="mt-1.5 text-sm font-semibold text-slate-800">
              {planningTitle}
            </h2>
            <p className="mt-1.5 text-[11px] leading-5 text-slate-500">
              {planningDescription}
            </p>
          </div>
          <ul className="divide-y divide-slate-100">
            {resources.map(({ title: resourceTitle, description: resourceDescription, icon: ResourceIcon }) => (
              <li className="flex gap-3 py-4 last:pb-0" key={resourceTitle}>
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-slate-600">
                  <ResourceIcon aria-hidden="true" size={15} strokeWidth={1.8} />
                </span>
                <div>
                  <h3 className="text-xs font-medium text-slate-700">
                    {resourceTitle}
                  </h3>
                  <p className="mt-1 text-[10px] leading-4 text-slate-500">
                    {resourceDescription}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
