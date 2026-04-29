import React from "react";
import { FiList, FiCheckCircle, FiArrowRight } from "react-icons/fi";
import { FiShield, FiClock, FiBarChart2 } from "react-icons/fi";

import { Link } from "react-router-dom";

export default function HowItWorks() {
  return (
    <>


{/* HERO SECTION  */}
<section className="relative bg-[#050507] text-white  px-6 pt-44 overflow-hidden">

  {/* 🌌 Background Glow */}
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(120,80,255,0.15),transparent_40%),radial-gradient(circle_at_80%_60%,rgba(120,80,255,0.12),transparent_40%)]"></div>

  {/* ✨ Floating Orbs */}
  <div className="absolute top-10 left-10 w-60 h-60 bg-purple-600/20 rounded-full blur-[120px]"></div>
  <div className="absolute bottom-10 right-10 w-60 h-60 bg-indigo-500/20 rounded-full blur-[120px]"></div>

  <div className="relative max-w-7xl mx-auto z-10">

    {/* HEADER */}
    <div className="mb-12">

      <p className="text-xs tracking-[0.35em] text-purple-400 mb-3">
        HOW IT WORKS
      </p>

      <h2 className="text-4xl md:text-6xl font-light leading-tight">
        Your list, delivered in{" "}
        <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
          3 steps
        </span>
      </h2>

    </div>

    {/* STEPS */}
    <div className="relative grid md:grid-cols-3 gap-6">

      {/* LINE */}
      <div className="hidden md:block absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500/30 to-transparent"></div>

      {/* STEP 1 */}
      <div className="group relative p-[1px] rounded-2xl bg-gradient-to-b from-white/10 to-white/5 hover:from-purple-500/40 hover:to-indigo-500/30 transition duration-500">
        <div className="p-6 rounded-2xl bg-[#0b0b0f]/80 backdrop-blur-xl h-full transition duration-500 group-hover:-translate-y-2">
          
          <p className="text-xs tracking-[0.2em] text-gray-500 mb-4">
            STEP 01
          </p>

          <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-purple-500/10 border border-purple-500/20 mb-4">
            <FiList className="text-purple-400 text-lg" />
          </div>

          <h3 className="text-lg font-medium text-gray-200 mb-2">
            Tell us who you need
          </h3>

          <p className="text-gray-400 text-sm leading-relaxed">
            Share your target roles, industry, geography, and company size.
          </p>

        </div>
      </div>

      {/* STEP 2 */}
      <div className="group relative p-[1px] rounded-2xl bg-gradient-to-b from-white/10 to-white/5 hover:from-purple-500/40 hover:to-indigo-500/30 transition duration-500">
        <div className="p-6 rounded-2xl bg-[#0b0b0f]/80 backdrop-blur-xl h-full transition duration-500 group-hover:-translate-y-2">
          
          <p className="text-xs tracking-[0.2em] text-gray-500 mb-4">
            STEP 02
          </p>

          <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-purple-500/10 border border-purple-500/20 mb-4">
            <FiCheckCircle className="text-purple-400 text-lg" />
          </div>

          <h3 className="text-lg font-medium text-gray-200 mb-2">
            We build & verify
          </h3>

          <p className="text-gray-400 text-sm leading-relaxed">
            Every contact is manually verified — no scraping.
          </p>

        </div>
      </div>

      {/* STEP 3 */}
      <div className="group relative p-[1px] rounded-2xl bg-gradient-to-b from-white/10 to-white/5 hover:from-purple-500/40 hover:to-indigo-500/30 transition duration-500">
        <div className="p-6 rounded-2xl bg-[#0b0b0f]/80 backdrop-blur-xl h-full transition duration-500 group-hover:-translate-y-2">
          
          <p className="text-xs tracking-[0.2em] text-gray-500 mb-4">
            STEP 03
          </p>

          <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-purple-500/10 border border-purple-500/20 mb-4">
            <FiArrowRight className="text-purple-400 text-lg" />
          </div>

          <h3 className="text-lg font-medium text-gray-200 mb-2">
            Start closing
          </h3>

          <p className="text-gray-400 text-sm leading-relaxed">
            Get your list in 24–48h and plug into CRM instantly.
          </p>

        </div>
      </div>

    </div>

  </div>
