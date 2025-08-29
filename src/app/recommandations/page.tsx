'use client';

import { useEffect, useState } from 'react';
import { Recommendation } from '@/lib/types';
import { getRecommendations, filterRecommendationsByCategory } from '@/lib/data';
import { getCategoryIcon, getCategoryText, getPriorityColor } from '@/lib/utils';
import { useAppStore } from '@/store/useStore';

export default function RecommandationsPage() {
 const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
 const [loading, setLoading] = useState(true);
 const { recommendationFilter, setRecommendationFilter } = useAppStore();

 useEffect(() => {
  const loadRecommendations = async () => {
   try {
    const data = await getRecommendations();
    setRecommendations(data.recommendations);
   } catch (error) {
    console.error('Error loading recommendations:', error);
   } finally {
    setLoading(false);
   }
  };

  loadRecommendations();
 }, []);

 const filteredRecommendations = filterRecommendationsByCategory(recommendations, recommendationFilter);

 const getPriorityText = (priority: string) => {
  if (priority === 'high') return 'Priorité élevée';
  if (priority === 'medium') return 'Priorité moyenne';
  return 'Priorité faible';
 };

 const nutritionCount = recommendations.filter((rec) => rec.category === 'nutrition').length;
 const sommeilCount = recommendations.filter((rec) => rec.category === 'sommeil').length;
 const activiteCount = recommendations.filter((rec) => rec.category === 'activite').length;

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
         <div className="h-3 bg-gradient-to-r from-gray-300 via-gray-200 to-gray-300 dark:from-gray-600 dark:via-gray-500 dark:to-gray-600 rounded w-3/4"></div>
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
    <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">💡 Mes Recommandations Santé</h1>
    <p className="text-gray-600 dark:text-gray-400 mb-6">
     Conseils personnalisés pour votre bien-être : nutrition, sommeil et activité physique.
    </p>

    {/* Filter Tabs */}
    <div className="flex flex-wrap gap-2">
     <button
      onClick={() => setRecommendationFilter('tous')}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
       recommendationFilter === 'tous'
        ? 'bg-purple-600 text-white'
        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
      }`}
     >
      Tous ({recommendations.length})
     </button>
     <button
      onClick={() => setRecommendationFilter('nutrition')}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center ${
       recommendationFilter === 'nutrition'
        ? 'bg-green-600 text-white'
        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
      }`}
     >
      🥗 Nutrition ({nutritionCount})
     </button>
     <button
      onClick={() => setRecommendationFilter('sommeil')}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center ${
       recommendationFilter === 'sommeil'
        ? 'bg-purple-600 text-white'
        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
      }`}
     >
      😴 Sommeil ({sommeilCount})
     </button>
     <button
      onClick={() => setRecommendationFilter('activite')}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center ${
       recommendationFilter === 'activite'
        ? 'bg-orange-600 text-white'
        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
      }`}
     >
      🏃‍♀️ Activité ({activiteCount})
     </button>
    </div>
   </div>

   {/* Recommendations List */}
   <div className="space-y-6">
    {filteredRecommendations.length > 0 ? (
     filteredRecommendations
      .sort((a, b) => {
       const priorityOrder = { high: 3, medium: 2, low: 1 };
       return priorityOrder[b.priority] - priorityOrder[a.priority];
      })
      .map((recommendation) => (
       <div
        key={recommendation.id}
        className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg hover-lift transition-all duration-300"
       >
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
      ))
    ) : (
     <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-12 text-center">
      <div className="text-6xl mb-4">💡</div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Aucune recommandation trouvée</h3>
      <p className="text-gray-600 dark:text-gray-400">
       {recommendationFilter === 'tous'
        ? 'Aucune recommandation disponible pour le moment.'
        : `Aucune recommandation ${getCategoryText(recommendationFilter).toLowerCase()}.`}
      </p>
     </div>
    )}
   </div>

   {/* Quick Stats */}
   {recommendations.length > 0 && (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
     <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">📊 Résumé de vos recommandations</h2>
     <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div className="text-center">
       <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{recommendations.length}</div>
       <div className="text-sm text-gray-600 dark:text-gray-400">Total conseils</div>
      </div>
      <div className="text-center">
       <div className="text-2xl font-bold text-red-600 dark:text-red-400">
        {recommendations.filter((r) => r.priority === 'high').length}
       </div>
       <div className="text-sm text-gray-600 dark:text-gray-400">Priorité élevée</div>
      </div>
      <div className="text-center">
       <div className="text-2xl font-bold text-green-600 dark:text-green-400">{nutritionCount}</div>
       <div className="text-sm text-gray-600 dark:text-gray-400">Nutrition</div>
      </div>
      <div className="text-center">
       <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">{activiteCount}</div>
       <div className="text-sm text-gray-600 dark:text-gray-400">Activité</div>
      </div>
     </div>
    </div>
   )}
  </div>
 );
}
