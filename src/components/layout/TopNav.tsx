import { Page } from "@/pages/Index";
import Icon from "@/components/ui/icon";

interface Props {
  page: Page;
  navigate: (p: Page) => void;
}

const pageTitles: Partial<Record<Page, string>> = {
  services: "Services",
  request: "Request a Job",
  workers: "Workers",
  register: "Customer Sign Up",
  "register-worker": "Worker Sign Up",
  "customer-dashboard": "My Orders",
  "worker-dashboard": "My Dashboard",
};

export default function TopNav({ page, navigate }: Props) {
  const isHome = page === "home";
  const title = pageTitles[page];

  return (
    <header className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-md z-50 nav-blur px-4 h-16 flex items-center justify-between">
      {!isHome ? (
        <button
          onClick={() => navigate("home")}
          className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors"
        >
          <Icon name="ArrowLeft" size={18} className="text-gray-700" />
        </button>
      ) : (
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 hero-gradient rounded-xl flex items-center justify-center">
            <Icon name="Zap" size={16} className="text-white" />
          </div>
          <span className="font-extrabold text-brand-blue text-lg tracking-tight">Quick Job</span>
        </div>
      )}

      {title && !isHome ? (
        <span className="font-bold text-gray-900 text-base absolute left-1/2 -translate-x-1/2">{title}</span>
      ) : null}

      {isHome ? (
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate("customer-dashboard")}
            className="text-sm font-semibold text-brand-blue px-3 py-1.5 rounded-xl hover:bg-brand-blue-50 transition-colors"
          >
            Login
          </button>
          <button
            onClick={() => navigate("register")}
            className="btn-primary text-sm !px-3 !py-1.5"
          >
            Sign Up
          </button>
        </div>
      ) : (
        <div className="w-9" />
      )}
    </header>
  );
}
