import React from 'react';
import { motion } from 'framer-motion';
import Header from '../../components/layout/Header';
import Sidebar from '../../components/layout/Sidebar';
import StatCard from '../../components/dashboard/StatCard';
import PerformanceChart from '../../components/dashboard/PerformanceChart';
import RecentOrders from '../../components/dashboard/RecentOrders';
import ErrorAnalysis from '../../components/dashboard/ErrorAnalysis';
import WorkflowStatus from '../../components/dashboard/WorkflowStatus';
import { statistiquesGlobales } from '../../data/mockData';

const Dashboard: React.FC = () => {
  const statCards = [
    {
      title: "Bons de commande traités",
      value: statistiquesGlobales.commandesTraitees,
      icon: "M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
      color: "bg-blue-500",
      percentage: 12,
      isPositive: true,
      delay: 1
    },
    {
      title: "Temps gagné ce mois",
      value: `${statistiquesGlobales.tempsGagneMensuel}h`,
      icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
      color: "bg-teal-500",
      percentage: 8,
      isPositive: true,
      delay: 2
    },
    {
      title: "Taux de réussite",
      value: `${statistiquesGlobales.tauxReussite}%`,
      icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
      color: "bg-indigo-500",
      percentage: 5,
      isPositive: true,
      delay: 3
    },
    {
      title: "Gain de productivité",
      value: `${statistiquesGlobales.gainProductivite}%`,
      icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
      color: "bg-green-500",
      percentage: 15,
      isPositive: true,
      delay: 4
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />
      <Sidebar />

      <main className="pt-24 md:ml-64 px-4 pb-12">
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-gray-600 mt-1">
            Bienvenue sur le tableau de bord d'automatisation d'extraction des bons de commande
          </p>
        </motion.div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {statCards.map((stat, index) => (
            <StatCard
              key={index}
              title={stat.title}
              value={stat.value}
              icon={stat.icon}
              color={stat.color}
              percentage={stat.percentage}
              isPositive={stat.isPositive}
              delay={stat.delay}
            />
          ))}
        </div>

        {/* Main Dashboard Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
          <div className="lg:col-span-2">
            <PerformanceChart />
          </div>
          <div>
            <WorkflowStatus />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
          <div className="lg:col-span-2">
            <RecentOrders />
          </div>
          <div>
            <ErrorAnalysis />
          </div>
        </div>

        {/* Featured Section */}
        <motion.div
          className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl overflow-hidden shadow-lg mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <div className="md:flex">
            <div className="p-8 md:w-2/3">
              <h2 className="text-white text-2xl font-bold mb-4">
                Optimisez vos processus avec l'IA
              </h2>
              <p className="text-blue-100 mb-6">
                Notre solution d'automatisation intelligente permet de réduire de 68% le temps de traitement 
                des bons de commande et d'éliminer les erreurs de saisie.
              </p>
              <div className="flex space-x-4">
                <motion.button
                  className="bg-white text-blue-600 px-6 py-2 rounded-md font-medium hover:bg-blue-50"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Voir la démo
                </motion.button>
                <motion.button
                  className="border border-white text-white px-6 py-2 rounded-md font-medium hover:bg-white/10"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  En savoir plus
                </motion.button>
              </div>
            </div>
            <div className="md:w-1/3 relative">
              <img 
                src="https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
                alt="Intelligence artificielle d'analyse de données"
                className="w-full h-full object-cover object-center"
                style={{ minHeight: '200px' }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/50 to-transparent"></div>
            </div>
          </div>
        </motion.div>

        {/* Integration Steps */}
        <motion.div
          className="bg-white rounded-xl shadow-md p-6 border border-gray-50 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <h3 className="text-lg font-bold text-gray-800 mb-6">Comment ça marche</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
                title: "Numérisation des bons",
                desc: "Scannez ou importez vos bons de commande dans le système"
              },
              {
                icon: "M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
                title: "Extraction intelligente",
                desc: "Notre IA identifie et extrait toutes les données pertinentes"
              },
              {
                icon: "M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z",
                title: "Intégration Hercule Pro",
                desc: "Les données sont automatiquement synchronisées avec Proges"
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
              >
                <div className="mx-auto w-14 h-14 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={step.icon} />
                  </svg>
                </div>
                <h4 className="text-gray-800 font-medium mb-2">{step.title}</h4>
                <p className="text-gray-600 text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <motion.footer 
        className="bg-white shadow-md py-6 border-t border-gray-100"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-gray-600 text-sm">
                © 2025 Hercule Pro - Automatisation d'extraction des bons de commande
              </p>
            </div>
            <div className="flex space-x-6">
              {['Confidentialité', 'Conditions d\'utilisation', 'Support'].map((item, index) => (
                <motion.a
                  key={index}
                  href="#"
                  className="text-gray-600 hover:text-blue-600 text-sm"
                  whileHover={{ scale: 1.05 }}
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </motion.footer>
    </div>
  );
};

export default Dashboard;
