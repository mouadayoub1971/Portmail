// TypeScript interfaces for data models

export interface Patient {
 id: string;
 firstName: string;
 lastName: string;
 dateOfBirth: string;
 email: string;
 phone: string;
 address: string;
}

export interface RendezVous {
 id: string;
 doctorName: string;
 specialty: string;
 date: string;
 time: string;
 location: string;
 status: 'upcoming' | 'completed' | 'cancelled';
 notes?: string;
 duration?: string;
 type?: string;
}

export interface Antecedent {
 type: 'medical' | 'chirurgical' | 'familial';
 description: string;
 dateDebut: string;
 status: 'actif' | 'resolu' | 'surveillance';
 medecin: string;
}

export interface Allergy {
 substance: string;
 type: 'médicament' | 'alimentaire';
 reaction: string;
 severite: 'légère' | 'modérée' | 'sévère';
 dateDecouverte: string;
}

export interface Vaccination {
 nom: string;
 date: string;
 rappel: string;
 lieu: string;
}

export interface MedicalHistory {
 patientId: string;
 antecedents: Antecedent[];
 allergies: Allergy[];
 currentTreatments: Treatment[];
 vaccinations: Vaccination[];
 groupeSanguin: string;
 poidsActuel: string;
 tailleActuelle: string;
 imc: string;
}

export interface Treatment {
 id: string;
 name: string;
 dosage: string;
 frequency: string;
 startDate: string;
 endDate?: string;
 prescribedBy: string;
 indication?: string;
 notes?: string;
}

export interface Recommendation {
 id: string;
 title: string;
 description: string;
 category: 'nutrition' | 'sommeil' | 'activite';
 priority: 'low' | 'medium' | 'high';
 tips: string[];
 personalizedFor?: string;
}

export interface HealthTip {
 id: string;
 title: string;
 content: string;
 category: string;
 date: string;
}

// UI State interfaces
export interface AppState {
 isDarkMode: boolean;
 currentFilter: string;
 toggleDarkMode: () => void;
 setCurrentFilter: (filter: string) => void;
}
