interface FilterTab {
 id: string;
 label: string;
 count?: number;
 icon?: string;
}

interface FilterTabsProps {
 tabs: FilterTab[];
 activeFilter: string;
 onFilterChange: (filterId: string) => void;
 variant?: 'default' | 'pills' | 'underline';
}

export default function FilterTabs({ tabs, activeFilter, onFilterChange, variant = 'default' }: FilterTabsProps) {
 const getTabStyles = (tabId: string, isActive: boolean) => {
  const baseStyles = 'text-sm font-medium transition-colors';

  if (variant === 'pills') {
   return `${baseStyles} px-4 py-2 rounded-lg ${
    isActive
     ? 'bg-blue-600 text-white'
     : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
   }`;
  }

  if (variant === 'underline') {
   return `${baseStyles} px-4 py-2 border-b-2 ${
    isActive
     ? 'border-blue-600 text-blue-600 dark:text-blue-400'
     : 'border-transparent text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
   }`;
  }

  // Default variant
  return `${baseStyles} px-4 py-2 rounded-lg ${
   isActive
    ? 'bg-blue-600 text-white'
    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
  }`;
 };

 const containerStyles =
  variant === 'underline' ? 'flex flex-wrap border-b border-gray-200 dark:border-gray-600' : 'flex flex-wrap gap-2';

 return (
  <div className={containerStyles}>
   {tabs.map((tab) => (
    <button
     key={tab.id}
     onClick={() => onFilterChange(tab.id)}
     className={`${getTabStyles(tab.id, activeFilter === tab.id)} flex items-center`}
    >
     {tab.icon && <span className="mr-2">{tab.icon}</span>}
     {tab.label}
     {tab.count !== undefined && <span className="ml-1">({tab.count})</span>}
    </button>
   ))}
  </div>
 );
}
