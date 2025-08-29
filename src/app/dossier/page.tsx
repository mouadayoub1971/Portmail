'use client';

import { useEffect, useState } from 'react';
import { MedicalHistory } from '@/lib/types';
import { getMedicalHistory } from '@/lib/data';
import { formatDate } from '@/lib/utils';

export default function DossierPage() {
 const [medicalHistory, setMedicalHistory] = useState<MedicalHistory | null>(null);
 const [loading, setLoading] = useState(true);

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

 const getAllergySeverityColor = (severity: string) => {
  if (severity === 'sévère') return 'bg-red-600 text-white';
  if (severity === 'modérée') return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300';
  return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
 };

 useEffect(() => {
  const loadMedicalHistory = async () => {
   try {
    const data = await getMedicalHistory();
    setMedicalHistory(data);
   } catch (error) {
    console.error('Error loading medical history:', error);
   } finally {
    setLoading(false);
   }
  };

  loadMedicalHistory();
 }, []);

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

 if (!medicalHistory) {
  return (
   <div className="space-y-6">
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 text-center">
     <div className="text-6xl mb-4">📋</div>
     <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Dossier médical indisponible</h3>
     <p className="text-gray-600 dark:text-gray-400">Impossible de charger votre dossier médical pour le moment.</p>
    </div>
   </div>
  );
 }

 return (
  <div className="space-y-6">
   {/* Header */}
   <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
    <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">📋 Mon Dossier Médical</h1>
    <p className="text-gray-600 dark:text-gray-400">
     Votre dossier médical complet : antécédents, allergies et traitements en cours.
    </p>
   </div>

   {/* Personal Info */}
   <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
    <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
     👤 Informations Personnelles
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
     <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
      <h3 className="font-medium text-gray-900 dark:text-white mb-2">Groupe Sanguin</h3>
      <p className="text-2xl font-bold text-red-600 dark:text-red-400">{medicalHistory.groupeSanguin}</p>
     </div>
     <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
      <h3 className="font-medium text-gray-900 dark:text-white mb-2">Poids</h3>
      <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{medicalHistory.poidsActuel}</p>
     </div>
     <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
      <h3 className="font-medium text-gray-900 dark:text-white mb-2">IMC</h3>
      <p className="text-2xl font-bold text-green-600 dark:text-green-400">{medicalHistory.imc}</p>
      <p className="text-xs text-gray-600 dark:text-gray-400">Normal (18.5-24.9)</p>
     </div>
    </div>
   </div>

   {/* Antécédents */}
   <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
    <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
     📖 Antécédents Médicaux
    </h2>
    <div className="space-y-4">
     {medicalHistory.antecedents.map((antecedent, index) => (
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
   </div>

   {/* Allergies */}
   <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
    <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">⚠️ Allergies</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
     {medicalHistory.allergies.map((allergy, index) => (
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
   </div>

   {/* Current Treatments */}
   <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
    <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
     💊 Traitements en Cours
    </h2>
    <div className="space-y-4">
     {medicalHistory.currentTreatments.map((treatment) => (
      <div
       key={treatment.id}
       className="border border-green-200 dark:border-green-800 rounded-lg p-4 bg-green-50 dark:bg-green-900/20"
      >
       <div className="flex items-start justify-between mb-3">
        <div>
         <h3 className="font-semibold text-gray-900 dark:text-white text-lg">{treatment.name}</h3>
         <p className="text-sm text-gray-600 dark:text-gray-400">{treatment.indication}</p>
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
   </div>

   {/* Vaccinations */}
   <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
    <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">💉 Vaccinations</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
     {medicalHistory.vaccinations.map((vaccination, index) => (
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
   </div>
  </div>
 );
}
