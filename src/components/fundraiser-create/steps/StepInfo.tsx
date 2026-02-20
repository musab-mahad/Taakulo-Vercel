"use client";

export default function StepInfo({
  data,
  onChange,
  onNext,
}: {
  data: any;
  onChange: (p: any) => void;
  onNext: () => void;
}) {
  return (
    <div className="space-y-6">
      <div className="text-sm font-semibold">
        Please provide the Fundraiser Title, Goal & Category
      </div>

      <Field
        label="Fundraiser Title"
        placeholder="Enter your fundraiser title"
        value={data.title}
        onChange={(v) => onChange({ title: v })}
      />

      <Field
        label="Location"
        placeholder="Nairobi, Kenya"
        value={data.location}
        onChange={(v) => onChange({ location: v })}
      />

      <div>
        <div className="text-sm font-semibold">Fundraiser Goal (USD)</div>
        <div className="mt-2 relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-fg-muted">
            $
          </span>
          <input
            value={data.goalUsd}
            onChange={(e) =>
              onChange({ goalUsd: e.target.value.replace(/[^\d]/g, "") })
            }
            className="h-12 w-full rounded-lg border border-border bg-bg pl-8 pr-4 outline-none focus:border-primary"
            placeholder="Enter amount in USD"
            inputMode="numeric"
          />
        </div>
      </div>

      <div>
        <div className="text-sm font-semibold">Fundraiser Category</div>
        <div className="mt-2">
          <select
            value={data.category}
            onChange={(e) => onChange({ category: e.target.value })}
            className="h-12 w-full rounded-lg border border-border bg-bg px-4 outline-none focus:border-primary"
          >
            <option value="">Select your Fundraiser Category</option>
            <option value="Medical">Medical</option>
            <option value="Emergency">Emergency</option>
            <option value="Education">Education</option>
            <option value="Relief">Relief</option>
            <option value="Family">Family</option>
          </select>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={onNext}
          className="rounded-lg bg-primary px-10 py-3 text-sm font-semibold text-white hover:opacity-95"
          type="button"
        >
          Next
        </button>
      </div>
    </div>
  );
}

function Field({
  label,
  placeholder,
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <div className="text-sm font-semibold">{label}</div>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 h-12 w-full rounded-lg border border-border bg-bg px-4 outline-none focus:border-primary"
        placeholder={placeholder}
      />
    </div>
  );
}