</section>



{/* SAMPLE DATA */}
    <section className="bg-[#050507] text-white px-6 py-28">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <p className="text-xs tracking-[0.3em] text-purple-400 mb-4">
          SAMPLE DATA
        </p>

        <h2 className="text-4xl md:text-6xl font-light mb-6">
          See exactly what you'll receive
        </h2>

        <p className="text-gray-400 text-lg mb-12 max-w-2xl">
          Every list includes name, title, company, verified email, and LinkedIn — clean and ready to use.
        </p>

        {/* Table Container */}
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md overflow-hidden">

          {/* Top Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
            
            <div className="flex items-center gap-3">
              <div className="flex gap-2">
                <span className="w-3 h-3 bg-red-400 rounded-full"></span>
                <span className="w-3 h-3 bg-yellow-400 rounded-full"></span>
                <span className="w-3 h-3 bg-green-400 rounded-full"></span>
              </div>
              <span className="text-sm text-gray-400">
                sample_list_cfo_fintech.csv
              </span>
            </div>

            <span className="text-xs px-4 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
              10 verified contacts
            </span>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              
              <thead className="text-gray-500 border-b border-white/10">
                <tr>
                  <th className="px-6 py-4">NAME</th>
                  <th className="px-6 py-4">TITLE</th>
                  <th className="px-6 py-4">COMPANY</th>
                  <th className="px-6 py-4">EMAIL</th>
                  <th className="px-6 py-4">LINKEDIN</th>
                  <th className="px-6 py-4">STATUS</th>
                </tr>
              </thead>

              <tbody className="text-gray-300">

                {/* Row 1 */}
                <tr className="border-b border-white/5">
                  <td className="px-6 py-4">James Whitfield</td>
                  <td className="px-6 py-4">CFO</td>
                  <td className="px-6 py-4">Meridian Capital</td>
                  <td className="px-6 py-4">j.whitfield@meridiancap.com</td>
                  <td className="px-6 py-4 text-purple-400 cursor-pointer">View profile</td>
                  <td className="px-6 py-4 text-green-400">● Verified</td>
                </tr>

                {/* Row 2 */}
                <tr className="border-b border-white/5">
                  <td className="px-6 py-4">Priya Nair</td>
                  <td className="px-6 py-4">Co-founder & CFO</td>
                  <td className="px-6 py-4">Stackr Finance</td>
                  <td className="px-6 py-4">priya@stackrfinance.io</td>
                  <td className="px-6 py-4 text-purple-400 cursor-pointer">View profile</td>
                  <td className="px-6 py-4 text-green-400">● Verified</td>
                </tr>

                {/* Row 3 */}
                <tr className="border-b border-white/5">
                  <td className="px-6 py-4">Marcus Chen</td>
                  <td className="px-6 py-4">Chief Financial Officer</td>
                  <td className="px-6 py-4">Vortex Payments</td>
                  <td className="px-6 py-4">m.chen@vortexpay.com</td>
                  <td className="px-6 py-4 text-purple-400 cursor-pointer">View profile</td>
                  <td className="px-6 py-4 text-green-400">● Verified</td>
                </tr>

                {/* Blurred Rows */}
                {[1,2].map((_, i) => (
                  <tr key={i} className="border-b border-white/5 opacity-40 blur-[2px]">
                    <td className="px-6 py-4">████████</td>
                    <td className="px-6 py-4">████████</td>
                    <td className="px-6 py-4">████████</td>
                    <td className="px-6 py-4">████████</td>
                    <td className="px-6 py-4">████████</td>
                    <td className="px-6 py-4">████████</td>
                  </tr>
                ))}

              </tbody>
            </table>
          </div>

          {/* Bottom CTA */}
          <div className="flex items-center justify-between px-6 py-6">
            <p className="text-gray-500 text-sm">
              Remaining 7 contacts unlocked after request
            </p>

            <Link
  to="/contact"
  className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-medium hover:scale-105 transition inline-block"
>
  Get full sample list
