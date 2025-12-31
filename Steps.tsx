
import React from 'react';
import { OFFER_URL } from '../constants';

export const Steps: React.FC = () => {
  return (
    <div id="how-it-works" className="bg-slate-50 py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">How to Claim Your Prize</h2>
          <p className="text-lg text-slate-600">Three simple steps stand between you and a $1000 shopping spree. Don't wait, every second counts!</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -translate-y-12"></div>
          
          {[
            { step: "01", title: "Click the Button", desc: "Hit the 'Enter Now' button to visit our official secure entry page." },
            { step: "02", title: "Verify Your Email", desc: "Complete a quick 2-minute information session to confirm your eligibility." },
            { step: "03", title: "Win & Spend", desc: "Keep an eye on your inbox! Winners are selected every 24 hours." }
          ].map((item, idx) => (
            <div key={idx} className="relative z-10 flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-white border-4 border-blue-600 flex items-center justify-center mb-6 shadow-xl">
                <span className="text-2xl font-black text-blue-600">{item.step}</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">{item.title}</h3>
              <p className="text-slate-600 max-w-[260px]">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <a 
            href={OFFER_URL}
            className="inline-flex items-center space-x-3 bg-blue-600 hover:bg-blue-700 text-white px-12 py-5 rounded-2xl font-black text-xl transition-all shadow-xl shadow-blue-200"
          >
            <span>START STEP 1</span>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </a>
        </div>
      </div>
    </div>
  );
};
