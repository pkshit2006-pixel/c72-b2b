import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from '../i18n';

function getStrength(password) {
  if (!password) return { level: 0, label: '' };
  if (password.length < 5) return { level: 1, label: 'weak' };
  if (password.length < 8) return { level: 2, label: 'fair' };
  if (password.length >= 12 || (password.length >= 8 && /[^a-zA-Z0-9]/.test(password))) return { level: 4, label: 'strong' };
  return { level: 3, label: 'good' };
}

const strengthColors = { 1: '#E24B4A', 2: '#F59E0B', 3: '#1DB887', 4: '#1DB887' };

export default function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState('');
  const [tokenValid, setTokenValid] = useState(true);
  const [confirmTouched, setConfirmTouched] = useState(false);

  const strength = getStrength(password);
  const passwordsMatch = password === confirm;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password.length < 8) { setError(t('resetPassword.tooShort')); return; }
    if (password !== confirm) { setError(t('resetPassword.noMatch')); return; }
    setError('');
    setLoading(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/auth/reset-password/${token}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      if (res.status === 400 || res.status === 401) {
        setTokenValid(false);
        return;
      }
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
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#1DB887] opacity-10 rounded-full blur-3xl -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#1B2A5E] opacity-5 rounded-full blur-3xl -ml-48 -mb-48"></div>
            <div className="relative z-10 flex flex-col items-start justify-center flex-1">
              <div className="text-2xl font-extrabold text-white tracking-tighter font-['Bricolage_Grotesque'] mb-16">
                LocalBoost
              </div>
              <div className="flex flex-col items-center w-full">
                <div className="w-20 h-20 rounded-full bg-[#1DB887]/15 flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-[48px] text-[#1DB887]">lock</span>
                </div>
                <h2 className="text-[22px] font-bold text-white font-['Bricolage_Grotesque'] mb-3 text-center">
                  {t('resetPassword.title')}
                </h2>
                <p className="text-[14px] text-white/60 font-['Inter'] text-center max-w-[260px] leading-relaxed">
                  {t('resetPassword.subtitle')}
                </p>
              </div>
            </div>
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

              {/* EXPIRED TOKEN STATE */}
              {!tokenValid && (
                <div className="text-center">
                  <div className="w-[72px] h-[72px] rounded-full bg-red-50 flex items-center justify-center mx-auto mb-6">
                    <span className="material-symbols-outlined text-[40px] text-[#E24B4A]">error</span>
                  </div>
                  <h2 className="text-[28px] font-extrabold text-[#1B2A5E] font-['Bricolage_Grotesque'] mb-3">
                    {t('resetPassword.expiredTitle')}
                  </h2>
                  <p className="text-[14px] text-[#6B7A99] font-['Inter'] leading-[1.7] mb-8">
                    {t('resetPassword.expiredBody')}
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate('/forgot-password')}
                    className="w-full py-3 bg-[#1DB887] text-white font-bold text-[15px] font-['Bricolage_Grotesque'] rounded-lg hover:bg-[#17A077] transition-colors"
                  >
                    {t('resetPassword.requestNew')}
                  </button>
                </div>
              )}

              {/* SUCCESS STATE */}
              {tokenValid && showSuccess && (
                <div className="text-center">
                  <div className="w-[72px] h-[72px] rounded-full bg-[#E1F5EE] flex items-center justify-center mx-auto mb-6">
                    <span className="material-symbols-outlined text-[40px] text-[#1DB887]">check_circle</span>
                  </div>
                  <h2 className="text-[28px] font-extrabold text-[#1B2A5E] font-['Bricolage_Grotesque'] mb-3">
                    {t('resetPassword.successTitle')}
                  </h2>
                  <p className="text-[14px] text-[#6B7A99] font-['Inter'] leading-[1.7] mb-8">
                    {t('resetPassword.successBody')}
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate('/sign-in')}
                    className="w-full py-3 bg-[#1DB887] text-white font-bold text-[15px] font-['Bricolage_Grotesque'] rounded-lg hover:bg-[#17A077] transition-colors flex items-center justify-center gap-2"
                  >
                    {t('resetPassword.signInNow')} →
                  </button>
                </div>
              )}

              {/* FORM STATE */}
              {tokenValid && !showSuccess && (
                <>
                  <button
                    type="button"
                    onClick={() => navigate('/sign-in')}
                    className="flex items-center gap-1.5 text-[14px] text-[#6B7A99] hover:text-[#1B2A5E] font-['Inter'] font-medium mb-8 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                    {t('forgotPassword.backToSignIn')}
                  </button>

                  <h2 className="text-[32px] font-extrabold text-[#1B2A5E] font-['Bricolage_Grotesque'] mb-2">
                    {t('resetPassword.title')}
                  </h2>
                  <p className="text-[15px] text-[#6B7A99] font-['Inter'] mb-8">
                    {t('resetPassword.subtitle')}
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* New Password */}
                    <div>
                      <label className="block text-[13px] font-medium text-[#1B2A5E] font-['Inter'] mb-1.5">
                        {t('resetPassword.newPasswordLabel')}
                      </label>
                      <div className="relative">
                        <input
                          type={showPass ? 'text' : 'password'}
                          value={password}
                          onChange={(e) => { setPassword(e.target.value); setError(''); }}
                          className="w-full px-4 py-3 pr-11 bg-white rounded-lg border-[1.5px] border-[#1B2A5E]/15 font-['Inter'] text-[15px] text-[#1B2A5E] outline-none focus:border-[#1DB887] focus:shadow-[0_0_0_3px_rgba(29,184,135,0.12)] transition-all"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPass(!showPass)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7A99] hover:text-[#1B2A5E] transition-colors"
                        >
                          <span className="material-symbols-outlined text-[20px]">
                            {showPass ? 'visibility_off' : 'visibility'}
                          </span>
                        </button>
                      </div>
                      {/* Strength Indicator */}
                      {password && (
                        <div className="flex items-center gap-2 mt-2">
                          <div className="flex gap-1 flex-1">
                            {[1, 2, 3, 4].map((i) => (
                              <div
                                key={i}
                                className="h-1 flex-1 rounded-full transition-colors"
                                style={{ backgroundColor: i <= strength.level ? strengthColors[strength.level] : '#E0E4EF' }}
                              />
                            ))}
                          </div>
                          {strength.label && (
                            <span
                              className="text-[11px] font-medium font-['Inter']"
                              style={{ color: strengthColors[strength.level] }}
                            >
                              {t(`resetPassword.strength.${strength.label}`)}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Confirm Password */}
                    <div>
                      <label className="block text-[13px] font-medium text-[#1B2A5E] font-['Inter'] mb-1.5">
                        {t('resetPassword.confirmLabel')}
                      </label>
                      <div className="relative">
                        <input
                          type={showConfirm ? 'text' : 'password'}
                          value={confirm}
                          onChange={(e) => { setConfirm(e.target.value); setConfirmTouched(true); setError(''); }}
                          className={`w-full px-4 py-3 pr-11 bg-white rounded-lg font-['Inter'] text-[15px] text-[#1B2A5E] outline-none transition-all ${
                            confirmTouched && !passwordsMatch
                              ? 'border-[1.5px] border-[#E24B4A] focus:border-[#E24B4A]'
                              : 'border-[1.5px] border-[#1B2A5E]/15 focus:border-[#1DB887] focus:shadow-[0_0_0_3px_rgba(29,184,135,0.12)]'
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirm(!showConfirm)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7A99] hover:text-[#1B2A5E] transition-colors"
                        >
                          <span className="material-symbols-outlined text-[20px]">
                            {showConfirm ? 'visibility_off' : 'visibility'}
                          </span>
                        </button>
                      </div>
                      {confirmTouched && !passwordsMatch && (
                        <p className="mt-1.5 text-[12px] text-[#E24B4A] font-['Inter']">{t('resetPassword.noMatch')}</p>
                      )}
                    </div>

                    {/* Error */}
                    {error && (
                      <div className="flex items-center gap-2 p-3 bg-[#FEE2E2] border border-[#E24B4A]/20 rounded-lg">
                        <span className="material-symbols-outlined text-[#E24B4A] text-base">error</span>
                        <p className="text-sm text-[#E24B4A] font-['Inter']">{error}</p>
                      </div>
                    )}

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={loading || !passwordsMatch || password.length < 8}
                      className={`w-full py-3.5 rounded-lg font-bold text-[16px] font-['Bricolage_Grotesque'] text-white transition-all ${
                        loading || !passwordsMatch || password.length < 8
                          ? 'bg-[#17A077]/60 cursor-not-allowed'
                          : 'bg-[#1DB887] hover:bg-[#17A077] hover:-translate-y-[1px]'
                      }`}
                    >
                      {loading ? (
                        <span className="flex items-center justify-center gap-2">
                          <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                          </svg>
                          {t('resetPassword.updating')}
                        </span>
                      ) : t('resetPassword.submitBtn')}
                    </button>
                  </form>
                </>
              )}

            </div>
          </section>

        </main>
      </div>
    </div>
  );
}