</Link>
          </div>

        </div>
      </div>
    </section>


{/* CTA BUTTON  */}
    <section className="relative bg-[#050507] px-6 py-32 overflow-hidden">

{/* Subtle Background Glow */}
<div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(120,80,255,0.12),transparent_50%),radial-gradient(circle_at_80%_70%,rgba(99,102,241,0.10),transparent_50%)]"></div>

<div className="relative max-w-7xl mx-auto">

  <div className="grid md:grid-cols-2 gap-16 items-center">

    {/* LEFT SIDE */}
    <div>
      <p className="text-xs tracking-[0.35em] text-purple-400 mb-6">
        GET STARTED
      </p>

      <h2 className="text-4xl md:text-6xl font-light text-white leading-tight mb-6">
        Stop searching.  
        <br />
        <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
          Start closing.
        </span>
      </h2>

      <p className="text-gray-400 text-lg max-w-xl">
        We build highly targeted, human-verified lead lists tailored to your exact ICP — 
        so your outreach lands better and converts faster.
      </p>
    </div>

    {/* RIGHT SIDE (CTA CARD) */}
    <div className="relative group">

      {/* Gradient Border */}
      <div className="p-[1px] rounded-2xl bg-gradient-to-br from-white/10 via-purple-500/20 to-indigo-500/20 group-hover:from-purple-500/40 group-hover:to-indigo-500/40 transition duration-500">

        {/* Glass Card */}
        <div className="rounded-2xl bg-[#0b0b12]/80 backdrop-blur-xl p-10 md:p-12">

          <h3 className="text-xl text-gray-200 mb-6">
            Get your custom list
          </h3>

          {/* CTA Buttons */}
          <div className="flex flex-col gap-4">

            {/* Primary */}


<Link to="/contact">
  <button className="group px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-medium shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 hover:scale-[1.04] transition duration-300">
    <span className="flex items-center justify-center gap-2">
      Book a call
      <span className="group-hover:translate-x-1 transition">→</span>
    </span>
  </button>
</Link>




            

          </div>

          {/* Trust Tag */}
          <p className="text-xs text-gray-500 mt-6">
            Delivered in 24–48 hours • 100% human-verified
          </p>

        </div>
      </div>

    </div>

  </div>
</div>
</section>


