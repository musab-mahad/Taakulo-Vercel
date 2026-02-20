// src/store/withdrawals.store.js
const KEY = "taakulo_withdrawals_v1";
const EVT = "taakulo_withdrawals_changed_v1";

function safeParse(json, fallback) {
  try {
    const v = JSON.parse(json);
    return v ?? fallback;
  } catch {
    return fallback;
  }
}

export function getWithdrawals() {
  if (typeof window === "undefined") return [];
  return safeParse(localStorage.getItem(KEY), []);
}

export function saveWithdrawals(list) {
  localStorage.setItem(KEY, JSON.stringify(list));
  window.dispatchEvent(new Event(EVT));
}

export function onWithdrawalsChange(cb) {
  function handler() {
    cb(getWithdrawals());
  }
  window.addEventListener(EVT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(EVT, handler);
    window.removeEventListener("storage", handler);
  };
}

export function makeId() {
  return Math.random().toString(16).slice(2) + Date.now().toString(16);
}

export function getWithdrawalsByFundraiserId(fundraiserId) {
  return getWithdrawals().filter(
    (w) => String(w.fundraiserId) === String(fundraiserId),
  );
}

export function requestWithdrawal({
  fundraiserId,
  amountUsd,
  method = "IBS",
  note = "",
}) {
  const w = {
    id: makeId(),
    fundraiserId: String(fundraiserId),
    amountUsd: Number(amountUsd || 0),
    method,
    note,
    status: "PENDING",
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
  saveWithdrawals([w, ...getWithdrawals()]);
  return w;
}

export function updateWithdrawalStatus(id, status) {
  const list = getWithdrawals();
  const next = list.map((x) =>
    String(x.id) === String(id) ? { ...x, status, updatedAt: Date.now() } : x,
  );
  saveWithdrawals(next);
  return next.find((x) => String(x.id) === String(id)) || null;
}
