import React, { useState } from 'react';
import { HomeIcon, CalendarIcon, UsersIcon, CloudArrowDownIcon } from '@heroicons/react/24/solid';
import Navbar from '../Components/Navbar';

// Header Component
function Header() {
  return (
    <div className="bg-pink-100 px-8 py-4 flex items-center justify-between">
      {/* Left Section */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
          <span className="text-2xl font-bold text-white">V</span>
        </div>
        <h1 className="text-xl font-bold text-gray-900">Slot Booking</h1>
      </div>

      {/* Center Section */}
      <div className="absolute left-1/2 transform -translate-x-1/2">
        <p className="text-sm text-gray-600">virajkadam.in</p>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="font-semibold text-gray-900">Poonam Digole</p>
          <p className="text-xs text-gray-500">Candidate</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center flex-shrink-0">
          <span className="text-sm font-semibold text-white">PD</span>
        </div>
      </div>
    </div>
  );
}

<Navbar />

// Slot Card Component
function SlotCard({ title, time }) {
  return (
    <div className="bg-blue-500 text-white rounded-lg p-3 text-center shadow-md">
      <p className="font-semibold text-sm">{title}</p>
      <p className="text-xs mt-1">{time}</p>
    </div>
  );
}

// Calendar Grid Component
function CalendarGrid() {
  const timeSlots = [
    '11:00 AM',
    '12:00 PM',
    '1:00 PM',
    '2:00 PM',
    '3:00 PM',
    '4:00 PM',
    '5:00 PM',
    '6:00 PM',
    '7:00 PM',
  ];

  const days = [
    { name: 'Monday, Feb 2', date: 2 },
    { name: 'Tuesday, Feb 3', date: 3 },
    { name: 'Wednesday, Feb 4', date: 4 },
    { name: 'Thursday, Feb 5', date: 5, isToday: true },
    { name: 'Friday, Feb 6', date: 6 },
    { name: 'Saturday, Feb 7', date: 7 },
  ];

  // Slot data structure: { day: date, time: index, title: string, timeRange: string }
  const booked = [
    { day: 3, times: [0], title: 'Slot Booked', timeRange: '11:00 AM - 12:00 PM' },
    { day: 3, times: [1], title: 'Slot Booked', timeRange: '12:00 PM - 01:00 PM' },
    { day: 3, times: [2], title: 'Slot Booked', timeRange: '01:00 PM - 02:00 PM' },
    { day: 3, times: [3], title: 'Slot Booked', timeRange: '02:00 PM - 03:00 PM' },
    { day: 3, times: [4], title: 'Slot Booked', timeRange: '03:30 PM - 04:30 PM' },
    { day: 3, times: [5], title: 'Slot Booked', timeRange: '05:00 PM - 06:00 PM' },
    
    { day: 4, times: [4], title: 'Slot Booked', timeRange: '03:00 PM - 04:00 PM' },
    { day: 4, times: [5], title: 'Slot Booked', timeRange: '04:00 PM - 05:00 PM' },
    
    { day: 5, times: [4], title: 'Slot Booked', timeRange: '03:00 PM - 04:00 PM' },
    { day: 5, times: [5], title: 'Slot Booked', timeRange: '04:00 PM - 05:00 PM' },
    
    { day: 6, times: [4], title: 'Slot Booked', timeRange: '03:00 PM - 04:00 PM' },
  ];

  const isSlotBooked = (dayDate, timeIndex) => {
    return booked.some((slot) => slot.day === dayDate && slot.times.includes(timeIndex));
  };

  const getSlot = (dayDate, timeIndex) => {
    return booked.find((slot) => slot.day === dayDate && slot.times.includes(timeIndex));
  };

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden">
      {/* Calendar Header */}
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          {/* Left - Today Info */}
          <div className="flex items-center gap-2">
            <CalendarIcon className="w-6 h-6 text-gray-600" />
            <span className="text-gray-700 font-medium">Today: Thu, 5 Feb 2026</span>
          </div>

          {/* Center - Title */}
          <h2 className="text-2xl font-bold text-purple-600">
            Slot Booking Calendar
          </h2>

          {/* Right - Action Buttons */}
          <div className="flex gap-3">
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 whitespace-nowrap">
              <CloudArrowDownIcon className="w-4 h-4" />
              Download Personal Detail Form
            </button>
            <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap">
              + Add New HR
            </button>
            <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap">
              + Book New Slot
            </button>
          </div>
        </div>

        {/* Date Range Below */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button className="bg-gray-900 text-white px-3 py-2 rounded-lg text-sm">›</button>
            <button className="border border-purple-300 text-purple-600 px-4 py-2 rounded-lg text-sm font-medium">
              today
            </button>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">Feb 2 – 7, 2026</h3>
          <div className="w-24"></div>
        </div>
      </div>

      {/* Calendar Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <td className="p-4 text-sm font-semibold text-gray-600 w-24"></td>
              {days.map((day) => (
                <td
                  key={day.date}
                  className={`p-4 text-center font-semibold text-sm border-l border-gray-200 ${
                    day.isToday ? 'bg-yellow-50 text-gray-900' : 'text-gray-900'
                  }`}
                >
                  {day.name}
                </td>
              ))}
            </tr>
          </thead>
          <tbody>
            {timeSlots.map((time, timeIndex) => (
              <tr key={time} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="p-4 text-sm text-gray-600 font-medium">{time}</td>
                {days.map((day) => (
                  <td
                    key={`${day.date}-${time}`}
                    className={`p-3 border-l border-gray-200 align-top min-h-24 ${
                      day.isToday ? 'bg-yellow-50' : 'bg-white'
                    }`}
                  >
                    {isSlotBooked(day.date, timeIndex) && (
                      <SlotCard
                        title={getSlot(day.date, timeIndex).title}
                        time={getSlot(day.date, timeIndex).timeRange}
                      />
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Main Dashboard Component
export default function CandidateDashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Navbar />
      <main className="p-8">
        <CalendarGrid />
      </main>
    </div>
  );
}
