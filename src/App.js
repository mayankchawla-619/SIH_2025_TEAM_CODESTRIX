import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import Layout from './components/Layout/Layout';
import Login from './pages/Login/Login';
import Dashboard from './pages/Dashboard/Dashboard';
import DataCollection from './pages/DataCollection/DataCollection';
import Maintenance from './pages/Maintenance/Maintenance';
import OperationalEfficiency from './pages/OperationalEfficiency/OperationalEfficiency';
import CommercialAlerts from './pages/CommercialAlerts/CommercialAlerts';
import AIChatbot from './pages/AIChatbot/AIChatbot';
import TrainTracking from './pages/TrainTracking/TrainTracking';
import { useAuthStore } from './store/authStore';

function App() {
  const { isAuthenticated } = useAuthStore();

  // Initialize dark mode preference
  useEffect(() => {
    const isDarkMode = localStorage.getItem('darkMode') === 'true' || 
      (!localStorage.getItem('darkMode') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="min-h-screen bg-gradient-to-br from-surface-50 via-primary-50/30 to-secondary-50/30 dark:from-surface-950 dark:via-primary-950/30 dark:to-secondary-950/30"
    >
      {/* Background Pattern */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05),transparent_50%)] dark:bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(139,92,246,0.05),transparent_50%)] dark:bg-[radial-gradient(circle_at_80%_20%,rgba(139,92,246,0.1),transparent_50%)]" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(236,72,153,0.05),transparent_50%)] dark:bg-[radial-gradient(circle_at_20%_80%,rgba(236,72,153,0.1),transparent_50%)]" />
      
      <div className="relative z-10">
        <Routes>
          <Route 
            path="/login" 
            element={<Login />} 
          />
          <Route 
            path="/*" 
            element={
              isAuthenticated ? (
                <Layout>
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/data-collection" element={<DataCollection />} />
                    <Route path="/maintenance" element={<Maintenance />} />
                    <Route path="/operational-efficiency" element={<OperationalEfficiency />} />
                    <Route path="/commercial-alerts" element={<CommercialAlerts />} />
                    <Route path="/ai-chatbot" element={<AIChatbot />} />
                    <Route path="/train-tracking" element={<TrainTracking />} />
                  </Routes>
                </Layout>
              ) : (
                <Login />
              )
            } 
          />
          {/* Direct access to AI Chatbot for testing */}
          <Route 
            path="/ai-chatbot-direct" 
            element={<AIChatbot />} 
          />
        </Routes>
      </div>
    </motion.div>
  );
}

export default App;
