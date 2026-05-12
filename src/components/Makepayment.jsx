import axios from "axios";
import React, { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Smartphone, User, ShieldCheck, Loader2, ArrowLeft } from "lucide-react";
import { readCheckoutPayload } from "../lib/checkoutStorage";

const API_BASE = "http://johnson.alwaysdata.net";
const IMG_URL = `${API_BASE}/static/images/`;

function normalizeKenyaMsisdn(raw) {
  const digits = String(raw).replace(/\D/g, "");
  if (digits.startsWith("254") && digits.length >= 12) return digits.slice(0, 12);
  if (digits.startsWith("0") && digits.length >= 10) return `254${digits.slice(1, 10)}`;
  if (digits.length === 9) return `254${digits}`;
  return digits;
}

function checkoutInitialState() {
  const p = readCheckoutPayload();
  return {
    cart: Array.isArray(p?.cart) ? p.cart : [],
    total: Number(p?.total) || 0,
  };
}

const Makepayment = () => {
  // Support both single-product flow (useLocation state) and cart flow
  const { product } = useLocation().state || {};
  const navigate = useNavigate();
  const { cart, total: cartTotal } = useMemo(() => checkoutInitialState(), []);

  // Decide mode: single product takes priority if present
  const isSingleProduct = Boolean(product);

  const lineItems = useMemo(() => {
    if (isSingleProduct) {
      return [
        {
          key: String(product.id ?? "product"),
          title: product.product_name || "Item",
          price: Number(product.product_cost ?? 0),
          photo: product.product_photo || null,
        },
      ];
    }
    return cart.map((item, i) => ({
      key: item.lineId ?? `${i}-${item.title}`,
      title: item.title || item.product_name || "Item",
      price: Number(item.price ?? item.product_cost ?? 0),
      photo: item.product_photo || null,
    }));
  }, [isSingleProduct, product, cart]);

  const total = isSingleProduct
    ? Number(product?.product_cost ?? 0)
    : cartTotal;

  const [mpesaPhone, setMpesaPhone] = useState("");
  const [payerName, setPayerName] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    const phone = normalizeKenyaMsisdn(mpesaPhone);
    if (phone.length < 12) {
      setError("Enter a valid M-Pesa number (e.g. 07XXXXXXXX or 2547XXXXXXXX).");
      return;
    }
    if (!payerName.trim()) {
      setError("Enter the name registered on the M-Pesa line.");
      return;
    }

    setSubmitting(true);
    setMessage("Please wait as we process…");

    try {
      const data = new FormData();
      data.append("phone", phone);
      data.append("amount", total);
      if (payerName.trim()) data.append("payer_name", payerName.trim());
      if (note.trim()) data.append("note", note.trim());

      await axios.post(`${API_BASE}/api/mpesa_payment`, data);

      setMessage("Please complete the payment on your phone.");
      setDone(true);
    } catch (err) {
      setMessage("");
      setError(err?.response?.data?.detail ?? err.message ?? "Payment request failed. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const hasItems = lineItems.length > 0;

  // Empty state — no product and no cart
  if (!hasItems && !done) {
    return (
      <div className="flex min-h-svh items-center justify-center bg-gradient-to-br from-slate-950 to-slate-900 p-6 text-stone-200">
        <div className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-900/90 p-8 text-center shadow-2xl backdrop-blur-sm">
          <ShieldCheck className="mx-auto mb-4 text-teal-400" size={40} />
          <h1 className="font-display text-xl font-bold text-white">No checkout session</h1>
          <p className="mt-3 text-sm text-slate-400">
            Open the app, add items to the{" "}
            <strong className="text-teal-400">Neural Cart</strong>, then choose{" "}
            <strong className="text-teal-400">Initialize payment</strong> from the cart panel.
          </p>
          <button
            onClick={() => navigate(-1)}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            <ArrowLeft size={16} />
            Back to Shopping
          </button>
        </div>
      </div>
    );
  }

  // Success state
  if (done) {
    return (
      <div className="flex min-h-svh items-center justify-center bg-gradient-to-br from-slate-950 to-slate-900 p-6 text-stone-200">
        <div className="w-full max-w-md rounded-2xl border border-teal-500/30 bg-gradient-to-br from-slate-900/90 to-slate-950/90 p-8 text-center shadow-2xl backdrop-blur-sm">
          <ShieldCheck className="mx-auto mb-4 text-teal-400" size={44} />
          <h1 className="font-display text-xl font-bold text-white">STK Push Sent!</h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            {message || "Please complete the payment on your phone."}
          </p>
          <p className="mt-2 text-sm text-slate-400">
            Amount{" "}
            <span className="font-mono text-teal-300">Ksh {total.toLocaleString()}</span> for{" "}
            {lineItems.length} item(s).
          </p>
          <p className="mt-4 font-mono text-xs text-slate-500">
            M-Pesa: {normalizeKenyaMsisdn(mpesaPhone)} · {payerName.trim()}
          </p>
          <button
            onClick={() => navigate(-1)}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            <ArrowLeft size={16} />
            Back to Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-svh bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4 py-10 text-stone-200">
      <div className="mx-auto w-full max-w-lg">
        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-2 rounded-lg bg-slate-800/50 px-3 py-2 text-sm font-semibold text-teal-400 transition hover:bg-slate-700/50 hover:text-teal-300"
        >
          <ArrowLeft size={18} />
          Back to Shopping
        </button>

        {/* Header */}
        <div className="mb-8 flex items-center gap-4 rounded-2xl border border-white/5 bg-slate-900/50 p-6 shadow-lg backdrop-blur-sm">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Safaricom-m-pesa-logo-vector-2022.svg/2048px-Safaricom-m-pesa-logo-vector-2022.svg.png"
            alt="M-Pesa"
            className="h-12 w-12 object-contain rounded-lg bg-slate-800/50 p-2"
          />
          <div>
            <h1 className="font-display text-2xl font-bold text-white">M-Pesa Checkout</h1>
            <p className="text-sm text-slate-400">Secure STK Push payment</p>
          </div>
        </div>

        {/* Order summary */}
        <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/80 to-slate-950/80 p-6 shadow-xl backdrop-blur-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Order summary</p>
          <ul className="mt-4 max-h-56 space-y-2 overflow-y-auto text-sm">
            {lineItems.map((row) => (
              <li
                key={row.key}
                className="flex items-center gap-3 border-b border-white/5 py-3 last:border-0 transition hover:bg-white/5 px-2 rounded-lg"
              >
                {row.photo && (
                  <img
                    src={IMG_URL + row.photo}
                    alt={row.title}
                    className="h-10 w-10 shrink-0 rounded-lg object-cover shadow-md"
                  />
                )}
                <span className="min-w-0 flex-1 truncate text-slate-300">{row.title}</span>
                <span className="shrink-0 font-mono text-lg font-bold text-teal-400/90">
                  Ksh {row.price.toLocaleString()}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between border-t border-teal-500/20 pt-4">
            <span className="text-sm font-semibold text-slate-400">Total due</span>
            <span className="font-mono text-3xl font-bold bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent">
              Ksh {total.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Payment form */}
        <form onSubmit={submit} className="mt-8 space-y-5">
          {/* Phone */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
              <Smartphone size={14} className="text-teal-500" aria-hidden />
              M-Pesa phone
            </label>
            <input
              type="tel"
              value={mpesaPhone}
              onChange={(e) => setMpesaPhone(e.target.value)}
              placeholder="07XX XXX XXX or 2547XX XXX XXX"
              className="w-full rounded-xl border border-white/10 bg-slate-900/50 px-4 py-3 text-white shadow-lg placeholder-slate-500 outline-none transition focus:border-teal-500/50 focus:ring-2 focus:ring-teal-500/20 backdrop-blur-sm hover:border-white/20"
              autoComplete="tel"
              required
            />
          </div>

          {/* Payer name */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
              <User size={14} className="text-teal-500" aria-hidden />
              Name on M-Pesa account
            </label>
            <input
              type="text"
              value={payerName}
              onChange={(e) => setPayerName(e.target.value)}
              placeholder="As shown in Safaricom / M-Pesa"
              className="w-full rounded-xl border border-white/10 bg-slate-900/50 px-4 py-3 text-white shadow-lg placeholder-slate-500 outline-none transition focus:border-teal-500/50 focus:ring-2 focus:ring-teal-500/20 backdrop-blur-sm hover:border-white/20"
              autoComplete="name"
              required
            />
          </div>

          {/* Optional note */}
          <div>
            <label className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
              Note to seller (optional)
            </label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
              placeholder="Delivery hints, apartment gate, etc."
              className="w-full resize-none rounded-xl border border-white/10 bg-slate-900/50 px-4 py-3 text-sm text-white shadow-lg placeholder-slate-500 outline-none transition focus:border-teal-500/50 focus:ring-2 focus:ring-teal-500/20 backdrop-blur-sm hover:border-white/20"
            />
          </div>

          {/* Processing message */}
          {message && !error && (
            <p className="rounded-lg border border-teal-500/40 bg-teal-500/15 px-4 py-3 text-sm font-semibold text-teal-200 shadow-lg backdrop-blur-sm">
              {message}
            </p>
          )}

          {/* Error message */}
          {error && (
            <p className="rounded-lg border border-red-500/40 bg-red-500/15 px-4 py-3 text-sm font-semibold text-red-200 shadow-lg backdrop-blur-sm">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-blue-600 px-6 py-4 font-bold text-white shadow-2xl shadow-teal-900/40 transition hover:from-teal-500 hover:to-blue-500 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {submitting ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Sending STK Push…
              </>
            ) : (
              "Confirm M-Pesa Payment"
            )}
          </button>

          <p className="text-center text-xs text-slate-500">
            You will receive an STK push prompt on your phone.
          </p>
        </form>
      </div>
    </div>
  );
};

export default Makepayment;