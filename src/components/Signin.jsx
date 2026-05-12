import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Loader2, Lock, Mail, AlertCircle } from "lucide-react";
import { AuthScaffold } from "./AuthScaffold";

const Signin = () => {
  const [loading, setLoading] = useState("");
  const [error, setError] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const busy = Boolean(loading);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading("Signing you in…");
    try {
      const data = new FormData();
      data.append("email", email);
      data.append("password", password);

      const response = await axios.post(
        "http://johnson.alwaysdata.net/api/signin",
        data
      );

      setLoading("");

      if (response.data.user) {
        localStorage.setItem("user", JSON.stringify(response.data.user));
        navigate("/app");
      } else {
        setError(response.data.Message || "Could not sign in.");
      }
    } catch (err) {
      setLoading("");
      const msg =
        err.response?.data?.message ||
        err.response?.data?.Message ||
        err.message ||
        "Something went wrong. Try again.";
      setError(msg);
    }
  };

  return (
    <AuthScaffold
      title="Welcome back"
      subtitle="Sign in to continue to your dashboard."
      footer={
        <p className="text-sm text-stone-500">
          New here?{" "}
          <Link
            to="/signup"
            className="font-semibold text-teal-400 underline-offset-4 transition hover:text-teal-300 hover:underline"
          >
            Create an account
          </Link>
        </p>
      }
    >
      <form onSubmit={submit} className="space-y-5">
        {loading ? (
          <div
            className="flex items-center gap-3 rounded-xl border border-teal-500/25 bg-teal-500/[0.08] px-4 py-3 text-sm text-teal-100/95"
            role="status"
          >
            <Loader2 className="h-4 w-4 shrink-0 animate-spin text-teal-400" />
            {loading}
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
            htmlFor="signin-email"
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
              id="signin-email"
              className="w-full rounded-xl border border-white/10 bg-stone-900/55 py-3 pl-11 pr-3.5 text-[15px] text-stone-100 placeholder:text-stone-600 outline-none transition focus:border-teal-400/45 focus:ring-2 focus:ring-teal-400/15 disabled:opacity-50"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              required
              disabled={busy}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="signin-password"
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
              id="signin-password"
              className="w-full rounded-xl border border-white/10 bg-stone-900/55 py-3 pl-11 pr-3.5 text-[15px] text-stone-100 placeholder:text-stone-600 outline-none transition focus:border-teal-400/45 focus:ring-2 focus:ring-teal-400/15 disabled:opacity-50"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              required
              disabled={busy}
            />
          </div>
        </div>

        <button
          className="group relative mt-2 w-full overflow-hidden rounded-xl bg-gradient-to-r from-teal-600 via-teal-500 to-sky-600 py-3.5 text-[15px] font-semibold text-white shadow-lg shadow-teal-900/30 outline-none transition hover:brightness-110 focus-visible:ring-2 focus-visible:ring-teal-400/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--xp-void)] disabled:pointer-events-none disabled:opacity-60"
          type="submit"
          disabled={busy}
        >
          <span className="relative z-10">{busy ? "Please wait…" : "Sign in"}</span>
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

export default Signin;
