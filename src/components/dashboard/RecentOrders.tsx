import React from 'react';
import { motion } from 'framer-motion';
import { commandesRecentes } from '../../data/mockData';

const RecentOrders: React.FC = () => {
  return (
    <motion.div
      className="bg-white rounded-xl shadow-md p-5 border border-gray-50 h-full"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-800">Bons de commande récents</h3>
        <motion.button 
          className="text-sm text-blue-600 font-medium flex items-center"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Voir tout
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
          </svg>
        </motion.button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              <th className="pb-3">ID</th>
              <th className="pb-3">Client</th>
              <th className="pb-3">Date</th>
              <th className="pb-3">Montant</th>
              <th className="pb-3">Statut</th>
              <th className="pb-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {commandesRecentes.map((commande, index) => (
              <motion.tr 
                key={commande.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ backgroundColor: "#f9fafb" }}
                className="text-sm text-gray-700"
              >
                <td className="py-3 pr-4 font-medium">{commande.id}</td>
                <td className="py-3 pr-4">{commande.client}</td>
                <td className="py-3 pr-4">{commande.date}</td>
                <td className="py-3 pr-4 font-medium">{commande.montant.toFixed(2)} €</td>
                <td className="py-3 pr-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    commande.statut === 'Traité' ? 'bg-green-100 text-green-800' :
                    commande.statut === 'Validé' ? 'bg-blue-100 text-blue-800' :
                    commande.statut === 'En attente' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {commande.statut}
                  </span>
                </td>
                <td className="py-3">
                  <motion.button 
                    className="text-blue-600 hover:text-blue-800"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                      <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                    </svg>
                  </motion.button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default RecentOrders;
