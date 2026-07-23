"use client";

import { useState } from "react";
import { Calendar as CalendarIcon, Clock, Check, X, Sparkles } from "lucide-react";
import { PERSONAL_INFO } from "@/lib/data";

interface CalendlyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CalendlyModal({ isOpen, onClose }: CalendlyModalProps) {
  const [selectedDate, setSelectedDate] = useState("2026-07-28");
  const [selectedTime, setSelectedTime] = useState("15:00");
  const [booked, setBooked] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  if (!isOpen) return null;

  const timeSlots = ["10:00 AM", "11:30 AM", "02:00 PM", "03:30 PM", "05:00 PM"];

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setBooked(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-[#FAF8F3] dark:bg-[#161A18] rounded-2xl shadow-2xl border border-[#103C2F]/20 dark:border-[#E9E2D0]/20 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-6 bg-[#103C2F] text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-[#CC6A32] flex items-center justify-center text-white font-bold font-heading">
              A
            </div>
            <div>
              <h3 className="font-extrabold font-heading text-lg">
                Schedule AI Engineering Sync
              </h3>
              <p className="text-xs text-[#E9E2D0]/80">30-min Video Call with Amish</p>
            </div>
          </div>
          <button onClick={onClose} className="text-[#E9E2D0]/70 hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {!booked ? (
          <form onSubmit={handleBooking} className="p-6 space-y-5 text-[#1B1B1B] dark:text-[#FAF8F3]">
            {/* Slot Pickers */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#66635E] dark:text-[#A3A09A] mb-2">
                Select Date
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-white dark:bg-black/30 border border-[#103C2F]/15 dark:border-[#E9E2D0]/15 text-sm font-mono focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#66635E] dark:text-[#A3A09A] mb-2">
                Select Available Time Slot
              </label>
              <div className="grid grid-cols-3 gap-2">
                {timeSlots.map((slot) => (
                  <button
                    type="button"
                    key={slot}
                    onClick={() => setSelectedTime(slot)}
                    className={`py-2 px-3 rounded-lg text-xs font-mono border transition-colors ${
                      selectedTime === slot
                        ? "bg-[#CC6A32] text-white border-[#CC6A32] font-semibold"
                        : "bg-white dark:bg-black/20 border-[#103C2F]/10 dark:border-[#E9E2D0]/10 hover:border-[#CC6A32]"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* User Input */}
            <div className="space-y-3 pt-2">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name / Organization"
                className="w-full px-3.5 py-2.5 rounded-lg bg-white dark:bg-black/30 border border-[#103C2F]/15 dark:border-[#E9E2D0]/15 text-sm focus:outline-none placeholder-[#66635E]"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your Work Email"
                className="w-full px-3.5 py-2.5 rounded-lg bg-white dark:bg-black/30 border border-[#103C2F]/15 dark:border-[#E9E2D0]/15 text-sm focus:outline-none placeholder-[#66635E]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#103C2F] text-white font-heading font-semibold text-sm hover:bg-[#0A281F] transition-colors flex items-center justify-center space-x-2"
            >
              <CalendarIcon className="w-4 h-4" />
              <span>Confirm Meeting Slot</span>
            </button>
          </form>
        ) : (
          <div className="p-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#103C2F] text-[#FAF8F3] mx-auto flex items-center justify-center">
              <Check className="w-6 h-6 text-[#CC6A32]" />
            </div>
            <h4 className="text-xl font-bold font-heading text-[#103C2F] dark:text-[#FAF8F3]">
              Meeting Confirmed!
            </h4>
            <p className="text-xs text-[#66635E] dark:text-[#A3A09A]">
              Calendar invitation sent to <span className="font-mono text-[#CC6A32]">{email}</span> for{" "}
              <span className="font-mono font-semibold">{selectedDate}</span> at{" "}
              <span className="font-mono font-semibold">{selectedTime}</span>.
            </p>
            <button
              onClick={() => {
                setBooked(false);
                onClose();
              }}
              className="px-6 py-2 rounded-lg bg-[#CC6A32] text-white font-mono text-xs font-semibold"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
