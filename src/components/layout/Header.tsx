'use client';

import Link from 'next/link';
import { useAppStore } from '@/store/useStore';
import ResponsiveNavigation from '@/components/ui/ResponsiveNavigation';
import ThemeSelector from '@/components/ui/ThemeSelector';

export default function Header() {
 const navItems = [
  { href: '/', label: 'Accueil', icon: '🏠', description: "Vue d'ensemble" },
  { href: '/rendez-vous', label: 'Rendez-vous', icon: '📅', description: 'Mes appointments' },
  { href: '/dossier', label: 'Dossier', icon: '📋', description: 'Historique médical' },
  { href: '/recommandations', label: 'Conseils', icon: '💡', description: 'Santé & bien-être' },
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
     <ResponsiveNavigation items={navItems} variant="header" />

     {/* Theme Selector */}
     <ThemeSelector />
    </div>
   </div>
  </header>
 );
}
