const KEY = "taakulo_fundraisers_v1";

export function getFundraisers() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

export function setFundraisers(list) {
  localStorage.setItem(KEY, JSON.stringify(list));
  window.dispatchEvent(new Event("taakulo_fundraisers_changed"));
}

export function onFundraisersChange(cb) {
  function handler() {
    cb(getFundraisers());
  }
  window.addEventListener("taakulo_fundraisers_changed", handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener("taakulo_fundraisers_changed", handler);
    window.removeEventListener("storage", handler);
  };
}

export function updateFundraiserStatus(id, status) {
  const list = getFundraisers();
  const next = list.map((x) =>
    String(x.id) === String(id) ? { ...x, status } : x,
  );
  setFundraisers(next);
  return next.find((x) => String(x.id) === String(id)) || null;
}
