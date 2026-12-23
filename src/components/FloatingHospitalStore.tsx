"use client";

import React from 'react';

export default function FloatingHospitalStore() {
  return (
    <aside
      className="fixed bottom-[80px] lg:bottom-7 left-4 lg:left-7 z-[9985] flex items-center select-none"
      aria-label="SMD Medicare Hospital Equipment Store"
    >
      <a
        href="https://www.smdmedicare.in"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visit SMD Medicare Hospital Equipment Store"
        className="group flex items-center gap-2.5 p-2.5 lg:px-4 rounded-full bg-slate-900/95 hover:bg-blue-600 backdrop-blur-md text-white text-xs sm:text-sm font-semibold border border-slate-700 hover:border-blue-500 shadow-xl hover:shadow-blue-500/30 transition-all duration-300"
      >
        <span className="w-5 h-5 rounded-full bg-blue-500 group-hover:bg-white text-white group-hover:text-blue-600 flex items-center justify-center text-[10px] transition-colors">
          <i className="fas fa-hospital"></i>
        </span>
        <span className="hidden lg:inline tracking-wide">Hospital Store &rarr;</span>
      </a>
    </aside>
  );
}
