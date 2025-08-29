import { Patient, RendezVous, MedicalHistory, Recommendation, HealthTip } from './types';

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Data fetching functions that simulate API calls

export async function getPatientData(): Promise<Patient> {
 await delay(300); // Simulate network delay
 try {
  const response = await fetch('/data/patient.json');
  if (!response.ok) {
   throw new Error('Failed to fetch patient data');
  }
  return await response.json();
 } catch (error) {
  console.error('Error fetching patient data:', error);
  throw error;
 }
}

export async function getRendezVous(): Promise<RendezVous[]> {
 await delay(400);
 try {
  const response = await fetch('/data/rendezvous.json');
  if (!response.ok) {
   throw new Error('Failed to fetch appointments');
  }
  return await response.json();
 } catch (error) {
  console.error('Error fetching appointments:', error);
  throw error;
 }
}

export async function getMedicalHistory(): Promise<MedicalHistory> {
 await delay(350);
 try {
  const response = await fetch('/data/dossier.json');
  if (!response.ok) {
   throw new Error('Failed to fetch medical history');
  }
  return await response.json();
 } catch (error) {
  console.error('Error fetching medical history:', error);
  throw error;
 }
}

export async function getRecommendations(): Promise<{ healthTips: HealthTip[]; recommendations: Recommendation[] }> {
 await delay(300);
 try {
  const response = await fetch('/data/recommandations.json');
  if (!response.ok) {
   throw new Error('Failed to fetch recommendations');
  }
  return await response.json();
 } catch (error) {
  console.error('Error fetching recommendations:', error);
  throw error;
 }
}

// Utility functions for data processing

export function getUpcomingAppointments(appointments: RendezVous[]): RendezVous[] {
 const today = new Date();
 return appointments
  .filter((apt) => apt.status === 'upcoming' && new Date(apt.date) >= today)
  .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

export function getPastAppointments(appointments: RendezVous[]): RendezVous[] {
 const today = new Date();
 return appointments
  .filter((apt) => apt.status === 'completed' || new Date(apt.date) < today)
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getLastAppointment(appointments: RendezVous[]): RendezVous | null {
 const pastAppointments = getPastAppointments(appointments);
 return pastAppointments.length > 0 ? pastAppointments[0] : null;
}

export function getNextAppointment(appointments: RendezVous[]): RendezVous | null {
 const upcomingAppointments = getUpcomingAppointments(appointments);
 return upcomingAppointments.length > 0 ? upcomingAppointments[0] : null;
}

export function getTodaysHealthTip(healthTips: HealthTip[]): HealthTip | null {
 const today = new Date().toISOString().split('T')[0];
 const todaysTip = healthTips.find((tip) => tip.date === today);
 return todaysTip || (healthTips.length > 0 ? healthTips[0] : null);
}

export function filterRecommendationsByCategory(
 recommendations: Recommendation[],
 category: 'tous' | 'nutrition' | 'sommeil' | 'activite'
): Recommendation[] {
 if (category === 'tous') {
  return recommendations;
 }
 return recommendations.filter((rec) => rec.category === category);
}

export function formatDate(dateString: string): string {
 const date = new Date(dateString);
 return date.toLocaleDateString('fr-FR', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
 });
}

export function formatTime(timeString: string): string {
 return timeString;
}

export function formatDateTime(dateString: string, timeString: string): string {
 const date = formatDate(dateString);
 const time = formatTime(timeString);
 return `${date} à ${time}`;
}
