import React from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { performanceData } from '../../data/mockData';

const PerformanceChart: React.FC = () => {
  return (
    <motion.div
      className="bg-white rounded-xl shadow-md p-5 border border-gray-50 h-full"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-800">Performance d'extraction</h3>
        <div className="flex space-x-2">
          <motion.button 
            className="text-sm px-3 py-1 rounded-md bg-blue-50 text-blue-600 font-medium"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Mensuel
          </motion.button>
          <motion.button 
            className="text-sm px-3 py-1 rounded-md text-gray-600"
            whileHover={{ scale: 1.05, backgroundColor: "#f3f4f6" }}
            whileTap={{ scale: 0.95 }}
          >
            Annuel
          </motion.button>
        </div>
      </div>
      
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={performanceData}
            margin={{
              top: 5,
              right: 5,
              left: -15,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
            <XAxis 
              dataKey="name" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#666' }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#666' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff', 
                borderColor: '#e5e7eb',
                borderRadius: '0.5rem',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
              }}
              cursor={{ fill: 'rgba(0, 123, 255, 0.04)' }}
            />
            <Legend 
              iconType="circle" 
              formatter={(value) => <span className="text-gray-600 text-sm">{value}</span>}
            />
            <Bar 
              dataKey="automatique" 
              name="Traitement automatique" 
              fill="#40E0D0" 
              radius={[4, 4, 0, 0]} 
              barSize={20}
              animationDuration={1500}
            />
            <Bar 
              dataKey="manuel" 
              name="Traitement manuel" 
              fill="#007BFF" 
              radius={[4, 4, 0, 0]} 
              barSize={20} 
              animationDuration={1500}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-6 pt-4 border-t border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586l3.293-3.293A1 1 0 0112 7z" clipRule="evenodd" />
            </svg>
            <span className="ml-1 text-sm font-medium">+12% d'automatisation</span>
          </div>
          <span className="text-sm text-gray-500">vs. période précédente</span>
        </div>
      </div>
    </motion.div>
  );
};

export default PerformanceChart;
