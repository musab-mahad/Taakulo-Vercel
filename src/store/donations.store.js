import { patchFundraiser, getPublicFundraiserById } from "./fundraisers.store";

const KEY = "taakulo_donations_v1";
const EVT = "taakulo_donations_changed_v1";

const PROCESSING_FEE_RATE = 0.03;

function safeParse(json, fallback) {
  try {
    const v = JSON.parse(json);
    return v ?? fallback;
  } catch {
    return fallback;
  }
}

export function getDonations() {
  if (typeof window === "undefined") return [];
  return safeParse(localStorage.getItem(KEY), []);
}

export function saveDonations(list) {
  localStorage.setItem(KEY, JSON.stringify(list));
  window.dispatchEvent(new Event(EVT));
}

export function makeId() {
  return Math.random().toString(16).slice(2) + Date.now().toString(16);
}

export function createDonation(payload) {
  const donationAmount = Math.max(0, Number(payload.amountUsd || 0));
  const tipUsd = Math.max(0, Number(payload.tipUsd || 0));
  const coverFee = !!payload.coverFee;
  const donorEmail = String(payload.donorEmail || "")
    .trim()
    .toLowerCase();

  const processingFeeUsd = donationAmount * PROCESSING_FEE_RATE;

  // ✅ what fundraiser actually receives
  const netToFundraiserUsd = coverFee
    ? donationAmount
    : Math.max(0, donationAmount - processingFeeUsd);

  // ✅ what donor pays today
  const totalPaidUsd = coverFee
    ? donationAmount + tipUsd + processingFeeUsd
    : donationAmount + tipUsd;

  const donation = {
    id: makeId(),
    fundraiserId: String(payload.fundraiserId),

    donorEmail: String(payload.donorEmail || "")
      .trim()
      .toLowerCase(), // ✅ ADD

    amountUsd: donationAmount,
    tipUsd,
    coverFee,
    processingFeeUsd,
    netToFundraiserUsd,
    totalPaidUsd,

    method: payload.method || "OTHER",
    isAnonymous: !!payload.isAnonymous,
    name: payload.name || "Anonymous",
    note: payload.note || "",

    status: "PENDING_APPROVAL",
    createdAt: Date.now(),
  };

  const list = [donation, ...getDonations()];
  saveDonations(list);

  // ✅ Update local fundraiser aggregates using NET received
  const f = getPublicFundraiserById(payload.fundraiserId);
  if (f) {
    const nextRaised = Number(f.raisedUsd || 0) + netToFundraiserUsd;
    const nextCount = Number(f.donationsCount || 0) + 1;

    const recent = Array.isArray(f.donations) ? f.donations : [];
    const nextRecent = [
      {
        name: donation.isAnonymous ? "Anonymous" : donation.name,
        amount: netToFundraiserUsd,
        note: "Recent donation",
      },
      ...recent,
    ].slice(0, 6);

    patchFundraiser(payload.fundraiserId, {
      raisedUsd: nextRaised,
      donationsCount: nextCount,
      donations: nextRecent,
    });
  }

  return donation;
}
// ADD under existing constants
export const DONATION_STATUS = {
  PENDING: "PENDING_APPROVAL",
  APPROVED: "APPROVED",
  FAILED: "FAILED",
};
export function onDonationsChange(cb) {
  function handler() {
    cb(getDonations());
  }
  window.addEventListener(EVT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(EVT, handler);
    window.removeEventListener("storage", handler);
  };
}

export function getDonationsByEmail(email) {
  const e = String(email || "")
    .trim()
    .toLowerCase();
  if (!e) return [];
  return getDonations()
    .filter((d) => String(d.donorEmail || "").toLowerCase() === e)
    .sort((a, b) => Number(b.createdAt) - Number(a.createdAt));
}
