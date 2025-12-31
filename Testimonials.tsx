
import React from 'react';

const REVIEWS = [
  {
    name: "Samantha Brooks",
    comment: "I couldn't believe it when I got the email! The $1000 Visa card was in my inbox within an hour. I already used it to pay my bills!",
    location: "Chicago, IL",
    avatar: "https://picsum.photos/id/64/100/100",
    verified: true,
    payoutDate: "Oct 24, 2023"
  },
  {
    name: "James Wilson",
    comment: "This is legit! Used my gift card to buy a new laptop for college. The confirmation process was super fast and the money is real.",
    location: "Austin, TX",
    avatar: "https://picsum.photos/id/91/100/100",
    verified: true,
    payoutDate: "Oct 21, 2023"
  },
  {
    name: "Maria Rodriguez",
    comment: "Simple process, real results. I received my payment link via SMS and Email. Best giveaway experience ever.",
    location: "Miami, FL",
    avatar: "https://picsum.photos/id/65/100/100",
    verified: true,
    payoutDate: "Oct 18, 2023"
  }
];

export const Testimonials: React.FC = () => {
  return (
    <div id="winners" className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">Real Winners, <br className="hidden md:block"/> Real Payouts</h2>
            <p className="text-lg text-slate-600">See how our lucky winners are spending their $1000 Visa rewards. Every winner listed here has successfully claimed their prize.</p>
          </div>
          <div className="bg-green-50 px-6 py-4 rounded-2xl border border-green-100 flex items-center space-x-4">
             <div className="p-2 bg-green-500 rounded-full text-white">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
             </div>
             <div>
                <p className="text-green-800 font-bold text-sm">Verified Payouts</p>
                <p className="text-green-600 text-xs font-medium">100% Secure & Confirmed</p>
             </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map((review, i) => (
            <div key={i} className="bg-slate-50 p-8 rounded-3xl border border-slate-100 flex flex-col h-full hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <img src={review.avatar} className="w-12 h-12 rounded-full object-cover shadow-md" alt={review.name} />
                  <div>
                    <h4 className="font-bold text-slate-900">{review.name}</h4>
                    <p className="text-xs text-slate-500">{review.location}</p>
                  </div>
                </div>
                {review.verified && (
                  <div className="flex flex-col items-end">
                    <span className="text-[10px] font-black text-green-600 uppercase tracking-widest bg-green-100 px-2 py-0.5 rounded">Paid</span>
                    <span className="text-[9px] text-slate-400 mt-1">{review.payoutDate}</span>
                  </div>
                )}
              </div>
              <div className="flex space-x-1 mb-4">
                {[1,2,3,4,5].map(s => (
                  <svg key={s} className="w-4 h-4 text-yellow-500 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                ))}
              </div>
              <p className="text-slate-700 italic flex-grow leading-relaxed">"{review.comment}"</p>
              
              <div className="mt-6 pt-6 border-t border-slate-200 flex items-center text-[11px] font-bold text-slate-400 space-x-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.64.304 1.24.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                <span>TRANSACTION VERIFIED</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
