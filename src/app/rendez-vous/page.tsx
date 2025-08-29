'use client';

import { useEffect, useState } from 'react';
import { RendezVous } from '@/lib/types';
import { getRendezVous } from '@/lib/data';
import { formatDate, getStatusColor, getStatusText, isUpcoming } from '@/lib/utils';
import { useAppStore } from '@/store/useStore';

export default function RendezVousPage() {
 const [appointments, setAppointments] = useState<RendezVous[]>([]);
 const [loading, setLoading] = useState(true);
 const { appointmentFilter, setAppointmentFilter } = useAppStore();

 useEffect(() => {
  const loadAppointments = async () => {
   try {
    const data = await getRendezVous();
    setAppointments(data);
   } catch (error) {
    console.error('Error loading appointments:', error);
   } finally {
    setLoading(false);
   }
  };

  loadAppointments();
 }, []);

 const filteredAppointments = appointments.filter((appointment) => {
  if (appointmentFilter === 'tous') return true;
  if (appointmentFilter === 'upcoming') return appointment.status === 'upcoming' || isUpcoming(appointment.date);
  if (appointmentFilter === 'completed') return appointment.status === 'completed' || !isUpcoming(appointment.date);
  return true;
 });

 const upcomingCount = appointments.filter((apt) => apt.status === 'upcoming' || isUpcoming(apt.date)).length;
 const completedCount = appointments.filter((apt) => apt.status === 'completed' || !isUpcoming(apt.date)).length;

 const getFilterEmptyMessage = (filter: string) => {
  if (filter === 'tous') return "Vous n'avez aucun rendez-vous programmé.";
  if (filter === 'upcoming') return 'Aucun rendez-vous à venir.';
  return 'Aucun rendez-vous passé.';
 };

 if (loading) {
  return (
   <div className="space-y-6 animate-fade-in">
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
     <div className="animate-pulse">
      <div className="h-8 bg-gradient-to-r from-gray-300 via-gray-200 to-gray-300 dark:from-gray-600 dark:via-gray-500 dark:to-gray-600 rounded w-1/3 mb-4"></div>
      <div className="h-4 bg-gradient-to-r from-gray-300 via-gray-200 to-gray-300 dark:from-gray-600 dark:via-gray-500 dark:to-gray-600 rounded w-2/3 mb-6"></div>
      <div className="space-y-4">
       {[1, 2, 3].map((i) => (
        <div key={i} className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 animate-pulse">
         <div className="h-4 bg-gradient-to-r from-gray-300 via-gray-200 to-gray-300 dark:from-gray-600 dark:via-gray-500 dark:to-gray-600 rounded w-1/2 mb-2"></div>
         <div className="h-3 bg-gradient-to-r from-gray-300 via-gray-200 to-gray-300 dark:from-gray-600 dark:via-gray-500 dark:to-gray-600 rounded w-1/3"></div>
        </div>
       ))}
      </div>
     </div>
    </div>
   </div>
  );
 }

 return (
  <div className="space-y-6">
   {/* Header */}
   <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
    <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">📅 Mes Rendez-vous</h1>
    <p className="text-gray-600 dark:text-gray-400 mb-6">
     Consultez et gérez vos rendez-vous médicaux passés et à venir.
    </p>

    {/* Filter Tabs */}
    <div className="flex flex-wrap gap-2">
     <button
      onClick={() => setAppointmentFilter('tous')}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
       appointmentFilter === 'tous'
        ? 'bg-blue-600 text-white'
        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
      }`}
     >
      Tous ({appointments.length})
     </button>
     <button
      onClick={() => setAppointmentFilter('upcoming')}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
       appointmentFilter === 'upcoming'
        ? 'bg-blue-600 text-white'
        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
      }`}
     >
      À venir ({upcomingCount})
     </button>
     <button
      onClick={() => setAppointmentFilter('completed')}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
       appointmentFilter === 'completed'
        ? 'bg-blue-600 text-white'
        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
      }`}
     >
      Passés ({completedCount})
     </button>
    </div>
   </div>

   {/* Appointments List */}
   <div className="space-y-4">
    {filteredAppointments.length > 0 ? (
     filteredAppointments
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .map((appointment) => (
       <div
        key={appointment.id}
        className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
       >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
         <div className="flex-1">
          <div className="flex items-start justify-between mb-3">
           <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{appointment.doctorName}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">{appointment.specialty}</p>
           </div>
           <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
            {getStatusText(appointment.status)}
           </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-400">
           <div className="space-y-2">
            <div className="flex items-center">
             <span className="w-4 h-4 mr-2">📅</span>
             <span>{formatDate(appointment.date)}</span>
            </div>
            <div className="flex items-center">
             <span className="w-4 h-4 mr-2">🕒</span>
             <span>
              {appointment.time} {appointment.duration && `(${appointment.duration})`}
             </span>
            </div>
           </div>
           <div className="space-y-2">
            <div className="flex items-start">
             <span className="w-4 h-4 mr-2 mt-0.5">📍</span>
             <span className="flex-1">{appointment.location}</span>
            </div>
            <div className="flex items-center">
             <span className="w-4 h-4 mr-2">🔖</span>
             <span className="capitalize">{appointment.type || 'Consultation'}</span>
            </div>
           </div>
          </div>

          {appointment.notes && (
           <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <p className="text-sm text-gray-700 dark:text-gray-300">
             <span className="font-medium">Notes:</span> {appointment.notes}
            </p>
           </div>
          )}
         </div>
        </div>
       </div>
      ))
    ) : (
     <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-12 text-center">
      <div className="text-6xl mb-4">📅</div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Aucun rendez-vous trouvé</h3>
      <p className="text-gray-600 dark:text-gray-400">{getFilterEmptyMessage(appointmentFilter)}</p>
     </div>
    )}
   </div>

   {/* Statistics */}
   {appointments.length > 0 && (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
     <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">📊 Statistiques</h2>
     <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div className="text-center">
       <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{appointments.length}</div>
       <div className="text-sm text-gray-600 dark:text-gray-400">Total rendez-vous</div>
      </div>
      <div className="text-center">
       <div className="text-2xl font-bold text-green-600 dark:text-green-400">{upcomingCount}</div>
       <div className="text-sm text-gray-600 dark:text-gray-400">À venir</div>
      </div>
      <div className="text-center">
       <div className="text-2xl font-bold text-gray-600 dark:text-gray-400">{completedCount}</div>
       <div className="text-sm text-gray-600 dark:text-gray-400">Terminés</div>
      </div>
      <div className="text-center">
       <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
        {new Set(appointments.map((apt) => apt.specialty)).size}
       </div>
       <div className="text-sm text-gray-600 dark:text-gray-400">Spécialités</div>
      </div>
     </div>
    </div>
   )}
  </div>
 );
}
