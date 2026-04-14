import { useState } from "react";
import { apiPost } from "../lib/api";
import {
  budgets,
  companySizes,
  industries,
  painPoints,
} from "../lib/constants";
import { PitchCard } from "../components/PitchCard";

const initialForm = {
  industry: "Banking",
  companySize: "Enterprise",
  painPoint: "Data Security & Compliance",
  budget: "Large",
};

export function GeneratorPage() {
  const [form, setForm] = useState(initialForm);
  const [generatedPitch, setGeneratedPitch] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [expanded, setExpanded] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const disableSave = !generatedPitch || generatedPitch.id || isSaving;

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleGenerate(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    setIsGenerating(true);

    try {
      const payload = await apiPost("/pitches/generate", form);
      setGeneratedPitch(payload.pitch);
      setExpanded(true);
      setMessage("Pitch generated. Review it, then save it to the library.");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsGenerating(false);
    }
  }

  async function handleSave() {
    if (!generatedPitch) {
      return;
    }

    setError("");
    setMessage("");
    setIsSaving(true);

    try {
      const payload = await apiPost("/pitches", generatedPitch);
      setGeneratedPitch(payload.pitch);
      setMessage("Pitch saved to Oracle DB and is now visible in the library.");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSaving(false);
    }
  }

  async function handleCopy() {
    if (!generatedPitch) {
      return;
    }

    const copyText = `${generatedPitch.summary}\n\n${generatedPitch.pitchText}\n\nKey points:\n- ${generatedPitch.keyPoints.join(
      "\n- ",
    )}`;

    await navigator.clipboard.writeText(copyText);
    setMessage("Pitch copied to the clipboard.");
  }

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-[2rem] border border-white/80 bg-white/90 p-8 shadow-panel">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-oracle-red">
              Pitch Generator
            </p>
            <h2 className="mt-4 max-w-xl font-display text-5xl leading-tight text-oracle-slate">
              Build an OCI story that sounds ready for the room.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
              Capture the customer profile, align the strongest OCI products, and
              produce a pitch that a sales rep can read verbatim or refine.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <div className="rounded-3xl bg-oracle-fog p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                  Response Time
                </p>
                <p className="mt-3 text-2xl font-bold text-oracle-slate">
                  3-5 sec
                </p>
              </div>
              <div className="rounded-3xl bg-oracle-fog p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                  Saved To
                </p>
                <p className="mt-3 text-2xl font-bold text-oracle-slate">
                  Oracle ADB
                </p>
              </div>
              <div className="rounded-3xl bg-oracle-fog p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                  Best For
                </p>
                <p className="mt-3 text-2xl font-bold text-oracle-slate">
                  Field Teams
                </p>
              </div>
            </div>
          </div>
          <form
            onSubmit={handleGenerate}
            className="rounded-[1.75rem] bg-oracle-slate p-6 text-white"
          >
            <div className="grid gap-5">
              <Field
                label="Industry"
                name="industry"
                value={form.industry}
                onChange={updateField}
                options={industries}
              />
              <Field
                label="Company Size"
                name="companySize"
                value={form.companySize}
                onChange={updateField}
                options={companySizes}
              />
              <Field
                label="Main Pain Point"
                name="painPoint"
                value={form.painPoint}
                onChange={updateField}
                options={painPoints}
              />
              <Field
                label="Budget"
                name="budget"
                value={form.budget}
                onChange={updateField}
                options={budgets}
              />
              <button
                type="submit"
                disabled={isGenerating}
                className="mt-2 rounded-full bg-oracle-red px-6 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-oracle-ember disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isGenerating ? "Generating Pitch..." : "Generate Pitch"}
              </button>
            </div>
          </form>
        </div>
      </section>

      {(message || error) && (
        <div
          className={`rounded-2xl px-5 py-4 text-sm ${
            error
              ? "border border-red-200 bg-red-50 text-red-700"
              : "border border-emerald-200 bg-emerald-50 text-emerald-700"
          }`}
        >
          {error || message}
        </div>
      )}

      {generatedPitch && (
        <PitchCard
          pitch={generatedPitch}
          expanded={expanded}
          onToggle={() => setExpanded((current) => !current)}
          onCopy={handleCopy}
          onSave={handleSave}
          saveDisabled={disableSave}
          showSave
        />
      )}
    </div>
  );
}

function Field({ label, name, onChange, options, value }) {
  return (
    <label className="space-y-2">
      <span className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
        {label}
      </span>
      <select
        name={name}
        value={value}
        onChange={onChange}
        className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white outline-none ring-0 transition focus:border-white/40"
      >
        {options.map((option) => (
          <option key={option} value={option} className="text-oracle-slate">
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
