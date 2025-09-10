import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  return (
    <motion.header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md py-2' : 'bg-gradient-to-r from-[#007BFF] to-[#40E0D0] py-4'
      }`}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <motion.div 
          className="flex items-center" 
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          <motion.svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className={`w-8 h-8 ${scrolled ? 'text-[#007BFF]' : 'text-white'} mr-2`}
            whileHover={{ rotate: 10 }}
          >
            <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
          </motion.svg>
          <h1 className={`font-bold text-xl ${scrolled ? 'text-gray-800' : 'text-white'}`}>
            Hercule <span className="text-[#40E0D0]">Pro</span>
          </h1>
        </motion.div>
        
        <nav>
          <motion.ul className="hidden md:flex space-x-8">
            {['Dashboard', 'Extraction', 'Historique', 'Paramètres'].map((item, index) => (
              <motion.li 
                key={index}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <a 
                  href="#" 
                  className={`font-medium text-sm ${
                    scrolled ? 'text-gray-700 hover:text-[#007BFF]' : 'text-white hover:text-[#D1F8FF]'
                  }`}
                >
                  {item}
                </a>
              </motion.li>
            ))}
          </motion.ul>
        </nav>
        
        <div className="flex items-center">
          <motion.div 
            className="relative"
            whileHover={{ scale: 1.05 }}
          >
            <button 
              className={`p-2 rounded-full ${
                scrolled ? 'bg-gray-100 text-gray-700' : 'bg-white/20 text-white'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
              </svg>
            </button>
            <span className="absolute -top-1 -right-1 bg-red-500 rounded-full w-4 h-4 text-white text-xs flex items-center justify-center">
              3
            </span>
          </motion.div>
          
          <motion.div 
            className="ml-4 flex items-center"
            whileHover={{ scale: 1.05 }}
          >
            <div className={`w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center ${
              scrolled ? '' : 'border-2 border-white'
            }`}>
              <span className={`font-medium text-sm ${scrolled ? 'text-gray-700' : 'text-gray-700'}`}>
                JD
              </span>
            </div>
            <span className={`ml-2 font-medium text-sm hidden sm:inline ${
              scrolled ? 'text-gray-700' : 'text-white'
            }`}>
              John Doe
            </span>
          </motion.div>
          
          <motion.button 
            className="ml-4 md:hidden"
            whileTap={{ scale: 0.95 }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${
              scrolled ? 'text-gray-700' : 'text-white'
            }`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
