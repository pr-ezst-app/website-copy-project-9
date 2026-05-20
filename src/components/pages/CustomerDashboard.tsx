import { useState } from "react";
import { Page } from "@/pages/Index";
import Icon from "@/components/ui/icon";

interface Props {
  navigate: (p: Page) => void;
}

const orders = [
  {
    id: "QJ-1042",
    service: "Battery Jump-Start",
    emoji: "🔋",
    worker: "Marcus Thompson",
    status: "in-progress",
    time: "Today, 2:30 PM",
    price: "$30",
    city: "Windsor",
  },
  {
    id: "QJ-1038",
    service: "House Cleaning",
    emoji: "🧹",
    worker: "Sarah Kowalski",
    status: "completed",
    time: "May 18, 10:00 AM",
    price: "$120",
    city: "Windsor",
  },
  {
    id: "QJ-1031",
    service: "Tire Change",
    emoji: "🔧",
    worker: "Marcus Thompson",
    status: "completed",
    time: "May 12, 4:00 PM",
    price: "$35",
    city: "Amherstburg",
  },
  {
    id: "QJ-1025",
    service: "Drain Cleaning",
    emoji: "🚿",
    worker: "David Okafor",
    status: "cancelled",
    time: "May 8, 1:00 PM",
    price: "$65",
    city: "Windsor",
  },
];

const statusStyles: Record<string, { bg: string; text: string; label: string }> = {
  "in-progress": { bg: "bg-blue-100", text: "text-blue-700", label: "In Progress" },
  completed: { bg: "bg-green-100", text: "text-green-700", label: "Completed" },
  cancelled: { bg: "bg-red-100", text: "text-red-600", label: "Cancelled" },
};

export default function CustomerDashboard({ navigate }: Props) {
  const [rating, setRating] = useState<Record<string, number>>({});

  return (
    <div className="flex flex-col px-4 py-5">
      {/* Profile card */}
      <div className="hero-gradient rounded-3xl p-5 mb-5 relative overflow-hidden">
        <div className="absolute -top-6 -right-6 w-24 h-24 bg-white/10 rounded-full" />
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-2xl">
            👤
          </div>
          <div>
            <h2 className="font-extrabold text-white text-lg">Welcome back!</h2>
            <p className="text-blue-200 text-xs">📍 Windsor, ON</p>
          </div>
        </div>
        <div className="flex gap-4 mt-4">
          <div className="flex-1 bg-white/20 rounded-2xl py-2.5 text-center">
            <div className="text-white font-extrabold text-lg">4</div>
            <div className="text-blue-200 text-[10px] font-medium">Total Orders</div>
          </div>
          <div className="flex-1 bg-white/20 rounded-2xl py-2.5 text-center">
            <div className="text-white font-extrabold text-lg">2</div>
            <div className="text-blue-200 text-[10px] font-medium">Completed</div>
          </div>
          <div className="flex-1 bg-white/20 rounded-2xl py-2.5 text-center">
            <div className="text-white font-extrabold text-lg">$185</div>
            <div className="text-blue-200 text-[10px] font-medium">Spent</div>
          </div>
        </div>
      </div>

      {/* Quick action */}
      <button
        onClick={() => navigate("request")}
        className="flex items-center gap-4 bg-white border-2 border-dashed border-brand-blue rounded-2xl p-4 mb-5 hover:bg-brand-blue-50 transition-colors w-full"
      >
        <div className="w-10 h-10 hero-gradient rounded-xl flex items-center justify-center flex-shrink-0">
          <Icon name="PlusCircle" size={20} className="text-white" />
        </div>
        <div className="text-left">
          <p className="font-bold text-brand-blue text-sm">Book a New Service</p>
          <p className="text-gray-400 text-xs">Get help in minutes</p>
        </div>
        <Icon name="ChevronRight" size={16} className="text-gray-300 ml-auto" />
      </button>

      {/* Orders */}
      <h3 className="section-title">My Orders</h3>
      <div className="flex flex-col gap-3">
        {orders.map((order) => {
          const s = statusStyles[order.status];
          return (
            <div key={order.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-50">
              <div className="flex items-start gap-3">
                <span className="text-xl w-10 h-10 flex items-center justify-center bg-gray-50 rounded-xl flex-shrink-0">
                  {order.emoji}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm">{order.service}</h4>
                      <p className="text-gray-400 text-xs mt-0.5">{order.worker}</p>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${s.bg} ${s.text}`}>
                      {s.label}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <Icon name="Clock" size={11} />
                      {order.time}
                    </div>
                    <span className="text-brand-blue font-bold text-sm">{order.price}</span>
                  </div>

                  {/* Rating for completed */}
                  {order.status === "completed" && (
                    <div className="mt-3 pt-3 border-t border-gray-50">
                      <p className="text-xs text-gray-500 font-medium mb-1.5">Rate this job:</p>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            onClick={() => setRating((r) => ({ ...r, [order.id]: star }))}
                            className="text-lg transition-transform hover:scale-110"
                          >
                            {star <= (rating[order.id] || 0) ? "⭐" : "☆"}
                          </button>
                        ))}
                        {rating[order.id] && (
                          <span className="ml-1 text-xs text-green-600 font-semibold self-center">
                            Thanks!
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Track progress */}
                  {order.status === "in-progress" && (
                    <div className="mt-3 pt-3 border-t border-gray-50">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-brand-blue rounded-full animate-pulse" />
                        <p className="text-xs text-brand-blue font-semibold">Worker is on the way</p>
                      </div>
                      <div className="flex gap-1.5 mt-2">
                        {["Requested", "Accepted", "On Way", "Done"].map((step, i) => (
                          <div key={step} className="flex-1 flex flex-col items-center gap-1">
                            <div className={`w-full h-1 rounded-full ${i < 3 ? "bg-brand-blue" : "bg-gray-100"}`} />
                            <span className={`text-[9px] ${i < 3 ? "text-brand-blue font-semibold" : "text-gray-300"}`}>{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Log out */}
      <button
        onClick={() => navigate("home")}
        className="mt-6 mb-2 text-sm text-gray-400 font-medium flex items-center justify-center gap-2 hover:text-gray-600"
      >
        <Icon name="LogOut" size={14} />
        Sign Out
      </button>
    </div>
  );
}
