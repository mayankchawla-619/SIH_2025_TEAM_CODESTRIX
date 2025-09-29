import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Database, 
  Link, 
  CheckCircle, 
  AlertTriangle, 
  RefreshCw, 
  Settings,
  Zap,
  Cloud,
  Server,
  Activity,
  TrendingUp,
  Clock
} from 'lucide-react';

const DataIntegration = () => {
  const [isIntegrating, setIsIntegrating] = useState(false);

  const dataSources = [
    {
      id: 'DS-001',
      name: 'Train Status API',
      type: 'REST API',
      status: 'connected',
      lastSync: '2 minutes ago',
      records: 1250,
      health: 'excellent',
      icon: Server,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      id: 'DS-002',
      name: 'Maintenance Database',
      type: 'PostgreSQL',
      status: 'connected',
      lastSync: '5 minutes ago',
      records: 3400,
      health: 'good',
      icon: Database,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      id: 'DS-003',
      name: 'Sensor Data',
      type: 'MongoDB',
      status: 'connected',
      lastSync: '1 minute ago',
      records: 15600,
      health: 'excellent',
      icon: Cloud,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      id: 'DS-004',
      name: 'Staff Management',
      type: 'REST API',
      status: 'warning',
      lastSync: '15 minutes ago',
      records: 180,
      health: 'warning',
      icon: Server,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50'
    },
    {
      id: 'DS-005',
      name: 'Commercial Data',
      type: 'MySQL',
      status: 'error',
      lastSync: '2 hours ago',
      records: 0,
      health: 'error',
      icon: Database,
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    }
  ];

  const integrationFlows = [
    {
      id: 'FLOW-001',
      name: 'Real-time Train Monitoring',
      description: 'Continuous data flow from train sensors to dashboard',
      status: 'active',
      frequency: 'Real-time',
      lastRun: 'Now',
      successRate: 99.8,
      icon: Activity,
      color: 'text-green-600'
    },
    {
      id: 'FLOW-002',
      name: 'Maintenance Data Sync',
      description: 'Scheduled sync of maintenance records and certificates',
      status: 'active',
      frequency: 'Every 5 minutes',
      lastRun: '3 minutes ago',
      successRate: 98.5,
      icon: RefreshCw,
      color: 'text-blue-600'
    },
    {
      id: 'FLOW-003',
      name: 'Staff Availability Update',
      description: 'Update staff schedules and availability status',
      status: 'warning',
      frequency: 'Every 10 minutes',
      lastRun: '12 minutes ago',
      successRate: 95.2,
      icon: Clock,
      color: 'text-yellow-600'
    },
    {
      id: 'FLOW-004',
      name: 'Commercial Data Processing',
      description: 'Process revenue and advertising data',
      status: 'error',
      frequency: 'Every hour',
      lastRun: '2 hours ago',
      successRate: 0,
      icon: TrendingUp,
      color: 'text-red-600'
    }
  ];

  const getHealthColor = (health) => {
    switch (health) {
      case 'excellent':
        return 'text-green-600 bg-green-100';
      case 'good':
        return 'text-blue-600 bg-blue-100';
      case 'warning':
        return 'text-yellow-600 bg-yellow-100';
      case 'error':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected':
        return 'text-green-600 bg-green-100';
      case 'warning':
        return 'text-yellow-600 bg-yellow-100';
      case 'error':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const handleIntegration = () => {
    setIsIntegrating(true);
    setTimeout(() => {
      setIsIntegrating(false);
    }, 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Data Integration</h2>
            <p className="text-sm text-gray-600">AI-powered data integration and synchronization</p>
          </div>
          
          <div className="flex items-center space-x-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleIntegration}
              disabled={isIntegrating}
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all disabled:opacity-50"
            >
              {isIntegrating ? (
                <RefreshCw className="h-4 w-4 animate-spin" />
              ) : (
                <Zap className="h-4 w-4" />
              )}
              <span>{isIntegrating ? 'Integrating...' : 'Start Integration'}</span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <Settings className="h-4 w-4" />
              <span>Settings</span>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Data Sources */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Data Sources</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {dataSources.map((source, index) => (
            <motion.div
              key={source.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <div className={`w-8 h-8 ${source.bgColor} rounded-lg flex items-center justify-center`}>
                    <source.icon className={`h-4 w-4 ${source.color}`} />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{source.name}</h4>
                    <p className="text-sm text-gray-600">{source.type}</p>
                  </div>
                </div>
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(source.status)}`}>
                  {source.status}
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Records:</span>
                  <span className="font-medium text-gray-900">{source.records.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Last Sync:</span>
                  <span className="font-medium text-gray-900">{source.lastSync}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Health:</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getHealthColor(source.health)}`}>
                    {source.health}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Integration Flows */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Integration Flows</h3>
        <div className="space-y-4">
          {integrationFlows.map((flow, index) => (
            <motion.div
              key={flow.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                    <flow.icon className={`h-5 w-5 ${flow.color}`} />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{flow.name}</h4>
                    <p className="text-sm text-gray-600">{flow.description}</p>
                  </div>
                </div>
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(flow.status)}`}>
                  {flow.status}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Frequency</p>
                  <p className="font-medium text-gray-900">{flow.frequency}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Last Run</p>
                  <p className="font-medium text-gray-900">{flow.lastRun}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Success Rate</p>
                  <p className={`font-medium ${flow.successRate > 95 ? 'text-green-600' : flow.successRate > 80 ? 'text-yellow-600' : 'text-red-600'}`}>
                    {flow.successRate}%
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                    <RefreshCw className="h-4 w-4" />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                    <Settings className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* AI Integration Status */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Zap className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">AI Integration Engine</h3>
            <p className="text-sm text-gray-600">Powered by machine learning algorithms</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">98.5%</p>
            <p className="text-sm text-gray-600">Integration Accuracy</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-600">2.3s</p>
            <p className="text-sm text-gray-600">Avg Processing Time</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">24/7</p>
            <p className="text-sm text-gray-600">Monitoring Active</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataIntegration;

