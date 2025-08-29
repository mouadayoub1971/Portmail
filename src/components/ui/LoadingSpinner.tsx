interface LoadingSpinnerProps {
 size?: 'sm' | 'md' | 'lg';
 text?: string;
}

export default function LoadingSpinner({ size = 'md', text }: LoadingSpinnerProps) {
 const getSizeClasses = () => {
  switch (size) {
   case 'sm':
    return 'w-4 h-4';
   case 'lg':
    return 'w-12 h-12';
   default:
    return 'w-8 h-8';
  }
 };

 return (
  <div className="flex items-center justify-center">
   <div className={`${getSizeClasses()} animate-spin`}>
    <div className="border-2 border-gray-300 border-t-blue-600 rounded-full w-full h-full"></div>
   </div>
   {text && <span className="ml-3 text-gray-600 dark:text-gray-400">{text}</span>}
  </div>
 );
}
