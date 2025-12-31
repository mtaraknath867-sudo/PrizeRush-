
import React from 'react';
import { OFFER_URL } from '../constants';

export const Hero: React.FC = () => {
  return (
    <div className="relative visa-gradient py-20 lg:py-32 overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-96 h-96 bg-blue-400 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 left-0 translate-y-12 -translate-x-12 w-96 h-96 bg-indigo-500 rounded-full blur-3xl opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 bg-blue-500/20 px-4 py-2 rounded-full mb-6 border border-blue-400/30">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
              </span>
              <span className="text-white text-xs font-bold uppercase tracking-widest">Limited Entry Slots Available</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6">
              Get a <span className="gold-text">$1000</span> <br className="hidden md:block"/> Visa Gift Card
            </h1>
            
            <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Your chance to win is just one click away. Enter your information now to participate in our exclusive monthly giveaway.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
              <a 
                href={OFFER_URL}
                className="w-full sm:w-auto px-10 py-5 bg-yellow-500 hover:bg-yellow-400 text-slate-900 font-black text-xl rounded-xl shadow-[0_10px_30px_rgba(247,182,0,0.3)] transition-all transform hover:-translate-y-1 active:scale-95"
              >
                ENTER FOR FREE NOW
              </a>
              <p className="text-blue-200 text-sm font-medium">
                No Purchase Necessary. <br/> Ends in 24 hours.
              </p>
            </div>

            <div className="mt-10 flex items-center justify-center lg:justify-start space-x-6 text-blue-200">
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-2xl font-bold text-white">4.9/5</span>
                <span className="text-xs uppercase tracking-wider">User Rating</span>
              </div>
              <div className="h-8 w-[1px] bg-blue-400/30"></div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-2xl font-bold text-white">12.5k+</span>
                <span className="text-xs uppercase tracking-wider">Total Winners</span>
              </div>
            </div>
          </div>

          <div className="relative group perspective-1000">
            <div className="relative z-10 animate-float">
              {/* Ultra-Premium Card Container */}
              <div className="relative card-shadow rounded-[1.8rem] overflow-hidden transform rotate-2 group-hover:rotate-0 transition-all duration-700 shine-effect aspect-[1.58/1] w-full max-w-[500px] mx-auto bg-[#1a1f71] border border-white/10">
                
                {/* Metallic Texture Overlay */}
                <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/carbon-fibre.png")' }}></div>
                
                {/* Glossy Overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-white/5 to-white/20 pointer-events-none"></div>
                
                {/* Card Content */}
                <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between text-white pointer-events-none">
                  <div className="flex justify-between items-start">
                    {/* EMV Chip */}
                    <div className="w-14 h-10 md:w-16 md:h-12 bg-gradient-to-br from-yellow-300 via-yellow-500 to-yellow-600 rounded-lg shadow-[inset_0_1px_1px_rgba(255,255,255,0.5)] flex items-center justify-center border border-black/20 overflow-hidden">
                       <div className="grid grid-cols-3 gap-0.5 w-full h-full p-1 opacity-50">
                          {[...Array(6)].map((_, i) => <div key={i} className="border border-black/10 rounded-sm"></div>)}
                       </div>
                    </div>
                    {/* Visa Logo & Type */}
                    <div className="text-right">
                       <h2 className="text-3xl md:text-4xl font-black italic tracking-tighter drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] text-white">VISA</h2>
                       <p className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-blue-200 mt-1">GIFT CARD</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {/* Card Number */}
                    <div className="relative">
                      <p className="text-xl md:text-3xl font-mono tracking-[0.2em] drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] text-white text-center md:text-left">
                        4532 8821 0041 2025
                      </p>
                    </div>
                    
                    {/* Bottom Info */}
                    <div className="flex justify-between items-end">
                      <div className="space-y-1">
                        <p className="text-[9px] md:text-[10px] uppercase tracking-widest text-blue-300 font-bold">Valid Thru</p>
                        <p className="text-sm md:text-lg font-mono tracking-wider font-bold">12/30</p>
                        <p className="text-xs md:text-sm font-bold tracking-widest uppercase text-white mt-1">PRIZE RUSH WINNER</p>
                      </div>
                      
                      {/* Big Value Display */}
                      <div className="flex flex-col items-end">
                        <div className="bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-xl border border-white/20 shadow-inner">
                           <p className="text-[10px] font-bold text-blue-200 uppercase tracking-tighter text-right">Value</p>
                           <p className="text-2xl md:text-4xl font-black text-yellow-400 drop-shadow-[0_0_15px_rgba(247,182,0,0.5)]">$1,000</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Holographic Sticker */}
                <div className="absolute top-1/2 left-8 -translate-y-1/2 w-10 h-10 rounded-full bg-gradient-to-tr from-blue-400 via-purple-400 to-pink-400 opacity-30 blur-sm pointer-events-none"></div>
              </div>

              {/* Verified Payout Floating Badge */}
              <div className="absolute -bottom-10 -right-4 glass-effect p-5 rounded-2xl shadow-2xl max-w-[260px] border border-white/20 z-20 transform -rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white shadow-[0_0_20px_rgba(34,197,94,0.5)]">
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <div>
                    <p className="text-white font-black text-sm uppercase tracking-tight">Verified Payout</p>
                    <div className="flex items-center space-x-1">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <p className="text-green-300 text-xs font-bold">Funds Allocated</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Background glowing rings */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[115%] h-[115%] border border-white/10 rounded-full -z-10 animate-pulse"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-white/5 rounded-full -z-10"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
