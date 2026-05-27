import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, User, Phone, Users, Clock, Compass, CheckCircle } from 'lucide-react';
import { TableReservation } from '../types';

export default function ReservationForm() {
  const [formData, setFormData] = useState<TableReservation>({
    name: '',
    phone: '',
    guests: 2,
    date: '',
    time: '',
    seatingPreference: 'traditional',
  });

  const [bookingConfirmed, setBookingConfirmed] = useState<TableReservation | null>(null);
  const [errorText, setErrorText] = useState<string>('');

  const seatingStyles = [
    { value: 'traditional', title: 'Traditional Chowki Seating (চৌকি)', desc: 'Low platform wooden chowkis, standard Sylheti squat cushions.' },
    { value: 'monolith-hall', title: 'Grand Dining Hall', desc: 'Silt-pressed brick architecture, spacious family tables.' },
    { value: 'courtyard', title: 'Open Courtyard', desc: 'Open-air gravel terraces with live tea-shrub plantings.' },
  ];

  const timeslots = [
    '12:30 PM', '01:30 PM', '02:30 PM', '07:30 PM', '08:30 PM', '09:30 PM', '10:30 PM', '11:30 PM', '12:30 AM'
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorText('');

    if (!formData.name.trim()) {
      setErrorText('Please enter your name.');
      return;
    }
    if (!formData.phone.trim() || formData.phone.length < 8) {
      setErrorText('A valid phone number is required.');
      return;
    }
    if (!formData.date) {
      setErrorText('Please select a reservation date.');
      return;
    }
    if (!formData.time) {
      setErrorText('Please choose a dining time slot.');
      return;
    }

    setBookingConfirmed({ ...formData });
  };

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      guests: 2,
      date: '',
      time: '',
      seatingPreference: 'traditional',
    });
    setBookingConfirmed(null);
  };

  return (
    <div id="reservation-monolith" className="bg-slate-900 text-white p-8 lg:p-12 rounded-[2rem] border border-slate-800 shadow-2xl relative overflow-hidden">
      {/* Structural visual backdrop cues */}
      <div className="absolute right-6 bottom-6 text-[8vw] leading-none font-bold text-slate-800/10 pointer-events-none uppercase font-sans tracking-tighter select-none">
        PANSHI
      </div>

      <AnimatePresence mode="wait">
        {!bookingConfirmed ? (
          <motion.form
            key="booking-form"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            onSubmit={handleSubmit}
            className="space-y-8 relative z-10"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full w-fit mb-3 border border-emerald-500/20">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="text-[10px] font-bold uppercase tracking-widest font-mono">Seat Reservation</span>
              </div>
              <h3 className="text-3xl font-bold tracking-tight text-white">
                Book a Dining Table
              </h3>
              <p className="text-sm text-slate-400 mt-1.5 max-w-xl leading-relaxed">
                Unlock instant access to traditional seating preferences with our real-time table manager.
              </p>
            </div>

            {errorText && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 rounded-xl font-mono"
              >
                ⚠️ ERR: {errorText}
              </motion.div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div className="flex flex-col gap-2">
                <label className="font-mono text-[10px] uppercase tracking-wider text-slate-400 flex items-center gap-1.5 font-bold">
                  <User className="w-3.5 h-3.5 text-slate-400" /> Full Name
                </label>
                <input
                  id="book-name-input"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Rezwanul Chowdhury"
                  className="bg-slate-850/60 border border-slate-700/60 rounded-xl p-3.5 text-sm focus:outline-none focus:border-emerald-500 focus:bg-slate-800 text-white transition-all w-full"
                />
              </div>

              {/* Phone Node */}
              <div className="flex flex-col gap-2">
                <label className="font-mono text-[10px] uppercase tracking-wider text-slate-400 flex items-center gap-1.5 font-bold">
                  <Phone className="w-3.5 h-3.5 text-slate-400" /> Phone Number
                </label>
                <input
                  id="book-phone-input"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="e.g. +880 1761-152939"
                  className="bg-slate-850/60 border border-slate-700/60 rounded-xl p-3.5 text-sm focus:outline-none focus:border-emerald-500 focus:bg-slate-800 text-white transition-all w-full"
                />
              </div>

              {/* Guests Count */}
              <div className="flex flex-col gap-2">
                <label className="font-mono text-[10px] uppercase tracking-wider text-slate-400 flex items-center gap-1.5 font-bold">
                  <Users className="w-3.5 h-3.5 text-slate-400" /> Number of Guests
                </label>
                <div className="grid grid-cols-5 bg-slate-850 border border-slate-700/60 rounded-xl p-1">
                  {[1, 2, 4, 6, 8].map((num) => (
                    <button
                      key={num}
                      type="button"
                      id={`btn-guests-${num}`}
                      onClick={() => setFormData({ ...formData, guests: num })}
                      className={`py-2 text-center text-xs font-mono font-bold rounded-lg transition-all ${
                        formData.guests === num
                          ? 'bg-emerald-500 text-slate-950 font-bold'
                          : 'hover:bg-slate-800 text-slate-300'
                      }`}
                    >
                      {num === 8 ? '8+' : num}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reservation Date */}
              <div className="flex flex-col gap-2">
                <label className="font-mono text-[10px] uppercase tracking-wider text-slate-400 flex items-center gap-1.5 font-bold">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" /> Date
                </label>
                <input
                  id="book-date-input"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                  className="bg-slate-850/60 border border-slate-700/60 rounded-xl p-3.5 text-sm focus:outline-none focus:border-emerald-500 focus:bg-slate-800 text-white transition-all w-full select-none"
                />
              </div>
            </div>

            {/* Time Slots Grid */}
            <div className="flex flex-col gap-2">
              <label className="font-mono text-[10px] uppercase tracking-wider text-slate-400 flex items-center gap-1.5 font-bold">
                <Clock className="w-3.5 h-3.5 text-slate-400" /> Preferred Eating Hour Slot
              </label>
              <div className="grid grid-cols-3 md:grid-cols-9 gap-2">
                {timeslots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    id={`btn-slot-${slot.replace(' ', '-').replace(':', '-')}`}
                    onClick={() => setFormData({ ...formData, time: slot })}
                    className={`p-2.5 font-mono text-[11px] text-center border rounded-xl transition-all ${
                      formData.time === slot
                        ? 'bg-emerald-500 text-slate-950 border-emerald-500 font-extrabold shadow-lg shadow-emerald-500/10'
                        : 'border-slate-700/65 bg-slate-850 hover:border-slate-500 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* Seating Style Modules */}
            <div className="flex flex-col gap-2">
              <label className="font-mono text-[10px] uppercase tracking-wider text-slate-400 flex items-center gap-1.5 font-bold">
                <Compass className="w-3.5 h-3.5 text-slate-400" /> Atmospheric Setting
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {seatingStyles.map((style) => (
                  <button
                    key={style.value}
                    type="button"
                    id={`btn-style-${style.value}`}
                    onClick={() => setFormData({ ...formData, seatingPreference: style.value as any })}
                    className={`p-5 border text-left flex flex-col justify-between rounded-2xl transition-all h-36 ${
                      formData.seatingPreference === style.value
                        ? 'border-emerald-500 bg-emerald-500/10 text-white shadow-xl shadow-emerald-500/5'
                        : 'border-slate-700/60 bg-slate-850 hover:border-slate-500 text-slate-400 hover:bg-slate-800'
                    }`}
                  >
                    <div>
                      <span className={`text-[10px] font-mono tracking-widest uppercase font-bold ${
                        formData.seatingPreference === style.value ? 'text-emerald-400' : 'text-slate-500'
                      }`}>
                        {style.value === 'traditional' ? '01 // TRADITIONAL' : style.value === 'monolith-hall' ? '02 // THE HALL' : '03 // OPEN AIR'}
                      </span>
                      <h4 className="font-bold text-sm tracking-tight text-white mt-1">
                        {style.title}
                      </h4>
                    </div>
                    <p className="text-[11px] leading-relaxed text-slate-400 mt-2 font-sans font-light">
                      {style.desc}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Control */}
            <div className="pt-6 border-t border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <p className="text-[11px] font-sans text-slate-400 max-w-md leading-relaxed font-light">
                Securely structured local reservations are compiled, ensuring robust scheduling and preventing table conflict parameters. We request arrival 10 minutes prior to time block coordinates.
              </p>
              <button
                type="submit"
                id="btn-book-submit"
                className="bg-white hover:bg-slate-100 text-slate-900 font-sans font-bold uppercase text-xs tracking-wider px-8 py-4 rounded-full transition-all shadow-xl hover:-translate-y-0.5 active:translate-y-0 text-center cursor-pointer min-w-[220px]"
              >
                Confirm Booking
              </button>
            </div>
          </motion.form>
        ) : (
          <motion.div
            key="booking-success"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="py-6 max-w-lg mx-auto text-center space-y-6"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-2">
              <CheckCircle className="w-8 h-8" />
            </div>

            <div>
              <span className="font-mono text-xs text-emerald-400 tracking-widest block uppercase font-bold">
                Table Reserved Successfully
              </span>
              <h3 className="font-bold text-3xl text-white mt-2 leading-none tracking-tight">
                Shoba Shundor, {bookingConfirmed.name}!
              </h3>
              <p className="text-slate-300 text-sm mt-2 max-w-sm mx-auto font-light leading-relaxed">
                Your reservation sequence has been processed and safely cached in Zindabazar, Sylhet.
              </p>
            </div>

            {/* Details slithering */}
            <div className="p-6 bg-slate-850/60 border border-slate-700/60 rounded-2xl text-left space-y-3 font-mono text-xs max-w-md mx-auto">
              <div className="flex justify-between border-b border-slate-800/60 pb-2">
                <span className="text-slate-500 uppercase tracking-widest text-[9px] font-bold">Diner:</span>
                <span className="text-white font-bold font-sans">{bookingConfirmed.name}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/60 pb-2">
                <span className="text-slate-500 uppercase tracking-widest text-[9px] font-bold">Active Contact:</span>
                <span className="text-white font-mono">{bookingConfirmed.phone}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/60 pb-2">
                <span className="text-slate-500 uppercase tracking-widest text-[9px] font-bold">Group Size:</span>
                <span className="text-white font-bold">{bookingConfirmed.guests} Persons</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/60 pb-2">
                <span className="text-slate-500 uppercase tracking-widest text-[9px] font-bold">Date Coordinate:</span>
                <span className="text-white font-bold font-sans">{bookingConfirmed.date}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/60 pb-2">
                <span className="text-slate-500 uppercase tracking-widest text-[9px] font-bold">Time Window:</span>
                <span className="text-white font-bold font-sans">{bookingConfirmed.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 uppercase tracking-widest text-[9px] font-bold">Dine Style:</span>
                <span className="text-emerald-400 font-bold uppercase text-[10px]">
                  {bookingConfirmed.seatingPreference === 'traditional' ? 'Traditional Chowki' : bookingConfirmed.seatingPreference === 'monolith-hall' ? 'Grand Hall' : 'Open Courtyard'}
                </span>
              </div>
            </div>

            <p className="text-[11px] text-slate-400 max-w-sm mx-auto leading-relaxed">
              We have dispatched a reservation validation sequence. Please reference this matrix on arrival. Need to modify? Dial our hotline coordinate: <strong>+880 1761-152939</strong>.
            </p>

            <div className="flex gap-4 justify-center pt-2">
              <button
                id="btn-book-clear"
                onClick={resetForm}
                className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-2.5 rounded-full transition-colors font-sans text-xs uppercase tracking-wider"
              >
                Book Another Table
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
