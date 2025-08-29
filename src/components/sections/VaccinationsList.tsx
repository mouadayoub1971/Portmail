import { Vaccination } from '@/lib/types';
import { formatDate } from '@/lib/utils';

interface VaccinationsListProps {
 vaccinations: Vaccination[];
}

export default function VaccinationsList({ vaccinations }: VaccinationsListProps) {
 return (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
   {vaccinations.map((vaccination, index) => (
    <div
     key={`vaccination-${index}-${vaccination.nom.slice(0, 10)}`}
     className="border border-blue-200 dark:border-blue-800 rounded-lg p-4 bg-blue-50 dark:bg-blue-900/20"
    >
     <h3 className="font-medium text-gray-900 dark:text-white mb-2">💉 {vaccination.nom}</h3>
     <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
      <p>
       <span className="font-medium">Dernière dose:</span> {formatDate(vaccination.date)}
      </p>
      <p>
       <span className="font-medium">Prochain rappel:</span> {formatDate(vaccination.rappel)}
      </p>
      <p>
       <span className="font-medium">Lieu:</span> {vaccination.lieu}
      </p>
     </div>
     <div className="mt-2">
      {new Date(vaccination.rappel) > new Date() ? (
       <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
        À jour
       </span>
      ) : (
       <span className="px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300">
        Rappel nécessaire
       </span>
      )}
     </div>
    </div>
   ))}
  </div>
 );
}
