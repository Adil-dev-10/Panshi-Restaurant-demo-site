import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Flame, CircleDot, Info, X } from 'lucide-react';
import { MenuItem } from '../types';
import { COMPLETE_MENU } from '../data';

export default function MenuExplorer() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);

  // Filter Categories list
  const categories = useMemo(() => [
    { value: 'all', label: 'All Dishes', native: 'সব খাবার' },
    { value: 'vorta', label: 'Vortas', native: 'ভর্তা' },
    { value: 'curry', label: 'Mains & Curries', native: 'মাংস' },
    { value: 'fish', label: 'Surma Aquatics', native: 'মাছ' },
    { value: 'rice', label: 'Rice & Grains', native: 'ভাত' },
    { value: 'dessert', label: 'Claypot Sweets', native: 'মিষ্টি' },
  ], []);

  // Filtered menu logic
  const filteredFood = useMemo(() => {
    return COMPLETE_MENU.filter((item) => {
      const matchCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchQuery = 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        item.nativeName.includes(searchQuery) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchQuery;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div id="menu-explorer" className="flex flex-col gap-8">
      {/* Search and Category Filter Deck */}
      <div className="flex flex-col lg:flex-row gap-4 justify-between items-stretch">
        {/* Responsive Tabs Row with Rounded Capsules */}
        <div className="flex flex-wrap gap-2 flex-grow">
          {categories.map((cat) => (
            <button
              key={cat.value}
              id={`tab-${cat.value}`}
              onClick={() => setActiveCategory(cat.value)}
              className={`p-3.5 px-5 text-left border transition-all flex flex-col justify-between min-w-[110px] md:min-w-[130px] rounded-2xl shadow-sm ${
                activeCategory === cat.value
                  ? 'border-slate-900 bg-slate-900 text-white shadow-md shadow-slate-900/10'
                  : 'border-slate-100 hover:border-slate-300 hover:bg-slate-50 bg-white text-slate-800'
              }`}
            >
              <span className="font-bold text-xs uppercase tracking-tight">{cat.label}</span>
              <span className={`font-mono text-[9px] mt-1.5 ${activeCategory === cat.value ? 'text-emerald-400 font-bold' : 'text-slate-400'}`}>
                {cat.native}
              </span>
            </button>
          ))}
        </div>

        {/* Minimal Search input Bar */}
        <div className="relative flex items-center min-w-[280px] lg:min-w-[340px]">
          <input
            id="menu-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search vortas, shatkora, carps..."
            className="w-full pl-11 pr-12 py-3.5 bg-white border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:bg-white rounded-full shadow-sm transition-all"
          />
          <Search className="absolute left-4 w-4 h-4 text-slate-400" />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-4 font-mono text-xs text-slate-400 hover:text-slate-900 font-bold"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Grid of Dishes with Clean Minimalist Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredFood.map((dish) => (
            <motion.div
              layout
              id={`dish-card-${dish.id}`}
              key={dish.id}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="bg-white border border-slate-100/80 flex flex-col justify-between p-6 relative rounded-3xl shadow-lg shadow-slate-200/25 hover:shadow-xl hover:shadow-slate-300/30 hover:-translate-y-1 transition-all duration-300 group"
            >
              {/* Clean Highlight Badge */}
              {dish.tag && (
                <span className="absolute top-4 right-4 bg-emerald-50 text-emerald-700 font-mono text-[9px] uppercase tracking-widest px-2.5 py-0.5 border border-emerald-100 rounded-full font-bold">
                  {dish.tag}
                </span>
              )}

              <div>
                {/* Visual Category Dot indicator */}
                <div className="flex items-center gap-1.5 mb-4">
                  <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: dish.imagePlaceholderColor || '#10B981' }} />
                  <span className="font-mono text-[9px] text-slate-400 uppercase tracking-widest font-bold">
                    {dish.category}
                  </span>
                </div>

                <h4 className="font-bold text-lg text-slate-900 tracking-tight group-hover:text-emerald-600 transition-colors">
                  {dish.name}
                </h4>
                <div className="font-mono text-xs text-slate-400 mt-0.5 font-light">
                  {dish.nativeName}
                </div>

                <p className="text-slate-500 text-xs mt-3.5 leading-relaxed font-sans font-light h-12 overflow-hidden text-ellipsis">
                  {dish.description}
                </p>
              </div>

              {/* Action and Pricing section */}
              <div className="mt-6 pt-4 border-t border-dashed border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-xl font-bold text-slate-900">৳{dish.price}</span>
                  <span className="text-[9px] text-slate-400 font-mono block">Dine-in / Parcel</span>
                </div>

                <div className="flex flex-col items-end gap-1.5">
                  <div className="flex gap-0.5">
                    {[...Array(dish.spiceLevel)].map((_, i) => (
                      <Flame key={i} className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500/10" />
                    ))}
                  </div>
                  <button
                    id={`btn-dish-details-${dish.id}`}
                    onClick={() => setSelectedDish(dish)}
                    className="flex items-center gap-1 text-[10px] text-slate-400 hover:text-slate-900 font-mono hover:underline uppercase tracking-wide font-bold transition-all pt-0.5"
                  >
                    <Info className="w-3 h-3 text-slate-400" /> Historical Note
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredFood.length === 0 && (
          <div className="col-span-full py-20 text-center border border-dashed border-slate-200 bg-slate-50/50 rounded-3xl">
            <p className="font-sans text-sm text-slate-400">
              No menu specimens found matching &ldquo;{searchQuery}&rdquo; in our catalog.
            </p>
            <button
              onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
              className="mt-4 px-5 py-2.5 bg-slate-900 text-white rounded-full font-sans text-xs uppercase tracking-wider font-bold hover:bg-slate-800 transition-colors"
            >
              Reset Search Filter
            </button>
          </div>
        )}
      </div>

      {/* Dish Detailed Historical Overlay Modlet */}
      <AnimatePresence>
        {selectedDish && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDish(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="relative bg-white border border-slate-100 p-8 max-w-md w-full rounded-[2rem] shadow-2xl z-10"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#10B981] block mb-1 font-bold">
                    Historic Culinary Profile
                  </span>
                  <h3 className="font-bold text-2xl text-slate-900 font-sans tracking-tight">
                    {selectedDish.name}
                  </h3>
                  <span className="font-mono text-xs text-slate-400 block mt-0.5">
                    {selectedDish.nativeName}
                  </span>
                </div>
                <button
                  id="btn-close-modal"
                  onClick={() => setSelectedDish(null)}
                  className="p-1 px-3 py-1 bg-slate-50 hover:bg-slate-100 border border-slate-150 rounded-full font-mono text-xs text-slate-500 hover:text-slate-950 transition-all flex items-center gap-1 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" /> Close
                </button>
              </div>

              <div className="space-y-4">
                {/* Simulated Plate representation inside model */}
                <div className="h-44 w-full bg-slate-50 rounded-2xl flex items-center justify-center relative overflow-hidden p-6 border border-slate-100/50">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-slate-200 rounded-full"></div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 border border-dashed border-slate-200 rounded-full"></div>
                  
                  <div className="z-10 text-center flex flex-col items-center">
                    <span className="w-3 h-3 rounded-full mb-2" style={{ backgroundColor: selectedDish.imagePlaceholderColor || '#10B981' }} />
                    <span className="font-mono text-[10px] text-slate-400 uppercase tracking-widest font-bold">Plate Rendering</span>
                    <p className="font-bold text-xs text-slate-900 mt-0.5">{selectedDish.name}</p>
                  </div>
                </div>

                <div className="p-4 bg-slate-50/60 rounded-xl space-y-2 text-xs text-slate-500 leading-relaxed font-light">
                  <p><strong>Flavor Index:</strong> Cooked with raw mountain citrus rind, hand-harvested green chilis, and local mustard oil following centuries-old Sylheti procedures.</p>
                  <span className="block border-t border-slate-100 my-2"></span>
                  <p className="italic">“Panshi prepares this specific item freshly in sub-batches. Highly revered by traveling writers and local food historians alike.”</p>
                </div>

                <div className="flex justify-between items-center pt-3 border-t border-slate-100">
                  <div>
                    <span className="text-[9px] text-slate-400 font-mono block uppercase font-bold">Standard Portion</span>
                    <span className="text-xl font-bold text-slate-900">৳{selectedDish.price}</span>
                  </div>

                  <a 
                    href="https://www.foodpanda.com.bd/"
                    target="_blank"
                    rel="noreferrer"
                    className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold font-sans uppercase tracking-wider px-5 py-3 rounded-full transition-all"
                  >
                    Order on Foodpanda
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
