import { Recommendation, HealthTip } from '@/lib/types';
import { getCategoryIcon, getCategoryText, getPriorityColor } from '@/lib/utils';

interface HealthTipCardProps {
 recommendation?: Recommendation;
 healthTip?: HealthTip;
 variant?: 'recommendation' | 'tip';
}

export default function HealthTipCard({ recommendation, healthTip, variant = 'recommendation' }: HealthTipCardProps) {
 const getPriorityText = (priority: string) => {
  if (priority === 'high') return 'Priorité élevée';
  if (priority === 'medium') return 'Priorité moyenne';
  return 'Priorité faible';
 };

 if (variant === 'tip' && healthTip) {
  return (
   <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
    <div className="flex items-start justify-between mb-4">
     <div className="flex items-center">
      <span className="text-2xl mr-3">{getCategoryIcon(healthTip.category as any)}</span>
      <div>
       <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{healthTip.title}</h3>
       <p className="text-sm text-gray-600 dark:text-gray-400">{getCategoryText(healthTip.category as any)}</p>
      </div>
     </div>
    </div>
    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{healthTip.content}</p>
    <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
     <span className="text-xs text-gray-500 dark:text-gray-400">
      📅 {new Date(healthTip.date).toLocaleDateString('fr-FR')}
     </span>
    </div>
   </div>
  );
 }

 if (recommendation) {
  return (
   <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
    <div className="flex items-start justify-between mb-4">
     <div className="flex items-center">
      <span className="text-2xl mr-3">{getCategoryIcon(recommendation.category)}</span>
      <div>
       <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{recommendation.title}</h3>
       <p className="text-sm text-gray-600 dark:text-gray-400">{getCategoryText(recommendation.category)}</p>
      </div>
     </div>
     <div className="flex items-center space-x-2">
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(recommendation.priority)}`}>
       {getPriorityText(recommendation.priority)}
      </span>
     </div>
    </div>

    <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">{recommendation.description}</p>

    {recommendation.personalizedFor && (
     <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
      <p className="text-sm text-blue-800 dark:text-blue-300">
       <span className="font-medium">🎯 Personnalisé pour:</span> {recommendation.personalizedFor}
      </p>
     </div>
    )}

    <div className="space-y-3">
     <h4 className="font-medium text-gray-900 dark:text-white flex items-center">📋 Conseils pratiques :</h4>
     <ul className="space-y-2">
      {recommendation.tips.map((tip, tipIndex) => (
       <li key={`${recommendation.id}-tip-${tipIndex}`} className="flex items-start">
        <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
        <span className="text-sm text-gray-700 dark:text-gray-300">{tip}</span>
       </li>
      ))}
     </ul>
    </div>

    <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600 flex items-center justify-between">
     <span
      className={`px-2 py-1 rounded-full text-xs font-medium ${
       {
        nutrition: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
        sommeil: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
        activite: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300',
       }[recommendation.category]
      }`}
     >
      {getCategoryText(recommendation.category)}
     </span>

    </div>
   </div>
  );
 }

 return null;
}
