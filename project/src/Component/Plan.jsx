import React, { useState } from "react";
import { FiCheck } from "react-icons/fi";

export default function Pricing() {
  const [currency, setCurrency] = useState("INR");

  const conversionRate = 75;

  const plans = [
    { name: "Starter", leads: 3000, priceINR: 90000 },
    { name: "Growth", leads: 5000, priceINR: 150000 },
    { name: "Advanced", leads: 7000, priceINR: 210000 },
    { name: "Pro", leads: 10000, priceINR: 300000, highlight: true },
    { name: "Scale", leads: 15000, priceINR: 450000 },
    { name: "Enterprise", leads: 20000, priceINR: 600000 },
  ];

  const formatPrice = (price) => {
    return currency === "INR"
      ? `₹${price.toLocaleString()}`
      : `$${Math.round(price / conversionRate).toLocaleString()}`;
  };

  const perLead = (plan) => {
    const value = plan.priceINR / plan.leads;
    return currency === "INR"
      ? `₹${value.toFixed(0)} / lead`
      : `$${(value / conversionRate).toFixed(2)} / lead`;
  };

  return (
<section className="bg-black text-white px-6 pt-10 pb-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-24">
          <p className="text-xs tracking-[0.4em] text-purple-400 mb-6">
            PLANS
          </p>

          <h2 className="text-5xl md:text-7xl font-light mb-6">
            Choose your scale
          </h2>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Built manually. Delivered fast. Designed to convert.
          </p>

          {/* TOGGLE */}
          <div className="mt-10 inline-flex border border-white/10 rounded-full p-1">
            <button
              onClick={() => setCurrency("INR")}
              className={`px-6 py-2 rounded-full text-sm transition ${
                currency === "INR"
                  ? "bg-white text-black"
                  : "text-gray-400"
              }`}
            >
              ₹ INR
            </button>

            <button
              onClick={() => setCurrency("USD")}
              className={`px-6 py-2 rounded-full text-sm transition ${
                currency === "USD"
                  ? "bg-white text-black"
                  : "text-gray-400"
              }`}
            >
              $ USD
            </button>
          </div>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-10">

          {plans.map((plan, i) => (
            <div
              key={i}
              className={`relative group rounded-2xl border transition duration-500
              ${
                plan.highlight
                  ? "border-white bg-[#0b0b12] scale-[1.06] z-10"
                  : "border-white/10 hover:border-white/30"
              }`}
            >

              {/* SPOTLIGHT EFFECT */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06),transparent_60%)]"></div>

              <div className="relative p-10">

                {/* BADGE */}
                {plan.highlight && (
                  <span className="absolute -top-3 left-6 px-3 py-1 text-xs bg-white text-black rounded-full">
                    Most popular
                  </span>
                )}

                {/* NAME */}
                <p className="text-xs tracking-widest text-gray-500 mb-6 uppercase">
                  {plan.name}
                </p>

                {/* LEADS */}
                <h3 className="text-5xl font-light mb-3">
                  {plan.leads.toLocaleString()}
                  <span className="text-lg text-gray-400 ml-2">leads</span>
                </h3>

                {/* PRICE (Animated Feel) */}
                <p className="text-3xl text-white mb-1 transition-all duration-500">
                  {formatPrice(plan.priceINR)}
                </p>

                <p className="text-sm text-gray-400 mb-6">
                  {perLead(plan)}
                </p>

                {/* DIVIDER */}
                <div className="border-t border-white/10 mb-6"></div>

                {/* FEATURES */}
                <ul className="space-y-3 text-gray-300 text-sm">
                  {[
                    "Verified contacts",
                    "Direct mobile number",
                    "Work email included",
                    "LinkedIn profile",
                    "Custom targeting",
                    "24–48h delivery",
                    "95% accuracy guarantee",
                  ].map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <FiCheck className="text-white/60" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  className={`mt-10 w-full py-3 rounded-lg transition duration-300 transform
                  ${
                    plan.highlight
                      ? "bg-white text-black hover:scale-[1.04]"
                      : "border border-white/10 text-gray-300 hover:text-white hover:border-white/30 hover:scale-[1.02]"
                  }`}
                >
                  Get started
                </button>

              </div>
            </div>
          ))}

        </div>

        {/* FOOTER */}
        <p className="text-gray-500 text-sm text-center mt-12">
          {currency === "INR"
            ? "All prices in INR · 18% GST applicable"
            : "All prices in USD · taxes may apply"}
        </p>

      </div>
    </section>
  );
}