import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  Loader2,
  Mail,
  Lock,
  User,
  Phone,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { AuthScaffold } from "./AuthScaffold";

const Signup = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");

  const [loading, setLoading] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const busy = Boolean(loading);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading("Creating your account…");
    try {
      const data = new FormData();
      data.append("username", username);
      data.append("email", email);
      data.append("password", password);
      data.append("phone", phone);

      const response = await axios.post(
        "http://johnson.alwaysdata.net/api/signup",
        data
      );

      setLoading("");
      setSuccess(response.data.success || "Account created successfully.");
      setUsername("");
      setEmail("");
      setPassword("");
      setPhone("");
    } catch (err) {
      setLoading("");
      const msg =
        err.response?.data?.message ||
        err.response?.data?.Message ||
        err.message ||
        "Could not complete signup. Try again.";
      setError(msg);
    }
  };

  return (
    <AuthScaffold
      title="Create your account"
      subtitle="Join XP-Bird and start exploring in a few seconds."
      footer={
        <p className="text-sm text-stone-500">
          Already have an account?{" "}
          <Link
            to="/signin"
            className="font-semibold text-teal-400 underline-offset-4 transition hover:text-teal-300 hover:underline"
          >
            Sign in
          </Link>
        </p>
      }
    >
      <form onSubmit={submit} className="space-y-4">
        {loading ? (
          <div
            className="flex items-center gap-3 rounded-xl border border-teal-500/25 bg-teal-500/[0.08] px-4 py-3 text-sm text-teal-100/95"
            role="status"
          >
            <Loader2 className="h-4 w-4 shrink-0 animate-spin text-teal-400" />
            {loading}
          </div>
        ) : null}

        {success ? (
          <div
            className="flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-100/95"
            role="status"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            <span>{success}</span>
          </div>
        ) : null}

        {error ? (
          <div
            className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-100/95"
            role="alert"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
            <span>{error}</span>
          </div>
        ) : null}

        <div>
          <label
            htmlFor="signup-username"
            className="mb-1.5 block text-xs font-medium tracking-wide text-stone-400"
          >
            Username
          </label>
          <div className="group relative">
            <User
              className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-stone-500 transition-colors group-focus-within:text-teal-400"
              aria-hidden
            />
            <input
              id="signup-username"
              className="w-full rounded-xl border border-white/10 bg-stone-900/55 py-3 pl-11 pr-3.5 text-[15px] text-stone-100 placeholder:text-stone-600 outline-none transition focus:border-teal-400/45 focus:ring-2 focus:ring-teal-400/15 disabled:opacity-50"
              type="text"
              autoComplete="username"
              placeholder="Choose a username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              disabled={busy}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="signup-email"
            className="mb-1.5 block text-xs font-medium tracking-wide text-stone-400"
          >
            Email
          </label>
          <div className="group relative">
            <Mail
              className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-stone-500 transition-colors group-focus-within:text-teal-400"
              aria-hidden
            />
            <input
              id="signup-email"
              className="w-full rounded-xl border border-white/10 bg-stone-900/55 py-3 pl-11 pr-3.5 text-[15px] text-stone-100 placeholder:text-stone-600 outline-none transition focus:border-teal-400/45 focus:ring-2 focus:ring-teal-400/15 disabled:opacity-50"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={busy}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="signup-password"
            className="mb-1.5 block text-xs font-medium tracking-wide text-stone-400"
          >
            Password
          </label>
          <div className="group relative">
            <Lock
              className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-stone-500 transition-colors group-focus-within:text-teal-400"
              aria-hidden
            />
            <input
              id="signup-password"
              className="w-full rounded-xl border border-white/10 bg-stone-900/55 py-3 pl-11 pr-3.5 text-[15px] text-stone-100 placeholder:text-stone-600 outline-none transition focus:border-teal-400/45 focus:ring-2 focus:ring-teal-400/15 disabled:opacity-50"
              type="password"
              autoComplete="new-password"
              placeholder="At least 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={busy}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="signup-phone"
            className="mb-1.5 block text-xs font-medium tracking-wide text-stone-400"
          >
            Phone
          </label>
          <div className="group relative">
            <Phone
              className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-stone-500 transition-colors group-focus-within:text-teal-400"
              aria-hidden
            />
            <input
              id="signup-phone"
              className="w-full rounded-xl border border-white/10 bg-stone-900/55 py-3 pl-11 pr-3.5 text-[15px] text-stone-100 placeholder:text-stone-600 outline-none transition focus:border-teal-400/45 focus:ring-2 focus:ring-teal-400/15 disabled:opacity-50"
              type="tel"
              autoComplete="tel"
              placeholder="+254 …"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              disabled={busy}
            />
          </div>
        </div>

        <button
          className="group relative mt-2 w-full overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-600/90 to-teal-600 py-3.5 text-[15px] font-semibold text-white shadow-lg shadow-violet-900/35 outline-none transition hover:brightness-110 focus-visible:ring-2 focus-visible:ring-violet-400/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--xp-void)] disabled:pointer-events-none disabled:opacity-60"
          type="submit"
          disabled={busy}
        >
          <span className="relative z-10">{busy ? "Please wait…" : "Create account"}</span>
          <span
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition group-hover:translate-x-full group-hover:opacity-100"
            style={{ transitionDuration: "600ms" }}
            aria-hidden
          />
        </button>
      </form>
    </AuthScaffold>
  );
};

export default Signup;
