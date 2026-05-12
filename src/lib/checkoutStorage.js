export const CHECKOUT_STORAGE_KEY = "xp_checkout_payload";

export function saveCheckoutPayload(cart, total) {
  const payload = {
    cart,
    total: Number(total) || 0,
    savedAt: Date.now(),
  };
  sessionStorage.setItem(CHECKOUT_STORAGE_KEY, JSON.stringify(payload));
}

export function readCheckoutPayload() {
  try {
    const raw = sessionStorage.getItem(CHECKOUT_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
