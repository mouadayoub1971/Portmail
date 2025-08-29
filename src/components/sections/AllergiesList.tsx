import { Allergy } from '@/lib/types';
import { formatDate } from '@/lib/utils';

interface AllergiesListProps {
 allergies: Allergy[];
}

export default function AllergiesList({ allergies }: AllergiesListProps) {
 const getAllergySeverityColor = (severity: string) => {
  if (severity === 'sévère') return 'bg-red-600 text-white';
  if (severity === 'modérée') return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300';
  return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
 };

 return (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
   {allergies.map((allergy, index) => (
    <div
     key={`allergy-${index}-${allergy.substance.slice(0, 10)}`}
     className="border border-red-200 dark:border-red-800 rounded-lg p-4 bg-red-50 dark:bg-red-900/20"
    >
     <div className="flex items-start justify-between mb-2">
      <div>
       <h3 className="font-medium text-gray-900 dark:text-white flex items-center">
        <span className="mr-2">{allergy.type === 'médicament' ? '💊' : '🍽️'}</span>
        {allergy.substance}
       </h3>
       <p className="text-sm text-gray-600 dark:text-gray-400">
        {allergy.type === 'médicament' ? 'Médicament' : 'Alimentaire'}
       </p>
      </div>
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getAllergySeverityColor(allergy.severite)}`}>
       {allergy.severite}
      </span>
     </div>
     <div className="text-sm text-gray-700 dark:text-gray-300">
      <p>
       <span className="font-medium">Réaction:</span> {allergy.reaction}
      </p>
      <p>
       <span className="font-medium">Découverte:</span> {formatDate(allergy.dateDecouverte)}
      </p>
     </div>
    </div>
   ))}
  </div>
 );
}
