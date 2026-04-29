// import React, { useState } from "react";
// import { FiShield, FiCheck, FiPlus, FiMinus } from "react-icons/fi";
// import Plan from "./Plan";

// export default function Pricing() {

//   const [active, setActive] = useState(0);

//   const faqs = [
//     {
//       q: "What is the 95% accuracy guarantee?",
//       a: "We guarantee that at least 95% of the mobile numbers and emails in your list will be accurate and reachable. If more than 5% is incorrect, we replace them free — no questions asked."
//     },
//     {
//       q: "How do I claim a replacement?",
//       a: "Simply flag the inaccurate contacts and send them back. We verify and replace them within 24–48 hours."
//     },
//     {
//       q: "What's included in every lead?",
//       a: "Verified mobile number, work email, LinkedIn profile, job title, and company name — all human-verified."
//     },
//     {
//       q: "How long does delivery take?",
//       a: "Delivered within 24–48 hours. No rush fees — it's standard."
//     },
//     {
//       q: "Can I filter by role, industry, or location?",
//       a: "Yes — you define your exact target and we build the list accordingly."
//     },
//     {
//       q: "Are prices inclusive of GST?",
//       a: "No — 18% GST is added at checkout. Full breakdown is shown upfront."
//     }
//   ];}
// export default function Pricing() {
//   return (
//     <>

//     {/* HERO SECTION */}
//     <section className="bg-[#050507] text-white px-6 py-32">
//       <div className="max-w-5xl mx-auto text-center">

//         {/* Label */}
//         <p className="text-xs tracking-[0.3em] text-purple-400 mb-6">
//           PRICING
//         </p>

//         {/* Heading */}
//         <h2 className="text-4xl md:text-6xl font-light leading-tight mb-6">
//           <span className="block text-gray-200">Simple pricing.</span>
//           <span className="block bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
//             Serious results.
//           </span>
//         </h2>

//         {/* Subtext */}
//         <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-16 leading-relaxed">
//           One flat rate per verified lead — direct mobile number and work email included. 
//           No hidden fees, no subscriptions, no surprises.
//         </p>

//         {/* Pricing Row */}
//         <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-10">

//           {/* Price Card */}
//           <div className="px-10 py-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
//             <h3 className="text-5xl font-light text-white mb-2">₹30</h3>
//             <p className="text-gray-400 text-lg">
//               per verified lead
//             </p>
//           </div>

//           {/* Guarantee Card */}
//           <div className="flex items-center gap-4 px-8 py-6 rounded-2xl bg-green-500/10 border border-green-500/20 text-left max-w-md">
            
//             <div className="w-10 h-10 flex items-center justify-center rounded-full bg-green-500/20">
//               <FiShield className="text-green-400 text-lg" />
//             </div>

//             <div>
//               <p className="text-green-400 font-medium">
//                 95% accuracy guaranteed
//               </p>
//               <p className="text-gray-400 text-sm">
//                 Free replacements if accuracy drops below 95%
//               </p>
//             </div>

//           </div>

//         </div>

//         {/* Footer Note */}
//         <p className="text-gray-500 text-sm">
//           Mobile number + email included in every lead · GST 18% extra
//         </p>

//       </div>
//     </section>

// {/* PLANS */}
// <Plan></Plan>






// <section className="bg-[#050507] px-6 py-36 text-white">
//   <div className="max-w-7xl mx-auto">

//     {/* ===== GUARANTEE (HERO STYLE) ===== */}
//     <div className="grid md:grid-cols-2 gap-16 items-center mb-28">

//       {/* LEFT CONTENT */}
//       <div>
//         <p className="text-xs tracking-[0.35em] text-green-400 mb-6">
//           GUARANTEE
//         </p>

//         <h2 className="text-4xl md:text-6xl font-light leading-tight mb-6">
//           95% accuracy —  
//           <br />
//           or we fix it.
//         </h2>

//         <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
//           If more than 5% of your delivered contacts are incorrect or unreachable, 
//           we replace them — no questions, no delays, no hidden conditions.
//         </p>
//       </div>

//       {/* RIGHT BIG NUMBER */}
//       <div className="text-center md:text-right">
//         <h1 className="text-[120px] md:text-[160px] font-light text-white leading-none">
//           95%
//         </h1>
//         <p className="text-gray-500 mt-4">
//           Verified accuracy rate
//         </p>
//       </div>

//     </div>

//     {/* DIVIDER */}
//     <div className="border-t border-white/10 mb-20"></div>

//     {/* ===== ENTERPRISE SECTION ===== */}
//     <div className="grid md:grid-cols-2 gap-16 items-center">

//       {/* LEFT */}
//       <div>
//         <p className="text-xs tracking-[0.35em] text-purple-400 mb-6">
//           ENTERPRISE
//         </p>

//         <h3 className="text-3xl md:text-5xl font-light mb-6 leading-tight">
//           Scaling beyond  
//           <br />
//           20,000 leads?
//         </h3>

