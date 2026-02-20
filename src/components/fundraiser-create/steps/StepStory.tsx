"use client";

export default function StepStory({
  data,
  onChange,
  onPrev,
  onNext,
}: {
  data: any;
  onChange: (p: any) => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <div className="space-y-6">
      <div className="text-sm">
        <span className="font-semibold">Tell us story:</span> What you are
        fundraising for? and why its important for you?
      </div>

      <textarea
        value={data.story}
        onChange={(e) => onChange({ story: e.target.value })}
        className="h-[220px] w-full rounded-xl border border-border bg-bg p-4 text-sm outline-none focus:border-primary"
        placeholder="Tell us your story"
      />

      <div className="flex items-center justify-end gap-4">
        <button
          onClick={onPrev}
          type="button"
          className="rounded-lg border border-primary bg-bg px-10 py-3 text-sm font-semibold text-primary hover:bg-primary-50"
        >
          Previous
        </button>
        <button
          onClick={onNext}
          type="button"
          className="rounded-lg bg-primary px-10 py-3 text-sm font-semibold text-white hover:opacity-95"
        >
          Next
        </button>
      </div>
    </div>
  );
}
