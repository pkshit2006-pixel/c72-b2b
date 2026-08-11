import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../i18n';

export default function ForgotPassword() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) { setError(t('forgotPassword.emailRequired')); return; }
    if (!/\S+@\S+\.\S+/.test(email)) { setError(t('forgotPassword.invalidEmail')); return; }
    setError('');
    setLoading(true);
    try {
      await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      setShowSuccess(true);
    } catch (err) {
      setError(t('forgotPassword.error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface px-4">
      <div className="w-full max-w-6xl h-[85vh] rounded-2xl overflow-hidden shadow-2xl">
        <main className="h-full flex flex-col md:flex-row items-stretch">

          {/* LEFT PANEL */}
          <section className="hidden md:flex md:w-1/2 bg-[#1B2A5E] relative flex-col justify-between p-10 overflow-hidden">
            {/* Decorative */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#1DB887] opacity-10 rounded-full blur-3xl -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#1B2A5E] opacity-5 rounded-full blur-3xl -ml-48 -mb-48"></div>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-start justify-center flex-1">
              <div className="text-2xl font-extrabold text-white tracking-tighter font-['Bricolage_Grotesque'] mb-16">
                LocalBoost
              </div>

              <div className="flex flex-col items-center w-full">
                <div className="w-20 h-20 rounded-full bg-[#1DB887]/15 flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-[48px] text-[#1DB887]">lock_reset</span>
                </div>
                <h2 className="text-[22px] font-bold text-white font-['Bricolage_Grotesque'] mb-3 text-center">
                  Account Recovery
                </h2>
                <p className="text-[14px] text-white/60 font-['Inter'] text-center max-w-[260px] leading-relaxed">
                  Enter your registered email address and we'll send you a secure link to reset your password.
                </p>
              </div>
            </div>

            {/* Pattern */}
            <div
              className="absolute inset-0 z-0 opacity-10"
              style={{
                backgroundImage: "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.1) 1px, transparent 0)",
                backgroundSize: "32px 32px",
              }}
            ></div>
          </section>

          {/* RIGHT PANEL */}
          <section className="w-full md:w-1/2 bg-surface flex flex-col justify-center items-center p-0">
            <div className="w-full max-w-md px-8 py-10">

              {/* Back link */}
              <button
                type="button"
                onClick={() => navigate('/sign-in')}
                className="flex items-center gap-1.5 text-[14px] text-[#6B7A99] hover:text-[#1B2A5E] font-['Inter'] font-medium mb-8 transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                {t('forgotPassword.backToSignIn')}
              </button>

              {!showSuccess ? (
                <>
                  {/* Heading */}
                  <h2 className="text-[32px] font-extrabold text-[#1B2A5E] font-['Bricolage_Grotesque'] mb-2">
                    {t('forgotPassword.title')}
                  </h2>
                  <p className="text-[15px] text-[#6B7A99] font-['Inter'] mb-8">
                    {t('forgotPassword.subtitle')}
                  </p>

                  {/* Form */}
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-[13px] font-medium text-[#1B2A5E] font-['Inter'] mb-1.5">
                        {t('forgotPassword.emailLabel')}
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => { setEmail(e.target.value); setError(''); }}
                        placeholder={t('forgotPassword.emailPlaceholder')}
                        className={`w-full px-4 py-3 bg-white rounded-lg font-['Inter'] text-[15px] text-[#1B2A5E] placeholder:text-[#6B7A99]/50 outline-none transition-all ${
                          error
                            ? 'border-[1.5px] border-[#E24B4A] focus:border-[#E24B4A] focus:shadow-[0_0_0_3px_rgba(226,75,74,0.12)]'
                            : 'border-[1.5px] border-[#1B2A5E]/15 focus:border-[#1DB887] focus:shadow-[0_0_0_3px_rgba(29,184,135,0.12)]'
                        }`}
                      />
                      {error && (
                        <p className="mt-1.5 text-[12px] text-[#E24B4A] font-['Inter']">{error}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className={`w-full py-3.5 rounded-lg font-bold text-[16px] font-['Bricolage_Grotesque'] text-white transition-all ${
                        loading
                          ? 'bg-[#17A077] cursor-not-allowed'
                          : 'bg-[#1DB887] hover:bg-[#17A077] hover:-translate-y-[1px]'
                      }`}
                    >
                      {loading ? (
                        <span className="flex items-center justify-center gap-2">
                          <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                          </svg>
                          {t('forgotPassword.sending')}
                        </span>
                      ) : t('forgotPassword.submitBtn')}
                    </button>
                  </form>
                </>
              ) : (
                /* SUCCESS STATE */
                <div className="text-center">
                  <div className="w-[72px] h-[72px] rounded-full bg-[#E1F5EE] flex items-center justify-center mx-auto mb-6">
                    <span className="material-symbols-outlined text-[32px] text-[#1DB887]">mark_email_read</span>
                  </div>
                  <h2 className="text-[28px] font-extrabold text-[#1B2A5E] font-['Bricolage_Grotesque'] mb-3">
                    {t('forgotPassword.successTitle')}
                  </h2>
                  <p className="text-[14px] text-[#6B7A99] font-['Inter'] leading-[1.7] mb-5">
                    {t('forgotPassword.successBody')}
                    {' '}
                    <span className="font-bold text-[#1B2A5E]">{email}</span>
                  </p>

                  {/* Info box */}
                  <div className="bg-[#F4F6FB] rounded-[10px] p-4 border-l-4 border-[#1DB887] text-left mb-6">
                    <p className="text-[13px] text-[#6B7A99] font-['Inter']">
                      {t('forgotPassword.didntReceive')}{' '}
                      <button
                        type="button"
                        onClick={() => setShowSuccess(false)}
                        className="text-[#1DB887] underline font-medium hover:text-[#17A077]"
                      >
                        {t('forgotPassword.resendLink')}
                      </button>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate('/sign-in')}
                    className="w-full py-3 bg-[#1B2A5E] text-white font-bold text-[15px] font-['Bricolage_Grotesque'] rounded-lg hover:bg-[#142147] transition-colors"
                  >
                    {t('forgotPassword.backToSignIn')}
                  </button>
                </div>
              )}

            </div>
          </section>

        </main>
      </div>
    </div>
  );
}
