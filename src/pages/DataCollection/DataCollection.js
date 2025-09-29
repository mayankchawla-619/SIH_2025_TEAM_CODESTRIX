import React, { useState } from 'react';
import { motion } from 'framer-motion';
import JobCardStatus from '../../components/DataCollection/JobCardStatus';
import FitnessCertificates from '../../components/DataCollection/FitnessCertificates';
import CommercialData from '../../components/DataCollection/CommercialData';
import StaffAvailability from '../../components/DataCollection/StaffAvailability';
import DataIntegration from '../../components/DataCollection/DataIntegration';
import DecisionManagement from '../../components/DataCollection/DecisionManagement';

const DataCollection = () => {
  const [activeTab, setActiveTab] = useState('job-cards');

  const tabs = [
    { id: 'job-cards', name: 'Job Card Status', icon: '📋' },
    { id: 'fitness', name: 'Fitness Certificates', icon: '🏥' },
    { id: 'commercial', name: 'Commercial Data', icon: '💰' },
    { id: 'staff', name: 'Staff Availability', icon: '👥' },
    { id: 'integration', name: 'Data Integration', icon: '🔗' },
    { id: 'decisions', name: 'Decision Management', icon: '🧠' }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'job-cards':
        return <JobCardStatus />;
      case 'fitness':
        return <FitnessCertificates />;
      case 'commercial':
        return <CommercialData />;
      case 'staff':
        return <StaffAvailability />;
      case 'integration':
        return <DataIntegration />;
      case 'decisions':
        return <DecisionManagement />;
      default:
        return <JobCardStatus />;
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
            <h1 className="text-3xl font-bold text-gray-900">Data Collection</h1>
            <p className="text-gray-600 mt-1">
              Manage job cards, fitness certificates, commercial data, and staff availability
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">AI Integration Status</p>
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

export default DataCollection;

