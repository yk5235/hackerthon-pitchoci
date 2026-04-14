import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Pitch Generator" },
  { to: "/library", label: "Pitch Library" },
  { to: "/dashboard", label: "Dashboard" },
];

export function Layout({ children }) {
  return (
    <div className="min-h-screen bg-oracle-fog text-oracle-slate">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(199,70,52,0.14),_transparent_30%),radial-gradient(circle_at_90%_15%,_rgba(23,32,51,0.11),_transparent_25%),linear-gradient(180deg,_#ffffff_0%,_#f6f7fa_100%)]" />
      <div className="fixed inset-0 -z-10 bg-oracle-grid bg-[size:42px_42px] opacity-40" />
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-4 py-4 lg:flex-row lg:px-6">
        <aside className="lg:sticky lg:top-4 lg:h-[calc(100vh-2rem)] lg:w-80">
          <div className="flex h-full flex-col justify-between rounded-[2rem] border border-white/80 bg-white/85 p-6 shadow-panel backdrop-blur">
            <div className="space-y-10">
              <div>
                <div className="inline-flex items-center rounded-full border border-oracle-red/15 bg-oracle-blush px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-oracle-red">
                  Oracle Sales Toolkit
                </div>
                <h1 className="mt-4 font-display text-4xl leading-tight text-oracle-slate">
                  PitchOCI
                </h1>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Tailored OCI positioning for every customer conversation.
                </p>
              </div>
              <nav className="space-y-2">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      [
                        "flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition",
                        isActive
                          ? "bg-oracle-red text-white shadow-lg shadow-oracle-red/20"
                          : "bg-oracle-fog text-oracle-slate hover:bg-oracle-blush",
                      ].join(" ")
                    }
                  >
                    <span>{item.label}</span>
                    <span className="text-xs uppercase tracking-[0.22em]">
                      View
                    </span>
                  </NavLink>
                ))}
              </nav>
            </div>
            <div className="rounded-3xl bg-oracle-slate p-5 text-white">
              <p className="text-xs uppercase tracking-[0.25em] text-white/60">
                Demo Flow
              </p>
              <p className="mt-3 text-sm leading-6 text-white/80">
                Generate a pitch, save it to Oracle DB, then validate the trend
                shift in the dashboard.
              </p>
            </div>
          </div>
        </aside>
        <main className="flex-1 py-2">{children}</main>
      </div>
    </div>
  );
}
