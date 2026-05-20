import { useState } from "react";
import { Page } from "@/pages/Index";
import Icon from "@/components/ui/icon";

interface Props {
  navigate: (p: Page) => void;
}

const workers = [
  {
    id: 1,
    name: "Marcus Thompson",
    specialty: "Automotive",
    area: "Windsor",
    rating: 4.9,
    jobs: 142,
    online: true,
    emoji: "👨🏾‍🔧",
    skills: ["Battery Jump", "Tire Change", "Oil Check"],
    badge: "Top Rated",
  },
  {
    id: 2,
    name: "Sarah Kowalski",
    specialty: "Cleaning",
    area: "Windsor & Amherstburg",
    rating: 4.8,
    jobs: 98,
    online: true,
    emoji: "👩🏼‍🦱",
    skills: ["House Clean", "Window Wash", "Deep Clean"],
    badge: "Verified",
  },
  {
    id: 3,
    name: "Ahmed Hassan",
    specialty: "Home Repairs",
    area: "Amherstburg",
    rating: 4.7,
    jobs: 76,
    online: false,
    emoji: "👨🏽‍🔧",
    skills: ["Minor Repairs", "Light Install", "Drywall"],
    badge: "Verified",
  },
  {
    id: 4,
    name: "Lisa Bouchard",
    specialty: "Lawn & Garden",
    area: "Windsor",
    rating: 4.9,
    jobs: 55,
    online: true,
    emoji: "👩🏻‍🌾",
    skills: ["Lawn Mowing", "Garden Care", "Leaf Cleanup"],
    badge: "New",
  },
  {
    id: 5,
    name: "David Okafor",
    specialty: "Repairs & Drain",
    area: "Windsor",
    rating: 4.6,
    jobs: 34,
    online: false,
    emoji: "👨🏿‍🔧",
    skills: ["Drain Clear", "Appliance Fix", "Plumbing Help"],
    badge: "Verified",
  },
];

const badgeStyle: Record<string, string> = {
  "Top Rated": "bg-yellow-100 text-yellow-700",
  Verified: "bg-blue-100 text-blue-700",
  New: "bg-green-100 text-green-700",
};

export default function WorkersPage({ navigate }: Props) {
  const [filter, setFilter] = useState("All");

  const filters = ["All", "Online", "Windsor", "Amherstburg"];
  const filtered = workers.filter((w) => {
    if (filter === "Online") return w.online;
    if (filter === "Windsor") return w.area.includes("Windsor");
    if (filter === "Amherstburg") return w.area.includes("Amherstburg");
    return true;
  });

  return (
    <div className="flex flex-col">
      {/* Header */}
      <div className="px-4 pt-5 pb-3">
        <h2 className="text-xl font-extrabold text-gray-900 mb-1">Available Workers</h2>
        <p className="text-gray-400 text-xs">Verified locals ready to help today</p>
      </div>

      {/* Filters */}
      <div className="px-4 mb-4">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`flex-shrink-0 px-4 py-2 rounded-2xl text-sm font-semibold transition-all ${
                filter === f
                  ? "bg-brand-blue text-white shadow-md"
                  : "bg-white text-gray-500 border border-gray-100"
              }`}
            >
              {f === "Online" && <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-1.5" />}
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Worker Cards */}
      <div className="px-4 flex flex-col gap-4 pb-4">
        {filtered.map((w) => (
          <div key={w.id} className="bg-white rounded-3xl p-4 shadow-sm border border-gray-50 card-hover">
            {/* Top row */}
            <div className="flex items-start gap-3">
              <div className="relative flex-shrink-0">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center text-2xl">
                  {w.emoji}
                </div>
                {w.online && (
                  <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-success rounded-full border-2 border-white" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-bold text-gray-900 text-sm">{w.name}</h3>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${badgeStyle[w.badge]}`}>
                    {w.badge}
                  </span>
                </div>
                <p className="text-gray-500 text-xs mt-0.5">{w.specialty}</p>
                <div className="flex items-center gap-3 mt-1">
                  <span className="flex items-center gap-1 text-xs text-yellow-500 font-semibold">
                    ⭐ {w.rating}
                  </span>
                  <span className="text-gray-300">•</span>
                  <span className="text-gray-400 text-xs">{w.jobs} jobs</span>
                  <span className="text-gray-300">•</span>
                  <span className="flex items-center gap-1 text-gray-400 text-xs">
                    <Icon name="MapPin" size={11} />
                    {w.area}
                  </span>
                </div>
              </div>
              <span className={`text-[10px] font-bold px-2 py-1 rounded-xl flex-shrink-0 ${w.online ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-400"}`}>
                {w.online ? "Online" : "Offline"}
              </span>
            </div>

            {/* Skills */}
            <div className="flex flex-wrap gap-2 mt-3">
              {w.skills.map((skill) => (
                <span key={skill} className="bg-gray-50 text-gray-600 text-xs font-medium px-2.5 py-1 rounded-xl border border-gray-100">
                  {skill}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="flex gap-2 mt-3">
              <button
                onClick={() => navigate("request")}
                className={`flex-1 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                  w.online
                    ? "bg-brand-blue text-white hover:bg-brand-blue-dark"
                    : "bg-gray-100 text-gray-400 cursor-not-allowed"
                }`}
                disabled={!w.online}
              >
                <Icon name="Send" size={13} />
                {w.online ? "Hire Now" : "Unavailable"}
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-50 border border-gray-100 hover:bg-gray-100 transition-colors">
                <Icon name="Phone" size={15} className="text-brand-blue" />
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-50 border border-gray-100 hover:bg-gray-100 transition-colors">
                <Icon name="MessageCircle" size={15} className="text-brand-blue" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Join CTA */}
      <div className="mx-4 mb-6 bg-brand-blue-50 border border-blue-100 rounded-3xl p-4 flex items-center gap-4">
        <div className="w-12 h-12 hero-gradient rounded-2xl flex items-center justify-center flex-shrink-0">
          <Icon name="Briefcase" size={22} className="text-white" />
        </div>
        <div className="flex-1">
          <p className="font-bold text-gray-900 text-sm">Ready to work?</p>
          <p className="text-gray-500 text-xs">Join our worker network today</p>
        </div>
        <button onClick={() => navigate("register-worker")} className="btn-primary !px-3 !py-2 text-xs">
          Join
        </button>
      </div>
    </div>
  );
}
