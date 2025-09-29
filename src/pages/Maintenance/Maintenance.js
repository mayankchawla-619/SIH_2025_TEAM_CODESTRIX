import React, { useState } from 'react';
import { motion } from 'framer-motion';
import MileageBalancing from '../../components/Maintenance/MileageBalancing';
import AutoCheckCertificates from '../../components/Maintenance/AutoCheckCertificates';
import ProactiveConflictsAlert from '../../components/Maintenance/ProactiveConflictsAlert';
import MaintenanceSchedule from '../../components/Maintenance/MaintenanceSchedule';
import ReliabilityMetrics from '../../components/Maintenance/ReliabilityMetrics';

const Maintenance = () => {
  const [activeTab, setActiveTab] = useState('mileage');

  const tabs = [
    { id: 'mileage', name: 'Mileage Balancing', icon: '⚖️' },
    { id: 'certificates', name: 'Auto Check Certificates', icon: '🏥' },
    { id: 'conflicts', name: 'Proactive Conflicts Alert', icon: '⚠️' },
    { id: 'schedule', name: 'Maintenance Schedule', icon: '📅' },
    { id: 'reliability', name: 'Reliability Metrics', icon: '📊' }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'mileage':
        return <MileageBalancing />;
      case 'certificates':
        return <AutoCheckCertificates />;
      case 'conflicts':
        return <ProactiveConflictsAlert />;
      case 'schedule':
        return <MaintenanceSchedule />;
      case 'reliability':
        return <ReliabilityMetrics />;
      default:
        return <MileageBalancing />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-xl shadow-sm p-6 border border-gray-200"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Maintenance & Reliability</h1>
            <p className="text-gray-600 mt-1">
              AI-powered maintenance management and reliability monitoring
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">AI Status</p>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-green-600">Active</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-1"
      >
        <div className="flex flex-wrap gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <span className="text-lg">{tab.icon}</span>
              <span>{tab.name}</span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {renderContent()}
      </motion.div>
    </div>
  );
};

export default Maintenance;

