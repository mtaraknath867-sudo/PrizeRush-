
import React from 'react';

const RECENT_WINNERS = [
  { name: "John D.", amount: "$1,000", time: "2 mins ago", status: "Sent" },
  { name: "Linda K.", amount: "$1,000", time: "14 mins ago", status: "Sent" },
  { name: "Rajiv S.", amount: "$1,000", time: "32 mins ago", status: "Sent" },
  { name: "Sofia V.", amount: "$1,000", time: "1 hour ago", status: "Sent" },
];

export const LivePayouts: React.FC = () => {
  return (
    <div className="bg-slate-900 py-6 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-3">
             <div className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </div>
              <span className="text-white font-bold text-sm tracking-widest uppercase">Live Payout Feed</span>
          </div>
          
          <div className="flex overflow-x-auto no-scrollbar space-x-8 md:space-x-12 w-full md:w-auto">
            {RECENT_WINNERS.map((winner, i) => (
              <div key={i} className="flex items-center space-x-3 whitespace-nowrap">
                <div className="text-white/60 text-xs">{winner.time}</div>
                <div className="text-white font-medium">{winner.name}</div>
                <div className="text-yellow-400 font-bold">{winner.amount}</div>
                <div className="bg-green-500/10 text-green-400 text-[10px] font-black px-2 py-0.5 rounded border border-green-500/20 uppercase tracking-tighter">
                  {winner.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
