import { useState } from "react";
import { Page } from "@/pages/Index";
import Icon from "@/components/ui/icon";

interface Props {
  navigate: (p: Page) => void;
}

export default function RequestPage({ navigate }: Props) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    service: "",
    city: "",
    description: "",
    timing: "immediate",
    phone: "",
  });

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] px-6 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-5 animate-scale-in">
          <Icon name="CheckCircle" size={40} className="text-success" />
        </div>
        <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Order Submitted!</h2>
        <p className="text-gray-500 text-sm leading-relaxed mb-2">
          Your request has been sent. A worker will contact you shortly.
        </p>
        <div className="bg-green-50 rounded-2xl px-5 py-3 mb-6">
          <p className="text-green-700 text-sm font-semibold">📍 {form.city || "Windsor"}</p>
          <p className="text-green-600 text-xs mt-0.5">{form.service || "Service requested"}</p>
        </div>
        <div className="flex flex-col gap-3 w-full">
          <button
            onClick={() => navigate("customer-dashboard")}
            className="btn-primary w-full text-center"
          >
            Track My Order
          </button>
          <button
            onClick={() => { setSubmitted(false); setForm({ service: "", city: "", description: "", timing: "immediate", phone: "" }); }}
            className="btn-outline w-full text-center"
          >
            New Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col px-4 py-5">
      {/* Header */}
      <div className="hero-gradient rounded-2xl p-5 mb-5 relative overflow-hidden">
        <div className="absolute -top-4 -right-4 w-20 h-20 bg-white/10 rounded-full" />
        <h2 className="font-extrabold text-white text-xl mb-1">Request a Job</h2>
        <p className="text-blue-200 text-xs">Fill the form — a worker will respond fast.</p>
      </div>

      {/* Form */}
      <div className="flex flex-col gap-4">
        {/* Service */}
        <div>
          <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Service Type</label>
          <div className="relative">
            <select
              value={form.service}
              onChange={(e) => set("service", e.target.value)}
              className="input-field appearance-none pr-10"
            >
              <option value="">Select a service...</option>
              <optgroup label="🚗 Automotive">
                <option value="Battery Jump-Start">Battery Jump-Start</option>
                <option value="Tire Change">Tire Change</option>
                <option value="Car Interior Clean">Car Interior Clean</option>
              </optgroup>
              <optgroup label="🏠 Home">
                <option value="Minor Home Repairs">Minor Home Repairs</option>
                <option value="Lawn & Garden Care">Lawn & Garden Care</option>
                <option value="Light Fixture Install">Light Fixture Install</option>
              </optgroup>
              <optgroup label="🧹 Cleaning">
                <option value="House Cleaning">House Cleaning</option>
                <option value="Window Cleaning">Window Cleaning</option>
              </optgroup>
              <optgroup label="🔧 Repairs">
                <option value="Drain Cleaning">Drain Cleaning</option>
                <option value="Appliance Fix">Appliance Fix</option>
              </optgroup>
            </select>
            <Icon name="ChevronDown" size={16} className="text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Location */}
        <div>
          <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Location</label>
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

        {/* Description */}
        <div>
          <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Problem Description</label>
          <textarea
            value={form.description}
            onChange={(e) => set("description", e.target.value)}
            rows={3}
            placeholder="Describe the issue in a few words..."
            className="input-field resize-none"
          />
        </div>

        {/* Timing */}
        <div>
          <label className="text-xs font-semibold text-gray-600 mb-1.5 block">When do you need this?</label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: "immediate", label: "⚡ Immediate", sub: "ASAP" },
              { id: "scheduled", label: "📅 Schedule", sub: "Pick a time" },
            ].map((opt) => (
              <button
                key={opt.id}
                onClick={() => set("timing", opt.id)}
                className={`py-3 px-4 rounded-xl border-2 text-sm font-semibold transition-all flex flex-col items-center gap-0.5 ${
                  form.timing === opt.id
                    ? "border-brand-blue bg-brand-blue-50 text-brand-blue"
                    : "border-gray-100 bg-white text-gray-500"
                }`}
              >
                <span>{opt.label}</span>
                <span className={`text-xs font-normal ${form.timing === opt.id ? "text-brand-blue-light" : "text-gray-400"}`}>{opt.sub}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Phone */}
        <div>
          <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Your Phone Number</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-gray-400">🇨🇦 +1</span>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => set("phone", e.target.value)}
              placeholder="(519) 000-0000"
              className="input-field pl-16"
            />
          </div>
        </div>

        {/* Submit */}
        <button
          onClick={() => {
            if (form.service && form.city && form.phone) setSubmitted(true);
          }}
          className="btn-primary w-full mt-2 flex items-center justify-center gap-2 text-base"
        >
          <Icon name="Send" size={18} />
          Submit Order
        </button>

        <p className="text-center text-xs text-gray-400">
          A worker near you will be notified immediately
        </p>
      </div>
    </div>
  );
}
