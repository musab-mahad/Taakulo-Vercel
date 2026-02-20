"use client";

import { useRef, useState } from "react";
import { Camera, X } from "lucide-react";

const cx = (...a: Array<string | false | null | undefined>) =>
  a.filter(Boolean).join(" ");

async function fileToDataUrl(file: File) {
  return new Promise<string>((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(String(r.result));
    r.onerror = rej;
    r.readAsDataURL(file);
  });
}

export default function StepMedia({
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
  const [tab, setTab] = useState<"photo" | "video">("photo");
  const inputRef = useRef<HTMLInputElement | null>(null);

  const photos: string[] = data.media || [];
  const defaultIdx = Math.max(
    0,
    Math.min(data.coverIndex ?? 0, photos.length - 1),
  );

  async function onSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(e.target.files || []).filter((f) =>
      f.type.startsWith("image/"),
    );
    if (!selected.length) return;

    const dataUrls = await Promise.all(selected.map(fileToDataUrl));
    const next = [...photos, ...dataUrls];

    onChange({
      media: next,
      coverDataUrl: data.coverDataUrl || next[0],
      coverIndex: data.coverDataUrl ? defaultIdx : 0,
    });

    e.target.value = "";
  }

  function setDefault(i: number) {
    onChange({ coverIndex: i, coverDataUrl: photos[i] });
  }

  function remove(i: number) {
    const next = photos.filter((_, idx) => idx !== i);
    onChange({
      media: next,
      coverIndex: 0,
      coverDataUrl: next[0] || "",
    });
  }

  return (
    <div className="space-y-6">
      <div className="text-sm">
        <span className="font-semibold">Enhance your Fundraiser:</span> Upload a
        photo or add a video link
      </div>

      <div>
        <div className="text-sm font-semibold">Fundraiser Media</div>
        <div className="mt-3 grid max-w-xl grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => setTab("photo")}
            className={cx(
              "h-12 rounded-lg border border-border text-sm font-semibold",
              tab === "photo"
                ? "bg-primary text-white border-primary"
                : "bg-muted text-fg",
            )}
          >
            Photo
          </button>

          <button
            type="button"
            onClick={() => setTab("video")}
            className={cx(
              "h-12 rounded-lg border border-border text-sm font-semibold",
              tab === "video"
                ? "bg-primary text-white border-primary"
                : "bg-muted text-fg",
            )}
          >
            Video
          </button>
        </div>
      </div>

      {tab === "photo" ? (
        <>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={onSelect}
          />

          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="max-w-2xl w-full rounded-xl border border-dashed border-border bg-bg p-8 text-center hover:border-primary/60 transition"
          >
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-muted">
              <Camera className="h-6 w-6 text-fg-muted" />
            </div>
            <div className="mt-3 text-xs text-fg-muted">
              Click to upload images (jpeg, png, gif) — max 3MB recommended
            </div>
          </button>

          {photos.length > 0 && (
            <>
              <div className="flex flex-wrap gap-4">
                {photos.map((src, i) => (
                  <div key={i} className="relative">
                    <button
                      type="button"
                      onClick={() => setDefault(i)}
                      className={cx(
                        "h-16 w-16 overflow-hidden rounded-lg border",
                        i === defaultIdx
                          ? "border-primary ring-2 ring-primary/30"
                          : "border-border",
                      )}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={src}
                        alt={`thumb-${i}`}
                        className="h-full w-full object-cover"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => remove(i)}
                      className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-bg border border-border shadow-sm"
                      title="Remove"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="text-sm text-fg-muted">
                Default cover:{" "}
                <span className="font-semibold text-fg">{defaultIdx + 1}</span>
              </div>
            </>
          )}
        </>
      ) : (
        <div className="max-w-2xl">
          <div className="text-sm font-semibold">Video link</div>
          <input
            value={data.videoUrl || ""}
            onChange={(e) => onChange({ videoUrl: e.target.value })}
            className="mt-2 h-12 w-full rounded-lg border border-border bg-bg px-4 outline-none focus:border-primary"
            placeholder="Paste YouTube / Vimeo link"
          />
        </div>
      )}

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
