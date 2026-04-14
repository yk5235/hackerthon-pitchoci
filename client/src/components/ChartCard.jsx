export function ChartCard({ title, subtitle, children }) {
  return (
    <section className="rounded-[1.75rem] border border-white/80 bg-white/90 p-6 shadow-panel">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-oracle-slate">{title}</h3>
        <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
      </div>
      <div className="h-80">{children}</div>
    </section>
  );
}