//         <p className="text-gray-400 text-lg max-w-xl mb-8">
//           We handle high-volume, fully custom data builds — tailored to your exact 
//           targeting requirements across industries, roles, and geographies.
//         </p>

//         {/* TAGS */}
//         <div className="flex flex-wrap gap-3">
//           {[
//             "25,000+ leads",
//             "Multi-industry",
//             "Department-level targeting",
//             "Global coverage",
//             "Recurring pipelines"
//           ].map((tag, i) => (
//             <span
//               key={i}
//               className="text-xs px-4 py-2 border border-white/10 text-gray-300 rounded-full hover:border-white/30 transition"
//             >
//               {tag}
//             </span>
//           ))}
//         </div>

//       </div>

//       {/* RIGHT CTA */}
//       <div className="flex flex-col items-start md:items-end gap-6">

//         <div className="text-right">
//           <p className="text-gray-500 text-sm mb-2">
//             Custom pricing available
//           </p>

//           <p className="text-xl text-gray-200">
//             Built to match your scale
//           </p>
//         </div>

//         <button className="px-12 py-4 bg-white text-black rounded-lg text-lg font-medium hover:bg-gray-200 transition">
//           Talk to us
//         </button>

//       </div>

//     </div>

//   </div>
// </section>





// <section className="bg-[#050507] text-white px-6 py-36">
//       <div className="max-w-4xl mx-auto">

//         {/* HEADER */}
//         <div className="mb-20 text-center">
//           <p className="text-xs tracking-[0.4em] text-purple-400 mb-6">
//             FAQ
//           </p>

//           <h2 className="text-4xl md:text-6xl font-light">
//             Common questions
//           </h2>
//         </div>

//         {/* FAQ LIST */}
//         <div className="border-t border-white/10 divide-y divide-white/10">

//           {faqs.map((item, i) => (
//             <div key={i}>

//               {/* QUESTION */}
//               <button
//                 onClick={() => setActive(active === i ? null : i)}
//                 className="w-full flex items-center justify-between py-6 text-left group"
//               >
//                 <span className="text-lg md:text-xl text-gray-200 group-hover:translate-x-1 transition">
//                   {item.q}
//                 </span>

//                 <span className="text-gray-400">
//                   {active === i ? <FiMinus /> : <FiPlus />}
//                 </span>
//               </button>

//               {/* ANSWER */}
//               <div
//                 className={`overflow-hidden transition-all duration-500 ${
//                   active === i ? "max-h-40 pb-6" : "max-h-0"
//                 }`}
//               >
//                 <p className="text-gray-400 leading-relaxed max-w-2xl">
//                   {item.a}
//                 </p>
//               </div>

//             </div>
//           ))}

//         </div>

//         {/* CTA */}
//         <div className="mt-24 flex flex-col md:flex-row items-center justify-between gap-10 border border-white/10 rounded-2xl px-10 py-12">

//           {/* LEFT */}
//           <div>
//             <h3 className="text-2xl font-light text-gray-200 mb-3">
//               Still have questions?
//             </h3>

//             <p className="text-gray-400">
//               We’ll help you choose the right list and get started quickly.
//             </p>
//           </div>

//           {/* RIGHT */}
//           <div className="flex flex-col gap-4 w-full md:w-auto">

//             <button className="px-8 py-3 bg-white text-black rounded-lg font-medium hover:bg-gray-200 transition">
//               Book a call
//             </button>

//             <button className="px-8 py-3 border border-white/10 text-gray-300 hover:text-white hover:border-white/30 rounded-lg transition">
//               See sample list
//             </button>

//           </div>

//         </div>

//       </div>
//     </section>
//     </>
//   );
// }



import React, { useState } from "react";
import { FiShield, FiCheck, FiPlus, FiMinus } from "react-icons/fi";
import Plan from "./Plan";
import { Link } from "react-router-dom";

