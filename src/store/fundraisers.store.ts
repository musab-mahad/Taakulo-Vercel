import { SEED_FUNDRAISERS } from "./fundraisers.seed";

const KEY = "taakulo_fundraisers_v1";
const EVT = "taakulo_fundraisers_changed";

const isBrowser = () => typeof window !== "undefined";

function safeParse(json: string | null, fallback: any[]) {
  try {
    const v = JSON.parse(json || "null");
    return v ?? fallback;
  } catch {
    return fallback;
  }
}

export function isSeedFundraiser(id: any) {
  return SEED_FUNDRAISERS.some((x: any) => String(x.id) === String(id));
}

export function getFundraisers() {
  if (!isBrowser()) return [];
  return safeParse(localStorage.getItem(KEY), []);
}

function emit() {
  if (!isBrowser()) return;
  window.dispatchEvent(new Event(EVT));
}

export function saveFundraisers(list: any[]) {
  if (!isBrowser()) return;
  localStorage.setItem(KEY, JSON.stringify(list));
  emit();
}

export function upsertFundraiser(f: any) {
  const list = getFundraisers();
  const idx = list.findIndex((x: any) => x.id === f.id);
  const next =
    idx === -1 ? [f, ...list] : list.map((x: any) => (x.id === f.id ? f : x));
  saveFundraisers(next);
  return f;
}

export function getFundraiserById(id: any) {
  return getFundraisers().find((x: any) => String(x.id) === String(id)) || null;
}

export function getAllFundraisers() {
  return [...SEED_FUNDRAISERS, ...getFundraisers()];
}

export function deleteFundraiser(id: any) {
  if (isSeedFundraiser(id)) return getAllFundraisers();
  const next = getFundraisers().filter((x: any) => String(x.id) !== String(id));
  saveFundraisers(next);
  return next;
}

export function patchFundraiser(id: any, patch: any) {
  if (isSeedFundraiser(id)) return null;
  const f = getFundraiserById(id);
  if (!f) return null;
  const updated = { ...f, ...patch, updatedAt: Date.now() };
  upsertFundraiser(updated);
  return updated;
}

export function makeId() {
  return Math.random().toString(16).slice(2) + Date.now().toString(16);
}

export function nextStatus(current: string) {
  if (current === "DRAFT") return "PENDING";
  if (current === "PENDING") return "ACTIVE";
  return current;
}

export function getPublicFundraisers() {
  const localActive = getFundraisers().filter(
    (x: any) => x.status === "ACTIVE",
  );
  return [...SEED_FUNDRAISERS, ...localActive];
}

export function getPublicFundraiserById(id: any) {
  const local = getFundraiserById(id);
  if (local) return local;
  return SEED_FUNDRAISERS.find((x: any) => String(x.id) === String(id)) || null;
}

export function getFundraisersByOwnerEmail(email: string) {
  const e = String(email || "")
    .trim()
    .toLowerCase();
  if (!e) return [];
  return getFundraisers().filter(
    (x: any) => String(x.createdBy || "").toLowerCase() === e,
  );
}

export function getOtherFundraisers(email: string) {
  const e = String(email || "")
    .trim()
    .toLowerCase();
  return getFundraisers().filter(
    (x: any) => String(x.createdBy || "").toLowerCase() !== e,
  );
}

export function onFundraisersChange(cb: (list: any[]) => void) {
  if (!isBrowser()) return () => {};
  function handler() {
    cb(getFundraisers());
  }
  window.addEventListener(EVT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(EVT, handler);
    window.removeEventListener("storage", handler);
  };
}
