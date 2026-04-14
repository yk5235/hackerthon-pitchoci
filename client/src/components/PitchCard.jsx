export function PitchCard({
  pitch,
  expanded,
  onToggle,
  onCopy,
  onSave,
  saveDisabled,
  showSave,
}) {
  return (
    <article className="rounded-[1.8rem] border border-white/80 bg-white/95 p-6 shadow-panel">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-oracle-blush px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-oracle-red">
              {pitch.industry}
            </span>
            <span className="rounded-full bg-oracle-fog px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-oracle-slate">
              {pitch.companySize}
            </span>
            {pitch.createdAt && (
              <span className="text-xs text-slate-500">
                {new Date(pitch.createdAt).toLocaleString()}
              </span>
            )}
          </div>
          <h3 className="mt-4 text-2xl font-bold text-oracle-slate">
            {pitch.painPoint}
          </h3>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
            {pitch.summary}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {pitch.recommendedProducts.map((product) => (
              <span
                key={product}
                className="rounded-full border border-oracle-red/15 px-3 py-1 text-sm font-medium text-oracle-red"
              >
                {product}
              </span>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          {showSave && (
            <button
              type="button"
              onClick={onSave}
              disabled={saveDisabled}
              className="rounded-full bg-oracle-red px-5 py-3 text-sm font-semibold text-white transition hover:bg-oracle-ember disabled:cursor-not-allowed disabled:opacity-60"
            >
              Save To Library
            </button>
          )}
          <button
            type="button"
            onClick={onCopy}
            className="rounded-full border border-oracle-slate/15 px-5 py-3 text-sm font-semibold text-oracle-slate transition hover:bg-oracle-fog"
          >
            Copy Pitch
          </button>
          <button
            type="button"
            onClick={onToggle}
            className="rounded-full border border-oracle-slate/15 px-5 py-3 text-sm font-semibold text-oracle-slate transition hover:bg-oracle-fog"
          >
            {expanded ? "Hide Details" : "View Details"}
          </button>
        </div>
      </div>
      {expanded && (
        <div className="mt-6 grid gap-6 border-t border-oracle-line pt-6 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-4">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                Pitch Narrative
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-700">
                {pitch.pitchText}
              </p>
            </div>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
              Selling Points
            </p>
            <ul className="mt-3 space-y-3">
              {pitch.keyPoints.map((point) => (
                <li
                  key={point}
                  className="rounded-2xl bg-oracle-fog px-4 py-3 text-sm leading-6 text-slate-700"
                >
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </article>
  );
}
