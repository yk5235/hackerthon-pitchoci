export function StatCard({ label, value, hint }) {
  return (
    <div className="rounded-[1.75rem] border border-white/80 bg-white/90 p-5 shadow-panel">
      <p className="text-xs uppercase tracking-[0.26em] text-slate-500">{label}</p>
      <p className="mt-4 text-3xl font-bold text-oracle-slate">{value}</p>
      <p className="mt-2 text-sm text-slate-500">{hint}</p>
    </div>
  );
}
