import { Activity, ArrowUpRight, BarChart3, BriefcaseBusiness, CalendarDays, CheckCircle2, ClipboardList, Database, FileText, LayoutDashboard, Settings2, Users, Wifi } from "lucide-react";

const navigation = [
  { label: "Executive overview", icon: LayoutDashboard, active: true },
  { label: "Staff & HR", icon: Users },
  { label: "Attendance", icon: CalendarDays },
  { label: "Performance", icon: BarChart3 },
  { label: "Programmes & projects", icon: BriefcaseBusiness },
  { label: "Tasks & actions", icon: ClipboardList },
  { label: "Meetings", icon: CalendarDays },
  { label: "Data repository", icon: Database },
  { label: "Reports & intelligence", icon: FileText },
];

const metrics = [
  { label: "Active programmes", value: "—", note: "Connect programme data to activate", icon: BriefcaseBusiness },
  { label: "Staff records", value: "—", note: "Awaiting approved staff directory", icon: Users },
  { label: "Open actions", value: "—", note: "Task module not yet connected", icon: ClipboardList },
  { label: "Data sources", value: "—", note: "Integrations not yet configured", icon: Database },
];

export default function Home() {
  return (
    <main className="min-h-screen lg:flex">
      <aside className="w-full bg-[#101d35] text-white lg:fixed lg:inset-y-0 lg:flex lg:w-[258px] lg:flex-col">
        <div className="border-b border-white/10 px-6 py-6">
          <div className="text-[11px] font-semibold tracking-[0.24em] text-cyan-300">ACE GROUP</div>
          <div className="mt-2 text-xl font-semibold tracking-tight">Intelligence<span className="text-cyan-300">.</span></div>
          <div className="mt-1 text-xs text-slate-400">Operations platform</div>
        </div>
        <div className="px-4 py-5">
          <div className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">Workspace</div>
          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              return <div key={item.label} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] ${item.active ? "bg-cyan-400/15 font-medium text-cyan-200 ring-1 ring-cyan-300/20" : "text-slate-300"}`}><Icon size={16}/>{item.label}</div>;
            })}
          </nav>
        </div>
        <div className="mt-auto hidden border-t border-white/10 p-5 lg:block">
          <div className="flex items-center gap-2 text-xs text-slate-400"><Settings2 size={14}/> Platform configuration</div>
          <div className="mt-3 text-[11px] text-slate-500">Foundation preview · v0.1</div>
        </div>
      </aside>

      <section className="min-w-0 flex-1 lg:ml-[258px]">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-6 py-4 md:px-9">
          <div><div className="text-xs text-slate-500">ACE workspace / Overview</div><h1 className="mt-1 text-xl font-semibold tracking-tight text-slate-900">Executive overview</h1></div>
          <div className="flex items-center gap-3"><span className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500"/> Foundation preview</span><div className="grid h-9 w-9 place-items-center rounded-full bg-[#e8eef7] text-xs font-semibold text-[#20395d]">AC</div></div>
        </header>

        <div className="mx-auto max-w-[1400px] space-y-7 px-6 py-8 md:px-9">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><p className="text-sm font-medium text-cyan-700">Good day</p><h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">Organisation at a glance</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">A connected workspace for ACE programmes, people, operations and intelligence. Live organisational metrics will appear as modules are implemented and approved data is connected.</p></div>
            <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-500">Data status: <span className="font-medium text-amber-700">Not connected</span></div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {metrics.map((metric) => { const Icon = metric.icon; return <div key={metric.label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-900/[0.02]"><div className="flex items-center justify-between"><span className="text-sm text-slate-500">{metric.label}</span><span className="grid h-9 w-9 place-items-center rounded-lg bg-slate-50 text-slate-500"><Icon size={17}/></span></div><div className="mt-4 text-3xl font-semibold text-slate-900">{metric.value}</div><p className="mt-2 text-xs leading-5 text-slate-400">{metric.note}</p></div>; })}
          </div>

          <div className="grid gap-5 xl:grid-cols-[1.55fr_1fr]">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-900/[0.02]">
              <div className="flex items-center justify-between"><div><h3 className="font-semibold text-slate-900">Platform modules</h3><p className="mt-1 text-xs text-slate-500">Planned capabilities across the ACE workspace</p></div><Activity size={18} className="text-slate-400"/></div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {["Organisation & workforce","Programme operations","Data management","Intelligence & analytics"].map((name, i) => <div key={name} className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/70 p-4"><div><div className="text-sm font-medium text-slate-800">{name}</div><div className="mt-1 text-xs text-slate-400">Planned module</div></div><span className="rounded-full bg-slate-200/70 px-2 py-1 text-[10px] text-slate-500">Planned</span></div>)}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-900/[0.02]">
              <h3 className="font-semibold text-slate-900">System status</h3><p className="mt-1 text-xs text-slate-500">Local development services</p>
              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between text-sm"><span className="flex items-center gap-2 text-slate-600"><Wifi size={15}/> API service</span><span className="text-xs text-amber-700">Check on startup</span></div>
                <div className="flex items-center justify-between text-sm"><span className="flex items-center gap-2 text-slate-600"><Database size={15}/> Database</span><span className="text-xs text-slate-400">Not connected</span></div>
                <div className="flex items-center justify-between text-sm"><span className="flex items-center gap-2 text-slate-600"><CheckCircle2 size={15}/> Authentication</span><span className="text-xs text-slate-400">Next milestone</span></div>
              </div>
              <div className="mt-6 rounded-lg bg-[#f2f7fb] p-4 text-xs leading-5 text-slate-600">This is the initial workspace shell. Metrics are intentionally blank until verified ACE data and access controls are implemented.</div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-200 pt-5 text-xs text-slate-400"><span>ACE Intelligence & Operations Platform</span><span className="flex items-center gap-1">Designed for connected operations <ArrowUpRight size={12}/></span></div>
        </div>
      </section>
    </main>
  );
}
