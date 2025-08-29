'use client';

import { useAppStore } from '@/store/useStore';
import Header from './Header';
import Footer from './Footer';
import { useEffect } from 'react';

interface LayoutProps {
 children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
 const { isDarkMode } = useAppStore();

 useEffect(() => {
  // Apply dark mode class to html element
  if (isDarkMode) {
   document.documentElement.classList.add('dark');
  } else {
   document.documentElement.classList.remove('dark');
  }
 }, [isDarkMode]);

 return (
  <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
   <Header />
   <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">{children}</main>
   <Footer />
  </div>
 );
}
