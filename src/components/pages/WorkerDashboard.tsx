import { useState } from "react";
import { Page } from "@/pages/Index";
import Icon from "@/components/ui/icon";

interface Props {
  navigate: (p: Page) => void;
}

const newOrders = [
  {
    id: "QJ-1043",
    service: "Battery Jump-Start",
    emoji: "🔋",
    customer: "Alex P.",
    address: "Ouellette Ave, Windsor",
    time: "Immediate",
    price: "$30",
    distance: "1.2 km",
  },
  {
    id: "QJ-1044",
    service: "Lawn Care",
    emoji: "🌿",
    customer: "Maria T.",
    address: "Sandwich St, Amherstburg",
    time: "Today 4:00 PM",
    price: "$65",
    distance: "3.8 km",
  },
];

const accepted = [
  {
    id: "QJ-1040",
    service: "House Cleaning",
    emoji: "🧹",
    customer: "Linda K.",
    address: "Tecumseh Rd, Windsor",
    time: "Today 2:00 PM",
    price: "$110",
    status: "In Progress",
  },
];

const earnings = [
  { label: "Today", amount: "$110" },
  { label: "This Week", amount: "$340" },
  { label: "This Month", amount: "$1,240" },
];

export default function WorkerDashboard({ navigate }: Props) {
  const [online, setOnline] = useState(true);
  const [accepted2, setAccepted2] = useState<string[]>([]);
  const [declined, setDeclined] = useState<string[]>([]);

  return (
    <div className="flex flex-col px-4 py-5">
      {/* Profile + status */}
      <div className="hero-gradient rounded-3xl p-5 mb-5 relative overflow-hidden">
        <div className="absolute -top-6 -right-6 w-24 h-24 bg-white/10 rounded-full" />
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-2xl relative">
              👨🏾‍🔧
              {online && (
                <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-success rounded-full border-2 border-white" />
              )}
            </div>
            <div>
              <h2 className="font-extrabold text-white text-base">Marcus Thompson</h2>
              <p className="text-blue-200 text-xs">⭐ 4.9 · 142 jobs · Windsor</p>
            </div>
          </div>
          {/* Online toggle */}
          <button
            onClick={() => setOnline((v) => !v)}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl font-bold text-xs transition-all ${
              online ? "bg-success text-white" : "bg-white/20 text-white/70"
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${online ? "bg-white" : "bg-white/50"}`} />
            {online ? "Online" : "Offline"}
          </button>
        </div>

        {/* Earnings row */}
        <div className="flex gap-3">
          {earnings.map((e) => (
            <div key={e.label} className="flex-1 bg-white/20 rounded-2xl py-2.5 text-center">
              <div className="text-white font-extrabold text-sm">{e.amount}</div>
              <div className="text-blue-200 text-[10px]">{e.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Worker ID Card */}
      <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 mb-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-gray-900">Worker ID Card</h3>
          <span className="badge-blue">Verified ✓</span>
        </div>
        <div className="bg-gradient-to-br from-brand-blue to-blue-600 rounded-2xl p-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -translate-y-6 translate-x-6" />
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">
              👨🏾‍🔧
            </div>
            <div>
              <p className="font-extrabold text-white text-sm">Marcus Thompson</p>
              <p className="text-blue-200 text-xs">🔋 Automotive Specialist</p>
              <p className="text-blue-200 text-xs">📍 Windsor, ON</p>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <div>
              <p className="text-[10px] text-blue-200 font-medium">Worker ID</p>
              <p className="text-white font-bold text-sm tracking-wider">QJ-W-0042</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-blue-200 font-medium">Member Since</p>
              <p className="text-white text-xs font-semibold">Jan 2025</p>
            </div>
            <div className="w-10 h-10 hero-gradient rounded-xl flex items-center justify-center border-2 border-white/30">
              <Icon name="Zap" size={18} className="text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* New Order Requests */}
      {online && (
        <div className="mb-5">
          <div className="flex items-center gap-2 mb-3">
            <h3 className="section-title !mb-0">New Requests</h3>
            <span className="w-5 h-5 bg-brand-blue text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              {newOrders.filter((o) => !accepted2.includes(o.id) && !declined.includes(o.id)).length}
            </span>
          </div>
          <div className="flex flex-col gap-3">
            {newOrders.map((o) => {
              if (declined.includes(o.id)) return null;
              if (accepted2.includes(o.id)) {
                return (
                  <div key={o.id} className="bg-green-50 border border-green-200 rounded-2xl p-4 flex items-center gap-3">
                    <Icon name="CheckCircle" size={18} className="text-success" />
                    <div>
                      <p className="text-sm font-bold text-green-800">{o.service} — Accepted!</p>
                      <p className="text-xs text-green-600">Head to {o.address}</p>
                    </div>
                  </div>
                );
              }
              return (
                <div key={o.id} className="bg-white rounded-2xl p-4 shadow-sm border border-blue-100">
                  <div className="flex items-start gap-3 mb-3">
                    <span className="text-xl w-10 h-10 flex items-center justify-center bg-blue-50 rounded-xl">
                      {o.emoji}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="font-bold text-gray-900 text-sm">{o.service}</p>
                        <span className="text-brand-blue font-bold text-sm">{o.price}</span>
                      </div>
                      <p className="text-gray-400 text-xs">{o.customer}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="flex items-center gap-1 text-xs text-gray-400">
                          <Icon name="MapPin" size={11} />
                          {o.address}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 mt-0.5">
                        <span className="flex items-center gap-1 text-xs text-gray-400">
                          <Icon name="Clock" size={11} />
                          {o.time}
                        </span>
                        <span className="badge-blue">{o.distance} away</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setAccepted2((a) => [...a, o.id])}
                      className="flex-1 bg-brand-blue text-white text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 hover:bg-brand-blue-dark transition-colors"
                    >
                      <Icon name="Check" size={14} />
                      Accept
                    </button>
                    <button
                      onClick={() => setDeclined((d) => [...d, o.id])}
                      className="flex-1 bg-gray-100 text-gray-500 text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 hover:bg-gray-200 transition-colors"
                    >
                      <Icon name="X" size={14} />
                      Decline
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {!online && (
        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 text-center mb-5">
          <p className="text-2xl mb-2">😴</p>
          <p className="font-bold text-gray-700 text-sm">You are offline</p>
          <p className="text-gray-400 text-xs mt-1">Turn on to receive job requests</p>
          <button
            onClick={() => setOnline(true)}
            className="mt-3 btn-primary text-sm !px-6 !py-2"
          >
            Go Online
          </button>
        </div>
      )}

      {/* Accepted */}
      <h3 className="section-title">Active Jobs</h3>
      <div className="flex flex-col gap-3 mb-6">
        {accepted.map((o) => (
          <div key={o.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-50">
            <div className="flex items-start gap-3">
              <span className="text-xl w-10 h-10 flex items-center justify-center bg-blue-50 rounded-xl">
                {o.emoji}
              </span>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="font-bold text-gray-900 text-sm">{o.service}</p>
                  <span className="badge-blue">{o.status}</span>
                </div>
                <p className="text-gray-400 text-xs">{o.customer}</p>
                <p className="flex items-center gap-1 text-xs text-gray-400 mt-0.5">
                  <Icon name="MapPin" size={11} />
                  {o.address}
                </p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-gray-400">{o.time}</span>
                  <span className="text-brand-blue font-bold">{o.price}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Sign out */}
      <button
        onClick={() => navigate("home")}
        className="mb-2 text-sm text-gray-400 font-medium flex items-center justify-center gap-2 hover:text-gray-600"
      >
        <Icon name="LogOut" size={14} />
        Sign Out
      </button>
    </div>
  );
}
