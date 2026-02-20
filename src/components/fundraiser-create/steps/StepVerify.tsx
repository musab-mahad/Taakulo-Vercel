"use client";

import { useRef, useState } from "react";
import { Upload, X, FileText, Image as ImageIcon } from "lucide-react";

export default function StepVerify({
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
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [file, setFile] = useState<File | null>(null);

  function pick() {
    inputRef.current?.click();
  }

  function onSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;

    setFile(f);
    onChange({
      verifyFileName: f.name,
      verifyFileType: f.type || "file",
    });

    e.target.value = "";
  }

  function remove() {
    setFile(null);
    onChange({ verifyFileName: "", verifyFileType: "" });
  }

  const name = data.verifyFileName || file?.name;
  const isImg = (data.verifyFileType || file?.type || "").startsWith("image/");
  const Icon = isImg ? ImageIcon : FileText;

  return (
    <div className="space-y-8">
      <div className="text-sm text-fg">
        Upload official document from authorized entities such as government
        agencies or hospitals to verify legitimacy and prevent scams.
      </div>

      <div className="max-w-3xl rounded-xl border border-dashed border-border bg-bg p-8">
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx,application/pdf,image/*,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          onChange={onSelect}
        />

        {!name ? (
          <>
            <div className="text-sm text-fg-muted">
              Upload your Fundraiser verification document
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={pick}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0B6B2F] px-6 py-3 text-sm font-semibold text-white hover:opacity-95"
              >
                <Upload className="h-5 w-5" />
                Select File
              </button>
            </div>
          </>
        ) : (
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-muted">
                <Icon className="h-5 w-5 text-fg-muted" />
              </span>
              <div>
                <div className="text-sm font-semibold">{name}</div>
                <div className="text-xs text-fg-muted">Selected</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={pick}
                className="rounded-lg border border-border bg-muted px-4 py-2 text-sm font-semibold hover:bg-primary-50"
              >
                Replace
              </button>
              <button
                type="button"
                onClick={remove}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-4 py-2 text-sm font-semibold hover:bg-muted"
              >
                <X className="h-4 w-4" />
                Remove
              </button>
            </div>
          </div>
        )}
      </div>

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
