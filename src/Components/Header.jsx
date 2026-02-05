import React from 'react';
import { FIXED_TODAY, formatHeaderToday } from '../calendar';
import { Link } from "react-router-dom";

function Header({ todaysSlotsCount }) {
  const todayLabel = formatHeaderToday(FIXED_TODAY);

  return (
    <header className="w-full border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-4">
        {/* Top row: logo + title + domain + login */}
        <div className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white shadow-sm">
              SB
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-semibold text-slate-900">
                Slot Booking Calendar
              </span>
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
                Weekly schedule overview
              </span>
            </div>
          </div>

          {/* Middle: domain */}
          <div className="text-sm font-semibold text-slate-500">
            virajkadam.in
          </div>

          <Link
  to="/login"
  className="rounded-full bg-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
>
  Login
</Link>
        </div>

        {/* Bottom row: today + badge */}
       
      </div>
    </header>
  );
}

export default Header;

