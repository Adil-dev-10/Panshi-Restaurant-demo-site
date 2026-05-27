import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, Plus, Check, RotateCcw, ShoppingBag, Utensils } from 'lucide-react';
import { BaseRiceOption, VortaOption, MainProteinOption } from '../types';
import { BASE_RICE_OPTIONS, VORTA_OPTIONS, MAIN_PROTEIN_OPTIONS } from '../data';

export default function ThaliBuilder() {
  const [selectedRice, setSelectedRice] = useState<BaseRiceOption>(BASE_RICE_OPTIONS[0]);
  const [selectedVortas, setSelectedVortas] = useState<VortaOption[]>([]);
  const [selectedMain, setSelectedMain] = useState<MainProteinOption | null>(MAIN_PROTEIN_OPTIONS[0]);
  const [isOrdered, setIsOrdered] = useState(false);

  const toggleVorta = (vorta: VortaOption) => {
    if (selectedVortas.some(v => v.id === vorta.id)) {
      setSelectedVortas(selectedVortas.filter(v => v.id !== vorta.id));
    } else {
      if (selectedVortas.length < 4) {
        setSelectedVortas([...selectedVortas, vorta]);
      }
    }
  };

  const handleReset = () => {
    setSelectedRice(BASE_RICE_OPTIONS[0]);
    setSelectedVortas([]);
    setSelectedMain(MAIN_PROTEIN_OPTIONS[0]);
    setIsOrdered(false);
  };

  // Compute values
  const ricePrice = selectedRice?.price || 0;
  const vortasPrice = selectedVortas.reduce((acc, v) => acc + v.price, 0);
  const mainPrice = selectedMain?.price || 0;
  const totalPrice = ricePrice + vortasPrice + mainPrice;

  // Compute average spice rating
  let spiceRatings: number[] = [];
  selectedVortas.forEach(v => spiceRatings.push(v.spiceLevel));
  if (selectedMain) spiceRatings.push(selectedMain.spiceLevel);

  const averageSpice = spiceRatings.length > 0 
    ? Math.round(spiceRatings.reduce((a, b) => a + b, 0) / spiceRatings.length) 
    : 1;

  const getSpiceLabel = (level: number) => {
    if (level <= 1) return { label: 'Shanto (Calm)', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' };
    if (level === 2) return { label: 'Shatik (Mild)', color: 'text-amber-700 bg-amber-50 border-amber-200' };
    if (level === 3) return { label: 'Tejalo (Spicy)', color: 'text-orange-700 bg-orange-50 border-orange-200' };
    if (level === 4) return { label: 'Bishak (Fierce)', color: 'text-rose-700 bg-rose-50 border-rose-200' };
    return { label: 'Sylheti Jhaal (Volcanic)', color: 'text-red-700 bg-red-50 border-red-200 font-bold' };
  };

  const spiceInfo = getSpiceLabel(averageSpice);

  return (
    <div id="thali-builder" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* LEFT: Virtual Plate Stage */}
      <div id="thali-stage" className="lg:col-span-5 flex flex-col items-center justify-center p-8 bg-white border border-slate-100 rounded-3xl shadow-xl shadow-slate-200/25">
        <span className="font-mono text-[10px] text-slate-400 tracking-widest uppercase mb-6 self-start font-bold">
          Virtual Plate Simulator
        </span>

        {/* Minimal Pristine Slate-White Ceramic Plate */}
        <div className="relative w-72 h-72 md:w-[22rem] md:h-[22rem] rounded-full border-2 border-slate-100 bg-slate-50/50 shadow-inner flex items-center justify-center p-8 transition-all hover:scale-[1.01] duration-500">
          {/* Porcelain Plate Rim Inner Track */}
          <div className="absolute inset-5 rounded-full border border-dashed border-slate-200/80 opacity-70" />
          
          <AnimatePresence mode="popLayout">
            {/* Base rice rendering in center */}
            <motion.div
              key={selectedRice.id}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="absolute w-32 h-32 md:w-36 md:h-36 rounded-full bg-white shadow-xl shadow-slate-200/80 flex flex-col items-center justify-center border border-slate-100 z-10 text-center p-4"
            >
              <span className="font-mono text-[8px] text-slate-400 uppercase tracking-widest font-bold">Base Grains</span>
              <p className="font-bold text-xs md:text-sm text-slate-800 leading-tight mt-1">{selectedRice.name}</p>
              <p className="font-mono text-[10px] text-emerald-500 mt-1 font-bold">{selectedRice.nativeName}</p>
            </motion.div>

            {/* Main curry rendering top center */}
            {selectedMain && (
              <motion.div
                key={selectedMain.id}
                initial={{ y: -30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -30, opacity: 0 }}
                className="absolute top-4 md:top-6 w-16 h-16 md:w-20 md:h-20 rounded-full bg-slate-900 text-white shadow-lg flex flex-col items-center justify-center border border-slate-850 z-20 text-center p-2"
              >
                <span className="text-[7px] tracking-widest font-mono uppercase text-emerald-400 font-bold">Curry</span>
                <p className="font-bold text-[8px] md:text-[10px] leading-tight truncate w-full px-1">{selectedMain.name.replace('Sylheti ', '')}</p>
                <div className="flex gap-[1px] mt-1">
                  {[...Array(selectedMain.spiceLevel)].map((_, i) => (
                    <Flame key={i} className="w-2.5 h-2.5 fill-emerald-400 text-emerald-400" />
                  ))}
                </div>
              </motion.div>
            )}

            {/* Vortas arranged circularly around the rice */}
            {selectedVortas.map((vorta, index) => {
              const angles = [210, 330, 90, 270]; // Placement angles in degrees
              const angle = angles[index % angles.length];
              const radius = 95; // Radius from center
              const rX = Math.cos((angle * Math.PI) / 180) * radius;
              const rY = Math.sin((angle * Math.PI) / 180) * radius;

              return (
                <motion.div
                  key={vorta.id}
                  initial={{ scale: 0, x: 0, y: 0 }}
                  animate={{ scale: 1, x: rX, y: rY }}
                  exit={{ scale: 0 }}
                  className="absolute w-14 h-14 md:w-16 md:h-16 rounded-full bg-emerald-50 text-slate-850 border border-emerald-100 shadow-md z-30 flex flex-col items-center justify-center text-center p-1.5"
                >
                  <span className="text-[7px] font-mono uppercase text-emerald-700 font-bold">Vorta</span>
                  <p className="font-bold text-[8px] md:text-[9px] leading-tight truncate w-full mt-0.5">{vorta.name.replace(' Vorta', '')}</p>
                  <div className="flex gap-[1px]">
                    {[...Array(vorta.spiceLevel)].map((_, i) => (
                      <span key={i} className="text-[7px]">🔥</span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {/* Empty Plate placeholder text */}
          {selectedVortas.length === 0 && (
            <div className="absolute text-center text-slate-400 font-sans text-[11px] pointer-events-none max-w-[12rem] z-0 leading-normal font-light">
              <p>Add up to <strong className="text-slate-600 font-bold">4 local Vortas</strong> to decorate the platter</p>
            </div>
          )}
        </div>

        {/* Spice Factor Indicator Panel */}
        <div className="w-full mt-8 p-5 border border-slate-100 bg-slate-50/50 rounded-2xl">
          <div className="flex justify-between items-center mb-1.5">
            <span className="font-mono text-xs uppercase text-slate-700 font-bold flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-emerald-500 fill-emerald-500/10" /> Spice Coefficient
            </span>
            <span className={`text-[10px] font-mono px-2.5 py-0.5 border rounded-full font-bold uppercase tracking-wide ${spiceInfo.color}`}>
              {spiceInfo.label}
            </span>
          </div>
          <div className="w-full bg-slate-250/60 h-2 rounded-full overflow-hidden">
            <motion.div 
              className="bg-emerald-500 h-full rounded-full"
              animate={{ width: `${(averageSpice / 5) * 100}%` }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            />
          </div>
          <p className="text-[10px] text-slate-400 font-sans mt-2.5 leading-normal font-light">
            Calculated instantly based on aggregated scoville parameters of active thali assets.
          </p>
        </div>
      </div>

      {/* RIGHT: Options Selection and Controls */}
      <div id="thali-controls" className="lg:col-span-7 flex flex-col gap-6">
        {/* Step 1: Base Rice */}
        <div className="p-6 border border-slate-100 bg-white rounded-2xl shadow-lg shadow-slate-200/15">
          <h3 className="font-mono text-xs uppercase tracking-widest text-[#10B981] mb-4.5 font-bold">
            01 // Choose Base Grains
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {BASE_RICE_OPTIONS.map((rice) => (
              <button
                key={rice.id}
                id={`btn-${rice.id}`}
                onClick={() => setSelectedRice(rice)}
                className={`text-left p-4 border rounded-xl transition-all flex flex-col justify-between ${
                  selectedRice.id === rice.id
                    ? 'border-slate-900 bg-slate-900 text-white shadow-md'
                    : 'border-slate-100 hover:border-slate-300 bg-white text-slate-800'
                }`}
              >
                <div>
                  <div className="flex justify-between items-start">
                    <span className="font-bold text-xs uppercase md:text-sm">{rice.name}</span>
                    {selectedRice.id === rice.id && <Check className="w-4 h-4 text-emerald-400" />}
                  </div>
                  <span className={`font-mono text-[10px] block mt-1 ${selectedRice.id === rice.id ? 'text-slate-400' : 'text-slate-500'}`}>
                    {rice.nativeName}
                  </span>
                </div>
                <span className={`font-mono text-xs font-bold mt-4 ${selectedRice.id === rice.id ? 'text-emerald-400' : 'text-slate-900'}`}>
                  ৳{rice.price}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: Vortas */}
        <div className="p-6 border border-slate-100 bg-white rounded-2xl shadow-lg shadow-slate-200/15">
          <div className="flex justify-between items-center mb-1">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#10B981] font-bold">
              02 // Integrate Local Vortas (Max 4)
            </h3>
            <span className="font-mono text-[9px] text-slate-500 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-full font-bold">
              {selectedVortas.length}/4 Selected
            </span>
          </div>
          <p className="text-xs text-slate-400 font-sans font-light mb-4.5 leading-relaxed">
            Hand-ground, organic Sylheti culinary pastes. Toggle by clicking.
          </p>
          <div className="flex flex-col gap-2.5">
            {VORTA_OPTIONS.map((vorta) => {
              const isSelected = selectedVortas.some(v => v.id === vorta.id);
              const isDisabled = !isSelected && selectedVortas.length >= 4;
              return (
                <button
                  key={vorta.id}
                  id={`btn-${vorta.id}`}
                  disabled={isDisabled}
                  onClick={() => toggleVorta(vorta)}
                  className={`text-left p-3.5 border rounded-xl transition-all flex flex-col md:flex-row md:items-center justify-between group ${
                    isSelected
                      ? 'border-emerald-500 bg-emerald-500/5 text-slate-900 shadow-sm'
                      : isDisabled
                      ? 'border-slate-100 opacity-40 cursor-not-allowed bg-slate-50 text-slate-400'
                      : 'border-slate-100 hover:border-slate-300 bg-white text-slate-800'
                  }`}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs md:text-sm text-slate-900">{vorta.name}</span>
                      <span className="font-mono text-xs text-slate-400 font-light">{vorta.nativeName}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 font-sans leading-relaxed mt-0.5 font-light">{vorta.description}</p>
                  </div>
                  <div className="flex items-center gap-4 mt-2.5 md:mt-0 justify-between md:justify-end">
                    <div className="flex gap-0.5">
                      {[...Array(vorta.spiceLevel)].map((_, i) => (
                        <Flame key={i} className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500/10" />
                      ))}
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold text-slate-900">৳{vorta.price}</span>
                      <div className={`w-5 h-5 border rounded-full flex items-center justify-center transition-colors ${
                        isSelected ? 'bg-emerald-500 text-slate-950 border-emerald-500' : 'border-slate-300 group-hover:border-slate-400'
                      }`}>
                        {isSelected ? <Check className="w-3 h-3 font-bold" /> : <Plus className="w-3 h-3 text-slate-400" />}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 3: Main Protein Curries */}
        <div className="p-6 border border-slate-100 bg-white rounded-2xl shadow-lg shadow-slate-200/15">
          <h3 className="font-mono text-xs uppercase tracking-widest text-[#10B981] mb-4.5 font-bold">
            03 // Main Protein Specimen
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {MAIN_PROTEIN_OPTIONS.map((curry) => {
              const isSelected = selectedMain?.id === curry.id;
              return (
                <button
                  key={curry.id}
                  id={`btn-${curry.id}`}
                  onClick={() => setSelectedMain(isSelected ? null : curry)}
                  className={`text-left p-4 border rounded-xl transition-all flex flex-col justify-between group ${
                    isSelected
                      ? 'border-slate-900 bg-slate-900 text-white shadow-md'
                      : 'border-slate-100 hover:border-slate-300 bg-white text-slate-800'
                  }`}
                >
                  <div>
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-bold text-xs uppercase md:text-sm leading-tight group-hover:text-emerald-400 transition-colors">
                          {curry.name}
                        </div>
                        <span className={`font-mono text-[10px] block mt-1 ${isSelected ? 'text-slate-400' : 'text-slate-400'}`}>
                          {curry.nativeName}
                        </span>
                      </div>
                      <div className="flex gap-[1px]">
                        {[...Array(curry.spiceLevel)].map((_, i) => (
                          <Flame key={i} className={`w-3 h-3 ${isSelected ? 'text-emerald-400 fill-emerald-400/10' : 'text-slate-400'}`} />
                        ))}
                      </div>
                    </div>
                    <p className={`text-[11px] leading-relaxed mt-3.5 font-sans font-light ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                      {curry.description}
                    </p>
                  </div>
                  <div className="flex justify-between items-center mt-4.5 pt-2 border-t border-dashed border-slate-200/30">
                    <span className="font-mono text-xs font-bold">৳{curry.price}</span>
                    <span className="text-[9px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-full border border-current font-bold">
                      {isSelected ? 'Active' : 'Integrate'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Pricing / Booking Summary Card */}
        <div className="p-6 md:p-8 bg-slate-900 text-white rounded-[2rem] shadow-xl shadow-slate-900/10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className="font-mono text-[9px] tracking-widest text-[#10B981] uppercase block mb-1 font-bold">
                Platter Compilation Summary
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold tracking-tight">৳{totalPrice}</span>
                <span className="font-mono text-xs text-slate-400 font-light">
                  ({selectedVortas.length} Vortas + Rice {selectedMain ? '+ Curry' : ''})
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-sans mt-2 font-light">
                Prices include Sylhet administrative vat. Freshly plated at walk-in.
              </p>
            </div>

            <div className="flex gap-2">
              <button
                id="btn-thali-reset"
                onClick={handleReset}
                className="p-3.5 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-600 rounded-full transition-colors cursor-pointer"
                title="Reset Plate"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                id="btn-thali-order"
                onClick={() => setIsOrdered(true)}
                className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-sans uppercase font-bold text-xs tracking-wider px-6 py-3.5 rounded-full transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" /> Plate & Order
              </button>
            </div>
          </div>

          <AnimatePresence>
            {isOrdered && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-6 pt-5 border-t border-slate-800"
              >
                <div className="p-5 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-start gap-4">
                  <Utensils className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-sm text-emerald-300 uppercase tracking-wide">
                      Your Platter is Configured!
                    </h4>
                    <p className="text-xs text-slate-350 mt-1 leading-relaxed font-light">
                      Your custom Panshi Thali of <strong>{selectedRice.name}</strong>,{' '}
                      {selectedVortas.length > 0
                        ? `${selectedVortas.map((v) => v.name).join(', ')}`
                        : 'no extra vortas'}{' '}
                      and <strong>{selectedMain ? selectedMain.name : 'no curry selection'}</strong> is ready for delivery or reservation table assembly.
                    </p>
                    <div className="flex gap-3 mt-4">
                      <a
                        href="https://www.foodpanda.com.bd/"
                        target="_blank"
                        rel="noreferrer"
                        className="text-[10px] bg-[#D70F64] hover:bg-[#F21A77] font-bold px-4 py-2 text-white inline-block transition-colors font-sans rounded-full uppercase tracking-wider"
                      >
                        Order via Foodpanda
                      </a>
                      <a
                        href="tel:+8801761152939"
                        className="text-[10px] border border-slate-700 hover:border-slate-500 px-4 py-2 text-slate-300 hover:text-white transition-all font-sans rounded-full uppercase tracking-wider"
                      >
                        Call Kitchen
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
