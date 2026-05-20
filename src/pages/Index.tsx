import { useState } from "react";
import HomePage from "@/components/pages/HomePage";
import ServicesPage from "@/components/pages/ServicesPage";
import RequestPage from "@/components/pages/RequestPage";
import WorkersPage from "@/components/pages/WorkersPage";
import RegisterPage from "@/components/pages/RegisterPage";
import CustomerDashboard from "@/components/pages/CustomerDashboard";
import WorkerDashboard from "@/components/pages/WorkerDashboard";
import BottomNav from "@/components/layout/BottomNav";
import TopNav from "@/components/layout/TopNav";

export type Page =
  | "home"
  | "services"
  | "request"
  | "workers"
  | "register"
  | "register-worker"
  | "customer-dashboard"
  | "worker-dashboard";

export default function Index() {
  const [page, setPage] = useState<Page>("home");

  const navigate = (p: Page) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const showBottom = ["home", "services", "request", "workers"].includes(page);

  return (
    <div className="min-h-screen bg-background max-w-md mx-auto relative shadow-xl">
      <TopNav page={page} navigate={navigate} />
      <main className={showBottom ? "pb-24 pt-16" : "pt-16"}>
        {page === "home" && <HomePage navigate={navigate} />}
        {page === "services" && <ServicesPage navigate={navigate} />}
        {page === "request" && <RequestPage navigate={navigate} />}
        {page === "workers" && <WorkersPage navigate={navigate} />}
        {(page === "register" || page === "register-worker") && (
          <RegisterPage page={page} navigate={navigate} />
        )}
        {page === "customer-dashboard" && <CustomerDashboard navigate={navigate} />}
        {page === "worker-dashboard" && <WorkerDashboard navigate={navigate} />}
      </main>
      {showBottom && <BottomNav page={page} navigate={navigate} />}
    </div>
  );
}
