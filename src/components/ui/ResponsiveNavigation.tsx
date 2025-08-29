'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

interface NavItem {
 href: string;
 label: string;
 icon: string;
 description?: string;
}

interface ResponsiveNavigationProps {
 items: NavItem[];
 variant?: 'header' | 'sidebar' | 'bottom';
}

export default function ResponsiveNavigation({ items, variant = 'header' }: ResponsiveNavigationProps) {
 const pathname = usePathname();
 const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

 const isActive = (href: string) => pathname === href;

 if (variant === 'bottom') {
  return (
   <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 z-50">
    <div className="grid grid-cols-4 h-16">
     {items.slice(0, 4).map((item) => (
      <Link
       key={item.href}
       href={item.href}
       className={`flex flex-col items-center justify-center space-y-1 transition-colors ${
        isActive(item.href)
         ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
         : 'text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400'
       }`}
      >
       <span className="text-lg">{item.icon}</span>
       <span className="text-xs font-medium">{item.label}</span>
      </Link>
     ))}
    </div>
   </nav>
  );
 }

 if (variant === 'sidebar') {
  return (
   <nav className="hidden lg:block w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 h-full">
    <div className="p-4 space-y-2">
     {items.map((item) => (
      <Link
       key={item.href}
       href={item.href}
       className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
        isActive(item.href)
         ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
         : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50 dark:text-gray-300 dark:hover:text-blue-400 dark:hover:bg-gray-700'
       }`}
      >
       <span className="text-xl">{item.icon}</span>
       <div>
        <div>{item.label}</div>
        {item.description && <div className="text-xs text-gray-500 dark:text-gray-400">{item.description}</div>}
       </div>
      </Link>
     ))}
    </div>
   </nav>
  );
 }

 // Header variant (default)
 return (
  <nav className="flex items-center justify-between">
   {/* Desktop navigation */}
   <div className="hidden md:flex space-x-8">
    {items.map((item) => (
     <Link
      key={item.href}
      href={item.href}
      className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
       isActive(item.href)
        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
        : 'text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400'
      }`}
     >
      <span>{item.icon}</span>
      <span>{item.label}</span>
     </Link>
    ))}
   </div>

   {/* Mobile menu button */}
   <div className="md:hidden">
    <button
     onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
     className="p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
     aria-label="Toggle mobile menu"
    >
     {isMobileMenuOpen ? (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      </svg>
     ) : (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
      </svg>
     )}
    </button>

    {/* Mobile menu overlay */}
    {isMobileMenuOpen && (
     <div className="absolute top-16 left-0 right-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-lg z-50">
      <div className="px-2 pt-2 pb-3 space-y-1">
       {items.map((item) => (
        <Link
         key={item.href}
         href={item.href}
         onClick={() => setIsMobileMenuOpen(false)}
         className={`flex items-center space-x-2 px-3 py-2 rounded-md text-base font-medium transition-colors ${
          isActive(item.href)
           ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
           : 'text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400'
         }`}
        >
         <span>{item.icon}</span>
         <span>{item.label}</span>
        </Link>
       ))}
      </div>
     </div>
    )}
   </div>
  </nav>
 );
}
