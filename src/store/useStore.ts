import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AppState {
 isDarkMode: boolean;
 currentFilter: string;
 appointmentFilter: 'tous' | 'upcoming' | 'completed';
 recommendationFilter: 'tous' | 'nutrition' | 'sommeil' | 'activite';
 toggleDarkMode: () => void;
 setCurrentFilter: (filter: string) => void;
 setAppointmentFilter: (filter: 'tous' | 'upcoming' | 'completed') => void;
 setRecommendationFilter: (filter: 'tous' | 'nutrition' | 'sommeil' | 'activite') => void;
}

export const useAppStore = create<AppState>()(
 persist(
  (set) => ({
   isDarkMode: false,
   currentFilter: 'tous',
   appointmentFilter: 'tous',
   recommendationFilter: 'tous',
   toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
   setCurrentFilter: (filter) => set({ currentFilter: filter }),
   setAppointmentFilter: (filter) => set({ appointmentFilter: filter }),
   setRecommendationFilter: (filter) => set({ recommendationFilter: filter }),
  }),
  {
   name: 'patient-portal-storage',
  }
 )
);
