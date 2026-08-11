import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTranslation } from "../i18n";

export default function VerifyEmail() {
  const { token } = useParams();
  const navigate = useNavigate();
  const hasCalled = useRef(false);
  const { t } = useTranslation();

  const [loading, setLoading] = useState(true);
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState(null);
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    if (hasCalled.current) return;
    hasCalled.current = true;

    const verify = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/auth/verify-email/${token}`
        );
        const data = await res.json();
        if (res.ok) {
          setVerified(true);
          let count = 3;
          const interval = setInterval(() => {
            count--;
            setCountdown(count);
            if (count === 0) {
              clearInterval(interval);
              navigate("/sign-in");
            }
          }, 1000);
        } else {
          setError(data.message || "Verification failed. The link may have expired.");
        }
      } catch {
        setError("Could not connect to the server. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    verify();
  }, [token, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F4F6FB] px-4">
      <div className="bg-white rounded-[20px] shadow-[0_20px_60px_rgba(27,42,94,0.12)] max-w-[480px] w-full p-12 text-center">

        {/* LOADING STATE */}
        {loading && (
          <>
            <div className="mx-auto mb-6 w-16 h-16 rounded-full border-4 border-[#1DB887]/20 border-t-[#1DB887] animate-spin"></div>
            <h2 className="text-[22px] font-bold text-[#1B2A5E] font-['Bricolage_Grotesque'] mb-2">
              {t("verifyEmail.verifying")}
            </h2>
            <p className="text-[14px] text-[#6B7A99] font-['Inter']">
              {t("verifyEmail.verifyingSubtext")}
            </p>
          </>
        )}

        {/* SUCCESS STATE */}
        {!loading && verified && (
          <>
            <div className="w-[72px] h-[72px] rounded-full bg-[#E1F5EE] flex items-center justify-center mx-auto mb-6">
              <span className="material-symbols-outlined text-[36px] text-[#1DB887]">check_circle</span>
            </div>
            <h2 className="text-[28px] font-extrabold text-[#1B2A5E] font-['Bricolage_Grotesque'] mb-3">
              {t("verifyEmail.successTitle")}
            </h2>
            <p className="text-[14px] text-[#6B7A99] font-['Inter'] leading-[1.7] mb-2">
              {t("verifyEmail.successBody")}
            </p>
            <p className="text-[13px] text-[#6B7A99] font-['Inter'] mb-6">
              {t("verifyEmail.redirecting")} <span className="font-bold text-[#1B2A5E] font-['JetBrains_Mono']">{countdown}</span>...
            </p>
            <button
              type="button"
              onClick={() => navigate("/sign-in")}
              className="w-full py-3 bg-[#1DB887] text-white font-bold text-[15px] font-['Bricolage_Grotesque'] rounded-lg hover:bg-[#17A077] transition-colors flex items-center justify-center gap-2"
            >
              {t("verifyEmail.signInNow")} →
            </button>
          </>
        )}

        {/* ERROR STATE */}
        {!loading && error && (
          <>
            <div className="w-[72px] h-[72px] rounded-full bg-red-50 flex items-center justify-center mx-auto mb-6">
              <span className="material-symbols-outlined text-[36px] text-[#E24B4A]">error</span>
            </div>
            <h2 className="text-[28px] font-extrabold text-[#1B2A5E] font-['Bricolage_Grotesque'] mb-3">
              {t("verifyEmail.failTitle")}
            </h2>
            <p className="text-[14px] text-[#6B7A99] font-['Inter'] leading-[1.7] mb-6">
              {error}
            </p>
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => navigate("/resend-verification")}
                className="w-full py-3 bg-[#1DB887] text-white font-bold text-[15px] font-['Bricolage_Grotesque'] rounded-lg hover:bg-[#17A077] transition-colors"
              >
                {t("verifyEmail.requestNew")}
              </button>
              <button
                type="button"
                onClick={() => navigate("/sign-in")}
                className="w-full py-3 bg-transparent text-[#1B2A5E] font-bold text-[15px] font-['Bricolage_Grotesque'] rounded-lg border-[1.5px] border-[#1B2A5E]/15 hover:bg-[#F4F6FB] transition-colors"
              >
                {t("verifyEmail.backToSignIn")}
              </button>
            </div>
          </>
        )}

      </div>
    </div>
  );
}
