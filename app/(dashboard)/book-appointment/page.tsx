"use client";

import { useState } from "react";

export default function BookAppointment() {
  const [selectedDay, setSelectedDay] = useState(9);
  const [selectedTime, setSelectedTime] = useState("11:15 AM");

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <div className="flex items-center gap-4 mb-8">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-secondary text-on-secondary flex items-center justify-center text-[10px] font-bold">1</span>
          <span className="text-sm font-semibold text-secondary">Select Doctor</span>
        </div>
        <div className="h-px w-12 bg-outline-variant/30"></div>
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center text-[10px] font-bold">2</span>
          <span className="text-sm font-bold text-on-surface">Schedule</span>
        </div>
        <div className="h-px w-12 bg-outline-variant/30"></div>
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center text-[10px] font-bold">3</span>
          <span className="text-sm font-medium text-on-surface-variant">Review</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-md border border-outline-variant/5 flex gap-6 items-center">
            <div className="relative">
              <img alt="Dr. Sterling" className="w-24 h-24 rounded-lg object-cover shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6BTcxZSHcibNOeZzRcVLZPiHYn923opw8vGLLlf_CNumlzw-kYROjLmiUx0TzKlSPZLr1PwYs0NTgXMYH5wVdFpcrQlHiY3Q3paxjk5Z-j6I0vh7sHlBZRM6mmaCKT9du9xjb7tq1Xqww5jiMfgNJkm8lhKdAMfPKn89vyc67gZuePOvCptkwZ_aZL5F-OXw5WNnboalAJk-sBDws7vKs153YkZNEij8AdagFT22TJ7z0Jq1XwWtb56WRbEXmdn3vBQbmSkozKZY"/>
              <div className="absolute -bottom-2 -right-2 bg-secondary-container text-on-secondary-container px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider">Verified</div>
            </div>
            <div>
              <h1 className="text-2xl font-headline font-extrabold text-on-surface tracking-tight">Dr. Sterling</h1>
              <p className="text-on-surface-variant font-medium">Chief Surgeon • Cardiology</p>
              <div className="flex items-center gap-4 mt-2">
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-secondary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="text-sm font-bold">4.9</span>
                  <span className="text-[10px] text-on-surface-variant uppercase font-bold ml-1">(120+ Reviews)</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-primary text-sm">location_on</span>
                  <span className="text-sm text-on-surface-variant font-medium">San Francisco, CA</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-outline-variant/5">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-headline font-bold text-on-surface">Select Date</h2>
              <div className="flex gap-2">
                <button className="p-2 rounded-lg hover:bg-surface-container-low transition-colors"><span className="material-symbols-outlined">chevron_left</span></button>
                <span className="text-sm font-bold flex items-center px-4">October 2024</span>
                <button className="p-2 rounded-lg hover:bg-surface-container-low transition-colors"><span className="material-symbols-outlined">chevron_right</span></button>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-2 mb-4">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="text-center text-[10px] font-bold uppercase tracking-widest text-on-surface-variant pb-2">{day}</div>
              ))}
              
              <div className="text-center py-3 text-sm text-outline/30 font-medium">29</div>
              <div className="text-center py-3 text-sm text-outline/30 font-medium">30</div>
              {[...Array(19)].map((_, i) => {
                const day = i + 1;
                const isSelected = selectedDay === day;
                const hasReminder = day === 15;
                return (
                  <button 
                    key={day} 
                    onClick={() => setSelectedDay(day)}
                    className={`text-center py-3 text-sm font-bold rounded-lg transition-all relative ${isSelected ? 'bg-primary text-on-primary shadow-lg shadow-primary/20' : 'text-on-surface hover:bg-surface-container-low'}`}
                  >
                    {day}
                    {hasReminder && !isSelected && <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-secondary"></span>}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-outline-variant/5 h-full flex flex-col">
            <h2 className="text-lg font-headline font-bold mb-6 text-on-surface">Available Time Slots</h2>
            <div className="space-y-8 flex-grow">
              {[
                { label: 'Morning', icon: 'light_mode', slots: ['09:00 AM', '09:30 AM', '10:45 AM', '11:15 AM'] },
                { label: 'Afternoon', icon: 'wb_sunny', slots: ['02:00 PM', '03:30 PM', '04:15 PM', '04:45 PM'] },
                { label: 'Evening', icon: 'nights_stay', slots: ['06:00 PM', '07:30 PM'] },
              ].map(section => (
                <div key={section.label}>
                  <div className="flex items-center gap-2 mb-4 text-on-surface-variant">
                    <span className="material-symbols-outlined text-lg">{section.icon}</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest">{section.label}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {section.slots.map(slot => {
                      const isSelected = selectedTime === slot;
                      const isBusy = slot === '06:00 PM';
                      return (
                        <button 
                          key={slot}
                          disabled={isBusy}
                          onClick={() => setSelectedTime(slot)}
                          className={`py-3 px-4 rounded-lg border-2 transition-all text-sm font-bold flex items-center justify-center gap-2 ${
                            isSelected 
                              ? 'border-primary bg-primary/5 text-primary' 
                              : isBusy 
                              ? 'border-transparent bg-surface-container-low text-on-surface font-medium opacity-50 cursor-not-allowed' 
                              : 'border-transparent bg-surface-container-low text-on-surface hover:border-primary/20'
                          }`}
                        >
                          {slot}
                          {isSelected && <span className="material-symbols-outlined text-sm">check_circle</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 pt-6 border-t border-outline-variant/10">
              <div className="mb-4 flex justify-between items-center">
                <span className="text-sm font-medium text-on-surface-variant">Selected Date & Time:</span>
                <span className="text-sm font-bold text-on-surface">Wed, Oct {selectedDay} • {selectedTime}</span>
              </div>
              <button className="w-full bg-gradient-to-br from-primary to-primary-container text-on-primary py-4 rounded-xl font-bold text-lg shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">
                Confirm Selection
              </button>
              <p className="text-center text-[10px] text-on-surface-variant mt-4 uppercase tracking-widest font-bold">Free cancellation up to 24h before</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}