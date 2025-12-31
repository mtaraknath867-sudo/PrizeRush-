
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import { OFFER_URL, BRAND_NAME } from './constants';

// --- Types ---
interface Message {
  role: 'user' | 'bot';
  text: string;
}

// --- Components ---

const Navbar: React.FC = () => (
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
          <a href={OFFER_URL} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full text-sm font-bold shadow-lg shadow-blue-200 transition-all transform hover:scale-105">
            Enter Now
          </a>
        </div>
      </div>
    </div>
  </nav>
);

const Hero: React.FC = () => (
  <div className="relative visa-gradient py-20 lg:py-32 overflow-hidden">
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
            <span className="text-white text-xs font-bold uppercase tracking-widest">Limited Slots Available</span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6">
            Get a <span className="gold-text">$1000</span> <br className="hidden md:block"/> Visa Gift Card
          </h1>
          <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Your chance to win is just one click away. Enter your information now for our exclusive monthly giveaway.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
            <a href={OFFER_URL} className="w-full sm:w-auto px-10 py-5 bg-yellow-500 hover:bg-yellow-400 text-slate-900 font-black text-xl rounded-xl shadow-[0_10px_30px_rgba(247,182,0,0.3)] transition-all transform hover:-translate-y-1 active:scale-95">
              ENTER FOR FREE NOW
            </a>
            <p className="text-blue-200 text-sm font-medium text-center sm:text-left">No Purchase Necessary.<br/>Ends in 24 hours.</p>
          </div>
        </div>
        <div className="relative group perspective-1000">
          <div className="relative z-10 animate-float">
            <div className="relative card-shadow rounded-[1.8rem] overflow-hidden transform rotate-2 group-hover:rotate-0 transition-all duration-700 shine-effect aspect-[1.58/1] w-full max-w-[500px] mx-auto bg-[#1a1f71] border border-white/10">
              <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/carbon-fibre.png")' }}></div>
              <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-white/5 to-white/20 pointer-events-none"></div>
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between text-white pointer-events-none">
                <div className="flex justify-between items-start">
                  <div className="w-14 h-10 md:w-16 md:h-12 bg-gradient-to-br from-yellow-300 via-yellow-500 to-yellow-600 rounded-lg shadow-[inset_0_1px_1px_rgba(255,255,255,0.5)] flex items-center justify-center border border-black/20 overflow-hidden">
                     <div className="grid grid-cols-3 gap-0.5 w-full h-full p-1 opacity-50">
                        {[...Array(6)].map((_, i) => <div key={i} className="border border-black/10 rounded-sm"></div>)}
                     </div>
                  </div>
                  <div className="text-right">
                     <h2 className="text-3xl md:text-4xl font-black italic tracking-tighter drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] text-white">VISA</h2>
                     <p className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-blue-200 mt-1">GIFT CARD</p>
                  </div>
                </div>
                <div className="space-y-6">
                  <p className="text-xl md:text-3xl font-mono tracking-[0.2em] drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] text-white text-center md:text-left">4532 8821 0041 2025</p>
                  <div className="flex justify-between items-end">
                    <div className="space-y-1">
                      <p className="text-[9px] md:text-[10px] uppercase tracking-widest text-blue-300 font-bold">Valid Thru</p>
                      <p className="text-sm md:text-lg font-mono tracking-wider font-bold">12/30</p>
                      <p className="text-xs md:text-sm font-bold tracking-widest uppercase text-white mt-1">PRIZE RUSH WINNER</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-xl border border-white/20 shadow-inner">
                       <p className="text-[10px] font-bold text-blue-200 uppercase tracking-tighter text-right">Value</p>
                       <p className="text-2xl md:text-4xl font-black text-yellow-400 drop-shadow-[0_0_15px_rgba(247,182,0,0.5)]">$1,000</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute top-1/2 left-8 -translate-y-1/2 w-10 h-10 rounded-full bg-gradient-to-tr from-blue-400 via-purple-400 to-pink-400 opacity-30 blur-sm pointer-events-none"></div>
            </div>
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
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[115%] h-[115%] border border-white/10 rounded-full -z-10 animate-pulse"></div>
        </div>
      </div>
    </div>
  </div>
);

