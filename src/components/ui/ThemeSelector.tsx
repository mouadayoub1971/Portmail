'use client';

import { useAppStore } from '@/store/useStore';
import { useState, useRef, useEffect } from 'react';

type Theme = 'light' | 'dark' | 'system';

export default function ThemeSelector() {
 const { theme, setTheme } = useAppStore();
 const [isOpen, setIsOpen] = useState(false);
 const dropdownRef = useRef<HTMLDivElement>(null);

 const themeOptions = [
  { value: 'light' as Theme, label: 'Mode Clair', icon: '☀️' },
  { value: 'dark' as Theme, label: 'Mode Sombre', icon: '🌙' },
  { value: 'system' as Theme, label: 'Système', icon: '💻' },
 ];

 const currentTheme = themeOptions.find((option) => option.value === theme) || themeOptions[0];

 useEffect(() => {
  function handleClickOutside(event: MouseEvent) {
   if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
    setIsOpen(false);
   }
  }

  document.addEventListener('mousedown', handleClickOutside);
  return () => {
   document.removeEventListener('mousedown', handleClickOutside);
  };
 }, []);

 return (
  <div className="relative" ref={dropdownRef}>
   <button
    onClick={() => setIsOpen(!isOpen)}
    className="p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500 transition-colors"
    aria-label="Sélectionner le thème"
   >
    <span className="text-lg">{currentTheme.icon}</span>
   </button>

   {isOpen && (
    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg ring-1 ring-black ring-opacity-5 z-50">
     <div className="py-1" role="menu">
      {themeOptions.map((option) => (
       <button
        key={option.value}
        onClick={() => {
         console.log('ThemeSelector: Clicked option:', option.value);
         setTheme(option.value);
         setIsOpen(false);
        }}
        className={`w-full text-left px-4 py-2 text-sm flex items-center space-x-3 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
         theme === option.value
          ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
          : 'text-gray-700 dark:text-gray-300'
        }`}
        role="menuitem"
       >
        <span className="text-lg">{option.icon}</span>
        <span>{option.label}</span>
        {theme === option.value && <span className="ml-auto text-blue-600 dark:text-blue-400">✓</span>}
       </button>
      ))}
     </div>
    </div>
   )}
  </div>
 );
}
