import React, { useEffect, useState } from "react";
import { Eye, EyeOff, ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";
import type { AccountType } from "../types/marketplace";
import { PIBLogo } from "./PIBLogo";

interface AuthScreenProps {
  onLogin: (email: string) => void;
  onSignUp: (payload: {
    fullName: string;
    studentId: string;
    email: string;
    phone: string;
    accountType: AccountType;
  }) => void;
  onContinueAsGuest: () => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({
  onLogin,
  onSignUp,
  onContinueAsGuest,
}) => {
  const [showSplash, setShowSplash] = useState(true);
  const [mode, setMode] = useState<"login" | "signup">("login");

  // Login state
  const [loginEmail, setLoginEmail] = useState("kadek.arya@pib.ac.id");
  const [loginPassword, setLoginPassword] = useState("pibmarket2026");
  const [showLoginPw, setShowLoginPw] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [forgotSent, setForgotSent] = useState(false);
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");

  // Sign up state
  const [fullName, setFullName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [accountType, setAccountType] = useState<AccountType>("Student");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showSignUpPw, setShowSignUpPw] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#301078] via-[#4B20DF] to-[#301078] text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
        <div className="relative z-10 flex flex-col items-center text-center max-w-sm">
          <div className="mb-5 animate-bounce">
            <PIBLogo size="lg" light />
          </div>
          <p className="text-lg font-semibold tracking-wide text-[#FFB500]">
            Connect. Shop. Grow.
          </p>
          <p className="text-sm text-white/80 mt-2">
            Exclusive digital campus marketplace for PIB College
          </p>
          <button
            type="button"
            onClick={() => setShowSplash(false)}
            className="mt-8 px-6 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold transition-colors"
          >
            Enter Marketplace
          </button>
        </div>
      </div>
    );
  }

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!loginEmail.trim() || !loginEmail.includes("@")) {
      setErrorMsg("Please enter a valid campus or personal email address.");
      return;
    }
    if (loginPassword.length < 6) {
      setErrorMsg("Password must be at least 6 characters.");
      return;
    }
    onLogin(loginEmail.trim());
  };

  const handleSignUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (
      !fullName.trim() ||
      (accountType === "Student" && !studentId.trim()) ||
      !email.trim() ||
      !phone.trim()
    ) {
      setErrorMsg("Please complete all required campus profile fields.");
      return;
    }
    if (!email.includes("@")) {
      setErrorMsg("Please provide a valid email address.");
      return;
    }
    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg("Password and confirm password do not match.");
      return;
    }
    onSignUp({
      fullName,
      studentId: accountType === "Student" ? studentId.trim() : "",
      email,
      phone,
      accountType,
    });
  };

  return (
    <div className="min-h-screen bg-[#F9F7FF] flex flex-col lg:flex-row">
      {/* Left Brand Showcase on Desktop / Header on Mobile */}
      <div className="bg-gradient-to-br from-[#301078] via-[#4B20DF] to-[#5D33EC] text-white px-6 py-8 lg:w-5/12 lg:p-12 flex flex-col justify-between">
        <div>
          <PIBLogo size="md" light />
          <h1 className="mt-8 text-3xl lg:text-4xl font-extrabold leading-tight">
            Your Campus Marketplace
          </h1>
          <p className="mt-2 text-[#FFB500] font-semibold text-base">
            Connect. Shop. Grow.
          </p>
          <p className="mt-4 text-sm text-white/85 leading-relaxed max-w-md">
            Buy homemade snacks, official merchandise, stationery, and creative student services from verified PIB College members.
          </p>
        </div>

        <div className="hidden lg:flex flex-col gap-3 mt-10 pt-8 border-t border-white/15">
          <div className="flex items-center gap-3 text-sm text-white/90">
            <ShieldCheck className="w-5 h-5 text-[#FFB500] shrink-0" />
            <span>Verified PIB Students, Lecturers & Campus Staff</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-white/90">
            <CheckCircle2 className="w-5 h-5 text-[#FFB500] shrink-0" />
            <span>Free campus hand-off delivery & flexible COD / QRIS</span>
          </div>
        </div>
      </div>

      {/* Right Auth Form */}
      <div className="flex-1 flex items-center justify-center p-5 sm:p-8 lg:p-12">
        <div className="w-full max-w-md bg-white rounded-3xl border border-[#EDE5FF] shadow-sm p-6 sm:p-8">
          <div className="grid grid-cols-2 gap-1 p-1 bg-[#F9F7FF] rounded-xl mb-6">
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setErrorMsg(null);
              }}
              className={`min-h-[42px] rounded-lg text-sm font-bold transition-colors ${
                mode === "login"
                  ? "bg-white text-[#4B20DF] shadow-xs"
                  : "text-[#77718F] hover:text-[#25232D]"
              }`}
            >
              Log In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("signup");
                setErrorMsg(null);
              }}
              className={`min-h-[42px] rounded-lg text-sm font-bold transition-colors ${
                mode === "signup"
                  ? "bg-white text-[#4B20DF] shadow-xs"
                  : "text-[#77718F] hover:text-[#25232D]"
              }`}
            >
              Sign Up
            </button>
          </div>

          {errorMsg && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700">
              {errorMsg}
            </div>
          )}

          {mode === "login" ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#25232D] mb-1.5">
                  Campus Email
                </label>
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="name@pib.ac.id"
                  className="w-full h-11 px-3.5 rounded-xl border border-[#EDE5FF] bg-[#F9F7FF]/50 text-sm text-[#25232D] focus:bg-white focus:border-[#4B20DF] outline-none transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#25232D] mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showLoginPw ? "text" : "password"}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full h-11 pl-3.5 pr-11 rounded-xl border border-[#EDE5FF] bg-[#F9F7FF]/50 text-sm text-[#25232D] focus:bg-white focus:border-[#4B20DF] outline-none transition-colors"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPw((v) => !v)}
                    aria-label={showLoginPw ? "Hide password" : "Show password"}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[38px] min-w-[38px] flex items-center justify-center text-[#77718F] hover:text-[#25232D]"
                  >
                    {showLoginPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <label className="inline-flex items-center gap-2 text-[#25232D] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 accent-[#4B20DF] rounded"
                  />
                  <span>Remember me</span>
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setForgotEmail(loginEmail);
                    setForgotSent(false);
                    setShowForgotModal(true);
                  }}
                  className="font-semibold text-[#4B20DF] hover:underline"
                >
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-[#4B20DF] hover:bg-[#301078] text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-md shadow-[#4B20DF]/20 transition-colors"
              >
                <span>Log In to PIBMarket</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleSignUpSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#25232D] mb-1">
                  Account Type
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(["Student", "Lecturer", "Staff"] as AccountType[]).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setAccountType(type)}
                      className={`min-h-[40px] rounded-xl text-xs font-bold border transition-colors ${
                        accountType === type
                          ? "bg-[#4B20DF] text-white border-[#4B20DF]"
                          : "bg-[#F9F7FF] text-[#77718F] border-[#EDE5FF] hover:text-[#25232D]"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div
                className={
                  accountType === "Student"
                    ? "grid grid-cols-1 sm:grid-cols-2 gap-3"
                    : ""
                }
              >
                <div>
                  <label className="block text-xs font-semibold text-[#25232D] mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Kadek Arya"
                    className="w-full h-10 px-3 rounded-xl border border-[#EDE5FF] bg-[#F9F7FF]/50 text-sm focus:bg-white focus:border-[#4B20DF] outline-none"
                    required
                  />
                </div>
                {accountType === "Student" && (
                  <div>
                    <label className="block text-xs font-semibold text-[#25232D] mb-1">
                      Student ID / NIM
                    </label>
                    <input
                      type="text"
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                      placeholder="2401030042"
                      className="w-full h-10 px-3 rounded-xl border border-[#EDE5FF] bg-[#F9F7FF]/50 text-sm tabular-nums focus:bg-white focus:border-[#4B20DF] outline-none"
                      required
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#25232D] mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@pib.ac.id"
                    className="w-full h-10 px-3 rounded-xl border border-[#EDE5FF] bg-[#F9F7FF]/50 text-sm focus:bg-white focus:border-[#4B20DF] outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#25232D] mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+62 812..."
                    className="w-full h-10 px-3 rounded-xl border border-[#EDE5FF] bg-[#F9F7FF]/50 text-sm tabular-nums focus:bg-white focus:border-[#4B20DF] outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#25232D] mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showSignUpPw ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Min 6 chars"
                      className="w-full h-10 pl-3 pr-9 rounded-xl border border-[#EDE5FF] bg-[#F9F7FF]/50 text-sm focus:bg-white focus:border-[#4B20DF] outline-none"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowSignUpPw((v) => !v)}
                      aria-label="Toggle password visibility"
                      className="absolute right-1 top-1/2 -translate-y-1/2 p-1.5 text-[#77718F]"
                    >
                      {showSignUpPw ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#25232D] mb-1">
                    Confirm Password
                  </label>
                  <input
                    type={showSignUpPw ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repeat password"
                    className="w-full h-10 px-3 rounded-xl border border-[#EDE5FF] bg-[#F9F7FF]/50 text-sm focus:bg-white focus:border-[#4B20DF] outline-none"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-[#4B20DF] hover:bg-[#301078] text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-md shadow-[#4B20DF]/20 transition-colors mt-1"
              >
                <span>Create PIBMarket Account</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          <div className="mt-5 pt-5 border-t border-[#EDE5FF]">
            <button
              type="button"
              onClick={onContinueAsGuest}
              className="w-full h-11 rounded-xl border border-[#EDE5FF] bg-[#F9F7FF] hover:bg-[#EDE5FF]/60 text-[#301078] font-semibold text-sm transition-colors"
            >
              Continue as Guest
            </button>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div
          className="fixed inset-0 z-50 bg-[#25232D]/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowForgotModal(false)}
        >
          <div
            className="w-full max-w-sm bg-white rounded-3xl p-6 border border-[#EDE5FF] shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-lg font-bold text-[#25232D]">Reset Password</h2>
            <p className="text-xs text-[#77718F] mt-1">
              Enter your PIB College email to receive a password reset link.
            </p>
            {forgotSent ? (
              <div className="mt-4 p-3.5 rounded-2xl bg-[#EDE5FF]/60 text-xs font-medium text-[#301078]">
                Reset instructions have been sent to <strong>{forgotEmail}</strong>.
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="name@pib.ac.id"
                  className="w-full h-11 px-3.5 rounded-xl border border-[#EDE5FF] text-sm outline-none focus:border-[#4B20DF]"
                />
                <button
                  type="button"
                  onClick={() => setForgotSent(true)}
                  className="w-full h-11 rounded-xl bg-[#4B20DF] text-white font-bold text-sm"
                >
                  Send Reset Link
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={() => setShowForgotModal(false)}
              className="w-full mt-3 h-10 rounded-xl text-xs font-semibold text-[#77718F] hover:text-[#25232D]"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
