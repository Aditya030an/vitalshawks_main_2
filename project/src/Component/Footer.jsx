// import React from "react";
// import { FiMail, FiPhone } from "react-icons/fi";
// import logo from "./photos/finalewhite.png"

// export default function Footer() {
//   return (
// <footer className="relative bg-[#050507] text-white">

//       {/* Background Glow */}
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(120,80,255,0.12),transparent_60%)]"></div>

//       <div className="relative max-w-7xl mx-auto px-6 pb-16">

//         {/* GLASS CARD */}
//         <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl px-8 md:px-12 py-14 shadow-[0_0_60px_rgba(120,80,255,0.08)]">

//           <div className="grid md:grid-cols-4 gap-12">

//             {/* BRAND */}
//             <div>
//               <div className="flex items-center gap-3 mb-5">
//                 <img src={logo} alt="logo" className="h-24 w-28 rounded-lg" />

//               </div>

//               <p className="text-gray-400 text-sm leading-relaxed">
//                 We help sales teams close faster by delivering verified,
//                 decision-maker contact data — built manually, not scraped.
//               </p>
//             </div>

//             {/* LINKS */}
//             <div>
//               <p className="text-xs tracking-[0.3em] text-gray-500 mb-5 uppercase">
//                 Company
//               </p>

//               <ul className="space-y-3 text-gray-400 text-sm">
//                 <li><a href="#" className="hover:text-white transition">Solutions</a></li>
//                 <li><a href="#" className="hover:text-white transition">Data</a></li>
//                 <li><a href="#" className="hover:text-white transition">Pricing</a></li>
//                 <li><a href="#" className="hover:text-white transition">About</a></li>
//               </ul>
//             </div>

//             {/* CONTACT */}
//             <div>
//               <p className="text-xs tracking-[0.3em] text-gray-500 mb-5 uppercase">
//                 Contact
//               </p>

//               <div className="space-y-4 text-sm text-gray-400">

//                 <a
//                   href="mailto:info@vitalhawks.com"
//                   className="flex items-center gap-3 hover:text-white transition"
//                 >
//                   <FiMail /> info@vitalhawks.com
//                 </a>

//                 <a
//                   href="https://wa.me/918923705237"
//                   target="_blank"
//                   className="flex items-center gap-3 hover:text-white transition"
//                 >
//                   <FiPhone /> +91 89237 05237
//                 </a>

//               </div>
//             </div>

//             {/* CTA */}
//             <div>
//               <p className="text-xs tracking-[0.3em] text-gray-500 mb-5 uppercase">
//                 Get Started
//               </p>

//               <p className="text-gray-400 text-sm mb-6">
//                 Ready to reach the right people and close more deals?
//               </p>

//               <button className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-sm hover:scale-[1.03] transition">
//                 Book a call
//               </button>
//             </div>

//           </div>

//           {/* BOTTOM */}
//           <div className="border-t border-white/10 mt-14 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">

//             <p>© {new Date().getFullYear()} VitalHawks. All rights reserved.</p>

//             <div className="flex gap-6 mt-4 md:mt-0">
//               <a href="#" className="hover:text-white transition">Privacy</a>
//               <a href="#" className="hover:text-white transition">Terms</a>
//               <a href="#" className="hover:text-white transition">Contact</a>
//             </div>

//           </div>

//         </div>
//       </div>
//     </footer>
//   );
// }


import { Link } from "react-router-dom";
import React from "react";
import { FiMail, FiPhone, FiArrowUpRight } from "react-icons/fi";
import logo from "./photos/finalewhite.png";

export default function Footer() {
  return (
    <footer className="bg-[#050507] text-white border-t border-white/10">

      <div className="max-w-7xl mx-auto px-6 py-20">

        {/* TOP GRID */}
        <div className="grid md:grid-cols-5 gap-12">

          {/* BRAND */}
          <div className="md:col-span-2">
            
            {/* 🔥 Bigger Logo */}
            <img 
              src={logo} 
              alt="logo" 
              className="h-28 md:h-32 mb-6 object-contain"
            />

            <p className="text-gray-400 text-sm leading-relaxed max-w-md">
              We help sales teams close faster by delivering verified,
              decision-maker contact data — built manually, not scraped.
            </p>

          </div>

          {/* LINKS */}
          <div>
            <p className="text-xs tracking-[0.35em] text-gray-500 mb-6 uppercase">
              Company
            </p>

            <ul className="space-y-4 text-gray-400 text-sm">
              {["Solutions", "Data", "Pricing", "About"].map((item) => (
                <li key={item}>
                  <a href="#" className="group flex items-center gap-2 hover:text-white transition">
                    {item}
                    <FiArrowUpRight className="opacity-0 group-hover:opacity-100 text-xs transition" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <p className="text-xs tracking-[0.35em] text-gray-500 mb-6 uppercase">
              Contact
            </p>

            <div className="space-y-4 text-sm text-gray-400">

              <a
                href="mailto:info@vitalhawks.com"
                className="flex items-center gap-3 hover:text-white transition"
              >
                <FiMail /> info@vitalhawks.com
              </a>

              <a
                href="https://wa.me/918923705237"
                target="_blank"
                className="flex items-center gap-3 hover:text-white transition"
              >
                <FiPhone /> +91 89237 05237
              </a>

            </div>
          </div>

          {/* CTA */}
          <div>
            <p className="text-xs tracking-[0.35em] text-gray-500 mb-6 uppercase">
              Get Started
            </p>

            <p className="text-gray-400 text-sm mb-6">
              Ready to reach the right people and close more deals?
            </p>





            <Link to="/contact">
  <button className="w-full py-3 rounded-lg bg-white text-black text-sm font-medium hover:bg-gray-200 transition">
    Book a call
  </button>
</Link>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="border-t border-white/10 mt-16 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">

          {/* LEFT */}
          <p>
            © {new Date().getFullYear()} VitalHawks. All rights reserved.
          </p>

         
         

        </div>

      </div>
    </footer>
  );
}