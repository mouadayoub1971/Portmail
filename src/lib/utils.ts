import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
 return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date): string {
 const d = new Date(date);
 return d.toLocaleDateString('fr-FR', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
 });
}

export function formatTime(time: string): string {
 return time;
}

export function getStatusColor(status: 'upcoming' | 'completed' | 'cancelled'): string {
 switch (status) {
  case 'upcoming':
   return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
  case 'completed':
   return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
  case 'cancelled':
   return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
  default:
   return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
 }
}

export function getStatusText(status: 'upcoming' | 'completed' | 'cancelled'): string {
 switch (status) {
  case 'upcoming':
   return 'À venir';
  case 'completed':
   return 'Terminé';
  case 'cancelled':
   return 'Annulé';
  default:
   return 'Inconnu';
 }
}

export function getPriorityColor(priority: 'low' | 'medium' | 'high'): string {
 switch (priority) {
  case 'high':
   return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
  case 'medium':
   return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
  case 'low':
   return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
  default:
   return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
 }
}

export function getCategoryIcon(category: 'nutrition' | 'sommeil' | 'activite'): string {
 switch (category) {
  case 'nutrition':
   return '🥗';
  case 'sommeil':
   return '😴';
  case 'activite':
   return '🏃‍♀️';
  default:
   return '💡';
 }
}

export function getCategoryText(category: 'nutrition' | 'sommeil' | 'activite'): string {
 switch (category) {
  case 'nutrition':
   return 'Nutrition';
  case 'sommeil':
   return 'Sommeil';
  case 'activite':
   return 'Activité Physique';
  default:
   return 'Général';
 }
}

export function calculateAge(birthDate: string): number {
 const today = new Date();
 const birth = new Date(birthDate);
 let age = today.getFullYear() - birth.getFullYear();
 const monthDiff = today.getMonth() - birth.getMonth();

 if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
  age--;
 }

 return age;
}

export function isUpcoming(date: string): boolean {
 const appointmentDate = new Date(date);
 const today = new Date();
 today.setHours(0, 0, 0, 0);
 appointmentDate.setHours(0, 0, 0, 0);

 return appointmentDate >= today;
}
