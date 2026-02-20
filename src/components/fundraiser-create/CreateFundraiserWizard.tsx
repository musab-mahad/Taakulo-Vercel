"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams, useParams } from "next/navigation";

import StepsSidebar from "./StepsSidebar";
import StepInfo from "./steps/StepInfo";
import StepMedia from "./steps/StepMedia";
import StepStory from "./steps/StepStory";
import StepVerify from "./steps/StepVerify";
import StepOthers from "./steps/StepOthers";

// ✅ update these imports to your Next store paths
import {
  getFundraiserById,
  makeId,
  upsertFundraiser,
  patchFundraiser,
} from "@/store/fundraisers.store";
import { getAuth } from "@/store/auth";

const STEPS = ["info", "media", "story", "verify", "others"] as const;
type StepKey = (typeof STEPS)[number];

export default function CreateFundraiserWizard({
  mode = "new",
}: {
  mode?: "new" | "edit";
}) {
  const router = useRouter();
  const sp = useSearchParams();
  const params = useParams<{ id?: string; locale?: string }>();

  // If you STILL want to support ?id=123, keep this:
  const editIdFromQuery = sp.get("id");

  // Prefer route param when in edit mode
  const editId =
    mode === "edit" ? (params?.id as string | undefined) : editIdFromQuery;

  const auth = getAuth();
  const me = auth?.user || null;

  const [step, setStep] = useState(0);
  const [id, setId] = useState<string | null>(editId || null);

  const [data, setData] = useState<any>({
    title: "",
    location: "",
    goalUsd: "",
    category: "",
    story: "",
    coverDataUrl: "",
    coverIndex: 0,
    media: [],
    videoUrl: "",
    verifyFileName: "",
    verifyFileType: "",
    payoutMethod: "",
    phoneCountry: "+254",
    phoneNumber: "",
    status: "DRAFT",
  });

  // load fundraiser when editing
  useEffect(() => {
    if (!editId) return;
    const existing = getFundraiserById(editId);
    if (existing) {
      setId(existing.id);
      setData((prev: any) => ({ ...prev, ...existing }));
    }
  }, [editId]);

  const stepKey: StepKey = STEPS[step];

  // ✅ ensure an ID exists (only when user actually edits)
  function ensureIdAndMaybeCreate() {
    if (id) return id;

    const newId = makeId();
    setId(newId);

    const created = {
      id: newId,
      ...data,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      status: "DRAFT",
      raisedUsd: 0,
      donationsCount: 0,
      createdBy: me?.email || "unknown@taakulo.so",
      createdByName: me?.name || "Organizer",
    };

    upsertFundraiser(created);
    return newId;
  }

  function savePatch(p: any) {
    setData((s: any) => ({ ...s, ...p }));
    const ensuredId = ensureIdAndMaybeCreate();
    patchFundraiser(ensuredId, { ...p, updatedAt: Date.now() });
  }

  function goNext() {
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }
  function goPrev() {
    setStep((s) => Math.max(s - 1, 0));
  }

  const title = useMemo(() => data.title || "New fundraiser", [data.title]);

  return (
    <section className="mx-auto w-full max-w-6xl">
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <StepsSidebar active={step} title={title} />

        <div className="rounded-2xl border border-border bg-surface">
          <div className="flex items-center gap-3 border-b border-border px-6 py-5">
            <div className="grid h-9 w-9 place-items-center rounded-full border border-primary text-sm font-semibold text-primary">
              {step + 1}
            </div>
            <div className="text-lg font-semibold">
              {stepKey === "info" && "Fundraiser info"}
              {stepKey === "media" && "Fundraiser Media"}
              {stepKey === "story" && "Fundraiser Story"}
              {stepKey === "verify" && "Verify your fundraiser"}
              {stepKey === "others" && "Others"}
            </div>
          </div>

          <div className="p-6 sm:p-8">
            {stepKey === "info" && (
              <StepInfo data={data} onChange={savePatch} onNext={goNext} />
            )}

            {stepKey === "media" && (
              <StepMedia
                data={data}
                onChange={savePatch}
                onPrev={goPrev}
                onNext={goNext}
              />
            )}

            {stepKey === "story" && (
              <StepStory
                data={data}
                onChange={savePatch}
                onPrev={goPrev}
                onNext={goNext}
              />
            )}

            {stepKey === "verify" && (
              <StepVerify
                data={data}
                onChange={savePatch}
                onPrev={goPrev}
                onNext={goNext}
              />
            )}

            {stepKey === "others" && (
              <StepOthers
                data={data}
                onChange={savePatch}
                onPrev={goPrev}
                onPublish={() => {
                  const ensuredId = ensureIdAndMaybeCreate();
                  patchFundraiser(ensuredId, {
                    status: "PENDING",
                    updatedAt: Date.now(),
                  });
                  router.push("/o/fundraisers");
                }}
                onSaveDraft={() => {
                  const ensuredId = ensureIdAndMaybeCreate();
                  patchFundraiser(ensuredId, {
                    status: "DRAFT",
                    updatedAt: Date.now(),
                  });
                  router.push("/o/fundraisers");
                }}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
