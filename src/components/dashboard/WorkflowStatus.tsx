import React from 'react';
import { motion } from 'framer-motion';

const WorkflowStatus: React.FC = () => {
  const steps = [
    { id: 1, name: 'Réception', status: 'completed', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
    { id: 2, name: 'Extraction', status: 'completed', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
    { id: 3, name: 'Validation', status: 'in-progress', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
    { id: 4, name: 'Intégration', status: 'waiting', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' }
  ];

  return (
    <motion.div
      className="bg-white rounded-xl shadow-md p-5 border border-gray-50"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-800">Statut du workflow</h3>
        <div className="flex items-center">
          <motion.div 
            className="w-2 h-2 rounded-full bg-green-500 mr-2"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          ></motion.div>
          <span className="text-sm font-medium text-green-600">En cours</span>
        </div>
      </div>
      
      <div className="relative">
        {/* Line connector */}
        <div className="absolute top-5 left-5 h-full w-0.5 bg-gray-200 -ml-[1px]"></div>
        
        {/* Steps */}
        <div className="space-y-8 relative">
          {steps.map((step, index) => (
            <motion.div 
              key={step.id}
              className="flex items-start"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
            >
              <motion.div 
                className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                  step.status === 'completed' 
                    ? 'bg-green-100 text-green-600' 
                    : step.status === 'in-progress'
                    ? 'bg-blue-100 text-blue-600' 
                    : 'bg-gray-100 text-gray-500'
                }`}
                whileHover={{ scale: 1.1 }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ 
                  type: 'spring', 
                  stiffness: 260, 
                  damping: 20,
                  delay: 0.7 + index * 0.15
                }}
              >
                {step.status === 'completed' ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={step.icon} />
                  </svg>
                )}
              </motion.div>
              
              <div className="ml-4">
                <h4 className="text-base font-medium text-gray-900">{step.name}</h4>
                <div className="mt-1 flex items-center">
                  {step.status === 'completed' && (
                    <span className="text-sm text-green-600">Terminé</span>
                  )}
                  
                  {step.status === 'in-progress' && (
                    <div className="flex items-center">
                      <motion.div 
                        className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      ></motion.div>
                      <span className="text-sm text-blue-600">En cours</span>
                    </div>
                  )}
                  
                  {step.status === 'waiting' && (
                    <span className="text-sm text-gray-500">En attente</span>
                  )}
                  
                  {step.status === 'in-progress' && (
                    <div className="ml-3 w-24 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-blue-500"
                        initial={{ width: 0 }}
                        animate={{ width: '60%' }}
                        transition={{ duration: 1 }}
                      ></motion.div>
                    </div>
                  )}
                </div>
                
                {step.status === 'in-progress' && (
                  <motion.p 
                    className="mt-1 text-xs text-gray-500"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                  >
                    Validation des données extraites - 60% complété
                  </motion.p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default WorkflowStatus;
