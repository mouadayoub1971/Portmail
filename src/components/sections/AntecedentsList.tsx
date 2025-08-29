import { Antecedent } from '@/lib/types';
import { formatDate } from '@/lib/utils';

interface AntecedentsListProps {
 antecedents: Antecedent[];
}

export default function AntecedentsList({ antecedents }: AntecedentsListProps) {
 const getAntecedentTypeColor = (type: string) => {
  if (type === 'medical') return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
  if (type === 'chirurgical') return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
  return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
 };

 const getAntecedentTypeText = (type: string) => {
  if (type === 'medical') return '🏥 Médical';
  if (type === 'chirurgical') return '⚕️ Chirurgical';
  return '👨‍👩‍👧‍👦 Familial';
 };

 const getStatusColor = (status: string) => {
  if (status === 'actif') return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300';
  if (status === 'resolu') return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
  return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
 };

 const getStatusText = (status: string) => {
  if (status === 'actif') return 'Actif';
  if (status === 'resolu') return 'Résolu';
  return 'Surveillance';
 };

 return (
  <div className="space-y-4">
   {antecedents.map((antecedent, index) => (
    <div
     key={`antecedent-${index}-${antecedent.description.slice(0, 10)}`}
     className="border border-gray-200 dark:border-gray-600 rounded-lg p-4"
    >
     <div className="flex items-start justify-between mb-2">
      <div className="flex items-center">
       <span className={`px-2 py-1 rounded-full text-xs font-medium mr-3 ${getAntecedentTypeColor(antecedent.type)}`}>
        {getAntecedentTypeText(antecedent.type)}
       </span>
       <h3 className="font-medium text-gray-900 dark:text-white">{antecedent.description}</h3>
      </div>
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(antecedent.status)}`}>
       {getStatusText(antecedent.status)}
      </span>
     </div>
     <div className="text-sm text-gray-600 dark:text-gray-400">
      <p>
       <span className="font-medium">Depuis:</span>{' '}
       {antecedent.dateDebut !== 'inconnu' ? formatDate(antecedent.dateDebut) : 'Date inconnue'}
      </p>
      <p>
       <span className="font-medium">Médecin:</span> {antecedent.medecin}
      </p>
     </div>
    </div>
   ))}
  </div>
 );
}
