import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Users, 
  Clock, 
  Target, 
  BarChart3, 
  Settings,
  Zap,
  Activity,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const OperationalEfficiency = () => {
  const [activeTab, setActiveTab] = useState('stabilizing');

  const tabs = [
    { id: 'stabilizing', name: 'AI Stabilizing Operations', icon: '🤖' },
    { id: 'bay-allocation', name: 'Smart Bay Allocation', icon: '🏗️' },
    { id: 'efficiency', name: 'Efficiency Metrics', icon: '📊' },
    { id: 'optimization', name: 'Process Optimization', icon: '⚡' }
  ];

  const stabilizingData = [
    { operation: 'Train Scheduling', current: 94, target: 95, efficiency: 98.9 },
    { operation: 'Staff Allocation', current: 87, target: 90, efficiency: 96.7 },
    { operation: 'Resource Management', current: 92, target: 95, efficiency: 96.8 },
    { operation: 'Maintenance Planning', current: 89, target: 92, efficiency: 96.7 },
    { operation: 'Passenger Flow', current: 96, target: 95, efficiency: 101.1 }
  ];

  const bayAllocation = [
    { bay: 'Bay A', status: 'occupied', train: 'KM-024', duration: '2h 30m', priority: 'high' },
    { bay: 'Bay B', status: 'available', train: null, duration: null, priority: null },
    { bay: 'Bay C', status: 'maintenance', train: null, duration: '4h 15m', priority: 'medium' },
    { bay: 'Bay D', status: 'occupied', train: 'KM-018', duration: '1h 45m', priority: 'low' },
    { bay: 'Bay E', status: 'available', train: null, duration: null, priority: null }
  ];

  const efficiencyMetrics = [
    { metric: 'Punctuality', value: 96.8, target: 95, trend: 'up' },
    { metric: 'Utilization', value: 78.2, target: 80, trend: 'up' },
    { metric: 'Efficiency', value: 94.2, target: 90, trend: 'up' },
    { metric: 'Safety', value: 99.5, target: 99, trend: 'up' }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'occupied':
        return 'text-red-600 bg-red-100';
      case 'available':
        return 'text-green-600 bg-green-100';
      case 'maintenance':
        return 'text-yellow-600 bg-yellow-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'text-red-600 bg-red-100';
      case 'medium':
        return 'text-yellow-600 bg-yellow-100';
      case 'low':
        return 'text-green-600 bg-green-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'stabilizing':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Stabilizing Operations</h3>
              <div className="space-y-4">
                {stabilizingData.map((item, index) => (
                  <div key={item.operation} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">{item.operation}</h4>
                      <span className="text-sm text-gray-600">{item.efficiency}% efficiency</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-gray-600">Current: {item.current}%</span>
                          <span className="text-sm text-gray-600">Target: {item.target}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full transition-all duration-500 ${
                              item.current >= item.target ? 'bg-green-500' : 'bg-yellow-500'
                            }`}
                            style={{ width: `${(item.current / item.target) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      
      case 'bay-allocation':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Smart Bay Allocation</h3>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all"
                >
                  <Zap className="h-4 w-4" />
                  <span>Optimize Allocation</span>
                </motion.button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {bayAllocation.map((bay, index) => (
                  <motion.div
                    key={bay.bay}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all duration-200"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium text-gray-900">{bay.bay}</h4>
                      <div className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(bay.status)}`}>
                        {bay.status}
                      </div>
                    </div>
                    
                    {bay.train && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Train:</span>
                          <span className="font-medium text-gray-900">{bay.train}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Duration:</span>
                          <span className="font-medium text-gray-900">{bay.duration}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Priority:</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(bay.priority)}`}>
                            {bay.priority}
                          </span>
                        </div>
                      </div>
                    )}
                    
                    {bay.status === 'available' && (
                      <div className="text-center py-4">
                        <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">Available for allocation</p>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        );
      
      case 'efficiency':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {efficiencyMetrics.map((metric, index) => (
                <motion.div
                  key={metric.metric}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <TrendingUp className="h-5 w-5 text-blue-600" />
                    </div>
                    <span className="text-sm text-green-600 font-medium">+2.1%</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">{metric.value}%</h3>
                  <p className="text-sm text-gray-600">{metric.metric}</p>
                  <div className="mt-2">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="h-2 bg-green-500 rounded-full transition-all duration-500"
                        style={{ width: `${(metric.value / metric.target) * 100}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Target: {metric.target}%</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        );
      
      default:
        return <div>Content for {activeTab}</div>;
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
            <h1 className="text-3xl font-bold text-gray-900">Operational Efficiency</h1>
            <p className="text-gray-600 mt-1">
              AI-powered operational optimization and smart resource allocation
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">AI Status</p>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-green-600">Optimizing</span>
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

export default OperationalEfficiency;

