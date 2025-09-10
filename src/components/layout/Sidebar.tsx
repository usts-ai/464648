import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Sidebar: React.FC = () => {
  const [activeItem, setActiveItem] = useState('dashboard');

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { id: 'extraction', label: 'Extraction', icon: 'M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
    { id: 'validation', label: 'Validation', icon: 'M5 13l4 4L19 7' },
    { id: 'historique', label: 'Historique', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
    { id: 'statistiques', label: 'Statistiques', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
    { id: 'parametres', label: 'Paramètres', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z' },
  ];

  return (
    <motion.aside
      className="w-64 bg-gradient-to-b from-[#007BFF] to-[#40E0D0] h-screen fixed left-0 top-0 pt-20 text-white hidden md:block"
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className="p-4">
        <div className="mb-8">
          <h3 className="text-xs uppercase font-semibold text-blue-100 tracking-wider mb-4">
            Module d'automatisation
          </h3>
          <div className="space-y-1">
            {menuItems.slice(0, 4).map((item) => (
              <MenuItem
                key={item.id}
                item={item}
                isActive={activeItem === item.id}
                onClick={() => setActiveItem(item.id)}
              />
            ))}
          </div>
        </div>
        
        <div className="mb-8">
          <h3 className="text-xs uppercase font-semibold text-blue-100 tracking-wider mb-4">
            Administration
          </h3>
          <div className="space-y-1">
            {menuItems.slice(4).map((item) => (
              <MenuItem
                key={item.id}
                item={item}
                isActive={activeItem === item.id}
                onClick={() => setActiveItem(item.id)}
              />
            ))}
          </div>
        </div>
        
        <div className="mt-auto pt-8">
          <motion.div 
            className="bg-white/10 rounded-lg p-4"
            whileHover={{ scale: 1.02 }}
          >
            <h4 className="font-medium text-sm">Aide et support</h4>
            <p className="text-xs text-blue-100 mt-1">
              Besoin d'aide avec l'extraction automatique ?
            </p>
            <motion.button 
              className="mt-3 w-full bg-white/20 hover:bg-white/30 text-sm py-2 px-3 rounded-md font-medium transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Voir le guide
            </motion.button>
          </motion.div>
        </div>
      </div>
    </motion.aside>
  );
};

interface MenuItemProps {
  item: { id: string; label: string; icon: string };
  isActive: boolean;
  onClick: () => void;
}

const MenuItem: React.FC<MenuItemProps> = ({ item, isActive, onClick }) => {
  return (
    <motion.button
      className={`flex items-center px-3 py-2 w-full rounded-md text-sm font-medium transition-colors ${
        isActive 
          ? 'bg-white/20 text-white' 
          : 'text-blue-100 hover:text-white hover:bg-white/10'
      }`}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5 mr-2"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
      </svg>
      {item.label}
    </motion.button>
  );
};

export default Sidebar;
