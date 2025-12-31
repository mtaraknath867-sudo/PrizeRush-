
import React, { useState } from 'react';

const FAQ_DATA = [
  {
    q: "Is this really free?",
    a: "Yes! There is absolutely no cost to enter. Our sponsors fund these giveaways to gain brand visibility and consumer feedback."
  },
  {
    q: "How are winners chosen?",
    a: "Winners are selected through a random computerized draw among all eligible entries that have completed the full confirmation process."
  },
  {
    q: "Can I enter more than once?",
    a: "To keep it fair, we only allow one entry per household per month. Duplicate entries will be automatically disqualified."
  },
  {
    q: "How will I get my gift card?",
    a: "If you win, an email will be sent to the address you provided with instructions on how to claim your $1000 Visa e-Gift card."
  }
];

export const FAQ: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div id="faq" className="bg-slate-50 py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">Got Questions?</h2>
          <p className="text-lg text-slate-600">Everything you need to know about the PrizeRush giveaway.</p>
        </div>

        <div className="space-y-4">
          {FAQ_DATA.map((item, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <button 
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full px-8 py-6 text-left flex justify-between items-center group"
              >
                <span className="text-lg font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{item.q}</span>
                <svg 
                  className={`w-6 h-6 text-slate-400 transition-transform ${openIdx === i ? 'rotate-180' : ''}`}
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIdx === i && (
                <div className="px-8 pb-6 text-slate-600 leading-relaxed border-t border-slate-50 pt-4">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
