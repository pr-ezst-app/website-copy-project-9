import { useState } from "react";
import { Page } from "@/pages/Index";
import Icon from "@/components/ui/icon";

interface Props {
  page: Page;
  navigate: (p: Page) => void;
}

export default function RegisterPage({ page, navigate }: Props) {
  const isWorker = page === "register-worker";
  const [done, setDone] = useState(false);

  const [form, setForm] = useState({
    name: "", phone: "", email: "", password: "",
    city: "", service: "", experience: "", area: "",
  });
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  if (done) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] px-6 text-center">
        <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-5">
          <Icon name="CheckCircle" size={40} className="text-brand-blue" />
        </div>
        <h2 className="text-2xl font-extrabold text-gray-900 mb-2">
          {isWorker ? "Welcome to the team!" : "Account Created!"}
        </h2>
        <p className="text-gray-500 text-sm leading-relaxed mb-6">
          {isWorker
            ? "Your worker profile is under review. We'll notify you within 24 hours."
            : "Your Quick Job account is ready. Start booking services now!"}
        </p>
        <button
          onClick={() => navigate(isWorker ? "worker-dashboard" : "customer-dashboard")}
          className="btn-primary w-full text-center"
        >
          Go to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col px-4 py-5">
      {/* Header */}
      <div className={`rounded-2xl p-5 mb-5 relative overflow-hidden ${isWorker ? "bg-gradient-to-br from-orange-500 to-orange-600" : "hero-gradient"}`}>
        <div className="absolute -top-4 -right-4 w-20 h-20 bg-white/10 rounded-full" />
        <div className="flex items-center gap-3 mb-2">
          <span className="text-2xl">{isWorker ? "🧰" : "👤"}</span>
          <h2 className="font-extrabold text-white text-xl">
            {isWorker ? "Register as Worker" : "Create Account"}
          </h2>
        </div>
        <p className="text-white/70 text-xs">
          {isWorker ? "Start earning in Windsor & Amherstburg" : "Book local services in minutes"}
        </p>
      </div>

      {/* Toggle */}
      <div className="flex bg-gray-100 rounded-2xl p-1 mb-5">
        <button
          onClick={() => navigate("register")}
          className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${!isWorker ? "bg-white shadow text-brand-blue" : "text-gray-400"}`}
        >
          👤 Customer
        </button>
        <button
          onClick={() => navigate("register-worker")}
          className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${isWorker ? "bg-white shadow text-brand-blue" : "text-gray-400"}`}
        >
          🧰 Worker
        </button>
      </div>

      {/* Form */}
      <div className="flex flex-col gap-4">
        {/* Full Name */}
        <div>
          <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Full Name</label>
          <div className="relative">
            <Icon name="User" size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="John Smith"
              className="input-field pl-10"
            />
          </div>
        </div>

        {/* Phone */}
        <div>
          <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Phone Number</label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-gray-400">🇨🇦 +1</span>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => set("phone", e.target.value)}
              placeholder="(519) 000-0000"
              className="input-field pl-16"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="text-xs font-semibold text-gray-600 mb-1.5 block">
            Email {!isWorker && <span className="text-gray-400 font-normal">(Optional)</span>}
          </label>
          <div className="relative">
            <Icon name="Mail" size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
              placeholder="you@email.com"
              className="input-field pl-10"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Password</label>
          <div className="relative">
            <Icon name="Lock" size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="password"
              value={form.password}
              onChange={(e) => set("password", e.target.value)}
              placeholder="Create a password"
              className="input-field pl-10"
            />
          </div>
        </div>

        {/* City */}
        <div>
          <label className="text-xs font-semibold text-gray-600 mb-1.5 block">City</label>
          <div className="grid grid-cols-2 gap-2">
            {["Windsor", "Amherstburg"].map((city) => (
              <button
                key={city}
                onClick={() => set("city", city)}
                className={`py-3 rounded-xl border-2 text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                  form.city === city
                    ? "border-brand-blue bg-brand-blue-50 text-brand-blue"
                    : "border-gray-100 bg-white text-gray-500"
                }`}
              >
                <Icon name="MapPin" size={14} />
                {city}
              </button>
            ))}
          </div>
        </div>

        {/* Worker-specific fields */}
        {isWorker && (
          <>
            <div>
              <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Service Type</label>
              <div className="relative">
                <select
                  value={form.service}
                  onChange={(e) => set("service", e.target.value)}
                  className="input-field appearance-none pr-10"
                >
                  <option value="">Select your specialty...</option>
                  <option value="Automotive">🚗 Automotive</option>
                  <option value="Cleaning">🧹 Cleaning</option>
                  <option value="Home Maintenance">🏠 Home Maintenance</option>
                  <option value="Repairs">🔧 Repairs</option>
                  <option value="Lawn & Garden">🌿 Lawn & Garden</option>
                </select>
                <Icon name="ChevronDown" size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Years of Experience</label>
              <div className="grid grid-cols-4 gap-2">
                {["<1", "1–3", "3–5", "5+"].map((exp) => (
                  <button
                    key={exp}
                    onClick={() => set("experience", exp)}
                    className={`py-2.5 rounded-xl border-2 text-sm font-semibold transition-all text-center ${
                      form.experience === exp
                        ? "border-brand-blue bg-brand-blue-50 text-brand-blue"
                        : "border-gray-100 bg-white text-gray-500"
                    }`}
                  >
                    {exp}
                  </button>
                ))}
              </div>
            </div>

            {/* Photo upload placeholder */}
            <div>
              <label className="text-xs font-semibold text-gray-600 mb-1.5 block">
                Profile Photo <span className="text-gray-400 font-normal">(Optional)</span>
              </label>
              <div className="border-2 border-dashed border-gray-200 rounded-2xl p-6 flex flex-col items-center gap-2 text-center hover:border-brand-blue transition-colors cursor-pointer">
                <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center">
                  <Icon name="Camera" size={20} className="text-gray-400" />
                </div>
                <p className="text-sm font-semibold text-gray-600">Upload a photo</p>
                <p className="text-xs text-gray-400">JPG or PNG, max 5MB</p>
              </div>
            </div>
          </>
        )}

        {/* Submit */}
        <button
          onClick={() => {
            if (form.name && form.phone && form.city) setDone(true);
          }}
          className={`w-full py-3.5 rounded-2xl font-bold text-white text-base flex items-center justify-center gap-2 mt-1 transition-all hover:-translate-y-0.5 hover:shadow-lg ${
            isWorker
              ? "bg-gradient-to-r from-orange-500 to-orange-600"
              : "hero-gradient"
          }`}
        >
          <Icon name="UserPlus" size={18} />
          {isWorker ? "Register as Worker" : "Create Account"}
        </button>

        <p className="text-center text-xs text-gray-400 pb-2">
          By signing up, you agree to our Terms of Service
        </p>
      </div>
    </div>
  );
}
