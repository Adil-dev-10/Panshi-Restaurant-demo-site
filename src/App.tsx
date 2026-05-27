import { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Clock, 
  MapPin, 
  Sparkles, 
  UtensilsCrossed, 
  MessageSquare, 
  PhoneCall, 
  Flame, 
  Star, 
  Compass, 
  Navigation, 
  Bookmark, 
  Calendar, 
  ChevronRight, 
  Send,
  HelpCircle,
  Menu,
  X
} from 'lucide-react';

import ThaliBuilder from './components/ThaliBuilder';
import MenuExplorer from './components/MenuExplorer';
import ReservationForm from './components/ReservationForm';
import { AUTHENTIC_REVIEWS } from './data';

export default function App() {
  const [activeTab, setActiveTab] = useState<'builder' | 'menu'>('builder');
  const [grainPos, setGrainPos] = useState({ x: 0, y: 0 });
  const [bgTime, setBgTime] = useState<string>('');
  const [isOpen, setIsOpen] = useState<boolean>(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // AI Chatbot State
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'bot'; text: string; time: string }>>([
    { sender: 'bot', text: 'Nomoshkar, I am the Panshi Spice Botanist. Ask me about our legendary Sylheti recipes, spice levels, or seating options.', time: 'Just now' }
  ]);
  const [userInput, setUserInput] = useState<string>('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Parallax grain behavior
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 10;
      const y = (e.clientY / window.innerHeight) * 10;
      setGrainPos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Sync real-time clock to Bangladesh Time (UTC+6)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const bdTime = new Date(now.getTime() + (now.getTimezoneOffset() * 60000) + (3600000 * 6));
      
      const hours = bdTime.getHours();
      const minutes = bdTime.getMinutes().toString().padStart(2, '0');
      const seconds = bdTime.getSeconds().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      const hours12 = hours % 12 || 12;
      
      setBgTime(`${hours12}:${minutes}:${seconds} ${ampm}`);
      
      // Panshi Operating Hours: 11:00 AM to 1:00 AM
      const currentMinutes = hours * 60 + bdTime.getMinutes();
      const startMinutes = 11 * 60; // 11:00 AM
      const endMinutes = 25 * 60; // 1:00 AM matches (24 + 1) * 60

      const openStatus = currentMinutes >= startMinutes || currentMinutes < (1 * 60);
      setIsOpen(openStatus);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  // Bot response dictionary
  const botAnswers = useMemo(() => [
    {
      keywords: ['shatkora', 'satkara', 'citrus', 'orange'],
      answer: "Shatkora (Citrus macroptera) is a wild mountain orange native to Sylhet. Its fragrant, bitter-sour rind is slow-cooked with beef or duck to infuse our signature gravy with complex essential oils."
    },
    {
      keywords: ['vorta', 'bhorta', 'vegetable'],
      answer: "Our Vortas are fresh hand-pressed local mashes. Options include spicy Chepa Shutki (fermented fish), smoky Poora Begun (charred eggplant), and Aloor Shorshe (mustard-tempered potato). Pair them with red Lal Bhaat!"
    },
    {
      keywords: ['spicy', 'jhaal', 'hottest', 'fiery'],
      answer: "The Chepa Shutki Vorta rates 5/5 on our heat meter. Our Beef Shatkora and Country Duck Stew rate an active 4/5. You can ask our staff to customize indices when seated."
    },
    {
      keywords: ['hours', 'open', 'time', 'close'],
      answer: "Panshi welcomes patrons from 11:00 AM to 01:00 AM daily. We serve traditional breakfast elements, heavy lunch bento plates, and comprehensive late-night assemblies."
    },
    {
      keywords: ['address', 'location', 'where', 'map', 'sylhet', 'zindabazar'],
      answer: "Panshi is located on Jallarpar Road, adjacent to Zindabazar, Sylhet, Bangladesh. Look for our distinct modern structure right behind the main intersection."
    },
    {
      keywords: ['contact', 'phone', 'call', 'hotline', 'dial'],
      answer: "For bookings or delivery questions, dial our direct lines: +880 1761-152939 (Direct) or +880 1893-477771 (WhatsApp)."
    },
    {
      keywords: ['vegetarian', 'veg', 'vegan', 'halal'],
      answer: "Yes, all meals are 100% Halal. We feature an extensive vegetarian sub-menu including specialized Aloor Vorta, Smoked Tomato Vorta, Dal Chorchori, and Mishti Doi."
    }
  ], []);

  const handleSendMessage = (textToSend?: string) => {
    const rawText = textToSend || userInput;
    if (!rawText.trim()) return;

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newMessages = [...chatMessages, { sender: 'user' as const, text: rawText, time: timestamp }];
    setChatMessages(newMessages);
    setUserInput('');

    setTimeout(() => {
      const lowerText = rawText.toLowerCase();
      let foundAnswer = "I've logged your query. For reservations, please use the Seat Reservation module. For specific dishes, ask about: 'Shatkora', 'Vortas', 'Operating Hours', 'Location', or 'Spice levels'!";
      
      for (const item of botAnswers) {
        if (item.keywords.some(kw => lowerText.includes(kw))) {
          foundAnswer = item.answer;
          break;
        }
      }

      setChatMessages(prev => [...prev, { sender: 'bot' as const, text: foundAnswer, time: timestamp }]);
    }, 600);
  };

  return (
    <div className="relative min-h-screen bg-slate-50/50 text-slate-800 font-sans antialiased selection:bg-emerald-500 selection:text-white">
      {/* 1. Subtle Minimal Parallax Grain */}
      <svg className="grain-overlay" style={{ transform: `translate(${grainPos.x}px, ${grainPos.y}px)` }}>
        <filter id="noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="4" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise)" />
      </svg>

      {/* 2. Global Header Navigation */}
      <nav id="navbar" className="fixed top-0 w-full bg-white/85 backdrop-blur-md border-b border-slate-100 py-4 px-6 lg:px-12 flex justify-between items-center z-50 shadow-sm">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="font-sans text-xl font-extrabold tracking-tighter text-slate-900 cursor-pointer">
            PANSHI.
          </div>
          <span className="hidden md:inline-block font-mono text-[9px] text-slate-400 bg-slate-50 border border-slate-100 rounded-full px-2.5 py-0.5 font-bold uppercase tracking-widest">
            Sylheti Heritage
          </span>
        </div>

        {/* Global Metadata Node and Hour Clock */}
        <div className="flex items-center gap-6">
          <div className="hidden lg:flex flex-col text-right font-mono text-xs">
            <span className="text-slate-400 uppercase tracking-widest text-[8px] font-bold">Sylhet Portal Time</span>
            <span className="text-slate-900 font-bold tracking-tight">{bgTime || 'Retrieving...'}</span>
          </div>

          <div className="flex items-center gap-2">
            {/* Open/Close status capsule badge */}
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider border rounded-full ${
              isOpen 
                ? 'bg-emerald-50 text-emerald-700 border-emerald-100' 
                : 'bg-rose-50 text-rose-700 border-rose-100'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`} />
              {isOpen ? 'Open Until 1 AM' : 'Status: Closed'}
            </span>

            {/* Mobile menu trigger button */}
            <button 
              id="btn-mobile-menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl bg-slate-50 border border-slate-100 hover:bg-slate-100 transition-colors"
            >
              <Menu className="w-4 h-4 text-slate-700" />
            </button>
          </div>
        </div>

        {/* Responsive Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="absolute top-full left-0 w-full bg-white border-b border-slate-100 px-6 py-6 flex flex-col gap-4 md:hidden z-45 shadow-xl shadow-slate-200/50"
            >
              <div className="flex justify-between items-center border-b border-slate-100 pb-2.5">
                <span className="font-mono text-[10px] text-[#10B981] uppercase font-bold tracking-wider">Navigation Menu</span>
                <button onClick={() => setMobileMenuOpen(false)} className="text-xs font-mono text-slate-400 hover:text-slate-900 underline">[Close]</button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <a 
                  href="#thali-section" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-3.5 bg-slate-50 border border-slate-100 rounded-xl text-center text-xs font-sans font-medium hover:bg-slate-100 transition-all text-slate-700"
                >
                  Thali Plate
                </a>
                <a 
                  href="#menu-section" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-3.5 bg-slate-50 border border-slate-100 rounded-xl text-center text-xs font-sans font-medium hover:bg-slate-100 transition-all text-slate-700"
                >
                  Menu Catalog
                </a>
                <a 
                  href="#reservation-section" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-3.5 bg-slate-50 border border-slate-100 rounded-xl text-center text-xs font-sans font-medium hover:bg-slate-100 transition-all text-slate-700"
                >
                  Reservations
                </a>
                <a 
                  href="#reviews-section" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-3.5 bg-slate-50 border border-slate-100 rounded-xl text-center text-xs font-sans font-medium hover:bg-slate-100 transition-all text-slate-700"
                >
                  Diner Reviews
                </a>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl font-sans text-xs text-slate-400 leading-normal font-light">
                <p>📍 Jallarpar Rd, Zindabazar, Sylhet 3100</p>
                <p className="mt-1">📞 Hotline: +880 1761-152939</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* 3. Main Stage Container */}
      <main id="main-content" className="max-w-7xl mx-auto px-6 lg:px-12 pt-28 pb-16 space-y-20">
        
        {/* HERO BLOCK: Minimal Typographic Flagship */}
        <header className="relative py-8 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border-b border-dashed border-slate-255/15">
          <div className="lg:col-span-8 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 font-sans text-[11px] uppercase font-bold border border-emerald-100 rounded-full">
              <Sparkles className="w-4 h-4 fill-emerald-500/10 text-emerald-600" /> Preserving Ancestral Bengali Flavors
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-slate-900 leading-[0.9] mb-4">
              Design <br className="hidden md:inline" />
              your own <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-slate-800">
                Heritage
              </span> Dining.
            </h1>

            <p className="text-base md:text-lg text-slate-500 max-w-2xl leading-relaxed font-light">
              Panshi remains a legendary culinary destination in Zindabazar, Sylhet. We specialize in custom red rice platters, hand-mashed Vortas, and slow-cooked protein stews seasoned with wild mountain oranges (Shatkora).
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a 
                href="#thali-section"
                className="bg-slate-900 hover:bg-slate-800 text-white font-sans uppercase text-xs font-bold px-8 py-4 tracking-wider rounded-full transform hover:-translate-y-0.5 transition-all shadow-lg shadow-slate-900/15 inline-flex items-center gap-2"
              >
                <UtensilsCrossed className="w-4 h-4 text-emerald-400" /> Build a custom Thali
              </a>
              <a 
                href="https://www.foodpanda.com.bd/"
                target="_blank"
                rel="noreferrer"
                className="bg-[#D70F64] hover:bg-[#F21A77] text-white font-sans uppercase text-xs font-bold px-8 py-4 tracking-wider rounded-full transform hover:-translate-y-0.5 transition-all shadow-lg shadow-[#D70F64]/10 inline-block text-center"
              >
                Foodpanda Direct Order
              </a>
            </div>
          </div>

          {/* Quick Metrics Bento Column */}
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {/* Google Rating */}
            <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-xl shadow-slate-200/40 hover:shadow-2xl hover:scale-[1.01] transition-all duration-300">
              <div className="flex justify-between items-start mb-2">
                <span className="font-mono text-[9px] uppercase tracking-wider text-slate-400 block font-bold">Google Rating</span>
                <span className="flex text-amber-500 gap-0.5"><Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /><Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /><Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /></span>
              </div>
              <div className="text-4xl font-extrabold tracking-tight text-slate-900 leading-none">4.2</div>
              <p className="text-xs text-slate-400 mt-2.5 leading-relaxed font-light">
                Synthesized from 18,900+ authentic community reviews.
              </p>
            </div>

            {/* Followers */}
            <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-xl shadow-slate-900/10 hover:bg-slate-950 hover:scale-[1.01] transition-all duration-300">
              <span className="font-mono text-[9px] uppercase tracking-wider text-slate-400 block mb-2 font-bold">Followers & fans</span>
              <div className="text-4xl font-extrabold tracking-tight text-white leading-none">37K+</div>
              <p className="text-xs text-slate-400 mt-2.5 leading-relaxed font-light">
                Diners actively engaging with our seasonal menus.
              </p>
            </div>
          </div>
        </header>

        {/* 4. INTERACTIVE THALI BUILDER LABORATORY */}
        <section id="thali-section" className="space-y-6 pt-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-slate-100 pb-4.5 gap-2">
            <div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-slate-100 text-slate-600 rounded-full font-mono text-[10px] font-bold border border-slate-200">SUITE 01</span>
                <span className="font-mono text-[10px] text-slate-400">THALI PLANNER</span>
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
                Vibrant Platter Synthesis
              </h2>
            </div>
            
            <p className="text-xs text-slate-400 max-w-sm md:text-right font-sans leading-relaxed font-light">
              Drag-simulate a signature plate of Lal Bhaat rices along with standard organic fish or beef.
            </p>
          </div>

          {/* Core interactive thali applet */}
          <ThaliBuilder />
        </section>

        {/* 5. FULL ARCHIVAL TABBED CATALOGUE */}
        <section id="menu-section" className="space-y-6 pt-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-slate-100 pb-4.5 gap-2">
            <div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-slate-100 text-slate-600 rounded-full font-mono text-[10px] font-bold border border-slate-200">SUITE 02</span>
                <span className="font-mono text-[10px] text-slate-400">EXPERIENCE MATRIX</span>
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
                Heritage Registry Matrix
              </h2>
            </div>
            
            <p className="text-xs text-slate-400 max-w-sm md:text-right font-sans leading-relaxed font-light font-normal">
              Investigate specific spice coefficients, historical stories, and local pronunciation indices of our catalog items.
            </p>
          </div>

          {/* Operational tabbed search grid components */}
          <MenuExplorer />
        </section>

        {/* 6. DOUBLE COLUMN: SEATING RESERVATION + AI GUIDE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4">
          
          {/* Reservation Card Form */}
          <section id="reservation-section" className="lg:col-span-7 space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-slate-100 text-slate-600 rounded-full font-mono text-[10px] font-bold border border-slate-200">SUITE 03</span>
              <h3 className="text-2xl font-bold tracking-tight text-slate-900 mt-2">
                Secure Chowki & Sitting
              </h3>
            </div>
            <ReservationForm />
          </section>

          {/* Interactive Chatbot / FAQ widget */}
          <section id="ai-help-section" className="lg:col-span-5 bg-white border border-slate-100 p-6 rounded-[2rem] shadow-xl shadow-slate-200/35 flex flex-col justify-between min-h-[480px]">
            <div>
              <div className="flex justify-between items-center border-b border-slate-100 pb-3.5 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <h3 className="font-bold text-sm uppercase tracking-wide text-slate-800">
                    Sylhet Spice Botanist
                  </h3>
                </div>
                <span className="text-[9px] font-mono font-bold text-slate-400 bg-slate-50 border border-slate-100 px-2.5 py-0.5 rounded-full">
                  AI ASSISTANT
                </span>
              </div>

              {/* Message Screen */}
              <div className="space-y-3.5 max-h-[290px] overflow-y-auto pr-2 mb-4">
                {chatMessages.map((msg, idx) => (
                  <div 
                    key={idx} 
                    className={`p-3.5 max-w-[85%] rounded-2xl text-xs leading-normal font-sans ${
                      msg.sender === 'user' 
                        ? 'bg-slate-900 text-white ml-auto rounded-tr-none shadow-sm' 
                        : 'bg-slate-50 text-slate-800 mr-auto rounded-tl-none border border-slate-100/50'
                    }`}
                  >
                    <p className="font-light">{msg.text}</p>
                    <span className="text-[9px] text-slate-400 block mt-1.5 text-right font-light">{msg.time}</span>
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>
            </div>

            {/* Quick Prompts Selection */}
            <div className="space-y-3.5 border-t border-slate-100 pt-4">
              <p className="text-[9px] font-sans text-slate-400 uppercase tracking-widest font-bold">Suggested Queries</p>
              <div className="flex flex-wrap gap-1.5 max-h-[85px] overflow-y-auto">
                {['What is Shatkora citrus?', 'Operating hours?', 'Vegetarian specialties?', 'Spiciest item on dial?', 'Direct phone node?'].map((q) => (
                  <button
                    key={q}
                    id={`btn-chat-suggest-${q.replace(/ /g, '-').replace(/\?/g, '')}`}
                    onClick={() => handleSendMessage(q)}
                    className="text-[10px] bg-slate-50 hover:bg-slate-100 border border-slate-100 rounded-full transition-colors py-1.5 px-3 text-slate-600 font-sans cursor-pointer active:scale-95"
                  >
                    {q}
                  </button>
                ))}
              </div>

              {/* Chat Input form */}
              <div className="flex gap-2 mt-3">
                <input
                  id="chat-input-text"
                  type="text"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleSendMessage(); }}
                  placeholder="Ask about Shatkora beef, Vortas..."
                  className="flex-1 bg-slate-50 border border-slate-150 rounded-full text-xs p-3 px-4 focus:outline-none focus:bg-white focus:border-slate-300 transform transition-all"
                />
                <button
                  id="btn-chat-send"
                  onClick={() => handleSendMessage()}
                  className="bg-slate-900 hover:bg-slate-800 text-white px-3.5 py-3 rounded-full flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* 7. DYNAMIC TESTIMONIAL LOGS */}
        <section id="reviews-section" className="space-y-6 pt-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-slate-100 pb-4.5 gap-2">
            <div>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-slate-100 text-slate-600 rounded-full font-mono text-[10px] font-bold border border-slate-200">SUITE 04</span>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
                Diner Logbook & Reviews
              </h2>
            </div>
            <p className="text-xs text-slate-400 max-w-sm md:text-right font-sans leading-relaxed font-light">
              Genuine feedback submitted by daily assemblies in Sylhet and visiting food columnists.
            </p>
          </div>

          {/* Grid of testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {AUTHENTIC_REVIEWS.map((rev) => (
              <div 
                key={rev.id} 
                className="bg-white border border-slate-100 p-6 rounded-3xl shadow-lg shadow-slate-200/20 relative flex flex-col justify-between hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                <span className="absolute top-4 right-5 text-slate-200 font-serif text-5xl pointer-events-none">
                  “
                </span>
                <div>
                  <div className="flex gap-0.5 text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs text-slate-600 italic mt-4.5 leading-relaxed font-sans font-light">
                    &ldquo;{rev.content}&rdquo;
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-dashed border-slate-100">
                  <h4 className="font-bold text-xs bg-slate-900 text-white inline-block px-3 py-1 rounded-full">
                    {rev.user}
                  </h4>
                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 mt-2.5 font-light">
                    <span>{rev.location}</span>
                    <span>{rev.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 8. GEOGRAPHIC SVG MAP COORDINATE VIEW */}
        <section id="location-section" className="bg-slate-900 text-white p-8 lg:p-12 relative overflow-hidden rounded-[2.5rem] border border-slate-800 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left coordinate Info block */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="font-mono text-[9px] text-[#10B981] uppercase tracking-widest font-bold block mb-1">
                  Location Grid Coordinate
                </span>
                <h3 className="text-3xl font-bold tracking-tight text-white">
                  Jallarpar Anchor Point
                </h3>
                <p className="text-sm text-slate-400 mt-1.5 leading-relaxed font-light">
                  Find our landmark dining complex immediately behind Zindabazar Crossing, the commercial center of Sylhet.
                </p>
              </div>

              {/* Direct links list */}
              <div className="space-y-4 font-sans text-sm font-light leading-relaxed">
                <div>
                  <span className="text-slate-500 font-mono text-[9px] uppercase tracking-widest block font-bold">Physical Coordinates</span>
                  <p className="text-white mt-0.5">Jallarpar Rd, Zindabazar, Sylhet 3100, Bangladesh</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-slate-500 font-mono text-[9px] uppercase tracking-widest block font-bold">Direct Hotline</span>
                    <a href="tel:+8801761152939" className="text-white hover:underline hover:text-emerald-400 font-medium block mt-0.5">
                      +880 1761-152939
                    </a>
                  </div>
                  <div>
                    <span className="text-slate-500 font-mono text-[9px] uppercase tracking-widest block font-bold">Support Email</span>
                    <a href="mailto:jidanrock1@gmail.com" className="text-white hover:underline hover:text-emerald-400 font-medium block truncate mt-0.5">
                      jidanrock1@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800">
                <a 
                  href="https://www.facebook.com/PanshiRestaurant" 
                  target="_blank"
                  rel="noreferrer"
                  className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-sans uppercase text-xs font-bold px-6 py-3.5 rounded-full inline-block tracking-wider shadow-lg shadow-emerald-500/10 transition-colors"
                >
                  Visit Facebook Node
                </a>
              </div>
            </div>

            {/* Right block: Elegant minimal vector layout of Sylhet Roads */}
            <div className="lg:col-span-7 bg-slate-950 border border-slate-800 p-5 h-[320px] rounded-2xl relative flex flex-col justify-between overflow-hidden">
              <span className="font-mono text-[9px] text-[#10B981] uppercase tracking-widest font-bold block">
                Zindabazar Intersection (SVG projection)
              </span>

              {/* Grid map vector */}
              <div className="absolute inset-4 opacity-75 border border-dashed border-slate-900 pointer-events-none flex items-center justify-center">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 300">
                  {/* Rivers / Streets / Roads */}
                  <path d="M 0 40 Q 150 180 500 120" stroke="#1E293B" strokeWidth="16" fill="none" opacity="0.3" />
                  <line x1="120" y1="0" x2="160" y2="300" stroke="#334155" strokeWidth="6" opacity="0.4" />
                  <line x1="380" y1="0" x2="350" y2="300" stroke="#334155" strokeWidth="6" opacity="0.4" />
                  <line x1="0" y1="180" x2="500" y2="150" stroke="#334155" strokeWidth="8" opacity="0.5" />
                  <line x1="0" y1="210" x2="500" y2="190" stroke="#10B981" strokeWidth="2.5" strokeDasharray="5,5" opacity="0.6" />

                  {/* Intersections labels */}
                  <text x="135" y="45" fill="#475569" fontSize="8" fontFamily="monospace" rotate="75">JALLARPAR ROAD</text>
                  <text x="325" y="115" fill="#475569" fontSize="8" fontFamily="monospace" rotate="-5">ZINDABAZAR INTERSECTION</text>
                  
                  {/* Landmarks */}
                  <rect x="180" y="80" width="80" height="40" fill="#1E293B" rx="8" stroke="#334155" />
                  <text x="185" y="102" fill="#94A3B8" fontSize="8" fontFamily="sans-serif" fontWeight="bold">Blue Water Mall</text>

                  <rect x="60" y="220" width="100" height="40" fill="#1E293B" rx="8" stroke="#334155" />
                  <text x="65" y="242" fill="#94A3B8" fontSize="8" fontFamily="sans-serif" fontWeight="bold">Sylhet Sadar Hosp</text>

                  {/* PANSHI NODE pin wrapper */}
                  <g transform="translate(190, 165)" className="cursor-pointer">
                    <circle cx="0" cy="0" r="14" fill="#10B981" className="animate-ping opacity-35" />
                    <circle cx="0" cy="0" r="8" fill="#10B981" />
                    <circle cx="0" cy="0" r="3" fill="#ffffff" />
                  </g>
                  <rect x="210" y="152" width="150" height="24" fill="#020617" stroke="#10B981" strokeWidth="1" rx="6" />
                  <text x="216" y="167" fill="#ffffff" fontSize="9" fontFamily="monospace" fontWeight="bold">PANSHI RESTAURANT 📍</text>
                </svg>
              </div>

              {/* Status footer coordinates */}
              <div className="flex justify-between items-end relative z-10 font-mono text-[9px] text-[#10B981]">
                <span>LAT: 24.8961° N, LON: 91.8687° E</span>
                <span>SYSTEM: STABLE</span>
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* 9. ELGANT MINIMALIST FOOTER */}
      <footer className="py-12 px-6 lg:px-12 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6 bg-white/60">
        <div className="text-[11px] text-slate-400 tracking-wide uppercase font-mono">
          &copy; 2026 PANSHI RESTAURANT. ALL RIGHTS RESERVED.
        </div>
        <div className="flex gap-8 text-[11px] font-bold uppercase tracking-widest text-slate-900 font-sans">
          <a href="#" className="hover:text-emerald-500 transition-colors">System Status</a>
          <a href="#" className="hover:text-emerald-500 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-emerald-500 transition-colors">Terms of Service</a>
        </div>
      </footer>
    </div>
  );
}