<section className="bg-[#050507] text-white px-6 pt-16 pb-6">
  <div className="max-w-7xl mx-auto">

    {/* HEADER */}
    <div className="grid md:grid-cols-2 gap-8 mb-10 items-end">
      
      <div>
        <p className="text-xs tracking-[0.4em] text-purple-400 mb-3">
          WHY VITALHAWKS
        </p>

        <h2 className="text-4xl md:text-6xl font-light leading-tight">
          Not all data  
          <br />
          is created equal
        </h2>
      </div>

      <p className="text-gray-400 text-base max-w-md">
        Most providers sell recycled databases. We build every list from scratch — 
        designed for accuracy, relevance, and results.
      </p>

    </div>

    {/* DIVIDER */}
    <div className="border-t border-white/10"></div>

    {/* LIST */}
    <div className="divide-y divide-white/10">

      {/* ITEM */}
      <div className="group py-5 grid md:grid-cols-12 gap-4 items-start hover:bg-white/[0.02] transition">
        <div className="md:col-span-1 text-sm text-gray-500">01</div>

        <div className="md:col-span-7">
          <h3 className="text-xl text-gray-100 mb-1">
            Human-verified, not scraped
          </h3>
          <p className="text-gray-400 text-sm max-w-xl">
            Every contact is manually checked before delivery.
          </p>
        </div>

        <div className="md:col-span-4 flex gap-2 flex-wrap">
          <span className="text-xs px-2 py-1 rounded-full border border-green-500/30 text-green-400">
            100% verified
          </span>
          <span className="text-xs px-2 py-1 rounded-full border border-white/10 text-gray-500 line-through">
            Scraped data
          </span>
        </div>
      </div>

      {/* ITEM */}
      <div className="group py-5 grid md:grid-cols-12 gap-4 items-start hover:bg-white/[0.02] transition">
        <div className="md:col-span-1 text-sm text-gray-500">02</div>

        <div className="md:col-span-7">
          <h3 className="text-xl text-gray-100 mb-1">
            Built for your brief
          </h3>
          <p className="text-gray-400 text-sm max-w-xl">
            We build your list exactly as required.
          </p>
        </div>

        <div className="md:col-span-4 flex gap-2 flex-wrap">
          <span className="text-xs px-2 py-1 rounded-full border border-green-500/30 text-green-400">
            Custom-built
          </span>
          <span className="text-xs px-2 py-1 rounded-full border border-white/10 text-gray-500 line-through">
            Generic exports
          </span>
        </div>
      </div>

      {/* ITEM */}
      <div className="group py-5 grid md:grid-cols-12 gap-4 items-start hover:bg-white/[0.02] transition">
        <div className="md:col-span-1 text-sm text-gray-500">03</div>

        <div className="md:col-span-7">
          <h3 className="text-xl text-gray-100 mb-1">
            Delivered in 24–48 hours
          </h3>
          <p className="text-gray-400 text-sm max-w-xl">
            Fast turnaround without delays.
          </p>
        </div>

        <div className="md:col-span-4 flex gap-2 flex-wrap">
          <span className="text-xs px-2 py-1 rounded-full border border-green-500/30 text-green-400">
            24–48h delivery
          </span>
          <span className="text-xs px-2 py-1 rounded-full border border-white/10 text-gray-500 line-through">
            7+ days wait
          </span>
        </div>
      </div>

      {/* ITEM */}
      <div className="group py-4 grid md:grid-cols-12 gap-4 items-start hover:bg-white/[0.02] transition">
        <div className="md:col-span-1 text-sm text-gray-500">04</div>

        <div className="md:col-span-7">
          <h3 className="text-xl text-gray-100 mb-1">
            Results you can measure
          </h3>
          <p className="text-gray-400 text-sm max-w-xl">
            40–52% improvement in outreach success rates.
          </p>
        </div>

        <div className="md:col-span-4 flex gap-2 flex-wrap">
          <span className="text-xs px-2 py-1 rounded-full border border-green-500/30 text-green-400">
            +40–52% results
          </span>
          <span className="text-xs px-2 py-1 rounded-full border border-white/10 text-gray-500 line-through">
            No accountability
          </span>
        </div>
      </div>

    </div>

  </div>
</section>

<section className="bg-[#050507] px-6 py-16">
  <div className="max-w-7xl mx-auto">

    {/* MAIN CONTAINER */}
    <div className="border border-white/10 rounded-2xl bg-[#0b0b12]">

      <div className="grid md:grid-cols-2">

        {/* LEFT SIDE */}
        <div className="p-6 md:p-10 border-b md:border-b-0 md:border-r border-white/10">
          
          <p className="text-xs tracking-[0.35em] text-purple-400 mb-3">
            GET STARTED
          </p>

          <h2 className="text-3xl md:text-5xl font-light text-white leading-tight mb-4">
            Ready to talk to  
            <br />
            the right people?
          </h2>

          <p className="text-gray-400 text-base max-w-md">
            Two questions. One call. Your list gets built before you hang up.
          </p>

        </div>

        {/* RIGHT SIDE */}
        <div className="p-6 md:p-10 flex flex-col justify-between">

          {/* ACTION BLOCK */}
          <div>
            <h3 className="text-lg text-gray-200 mb-4">
              Start your request
            </h3>

            <div className="flex flex-col gap-3">

              <Link to="/contact">
                <button className="group px-5 py-2.5 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-medium shadow-md hover:scale-[1.03] transition duration-300">
                  <span className="flex items-center justify-center gap-2">
                    Book a call
                    <span className="group-hover:translate-x-1 transition">→</span>
                  </span>
                </button>
              </Link>

            </div>
          </div>

          {/* TRUST LINE */}
          <div className="mt-6 pt-4 border-t border-white/10 text-xs text-gray-500">
            No contracts • Delivered in 24–48 hours • 100% human-verified
          </div>

        </div>

      </div>

    </div>

  </div>
</section>

    </>
  );
}