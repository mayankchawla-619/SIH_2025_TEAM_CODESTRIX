import React from 'react';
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

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gradient-to-br from-cyan-50 via-purple-50 to-pink-50"
    >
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
    </motion.div>
  );
}

export default App;
