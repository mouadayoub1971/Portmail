import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Theme = 'light' | 'dark' | 'system';

interface AppState {
 theme: Theme;
 isDarkMode: boolean;
 currentFilter: string;
 appointmentFilter: 'tous' | 'upcoming' | 'completed';
 recommendationFilter: 'tous' | 'nutrition' | 'sommeil' | 'activite';
 setTheme: (theme: Theme) => void;
 toggleDarkMode: () => void;
 setCurrentFilter: (filter: string) => void;
 setAppointmentFilter: (filter: 'tous' | 'upcoming' | 'completed') => void;
 setRecommendationFilter: (filter: 'tous' | 'nutrition' | 'sommeil' | 'activite') => void;
}

export const useAppStore = create<AppState>()(
 persist(
  (set, get) => ({
   theme: 'light',
   isDarkMode: false,
   currentFilter: 'tous',
   appointmentFilter: 'tous',
   recommendationFilter: 'tous',
   setTheme: (theme) => {
    console.log('Setting theme to:', theme);
    set({ theme });
    // Update isDarkMode based on theme selection
    if (theme === 'dark') {
     console.log('Switching to dark mode');
     set({ isDarkMode: true });
    } else if (theme === 'light') {
     console.log('Switching to light mode');
     set({ isDarkMode: false });
    } else {
     // System theme - check user's system preference
     const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
     console.log('Using system theme, prefers dark:', prefersDark);
     set({ isDarkMode: prefersDark });
    }
   },
   toggleDarkMode: () => {
    const currentTheme = get().theme;
    if (currentTheme === 'light') {
     get().setTheme('dark');
    } else {
     get().setTheme('light');
    }
   },
   setCurrentFilter: (filter) => set({ currentFilter: filter }),
   setAppointmentFilter: (filter) => set({ appointmentFilter: filter }),
   setRecommendationFilter: (filter) => set({ recommendationFilter: filter }),
  }),
  {
   name: 'patient-portal-storage',
  }
 )
);
