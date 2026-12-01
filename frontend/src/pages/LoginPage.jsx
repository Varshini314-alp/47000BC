
import { useState } from "react";
import { useAuth } from "../contexts/AuthContext.jsx";

const ILLUSTRATION_URL =
  "https://static.vecteezy.com/system/resources/previews/003/689/228/non_2x/online-registration-or-sign-up-login-for-account-on-smartphone-app-user-interface-with-secure-password-mobile-application-for-ui-web-banner-access-cartoon-people-illustration-vector.jpg";

export default function LoginPage() {
  const { login } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);

    try {
      await login(username, password);
    } catch (err) {
      setError(err.message || "Sign in failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 p-4 sm:p-6 lg:p-8">

      <div className="pointer-events-none absolute -top-36 -left-36 h-96 w-96 rounded-full bg-blue-600/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-36 -bottom-36 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />

      <div className="relative z-10 grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-white/10 lg:grid-cols-2">

        {/* Left Panel */}
        <div className="flex flex-col justify-between bg-gradient-to-br from-blue-50 via-indigo-50 to-sky-100 p-7 sm:p-10">

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 shadow-md shadow-blue-600/25">
              <svg viewBox="0 0 48 48" fill="none" className="h-7 w-7">
                <path d="M12 18a6 6 0 1 1 12 0 6 6 0 0 1-12 0z" fill="white" />
                <path d="M34 16l8-4v16l-8-4V16z" fill="white" />
                <path d="M10 34c0-4.4 3.6-8 8-8h12c4.4 0 8 3.6 8 8" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>

            <div>
              <div className="text-lg font-bold tracking-tight text-slate-900">
                HRNEXA Attendance
              </div>
              <div className="text-xs font-medium text-blue-700">
                Smart Workforce &amp; Payroll Suite
              </div>
            </div>
          </div>

          <div className="my-6 overflow-hidden rounded-2xl bg-white p-3 shadow-md shadow-blue-900/5 ring-1 ring-blue-100">
            {!imgFailed ? (
              <img
                src={ILLUSTRATION_URL}
                alt="Secure account login illustration"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-60 w-full rounded-xl object-contain sm:h-72"
              />
            ) : (
              <div className="flex h-60 flex-col items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-indigo-100 p-6 text-center sm:h-72">
                <svg viewBox="0 0 120 120" fill="none" className="mb-3 h-28 w-28">
                  <rect x="28" y="14" width="64" height="92" rx="12" fill="#1e293b" />
                  <rect x="34" y="22" width="52" height="76" rx="8" fill="#eff6ff" />
                  <circle cx="60" cy="46" r="11" fill="#2563eb" />
                  <path d="M44 74c0-7.2 7.2-12 16-12s16 4.8 16 12" fill="#60a5fa" />
                  <rect x="46" y="82" width="28" height="6" rx="3" fill="#2563eb" />
                </svg>
                <p className="text-xs font-semibold text-slate-600">
                  Protected Admin Portal
                </p>
              </div>
            )}
          </div>

          <div className="space-y-2.5">
            <h2 className="text-base font-bold text-slate-900">
              Unified Attendance, Live CCTV &amp; Payroll
            </h2>

            <div className="flex flex-wrap gap-2">
              <FeatureBadge text="LBPH Face Recognition" />
              <FeatureBadge text="Daily Presence Overview" />
              <FeatureBadge text="Automated Payroll" />
            </div>
          </div>
        </div>

        {/* Right Login Panel */}
        <div className="flex flex-col justify-center bg-white p-7 sm:p-10 lg:p-12">

          <div className="mb-7">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Welcome back
            </h1>

            <p className="mt-1.5 text-sm text-slate-500">
              Sign in with your administrator credentials to open the dashboard.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Username */}
            <div className="space-y-1.5">
              <label
                htmlFor="username"
                className="block text-xs font-semibold tracking-wide text-slate-700 uppercase"
              >
                Username / Employee ID
              </label>

              <input
                id="username"
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username (e.g. 3096)"
                disabled={busy}
                className="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/15 disabled:cursor-not-allowed disabled:opacity-60"
              />
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label
                htmlFor="password"
                className="block text-xs font-semibold tracking-wide text-slate-700 uppercase"
              >
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  disabled={busy}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/50 py-2.5 pr-16 pl-3.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/15 disabled:cursor-not-allowed disabled:opacity-60"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute inset-y-0 right-3 flex cursor-pointer items-center text-xs font-semibold text-slate-500 hover:text-slate-800"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Sign In */}
            <button
              type="submit"
              disabled={busy}
              className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {busy && (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              )}

              <span>
                {busy ? "Signing in..." : "Sign In to Dashboard"}
              </span>
            </button>

          </form>

          <div className="mt-6 flex items-center justify-center gap-2 border-t border-slate-100 pt-5 text-xs text-slate-400">
            <span className="text-emerald-500">🔒</span>
            <span>Protected by Flask Session Authentication</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureBadge({ text }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-slate-700 shadow-xs ring-1 ring-blue-200/70">
      <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
      {text}
    </span>
  );
}