const LivePayouts: React.FC = () => (
  <div className="bg-slate-900 py-6 border-y border-white/5">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden">
        <div className="flex items-center space-x-3 shrink-0">
           <div className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </div>
            <span className="text-white font-bold text-sm tracking-widest uppercase">Live Payout Feed</span>
        </div>
        <div className="flex overflow-x-auto no-scrollbar space-x-12 w-full md:w-auto pb-2 md:pb-0">
          {[
            { name: "John D.", amount: "$1,000", time: "2m ago" },
            { name: "Linda K.", amount: "$1,000", time: "14m ago" },
            { name: "Rajiv S.", amount: "$1,000", time: "32m ago" },
            { name: "Sofia V.", amount: "$1,000", time: "1h ago" }
          ].map((winner, i) => (
            <div key={i} className="flex items-center space-x-3 whitespace-nowrap">
              <div className="text-white/60 text-xs">{winner.time}</div>
              <div className="text-white font-medium">{winner.name}</div>
              <div className="text-yellow-400 font-bold">{winner.amount}</div>
              <div className="bg-green-500/10 text-green-400 text-[10px] font-black px-2 py-0.5 rounded border border-green-500/20 uppercase">Sent</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const Features: React.FC = () => (
  <div className="bg-white py-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-3 gap-10">
        {[
          { title: "Instant Delivery", desc: "e-gift card delivered instantly upon winning.", icon: "⚡" },
          { title: "Zero Fees", desc: "100% free to enter. No credit card required.", icon: "💎" },
          { title: "Spend Anywhere", desc: "Use online or in-store anywhere Visa is accepted.", icon: "💳" }
        ].map((f, i) => (
          <div key={i} className="p-8 rounded-3xl border border-slate-100 hover:border-blue-100 hover:bg-blue-50/50 transition-all">
            <div className="text-3xl mb-4">{f.icon}</div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">{f.title}</h3>
            <p className="text-slate-600 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Steps: React.FC = () => (
  <div id="how-it-works" className="bg-slate-50 py-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">How to Claim Your Prize</h2>
      <div className="grid md:grid-cols-3 gap-12 mt-16">
        {[
          { step: "01", title: "Enter Now", desc: "Click the entry button to visit our secure form." },
          { step: "02", title: "Confirm Email", desc: "Complete a quick session to verify your identity." },
          { step: "03", title: "Win & Spend", desc: "Winners are drawn randomly every 24 hours!" }
        ].map((s, i) => (
          <div key={i} className="flex flex-col items-center">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-2xl mb-6 shadow-xl">{s.step}</div>
            <h3 className="text-2xl font-bold mb-3">{s.title}</h3>
            <p className="text-slate-600">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Testimonials: React.FC = () => (
  <div id="winners" className="bg-white py-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-16 text-center">Real Winners, Real Proof</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {[
          { name: "Samantha B.", city: "Chicago, IL", text: "Got the card in an hour! Used it for groceries." },
          { name: "James W.", city: "Austin, TX", text: "Legit platform! Super fast confirmation." },
          { name: "Maria R.", city: "Miami, FL", text: "Best giveaway ever. Verification was easy." }
        ].map((t, i) => (
          <div key={i} className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <span className="font-bold">{t.name}</span>
              <span className="text-green-500 font-bold text-xs uppercase">Verified Payout</span>
            </div>
            <p className="text-slate-700 italic">"{t.text}"</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const FAQ: React.FC = () => {
  const [open, setOpen] = useState(0);
  const data = [
    { q: "Is this really free?", a: "Yes, our sponsors fund these to get consumer feedback." },
    { q: "How are winners chosen?", a: "Via a random computerized draw from verified entries." }
  ];
  return (
    <div id="faq" className="bg-slate-50 py-24">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl font-black text-center mb-12">Got Questions?</h2>
        <div className="space-y-4">
          {data.map((d, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 cursor-pointer" onClick={() => setOpen(i)}>
              <h4 className="font-bold flex justify-between">{d.q} <span>{open === i ? '−' : '+'}</span></h4>
              {open === i && <p className="mt-4 text-slate-600">{d.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Footer: React.FC = () => (
  <footer className="bg-slate-900 text-slate-400 py-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-2">
          <div className="flex items-center space-x-2 mb-6">
            <div className="bg-blue-600 w-8 h-8 rounded-lg flex items-center justify-center text-white font-black text-xl">V</div>
            <span className="text-2xl font-black text-white">{BRAND_NAME}</span>
          </div>
          <p className="mb-6 max-w-sm">Leading platform for verified gift card giveaways. Partnering with top brands for real rewards.</p>
          <div className="flex space-x-4">
            {/* Social Icons */}
            {['fb', 'ig', 'tw', 'yt'].map((s, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all transform hover:-translate-y-1">
                <span className="text-xs font-bold uppercase">{s}</span>
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6">Company</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#" className="hover:text-blue-500 transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-blue-500 transition-colors">Privacy Policy</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6">Support</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#" className="hover:text-blue-500 transition-colors">Contact</a></li>
            <li><a href="#" className="hover:text-blue-500 transition-colors">Terms</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs opacity-50">
        <p>&copy; {new Date().getFullYear()} {BRAND_NAME}. Not affiliated with Visa Inc.</p>
        <div className="flex space-x-4"><span>SSL SECURED</span><span>NORTON PROTECTED</span></div>
      </div>
    </div>
  </footer>
);

const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [msgs, setMsgs] = useState<Message[]>([{ role: 'bot', text: "Hey! Ready to win $1000? Many people got paid today already!" }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => { scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight); }, [msgs]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input;
    setInput('');
    setMsgs(p => [...p, { role: 'user', text: userMsg }]);
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const res = await ai.models.generateContent({
        model: 'gemini-3-flash-latest',
        contents: userMsg,
        config: { systemInstruction: "Friendly assistant for PrizeRush giveaway. Encourage users to enter at " + OFFER_URL + ". Mention real winners and verified payouts." }
      });
      setMsgs(p => [...p, { role: 'bot', text: res.text || "Click Enter Now to start!" }]);
    } catch {
      setMsgs(p => [...p, { role: 'bot', text: "Servers are busy with winners! Click 'Enter Now' to secure your spot." }]);
    } finally { setLoading(false); }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button onClick={() => setIsOpen(!isOpen)} className="w-16 h-16 bg-blue-600 text-white rounded-full shadow-2xl flex items-center justify-center border-4 border-white transform hover:scale-110 active:scale-95 transition-all">
        {isOpen ? '✕' : '💬'}
      </button>
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-[350px] h-[450px] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-slate-100 animate-in slide-in-from-bottom-5">
          <div className="bg-blue-600 p-4 text-white font-bold flex justify-between">
            <span>Rushy Assistant</span>
            <span className="text-xs bg-green-500 px-2 rounded-full">Live</span>
          </div>
          <div ref={scrollRef} className="flex-grow p-4 overflow-y-auto bg-slate-50 space-y-4">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`p-3 rounded-2xl text-sm max-w-[85%] ${m.role === 'user' ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}>{m.text}</div>
              </div>
            ))}
            {loading && <div className="text-xs text-slate-400 animate-pulse">Typing...</div>}
          </div>
          <div className="p-4 border-t flex space-x-2">
            <input className="flex-grow p-2 text-sm bg-slate-100 rounded-xl focus:outline-none" value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} placeholder="Ask anything..." />
            <button onClick={send} className="bg-blue-600 text-white p-2 px-4 rounded-xl">Send</button>
          </div>
        </div>
      )}
    </div>
  );
};

// --- Main App ---

const App: React.FC = () => {
  const [notif, setNotif] = useState('');

  useEffect(() => {
    const alerts = ['Sarah J. just claimed $1000!', 'Payment Sent to Michael R.', 'Emma W. is a verified winner!'];
    const timer = setInterval(() => {
      setNotif(alerts[Math.floor(Math.random() * alerts.length)]);
      setTimeout(() => setNotif(''), 5000);
    }, 15000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      {notif && (
        <div className="fixed bottom-4 left-4 z-50 animate-in slide-in-from-left-10">
          <div className="bg-white p-4 rounded-xl shadow-2xl border-l-4 border-green-500 flex items-center space-x-3">
            <div className="bg-green-100 p-2 rounded-full">✅</div>
            <p className="text-sm font-bold text-slate-800">{notif}</p>
          </div>
        </div>
      )}
      <Navbar />
      <main>
        <Hero />
        <LivePayouts />
        <Features />
        <Steps />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
      <AIAssistant />
    </div>
  );
};

export default App;
