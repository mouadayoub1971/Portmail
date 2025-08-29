import { ReactNode } from 'react';

interface MedicalSectionProps {
 title: string;
 icon?: string;
 children: ReactNode;
 variant?: 'default' | 'compact' | 'highlighted';
}

export default function MedicalSection({ title, icon, children, variant = 'default' }: MedicalSectionProps) {
 const getContainerStyles = () => {
  const baseStyles = 'rounded-lg shadow-md p-6';

  if (variant === 'compact') {
   return `${baseStyles} bg-white dark:bg-gray-800 p-4`;
  }

  if (variant === 'highlighted') {
   return `${baseStyles} bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200 dark:border-blue-800`;
  }

  return `${baseStyles} bg-white dark:bg-gray-800`;
 };

 return (
  <div className={getContainerStyles()}>
   <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
    {icon && <span className="mr-2">{icon}</span>}
    {title}
   </h2>
   {children}
  </div>
 );
}
