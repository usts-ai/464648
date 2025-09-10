import React from 'react';
import { motion } from 'framer-motion';
import { erreursCourantes } from '../../data/mockData';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const COLORS = ['#007BFF', '#40E0D0', '#FF8042', '#FFBB28'];

const ErrorAnalysis: React.FC = () => {
  return (
    <motion.div
      className="bg-white rounded-xl shadow-md p-5 border border-gray-50 h-full"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-800">Analyse des erreurs</h3>
        <motion.button 
          className="text-sm px-3 py-1 rounded-md bg-blue-50 text-blue-600 font-medium"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Rapport détaillé
        </motion.button>
      </div>
      
      <div className="flex flex-col md:flex-row">
        <div className="md:w-1/2 h-[200px] md:h-auto mb-4 md:mb-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={erreursCourantes}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="nombre"
                animationDuration={1500}
              >
                {erreursCourantes.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  borderColor: '#e5e7eb',
                  borderRadius: '0.5rem',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                  padding: '8px 12px',
                  fontSize: '12px'
                }}
                formatter={(value, name, props) => {
                  const dataPoint = erreursCourantes[props.payload.index];
                  return [`${value} (${dataPoint.pourcentage}%)`, dataPoint.type];
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        
        <div className="md:w-1/2 md:pl-6">
          <h4 className="text-sm font-medium text-gray-600 mb-4">Répartition des problèmes</h4>
          <div className="space-y-4">
            {erreursCourantes.map((erreur, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-gray-700">{erreur.type}</span>
                  <span className="text-sm font-medium">{erreur.nombre} ({erreur.pourcentage}%)</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <motion.div 
                    className="h-2 rounded-full" 
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    initial={{ width: 0 }}
                    animate={{ width: `${erreur.pourcentage}%` }}
                    transition={{ duration: 1, delay: 0.7 + index * 0.1 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
          
          <motion.div 
            className="mt-6 pt-4 border-t border-gray-100"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
          >
            <div className="flex items-center text-sm text-gray-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Diminution des erreurs de 8% ce mois-ci</span>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default ErrorAnalysis;
