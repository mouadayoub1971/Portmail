'use client';

import { useAppStore } from '@/store/useStore';
import Header from './Header';
import Footer from './Footer';
import ErrorBoundary from '@/components/ui/ErrorBoundary';
import { useEffect } from 'react';

interface LayoutProps {
 readonly children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
 const { theme, isDarkMode, setTheme } = useAppStore();

 useEffect(() => {
  // Initialize theme on first load only if it's system theme
  if (theme === 'system') {
   setTheme('system'); // This will trigger the system theme logic
  }

  // Listen for system theme changes only if current theme is system
  if (theme === 'system') {
   const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
   const handleSystemThemeChange = (e: MediaQueryListEvent) => {
    if (theme === 'system') {
     setTheme('system'); // Re-trigger system theme logic
    }
   };

   mediaQuery.addEventListener('change', handleSystemThemeChange);
   return () => mediaQuery.removeEventListener('change', handleSystemThemeChange);
  }
 }, [theme, setTheme]);

 useEffect(() => {
  // Apply dark mode class to html element
  console.log('Layout: isDarkMode changed to:', isDarkMode);
  const htmlElement = document.documentElement;

  if (isDarkMode) {
   htmlElement.classList.add('dark');
   console.log('Added dark class to html element');
  } else {
   htmlElement.classList.remove('dark');
   console.log('Removed dark class from html element');
  }

  // Log current classes for debugging
  console.log('Current html classes:', htmlElement.classList.toString());
 }, [isDarkMode]);

 return (
  <ErrorBoundary>
   <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
    <Header />
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">{children}</main>
    <Footer />
   </div>
  </ErrorBoundary>
 );
}
