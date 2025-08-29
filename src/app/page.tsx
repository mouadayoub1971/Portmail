'use client';

import { useEffect, useState } from 'react';
import { Patient, RendezVous, HealthTip } from '@/lib/types';
import {
 getPatientData,
 getRendezVous,
 getRecommendations,
 getLastAppointment,
 getNextAppointment,
 getTodaysHealthTip,
} from '@/lib/data';
import { formatDate } from '@/lib/utils';
import Link from 'next/link';

export default function HomePage() {
 const [patient, setPatient] = useState<Patient | null>(null);
 const [lastAppointment, setLastAppointment] = useState<RendezVous | null>(null);
 const [nextAppointment, setNextAppointment] = useState<RendezVous | null>(null);
 const [healthTip, setHealthTip] = useState<HealthTip | null>(null);
 const [loading, setLoading] = useState(true);

 useEffect(() => {
  const loadData = async () => {
   try {
    const [patientData, appointments, recommendations] = await Promise.all([
     getPatientData(),
     getRendezVous(),
     getRecommendations(),
    ]);

    setPatient(patientData);
    setLastAppointment(getLastAppointment(appointments));
    setNextAppointment(getNextAppointment(appointments));
    setHealthTip(getTodaysHealthTip(recommendations.healthTips));
   } catch (error) {
    console.error('Error loading homepage data:', error);
   } finally {
    setLoading(false);
   }
  };

  loadData();
 }, []);

 if (loading) {
  return (
   <div className="space-y-6">
    <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg shadow-md p-6 text-white">
     <div className="animate-pulse">
      <div className="h-8 bg-blue-400 rounded w-3/4 mb-2"></div>
      <div className="h-4 bg-blue-400 rounded w-1/2"></div>
     </div>
    </div>
    <div className="grid md:grid-cols-2 gap-6">
     <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <div className="animate-pulse">
       <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-1/2 mb-4"></div>
       <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
      </div>
     </div>
     <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <div className="animate-pulse">
       <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-1/2 mb-4"></div>
       <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
      </div>
     </div>
    </div>
   </div>
  );
 }

 return (
  <div className="space-y-6">
   {/* Welcome Section */}
   <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg shadow-md p-6 text-white">
    <h1 className="text-3xl font-bold mb-2">🏠 Bonjour, {patient?.firstName || 'Patient'} !</h1>
    <p className="text-blue-100">
     Bienvenue sur votre portail patient. Consultez vos rendez-vous et suivez vos recommandations santé.
    </p>
   </div>

   {/* Quick Stats */}
   <div className="grid md:grid-cols-2 gap-6">
    {/* Next/Last Appointment */}
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover-lift transition-all duration-300">
     <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
      📅 {nextAppointment ? 'Prochain Rendez-vous' : 'Dernier Rendez-vous'}
     </h2>
     {nextAppointment || lastAppointment ? (
      <div className="space-y-3">
       <div className="flex justify-between items-start">
        <div>
         <p className="font-medium text-gray-900 dark:text-white">{(nextAppointment || lastAppointment)?.doctorName}</p>
         <p className="text-sm text-gray-600 dark:text-gray-400">{(nextAppointment || lastAppointment)?.specialty}</p>
        </div>
        <span
         className={`px-2 py-1 rounded-full text-xs font-medium ${
          nextAppointment
           ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
           : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
         }`}
        >
         {nextAppointment ? 'À venir' : 'Terminé'}
        </span>
       </div>
       <div className="text-sm text-gray-600 dark:text-gray-400">
        <p>📅 {formatDate((nextAppointment || lastAppointment)!.date)}</p>
        <p>🕒 {(nextAppointment || lastAppointment)?.time}</p>
        <p>📍 {(nextAppointment || lastAppointment)?.location}</p>
       </div>
       <Link
        href="/rendez-vous"
        className="inline-flex items-center text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium"
       >
        Voir tous les rendez-vous →
       </Link>
      </div>
     ) : (
      <div className="text-gray-600 dark:text-gray-400">
       <p>Aucun rendez-vous programmé</p>
       <Link
        href="/rendez-vous"
        className="inline-flex items-center text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium mt-2"
       >
        Voir tous les rendez-vous →
       </Link>
      </div>
     )}
    </div>

    {/* Health Tip */}
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover-lift transition-all duration-300">
     <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">💡 Conseil du Jour</h2>
     {healthTip ? (
      <div className="space-y-3">
       <div>
        <h3 className="font-medium text-gray-900 dark:text-white mb-2">{healthTip.title}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{healthTip.content}</p>
       </div>
       <div className="flex items-center justify-between">
        <span
         className={`px-2 py-1 rounded-full text-xs font-medium ${
          {
           nutrition: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
           sommeil: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
           activite: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300',
          }[healthTip.category] || 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
         }`}
        >
         {{
          nutrition: '🥗 Nutrition',
          sommeil: '😴 Sommeil',
          activite: '🏃‍♀️ Activité',
         }[healthTip.category] || 'Général'}
        </span>
        <Link
         href="/recommandations"
         className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium"
        >
         Plus de conseils →
        </Link>
       </div>
      </div>
     ) : (
      <div className="text-gray-600 dark:text-gray-400">
       <p>Aucun conseil disponible aujourd'hui</p>
       <Link
        href="/recommandations"
        className="inline-flex items-center text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium mt-2"
       >
        Voir toutes les recommandations →
       </Link>
      </div>
     )}
    </div>
   </div>

   {/* Quick Actions */}
   <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
    <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">🚀 Actions Rapides</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
     <Link
      href="/rendez-vous"
      className="flex items-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors"
     >
      <span className="text-2xl mr-3">📅</span>
      <div>
       <p className="font-medium text-gray-900 dark:text-white">Mes Rendez-vous</p>
       <p className="text-sm text-gray-600 dark:text-gray-400">Gérer vos consultations</p>
      </div>
     </Link>

     <Link
      href="/dossier"
      className="flex items-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/40 transition-colors"
     >
      <span className="text-2xl mr-3">📋</span>
      <div>
       <p className="font-medium text-gray-900 dark:text-white">Mon Dossier</p>
       <p className="text-sm text-gray-600 dark:text-gray-400">Historique médical</p>
      </div>
     </Link>

     <Link
      href="/recommandations"
      className="flex items-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/40 transition-colors"
     >
      <span className="text-2xl mr-3">💡</span>
      <div>
       <p className="font-medium text-gray-900 dark:text-white">Mes Conseils</p>
       <p className="text-sm text-gray-600 dark:text-gray-400">Recommandations santé</p>
      </div>
     </Link>
    </div>
   </div>
  </div>
 );
}
