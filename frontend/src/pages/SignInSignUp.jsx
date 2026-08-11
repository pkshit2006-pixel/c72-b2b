import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "../i18n";
import { useAuth } from "../context/AuthContext";

export default function SignInSignUp() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { login, signup } = useAuth();

  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [signupSuccess, setSignupSuccess] = useState(false);

  // Auto-dismiss signup success banner after 5 seconds
  useEffect(() => {
    if (signupSuccess) {
      const timer = setTimeout(() => setSignupSuccess(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [signupSuccess]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  // LOGIN
  const handleSignIn = async (e) => {
    e.preventDefault();
    // Client-side validation
    if (!form.email) { setError(t("forgotPassword.emailRequired")); return; }
    if (!/\S+@\S+\.\S+/.test(form.email)) { setError(t("forgotPassword.invalidEmail")); return; }
    if (!form.password) { setError("Password is required"); return; }
    setError("");
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/user-dashboard");
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  // SIGNUP
  const handleSignUp = async (e) => {
    e.preventDefault();
    if (!form.name) { setError("Name is required"); return; }
    if (!form.email) { setError(t("forgotPassword.emailRequired")); return; }
    if (!/\S+@\S+\.\S+/.test(form.email)) { setError(t("forgotPassword.invalidEmail")); return; }
    if (!form.phone) { setError("Phone number is required"); return; }
    if (!form.password) { setError("Password is required"); return; }
    setError("");
    setLoading(true);
    try {
      await signup(form);
      setSignupSuccess(true);
      setIsLogin(true);
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface px-4">

      {/* OUTER CARD */}
      <div className="w-full max-w-6xl h-[85vh] rounded-2xl overflow-hidden shadow-2xl">

        <main className="h-full flex flex-col md:flex-row items-stretch">

          {/* LEFT SIDE */}
          <section className="hidden md:flex md:w-1/2 bg-primary relative flex-col justify-between p-10 overflow-hidden">
            
            {/* Decorative */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary-container opacity-10 rounded-full blur-3xl -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-fixed opacity-5 rounded-full blur-3xl -ml-48 -mb-48"></div>

            {/* Content */}
            <div className="relative z-10">
              <div className="mb-10">
                <span className="text-secondary-fixed-dim text-xs uppercase tracking-[0.2em] mb-4 block">
                  {t("auth.digitalFrontier")}
                </span>
                <h1 className="text-4xl font-bold text-white leading-tight">
                  {t("auth.yourCompletePlatform")}
                </h1>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-white font-medium text-lg mb-1">
                    {t("auth.omnichannelTitle")}
                  </h3>
                  <p className="text-white/80 text-sm">
                    {t("auth.omnichannelDesc")}
                  </p>
                </div>

                <div>
                  <h3 className="text-white font-medium text-lg mb-1">
                    {t("auth.automatedTitle")}
                  </h3>
                  <p className="text-white/80 text-sm">
                    {t("auth.automatedDesc")}
                  </p>
                </div>

                <div>
                  <h3 className="text-white font-medium text-lg mb-1">
                    {t("auth.secureTitle")}
                  </h3>
                  <p className="text-white/80 text-sm">
                    {t("auth.secureDesc")}
                  </p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="relative z-10 mt-auto pt-10">
              <div className="p-5 rounded-xl bg-white/5 backdrop-blur-md border border-white/10">
                <p className="text-white/80 text-sm italic">
                  {t("auth.testimonialQuote")}
                </p>
              </div>
            </div>

            {/* Pattern */}
            <div
              className="absolute inset-0 z-0 opacity-10"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.1) 1px, transparent 0)",
                backgroundSize: "32px 32px",
              }}
            ></div>
          </section>

          {/* RIGHT SIDE */}
          <section className="w-full md:w-1/2 bg-surface flex flex-col justify-center items-center p-0">

            {/* INNER CONTENT (PADDING MOVED HERE) */}
            <div className="w-full max-w-md px-8 py-10">

              {/* Header */}
              <div className="flex justify-between items-center mb-10">
                <div className="text-2xl font-extrabold text-primary tracking-tighter">
                  LocalBoost
                </div>
              </div>

              {/* Signup Success Banner */}
              {signupSuccess && (
                <div className="flex items-center gap-2 p-4 bg-[#E1F5EE] border border-[#1DB887]/30 rounded-lg mb-4 animate-in fade-in duration-300">
                  <span className="material-symbols-outlined text-[#1DB887]">check_circle</span>
                  <div>
                    <p className="text-sm font-semibold text-[#0F6E56] font-['Inter']">Account created!</p>
                    <p className="text-xs text-[#0F6E56] font-['Inter']">Check your email to verify your account before signing in.</p>
                  </div>
                </div>
              )}

              {/* Title */}
              <div className="mb-6">
                <h2 className="text-3xl font-bold text-primary mb-2">
                  {isLogin ? t("auth.welcomeBack") : t("auth.createAccount")}
                </h2>
                <p className="text-on-surface-variant text-sm">
                  {isLogin
                    ? t("auth.enterCredentials")
                    : t("auth.fillDetails")}
                </p>
              </div>

              <form
                className="space-y-5"
                onSubmit={isLogin ? handleSignIn : handleSignUp}
              >

                {!isLogin && (
                  <>
                    <input
                      name="name"
                      placeholder={t("auth.fullName")}
                      onChange={handleChange}
                      required
                      className="w-full h-12 px-4 rounded-lg bg-surface-container-lowest"
                    />

                    <input
                      name="phone"
                      placeholder={t("auth.phoneNumber")}
                      onChange={handleChange}
                      required
                      className="w-full h-12 px-4 rounded-lg bg-surface-container-lowest"
                    />
                  </>
                )}

                <input
                  type="email"
                  name="email"
                  placeholder={t("auth.emailAddress")}
                  onChange={handleChange}
                  required
                  className="w-full h-12 px-4 rounded-lg bg-surface-container-lowest"
                />

                <input
                  type="password"
                  name="password"
                  placeholder={t("auth.password")}
                  onChange={handleChange}
                  required
                  className="w-full h-12 px-4 rounded-lg bg-surface-container-lowest"
                />

                {/* Forgot password link (Sign In only) */}
                {isLogin && (
                  <div className="flex justify-end -mt-2 mb-1">
                    <button
                      type="button"
                      onClick={() => navigate('/forgot-password')}
                      className="text-sm text-[#1DB887] hover:underline font-medium font-['Inter']"
                    >
                      {t("forgotPassword.linkLabel")}
                    </button>
                  </div>
                )}

                {/* Error message */}
                {error && (
                  <div className="flex items-center gap-2 p-3 bg-[#FEE2E2] border border-[#E24B4A]/20 rounded-lg">
                    <span className="material-symbols-outlined text-[#E24B4A] text-base">error</span>
                    <p className="text-sm text-[#E24B4A] font-['Inter']">{error}</p>
                  </div>
                )}

                {/* Submit button with loading state */}
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-3.5 rounded-xl font-bold text-base font-['Bricolage_Grotesque'] text-white transition-all
                    ${loading ? 'bg-[#17A077] cursor-not-allowed' : 'bg-secondary hover:bg-[#17A077] hover:-translate-y-0.5'}`}
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                      </svg>
                      {isLogin ? 'Signing In...' : 'Creating Account...'}
                    </span>
                  ) : (isLogin ? t("auth.signInButton") : t("auth.signUpButton"))}
                </button>
              </form>

              {/* Toggle */}
              <p className="mt-6 text-sm text-center text-on-surface-variant">
                {isLogin
                  ? t("auth.noAccount")
                  : t("auth.haveAccount")}
                <button
                  onClick={() => { setIsLogin(!isLogin); setError(""); setSignupSuccess(false); }}
                  className="ml-1 text-primary font-bold"
                >
                  {isLogin ? t("auth.createAccountLink") : t("auth.loginLink")}
                </button>
              </p>
            </div>
          </section>

        </main>
      </div>
    </div>
  );
}
