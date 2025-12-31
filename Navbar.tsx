
import React from 'react';
import { OFFER_URL, BRAND_NAME } from '../constants';

export const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center space-x-2">
            <div className="bg-blue-600 w-8 h-8 rounded-lg flex items-center justify-center">
              <span className="text-white font-black text-xl">V</span>
            </div>
            <span className="text-2xl font-black tracking-tight text-slate-900">{BRAND_NAME}</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8 text-sm font-semibold text-slate-600">
            <a href="#how-it-works" className="hover:text-blue-600 transition-colors">How it Works</a>
            <a href="#winners" className="hover:text-blue-600 transition-colors">Recent Winners</a>
            <a href="#faq" className="hover:text-blue-600 transition-colors">FAQ</a>
          </div>

          <div className="flex items-center">
            <a 
              href={OFFER_URL}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full text-sm font-bold shadow-lg shadow-blue-200 transition-all transform hover:scale-105"
            >
              Enter Now
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};
