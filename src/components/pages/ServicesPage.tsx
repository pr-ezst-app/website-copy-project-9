import { useState } from "react";
import { Page } from "@/pages/Index";
import Icon from "@/components/ui/icon";

interface Props {
  navigate: (p: Page) => void;
}

const tabs = ["All", "Automotive", "Home", "Cleaning", "Repairs"];

const services = [
  { category: "Automotive", emoji: "🔋", name: "Battery Jump-Start", desc: "Dead battery? We come to you anywhere in Windsor or Amherstburg.", price: "$20–$40", time: "~20 min", available: true },
  { category: "Automotive", emoji: "🔧", name: "Tire Change", desc: "Flat tire assistance — roadside or at home.", price: "$25–$50", time: "~30 min", available: true },
  { category: "Automotive", emoji: "🚗", name: "Car Interior Clean", desc: "Full interior vacuum and wipe-down.", price: "$45–$80", time: "~1 hr", available: true },
  { category: "Home", emoji: "🔨", name: "Minor Home Repairs", desc: "Shelves, fixtures, drywall patches and more.", price: "$40–$90", time: "~1–2 hrs", available: true },
  { category: "Home", emoji: "💡", name: "Light Fixture Install", desc: "Replace or install light fixtures safely.", price: "$35–$70", time: "~45 min", available: false },
  { category: "Home", emoji: "🌿", name: "Lawn & Garden Care", desc: "Mowing, trimming, leaf cleanup.", price: "$50–$120", time: "1–3 hrs", available: true },
  { category: "Cleaning", emoji: "🧹", name: "House Cleaning", desc: "Full home cleaning — kitchen, bathrooms, bedrooms.", price: "$80–$200", time: "2–4 hrs", available: true },
  { category: "Cleaning", emoji: "🪟", name: "Window Cleaning", desc: "Inside and outside window washing.", price: "$40–$100", time: "1–2 hrs", available: true },
  { category: "Repairs", emoji: "🚿", name: "Drain Cleaning", desc: "Blocked drains cleared fast.", price: "$60–$120", time: "~1 hr", available: true },
  { category: "Repairs", emoji: "🪛", name: "Appliance Fixes", desc: "Small appliance and general maintenance.", price: "$45–$100", time: "~1 hr", available: false },
];

export default function ServicesPage({ navigate }: Props) {
  const [activeTab, setActiveTab] = useState("All");

  const filtered = activeTab === "All" ? services : services.filter((s) => s.category === activeTab);

  return (
    <div className="flex flex-col">
      {/* Tabs */}
      <div className="px-4 pt-5 pb-2">
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-shrink-0 px-4 py-2 rounded-2xl text-sm font-semibold transition-all duration-200 ${
                activeTab === tab
                  ? "bg-brand-blue text-white shadow-md"
                  : "bg-white text-gray-500 border border-gray-100"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Count */}
      <div className="px-4 py-2">
        <p className="text-gray-400 text-xs font-medium">{filtered.length} services available</p>
      </div>

      {/* Cards */}
      <div className="px-4 flex flex-col gap-3 pb-4">
        {filtered.map((s) => (
          <div key={s.name} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-50 card-hover">
            <div className="flex items-start gap-3">
              <span className="text-2xl w-11 h-11 flex items-center justify-center bg-gray-50 rounded-xl flex-shrink-0">
                {s.emoji}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-bold text-gray-900 text-sm leading-snug">{s.name}</h3>
                  {s.available ? (
                    <span className="badge-green flex-shrink-0">Available</span>
                  ) : (
                    <span className="badge-orange flex-shrink-0">Busy</span>
                  )}
                </div>
                <p className="text-gray-500 text-xs mt-1 leading-relaxed">{s.desc}</p>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-3">
                    <span className="text-brand-blue font-bold text-sm">{s.price}</span>
                    <span className="flex items-center gap-1 text-gray-400 text-xs">
                      <Icon name="Clock" size={12} />
                      {s.time}
                    </span>
                  </div>
                  <button
                    onClick={() => navigate("request")}
                    className={`text-xs font-bold px-3 py-1.5 rounded-xl transition-colors ${
                      s.available
                        ? "bg-brand-blue text-white hover:bg-brand-blue-dark"
                        : "bg-gray-100 text-gray-400 cursor-not-allowed"
                    }`}
                    disabled={!s.available}
                  >
                    Order
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
