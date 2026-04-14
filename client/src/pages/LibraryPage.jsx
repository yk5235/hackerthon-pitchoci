import { useDeferredValue, useEffect, useState } from "react";
import { PitchCard } from "../components/PitchCard";
import { apiGet } from "../lib/api";
import { industries, ociProducts } from "../lib/constants";

export function LibraryPage() {
  const [query, setQuery] = useState("");
  const [industry, setIndustry] = useState("");
  const [product, setProduct] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [pitches, setPitches] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [expandedId, setExpandedId] = useState(null);

  const params = new URLSearchParams();
  if (deferredQuery) params.set("query", deferredQuery);
  if (industry) params.set("industry", industry);
  if (product) params.set("product", product);
  const searchParams = params.toString();

  useEffect(() => {
    let ignore = false;

    async function loadPitches() {
      setIsLoading(true);
      setError("");

      try {
        const payload = await apiGet(`/pitches${searchParams ? `?${searchParams}` : ""}`);
        if (!ignore) {
          setPitches(payload.pitches);
          setExpandedId(payload.pitches[0]?.id ?? null);
        }
      } catch (requestError) {
        if (!ignore) {
          setError(requestError.message);
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    loadPitches();

    return () => {
      ignore = true;
    };
  }, [searchParams]);

  async function handleCopy(pitch) {
    const copyText = `${pitch.summary}\n\n${pitch.pitchText}\n\nKey points:\n- ${pitch.keyPoints.join(
      "\n- ",
    )}`;
    await navigator.clipboard.writeText(copyText);
  }

  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-white/80 bg-white/90 p-6 shadow-panel">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-oracle-red">
              Pitch Library
            </p>
            <h2 className="mt-3 text-3xl font-bold text-oracle-slate">
              Search reusable pitches stored in Oracle DB.
            </h2>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            <FilterInput
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search industry, pain point, or pitch"
            />
            <FilterSelect
              value={industry}
              onChange={(event) => setIndustry(event.target.value)}
              options={industries}
              placeholder="All industries"
            />
            <FilterSelect
              value={product}
              onChange={(event) => setProduct(event.target.value)}
              options={ociProducts}
              placeholder="All OCI products"
            />
          </div>
        </div>
      </section>

      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className="rounded-[1.75rem] border border-white/80 bg-white/90 p-8 text-sm text-slate-500 shadow-panel">
          Loading saved pitches...
        </div>
      ) : pitches.length === 0 ? (
        <div className="rounded-[1.75rem] border border-white/80 bg-white/90 p-8 text-sm text-slate-500 shadow-panel">
          No pitches match the current search.
        </div>
      ) : (
        <div className="space-y-5">
          {pitches.map((pitch) => (
            <PitchCard
              key={pitch.id}
              pitch={pitch}
              expanded={expandedId === pitch.id}
              onToggle={() =>
                setExpandedId((current) => (current === pitch.id ? null : pitch.id))
              }
              onCopy={() => handleCopy(pitch)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function FilterInput({ onChange, placeholder, value }) {
  return (
    <input
      type="text"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full rounded-2xl border border-oracle-line bg-oracle-fog px-4 py-3 text-sm text-oracle-slate outline-none transition focus:border-oracle-red"
    />
  );
}

function FilterSelect({ onChange, options, placeholder, value }) {
  return (
    <select
      value={value}
      onChange={onChange}
      className="w-full rounded-2xl border border-oracle-line bg-oracle-fog px-4 py-3 text-sm text-oracle-slate outline-none transition focus:border-oracle-red"
    >
      <option value="">{placeholder}</option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}
