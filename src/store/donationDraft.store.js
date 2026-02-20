// src/store/donationDraft.store.js
const keyFor = (fundraiserId) =>
  `taakulo_donate_draft_v1_${String(fundraiserId)}`;

function safeParse(json, fallback) {
  try {
    const v = JSON.parse(json);
    return v ?? fallback;
  } catch {
    return fallback;
  }
}

export function getDonationDraft(fundraiserId) {
  if (typeof window === "undefined") return null;
  return safeParse(localStorage.getItem(keyFor(fundraiserId)), null);
}

export function setDonationDraft(fundraiserId, draft) {
  localStorage.setItem(keyFor(fundraiserId), JSON.stringify(draft));
}

export function clearDonationDraft(fundraiserId) {
  localStorage.removeItem(keyFor(fundraiserId));
}
