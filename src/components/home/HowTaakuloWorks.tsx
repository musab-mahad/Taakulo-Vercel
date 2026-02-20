"use client";

import worksImg from "@/assets/works.svg";
import { useRouter } from "next/navigation";
import { getAuth } from "@/store/auth";

export default function HowTaakuloWorks() {
  const router = useRouter();

  function goCreate() {
    const auth = getAuth();
    const isAuthed = !!auth?.user;
    if (!isAuthed) {
      router.push("/login?from=" + encodeURIComponent("/o/fundraisers/new"));
      return;
    }
    router.push("/o/fundraisers/new");
  }

  return (
    <section className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] bg-muted py-20">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <h2 className="text-3xl font-semibold">How Taakulo works</h2>
        <p className="mt-3 text-sm text-fg-muted">
          Taakulo helps fundraise for what you care about
        </p>

        <div className="mx-auto mt-8 max-w-2xl overflow-hidden rounded-2xl bg-surface shadow-sm">
          <img
            src={
              typeof worksImg === "string" ? worksImg : (worksImg as any).src
            }
            alt="How Taakulo works"
            className="h-auto w-full object-contain"
          />
        </div>

        <div className="mt-12 grid gap-10 text-left md:grid-cols-3">
          <div>
            <div className="font-semibold">1. Start your fundraiser</div>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-fg-muted">
              <li>Set your fundraiser goal</li>
              <li>Tell your story</li>
            </ul>
          </div>

          <div>
            <div className="font-semibold">2. Share with others</div>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-fg-muted">
              <li>Send emails, texts, etc.</li>
              <li>Social media share</li>
            </ul>
          </div>

          <div>
            <div className="font-semibold">3. Manage donations</div>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-fg-muted">
              <li>Accept donations</li>
              <li>Thank your well-wishers</li>
              <li>Withdraw funds</li>
            </ul>
          </div>
        </div>

        <button
          onClick={goCreate}
          className="mt-12 inline-flex rounded-xl bg-primary px-10 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95"
        >
          Start fundraiser now
        </button>
      </div>
    </section>
  );
}
