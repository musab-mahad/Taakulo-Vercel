"use client";

import { useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import FundraiserTopBar from "@/components/fundraisers/FundraiserTopBar";
import FundraiserHeader from "@/components/fundraisers/FundraiserHeader";
import FundraiserMainImage from "@/components/fundraisers/FundraiserMainImage";
import FundraiserMeta from "@/components/fundraisers/FundraiserMeta";
import FundraiserStory from "@/components/fundraisers/FundraiserStory";
import DonationSidebarCard from "@/components/fundraisers/DonationSidebarCard";

import ShareModal from "@/components/modals/ShareModal";
import DonationsModal from "@/components/modals/DonationsModal";

import { getPublicFundraiserById } from "@/store/fundraisers.store";
import { getAuth } from "@/store/auth";

type Donation = { name: string; amount: number; note?: string };

type FundraiserVM = {
  id: string;
  title: string;
  organizer: string;
  createdAgo: string;
  category: string;
  raised: number;
  goal: number;
  donationsCount: number;
  mainImage: string;
  story: string[];
  recent: Donation[];
  allDonations: Donation[];
  shareLink: string;
  status: string;
};

function timeAgo(ms?: number) {
  if (!ms) return "Created recently";
  const diff = Date.now() - Number(ms);
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hr ago`;
  const days = Math.floor(hrs / 24);
  return `${days} d ago`;
}

export default function FundraiserViewPage() {
  const router = useRouter();

  // ✅ correct: current segment only has { id }
  const { id } = useParams<{ id: string }>();

  // ✅ since locale is NOT available here, keep your own fallback
  // (or pass locale into this page via server component props if you want it exact)
  const locale = "en";

  const raw = useMemo(
    () => (id ? getPublicFundraiserById(String(id)) : null),
    [id],
  );

  const auth = useMemo(() => getAuth(), []);
  const me = auth?.user || null;

  const isOwner = !!raw && !!me && raw.createdBy === me.email;
  const isAdmin = !!me && me.role === "ADMIN";
  const canManage = !!raw && (isOwner || isAdmin);

  const canViewPublic =
    !!raw && (raw.status === "ACTIVE" || raw.status === "PENDING" || canManage);

  const fundraiser = useMemo<FundraiserVM | null>(() => {
    if (!raw) return null;
    if (!canViewPublic) return null;

    const storyText = String(raw.story || "").trim();
    const paragraphs =
      storyText.length > 0
        ? storyText
            .split(/\n\s*\n/)
            .map((p) => p.trim())
            .filter(Boolean)
        : ["No story added yet."];

    const cover =
      raw.coverDataUrl || raw.media?.[0] || "https://picsum.photos/1200/700";

    // ✅ normalize donations to match Donation type
    const donations: Donation[] = Array.isArray(raw.donations)
      ? raw.donations.map((d: any) => ({
          name: String(d?.name || "Anonymous"),
          amount: Number(d?.amount || 0),
          note: d?.note ? String(d.note) : "",
        }))
      : [];

    return {
      id: String(raw.id),
      title: raw.title || "Untitled fundraiser",
      organizer: raw.createdByName || raw.createdBy || "Organizer",
      createdAgo: timeAgo(raw.createdAt),
      category: raw.category || "—",
      raised: Number(raw.raisedUsd || 0),
      goal: Number(raw.goalUsd || 0),
      donationsCount: Number(raw.donationsCount || donations.length || 0),
      mainImage: cover,
      story: paragraphs,
      recent: donations.slice(0, 3),
      allDonations: donations,
      shareLink: `https://taakulo.so/fundraisers/${raw.id}`,
      status: raw.status || "DRAFT",
    };
  }, [raw, canViewPublic]);

  const [shareOpen, setShareOpen] = useState(false);
  const [donationsOpen, setDonationsOpen] = useState(false);
  const [donationsSort, setDonationsSort] = useState<"recent" | "top">(
    "recent",
  );

  if (!fundraiser) {
    return (
      <section className="rounded-2xl border border-border bg-surface p-10 text-center">
        <div className="text-xl font-semibold">Fundraiser not found</div>
        <div className="mt-2 text-sm text-fg-muted">
          This fundraiser may have been removed, or it’s still a private draft.
        </div>
        <button
          type="button"
          onClick={() => router.replace(`/${locale}/v2`)}
          className="mt-6 rounded-xl bg-primary px-8 py-3 text-sm font-semibold text-white hover:opacity-95"
        >
          Go home
        </button>
      </section>
    );
  }
  console.log(typeof fundraiser.mainImage, fundraiser.mainImage);

  return (
    <section className="space-y-6">
      <FundraiserTopBar
        onManage={() => {
          if (!canManage) return;
          router.push(`/${locale}/v2/o/fundraisers/${fundraiser.id}/manage`);
        }}
      />

      <FundraiserHeader title={fundraiser.title} />

      <div className="grid gap-1 lg:gap-8 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="space-y-5">
          <FundraiserMainImage
            src={fundraiser.mainImage}
            alt={fundraiser.title}
          />

          <div className="lg:hidden">
            <DonationSidebarCard
              fundraiser={{ id: fundraiser.id }}
              raised={fundraiser.raised}
              goal={fundraiser.goal}
              donationsCount={fundraiser.donationsCount}
              recent={fundraiser.recent}
              onShare={() => setShareOpen(true)}
              onSeeAll={() => {
                setDonationsSort("recent");
                setDonationsOpen(true);
              }}
              onSeeTop={() => {
                setDonationsSort("top");
                setDonationsOpen(true);
              }}
            />
          </div>

          <FundraiserMeta
            organizer={fundraiser.organizer}
            createdAgo={fundraiser.createdAgo}
            category={fundraiser.category}
          />

          <FundraiserStory paragraphs={fundraiser.story} />
        </div>

        <div className="hidden lg:block lg:sticky lg:top-28 lg:h-fit">
          <DonationSidebarCard
            fundraiser={{ id: fundraiser.id }}
            raised={fundraiser.raised}
            goal={fundraiser.goal}
            donationsCount={fundraiser.donationsCount}
            recent={fundraiser.recent}
            onShare={() => setShareOpen(true)}
            onSeeAll={() => {
              setDonationsSort("recent");
              setDonationsOpen(true);
            }}
            onSeeTop={() => {
              setDonationsSort("top");
              setDonationsOpen(true);
            }}
          />
        </div>
      </div>

      {/* Modals */}
      <ShareModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        link={fundraiser.shareLink}
      />

      <DonationsModal
        open={donationsOpen}
        onClose={() => setDonationsOpen(false)}
        donations={fundraiser.allDonations}
        fundraiser={{ id: fundraiser.id }}
        sort={donationsSort}
      />
    </section>
  );
}