export default function Pricing() {

  const [active, setActive] = useState(0);

  const faqs = [
    {
      q: "What is the 95% accuracy guarantee?",
      a: "We guarantee that at least 95% of the mobile numbers and emails in your list will be accurate and reachable. If more than 5% is incorrect, we replace them free — no questions asked."
    },
    {
      q: "How do I claim a replacement?",
      a: "Simply flag the inaccurate contacts and send them back. We verify and replace them within 24–48 hours."
    },
    {
      q: "What's included in every lead?",
      a: "Verified mobile number, work email, LinkedIn profile, job title, and company name — all human-verified."
    },
    {
      q: "How long does delivery take?",
      a: "Delivered within 24–48 hours. No rush fees — it's standard."
    },
    {
      q: "Can I filter by role, industry, or location?",
      a: "Yes — you define your exact target and we build the list accordingly."
    },
    {
      q: "Are prices inclusive of GST?",
      a: "No — 18% GST is added at checkout. Full breakdown is shown upfront."
    }
  ];

  return (
    <>

    {/* HERO SECTION */}
    <section className="bg-[#050507] text-white px-6 pt-[130px] pb-8">
      <div className="max-w-5xl mx-auto text-center">

        <p className="text-xs tracking-[0.3em] text-purple-400 mb-6">
          PRICING
        </p>

        <h2 className="text-4xl md:text-6xl font-light leading-tight mb-6">
          <span className="block text-gray-200">Simple pricing.</span>
          <span className="block bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
            Serious results.
          </span>
        </h2>

        <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-16 leading-relaxed">
          One flat rate per verified lead — direct mobile number and work email included. 
          No hidden fees, no subscriptions, no surprises.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-10">

          {/* PRICE */}
          <div className="px-10 py-8 rounded-2xl border border-white/10">
            <h3 className="text-5xl font-light text-white mb-2">₹30</h3>
            <p className="text-gray-400 text-lg">
              per verified lead
            </p>
          </div>

          {/* GUARANTEE */}
          <div className="flex items-center gap-4 px-8 py-6 rounded-2xl border border-green-500/20">
            <div className="w-10 h-10 flex items-center justify-center rounded-full border border-green-500/30">
              <FiShield className="text-green-400" />
            </div>

            <div>
              <p className="text-green-400 font-medium">
                95% accuracy guaranteed
              </p>
              <p className="text-gray-400 text-sm">
                Free replacements if accuracy drops below 95%
              </p>
            </div>
          </div>

        </div>


      </div>
    </section>

    {/* PLANS */}
    <Plan />

    {/* GUARANTEE + ENTERPRISE */}
    <section className="bg-[#050507] px-6 py-20 text-white">
      <div className="max-w-7xl mx-auto">

        {/* GUARANTEE */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-28">

          <div>
            <p className="text-xs tracking-[0.35em] text-green-400 mb-6">
              GUARANTEE
            </p>

            <h2 className="text-4xl md:text-6xl font-light mb-6">
              95% accuracy — or we fix it.
            </h2>

            <p className="text-gray-400 text-lg max-w-xl">
              If more than 5% of your data is incorrect, we replace it — no delays.
            </p>
          </div>

          <div className="text-right">
            <h1 className="text-[120px] font-light">95%</h1>
            <p className="text-gray-500">Verified accuracy rate</p>
          </div>

        </div>

        <div className="border-t border-white/10 mb-20"></div>

        {/* ENTERPRISE */}
        <div className="grid md:grid-cols-2 gap-16 items-center">

          <div>
            <p className="text-xs tracking-[0.35em] text-purple-400 mb-6">
              ENTERPRISE
            </p>

            <h3 className="text-3xl md:text-5xl font-light mb-6">
              Need more than 20,000 leads?
            </h3>

            <p className="text-gray-400 text-lg mb-8">
              We handle large-scale custom data builds tailored to your needs.
            </p>

            <div className="flex flex-wrap gap-3">
              {["25,000+", "Multi-industry", "Global", "Recurring"].map((tag, i) => (
                <span key={i} className="text-xs px-4 py-2 border border-white/10 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="text-right">
  <Link
    to="/contact"
    className="px-10 py-4 bg-white text-black rounded-lg hover:bg-gray-200 transition inline-block"
  >
    Talk to us
  </Link>
</div>

        </div>

      </div>
    </section>

    {/* FAQ */}
    <section className="bg-[#050507] text-white px-6 py-14">
  <div className="max-w-4xl mx-auto">

    <div className="mb-10 text-center">
      <p className="text-xs tracking-[0.4em] text-purple-400 mb-3">
        FAQ
      </p>
      <h2 className="text-4xl md:text-6xl font-light">
        Common questions
      </h2>
    </div>

    <div className="border-t border-white/10 divide-y divide-white/10">

      {faqs.map((item, i) => (
        <div key={i}>
          <button
            onClick={() => setActive(active === i ? null : i)}
            className="w-full flex justify-between py-4 text-left"
          >
            <span className="text-base text-gray-200">{item.q}</span>
            {active === i ? <FiMinus /> : <FiPlus />}
          </button>

          <div className={`${active === i ? "max-h-40 pb-4" : "max-h-0"} overflow-hidden transition-all duration-500`}>
            <p className="text-gray-400 text-sm">{item.a}</p>
          </div>
        </div>
      ))}

    </div>

    {/* CTA */}
    <div className="mt-10 flex flex-col md:flex-row justify-between gap-4 border border-white/10 rounded-2xl px-6 py-6">

      <div>
        <h3 className="text-xl font-light mb-2">
          Still have questions?
        </h3>
        <p className="text-gray-400 text-sm">
          Book a quick call and we’ll help you.
        </p>
      </div>

      <Link to="/contact">
        <button className="px-6 py-2 border border-white/10 text-gray-300 rounded-lg hover:text-white hover:border-white/30 transition">
          Book a call
        </button>
      </Link>

    </div>

  </div>
</section>

    </>
  );
}