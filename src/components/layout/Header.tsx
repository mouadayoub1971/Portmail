'use client';

import Link from 'next/link';
import { useAppStore } from '@/store/useStore';
import { usePathname } from 'next/navigation';

export default function Header() {
 const { isDarkMode, toggleDarkMode } = useAppStore();
 const pathname = usePathname();

 const navItems = [
  { href: '/', label: 'Accueil', icon: '🏠' },
  { href: '/rendez-vous', label: 'Rendez-vous', icon: '📅' },
  { href: '/dossier', label: 'Dossier', icon: '📋' },
  { href: '/recommandations', label: 'Conseils', icon: '💡' },
 ];

 return (
  <header className="bg-white dark:bg-gray-800 shadow-md border-b border-gray-200 dark:border-gray-700">
   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex justify-between items-center h-16">
     {/* Logo */}
     <div className="flex items-center">
      <Link href="/" className="flex items-center space-x-2">
       <span className="text-2xl">🏥</span>
       <span className="text-xl font-bold text-blue-600 dark:text-blue-400">Portail Patient</span>
      </Link>
     </div>

     {/* Navigation */}
     <nav className="hidden md:flex space-x-8">
      {navItems.map((item) => (
       <Link
        key={item.href}
        href={item.href}
        className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
         pathname === item.href
          ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
          : 'text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400'
        }`}
       >
        <span>{item.icon}</span>
        <span>{item.label}</span>
       </Link>
      ))}
     </nav>

     {/* Dark mode toggle */}
     <button
      onClick={toggleDarkMode}
      className="p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
      aria-label="Toggle dark mode"
     >
      {isDarkMode ? '☀️' : '🌙'}
     </button>
    </div>

    {/* Mobile navigation */}
    <div className="md:hidden">
     <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
      {navItems.map((item) => (
       <Link
        key={item.href}
        href={item.href}
        className={`flex items-center space-x-2 px-3 py-2 rounded-md text-base font-medium transition-colors ${
         pathname === item.href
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
   </div>
  </header>
 );
}
