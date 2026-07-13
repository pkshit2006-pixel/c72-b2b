import { Link } from "react-router-dom";
import { useTranslation } from "../i18n";

export default function AccessDenied() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface px-4">
      <div className="max-w-md w-full bg-white dark:bg-surface-container rounded-2xl shadow-xl p-8 text-center border border-error/10">
        <div className="w-20 h-20 bg-error/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="material-symbols-outlined text-4xl text-error">lock</span>
        </div>
        
        <h1 className="text-3xl font-bold text-on-surface mb-2">403</h1>
        <h2 className="text-xl font-semibold text-on-surface mb-4">Access Denied</h2>
        
        <p className="text-on-surface-variant mb-8">
          You do not have permission to view this page. If you believe this is a mistake, please contact support.
        </p>

        <Link
          to="/"
          className="inline-flex items-center justify-center px-6 py-3 bg-primary text-white font-medium rounded-xl hover:opacity-90 transition-opacity"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
