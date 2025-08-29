import { RendezVous } from '@/lib/types';
import { formatDate, getStatusColor, getStatusText } from '@/lib/utils';

interface AppointmentCardProps {
 readonly appointment: RendezVous;
 readonly variant?: 'default' | 'compact';
}

export default function AppointmentCard({ appointment, variant = 'default' }: AppointmentCardProps) {
 if (variant === 'compact') {
  return (
   <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow">
    <div className="flex items-center justify-between mb-2">
     <div>
      <h3 className="font-medium text-gray-900 dark:text-white">{appointment.doctorName}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">{appointment.specialty}</p>
     </div>
     <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
      {getStatusText(appointment.status)}
     </span>
    </div>
    <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
     <span className="mr-4">📅 {formatDate(appointment.date)}</span>
     <span>🕒 {appointment.time}</span>
    </div>
   </div>
  );
 }

 return (
  <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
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
 );
}
