import { Page } from "@/pages/Index";
import Icon from "@/components/ui/icon";

interface Props {
  navigate: (p: Page) => void;
}

const categories = [
  { icon: "Car", label: "Automotive", color: "bg-blue-50", iconColor: "text-blue-600", desc: "Jump starts, tire changes" },
  { icon: "House", label: "Home", color: "bg-orange-50", iconColor: "text-orange-500", desc: "Repairs, installations" },
  { icon: "Sparkles", label: "Cleaning", color: "bg-green-50", iconColor: "text-green-600", desc: "Home & car cleaning" },
  { icon: "Wrench", label: "Repairs", color: "bg-purple-50", iconColor: "text-purple-600", desc: "Quick fixes & more" },
];

const quickServices = [
  { emoji: "🔋", label: "Battery Jump", price: "From $20", time: "~20 min" },
  { emoji: "🔧", label: "Tire Change", price: "From $25", time: "~30 min" },
  { emoji: "🧹", label: "House Clean", price: "From $80", time: "2-4 hrs" },
  { emoji: "🚿", label: "Drain Clear", price: "From $60", time: "~1 hr" },
  { emoji: "🌿", label: "Lawn Care", price: "From $50", time: "1-2 hrs" },
  { emoji: "🔨", label: "Minor Repairs", price: "From $40", time: "~1 hr" },
];

const stats = [
  { value: "200+", label: "Workers" },
  { value: "1,400+", label: "Jobs Done" },
  { value: "4.9★", label: "Avg Rating" },
  { value: "2 Cities", label: "Covered" },
];

export default function HomePage({ navigate }: Props) {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <div className="hero-gradient px-5 pt-6 pb-8 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/10 rounded-full" />
        <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-white/10 rounded-full" />

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="badge-blue !bg-white/20 !text-white text-xs">📍 Windsor & Amherstburg</span>
          </div>
          <h1 className="text-[28px] font-extrabold text-white leading-tight mb-2">
            Get a worker<br />in minutes
          </h1>
          <p className="text-blue-200 text-sm mb-5 leading-relaxed">
            Fast, reliable local services — cars, homes, cleaning & repairs.
          </p>

          {/* Search bar */}
          <div className="bg-white rounded-2xl flex items-center gap-3 px-4 py-3 shadow-lg mb-5">
            <Icon name="Search" size={18} className="text-gray-400 flex-shrink-0" />
            <input
              className="flex-1 text-sm text-gray-700 placeholder-gray-400 outline-none bg-transparent"
              placeholder="Search service or job..."
            />
            <button
              onClick={() => navigate("services")}
              className="hero-gradient text-white text-xs font-bold px-3 py-1.5 rounded-xl flex-shrink-0"
            >
              Search
            </button>
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-3">
            <button
              onClick={() => navigate("request")}
              className="flex-1 bg-white text-brand-blue font-bold text-sm rounded-2xl py-3 flex items-center justify-center gap-2 shadow-sm hover:bg-blue-50 transition-colors"
            >
              <Icon name="PlusCircle" size={16} />
              Order a Service
            </button>
            <button
              onClick={() => navigate("register-worker")}
              className="flex-1 border-2 border-white/50 text-white font-bold text-sm rounded-2xl py-3 flex items-center justify-center gap-2 hover:bg-white/10 transition-colors"
            >
              <Icon name="Briefcase" size={16} />
              Find a Job
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mx-4 -mt-4 bg-white rounded-2xl shadow-md p-4 z-10 relative">
        <div className="grid grid-cols-4 gap-2">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-brand-blue font-extrabold text-base">{s.value}</div>
              <div className="text-gray-400 text-[10px] font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="px-4 mt-6">
        <h2 className="section-title">Service Categories</h2>
        <div className="grid grid-cols-2 gap-3">
          {categories.map((c) => (
            <button
              key={c.label}
              onClick={() => navigate("services")}
              className={`${c.color} rounded-2xl p-4 text-left card-hover flex flex-col gap-2`}
            >
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                <Icon name={c.icon} size={20} className={c.iconColor} />
              </div>
              <div>
                <div className="font-bold text-gray-900 text-sm">{c.label}</div>
                <div className="text-gray-500 text-xs mt-0.5">{c.desc}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Quick Services */}
      <div className="px-4 mt-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="section-title !mb-0">Popular Services</h2>
          <button
            onClick={() => navigate("services")}
            className="text-brand-blue text-sm font-semibold"
          >
            See all
          </button>
        </div>
        <div className="flex flex-col gap-3">
          {quickServices.map((s) => (
            <button
              key={s.label}
              onClick={() => navigate("request")}
              className="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm border border-gray-50 card-hover w-full text-left"
            >
              <span className="text-2xl w-10 h-10 flex items-center justify-center bg-gray-50 rounded-xl">
                {s.emoji}
              </span>
              <div className="flex-1">
                <div className="font-semibold text-gray-900 text-sm">{s.label}</div>
                <div className="text-gray-400 text-xs mt-0.5">{s.time}</div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="text-brand-blue font-bold text-sm">{s.price}</span>
                <span className="badge-green">Available</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Hero image */}
      <div className="mx-4 mt-6 rounded-3xl overflow-hidden">
        <img
          src="https://cdn.ezst.app/projects/0e2e4d61-368e-4a32-9471-d5a570ca3884/files/ce628505-aea2-4580-8d4b-69440ce56e54.jpg"
          alt="Quick Job services"
          className="w-full h-40 object-cover"
        />
      </div>

      {/* Join banner */}
      <div className="mx-4 mt-4 mb-6 hero-gradient rounded-3xl p-5 relative overflow-hidden">
        <div className="absolute -top-6 -right-6 w-24 h-24 bg-white/10 rounded-full" />
        <h3 className="font-bold text-white text-base mb-1">Are you a worker?</h3>
        <p className="text-blue-200 text-xs mb-3 leading-relaxed">
          Join Quick Job and start earning in Windsor & Amherstburg today.
        </p>
        <button
          onClick={() => navigate("register-worker")}
          className="bg-white text-brand-blue font-bold text-sm rounded-2xl px-5 py-2.5 hover:bg-blue-50 transition-colors"
        >
          Register as Worker →
        </button>
      </div>
    </div>
  );
}
