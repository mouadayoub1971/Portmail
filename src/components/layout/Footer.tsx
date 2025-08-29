export default function Footer() {
 return (
  <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
   <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
     {/* Logo and description */}
     <div className="flex items-center space-x-2">
      <span className="text-xl">🏥</span>
      <div>
       <p className="text-sm text-gray-600 dark:text-gray-400">Portail Patient - Carnet de Suivi Médical</p>
       <p className="text-xs text-gray-500 dark:text-gray-500">Votre santé, notre priorité</p>
      </div>
     </div>

     {/* Links */}
     <div className="flex space-x-6 text-sm text-gray-600 dark:text-gray-400">
      <button className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Aide</button>
      <button className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Contact</button>
      <button className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Confidentialité</button>
     </div>

     {/* Copyright */}
     <div className="text-xs text-gray-500 dark:text-gray-500">© 2025 Portail Patient. Exercice de formation.</div>
    </div>
   </div>
  </footer>
 );
}
