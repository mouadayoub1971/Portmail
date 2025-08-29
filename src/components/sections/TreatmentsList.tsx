import { Treatment } from '@/lib/types';
import { formatDate } from '@/lib/utils';

interface TreatmentsListProps {
 treatments: Treatment[];
}

export default function TreatmentsList({ treatments }: TreatmentsListProps) {
 return (
  <div className="space-y-4">
   {treatments.map((treatment) => (
    <div
     key={treatment.id}
     className="border border-green-200 dark:border-green-800 rounded-lg p-4 bg-green-50 dark:bg-green-900/20"
    >
     <div className="flex items-start justify-between mb-3">
      <div>
       <h3 className="font-semibold text-gray-900 dark:text-white text-lg">{treatment.name}</h3>
       {treatment.indication && <p className="text-sm text-gray-600 dark:text-gray-400">{treatment.indication}</p>}
      </div>
      <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-600 text-white">Actif</span>
     </div>

     <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
      <div className="space-y-2">
       <div className="flex items-center">
        <span className="w-4 h-4 mr-2">💊</span>
        <span>
         <span className="font-medium">Dosage:</span> {treatment.dosage}
        </span>
       </div>
       <div className="flex items-center">
        <span className="w-4 h-4 mr-2">🕒</span>
        <span>
         <span className="font-medium">Fréquence:</span> {treatment.frequency}
        </span>
       </div>
      </div>
      <div className="space-y-2">
       <div className="flex items-center">
        <span className="w-4 h-4 mr-2">📅</span>
        <span>
         <span className="font-medium">Début:</span> {formatDate(treatment.startDate)}
        </span>
       </div>
       <div className="flex items-center">
        <span className="w-4 h-4 mr-2">👨‍⚕️</span>
        <span>
         <span className="font-medium">Prescrit par:</span> {treatment.prescribedBy}
        </span>
       </div>
      </div>
     </div>

     {treatment.notes && (
      <div className="mt-3 p-3 bg-green-100 dark:bg-green-800/30 rounded-lg">
       <p className="text-sm text-gray-700 dark:text-gray-300">
        <span className="font-medium">Notes:</span> {treatment.notes}
       </p>
      </div>
     )}
    </div>
   ))}
  </div>
 );
}
