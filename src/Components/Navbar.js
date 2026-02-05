import React, { useState } from 'react';
import { HomeIcon, CalendarIcon, UsersIcon, CloudArrowDownIcon } from '@heroicons/react/24/solid';


// Navigation Bar Component
export default function Navbar() {
  const [active, setActive] = useState('home');

  const navItems = [
    { id: 'home', label: 'Home', icon: HomeIcon },
    { id: 'slots', label: 'Slots', icon: CalendarIcon },
    { id: 'hrs', label: 'HRs', icon: UsersIcon },
  ];

  return (
    <div className="bg-white border-b border-gray-200 px-8 py-3 flex gap-8">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
              active === item.id
                ? 'bg-purple-100 text-purple-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}