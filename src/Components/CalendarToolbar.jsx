import React from 'react';
import { FIXED_TODAY, formatHeaderToday } from '../calendar';

function CalendarToolbar({
  rangeLabel,
  onPrevWeek,
  onNextWeek,
  onToday,
  todaysSlotsCount,
}) {
  const todayLabel = formatHeaderToday(FIXED_TODAY);

  return (
    <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onPrevWeek}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-slate-50"
        >
          <span className="sr-only">Previous week</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="h-4 w-4"
          >
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </button>

        <button
          type="button"
          onClick={onToday}
          className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-slate-700 shadow-sm transition hover:bg-slate-50"
        >
          today
        </button>
        <span className="text-[11px] sm:text-xs font-medium text-slate-600">
          Today:{' '}
          <span className="text-slate-900">{todayLabel}</span>
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center gap-6 text-xs sm:text-sm font-semibold text-slate-800">
       
        <span className="text-sm font-semibold text-slate-800">{rangeLabel}</span>
       
      </div>

      <div className="flex items-center justify-end">

        <span className="inline-flex items-center me-4 rounded-full bg-emerald-100 px-4 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
              Today&apos;s Slots:{' '}
              <span className="ml-1 rounded-full bg-emerald-600 px-2 py-0.5 text-[11px] font-bold text-white">
                {todaysSlotsCount}
              </span>
              </span>

        <button
          type="button"
          onClick={onNextWeek}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-slate-50"
        >
          <span className="sr-only">Next week</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="h-4 w-4"
          >
            <path d="M9 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default CalendarToolbar;

