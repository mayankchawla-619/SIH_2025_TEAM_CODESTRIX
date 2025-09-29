import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  AlertTriangle, 
  Clock, 
  CheckCircle, 
  XCircle, 
  RefreshCw,
  Settings,
  Zap,
  Activity,
  Target,
  Shield
} from 'lucide-react';

const ProactiveConflictsAlert = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const conflicts = [
    {
      id: 'CONF-001',
      type: 'Schedule Conflict',
      severity: 'high',
      description: 'Train KM-024 and KM-018 scheduled for same bay at 14:30',
      affectedTrains: ['KM-024', 'KM-018'],
      predictedTime: '2024-01-16 14:30',
      resolution: 'Reschedule KM-018 to Bay C',
      status: 'active',
      confidence: 94.2
    },
    {
      id: 'CONF-002',
      type: 'Maintenance Overlap',
      severity: 'medium',
      description: 'Two maintenance jobs scheduled simultaneously in Bay A',
      affectedTrains: ['KM-012', 'KM-007'],
      predictedTime: '2024-01-17 09:00',
      resolution: 'Stagger maintenance schedules',
      status: 'resolved',
      confidence: 87.5
    },
    {
      id: 'CONF-003',
      type: 'Resource Conflict',
      severity: 'low',
      description: 'Insufficient staff for peak hour operations',
      affectedTrains: ['All'],
      predictedTime: '2024-01-18 17:00',
      resolution: 'Deploy additional staff',
      status: 'monitoring',
      confidence: 91.8
    },
    {
      id: 'CONF-004',
      type: 'Equipment Conflict',
      severity: 'high',
      description: 'Crane maintenance conflicts with train induction',
      affectedTrains: ['KM-031', 'KM-025'],
      predictedTime: '2024-01-19 10:00',
      resolution: 'Reschedule crane maintenance',
      status: 'active',
      confidence: 96.1
    }
  ];

  const getSeverityColor = (severity) => {
    switch (severity) {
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

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'text-red-600 bg-red-100';
      case 'resolved':
        return 'text-green-600 bg-green-100';
      case 'monitoring':
        return 'text-blue-600 bg-blue-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return <AlertTriangle className="h-4 w-4" />;
      case 'resolved':
        return <CheckCircle className="h-4 w-4" />;
      case 'monitoring':
        return <Clock className="h-4 w-4" />;
      default:
        return <XCircle className="h-4 w-4" />;
    }
  };

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
    }, 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Proactive Conflicts Alert</h2>
            <p className="text-sm text-gray-600">AI-powered conflict detection and resolution</p>
          </div>
          
          <div className="flex items-center space-x-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-red-500 to-orange-600 text-white rounded-lg hover:from-red-600 hover:to-orange-700 transition-all disabled:opacity-50"
            >
              {isAnalyzing ? (
                <RefreshCw className="h-4 w-4 animate-spin" />
              ) : (
                <Zap className="h-4 w-4" />
              )}
              <span>{isAnalyzing ? 'Analyzing...' : 'Analyze Conflicts'}</span>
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

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-600">Total Conflicts</p>
            <AlertTriangle className="h-5 w-5 text-red-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{conflicts.length}</p>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-600">Active</p>
            <XCircle className="h-5 w-5 text-red-600" />
          </div>
          <p className="text-2xl font-bold text-red-600">
            {conflicts.filter(conflict => conflict.status === 'active').length}
          </p>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-600">Resolved</p>
            <CheckCircle className="h-5 w-5 text-green-600" />
          </div>
          <p className="text-2xl font-bold text-green-600">
            {conflicts.filter(conflict => conflict.status === 'resolved').length}
          </p>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-600">Prevention Rate</p>
            <Shield className="h-5 w-5 text-blue-600" />
          </div>
          <p className="text-2xl font-bold text-blue-600">94.2%</p>
        </div>
      </div>

      {/* Conflicts List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Detected Conflicts</h3>
        <div className="space-y-4">
          {conflicts.map((conflict, index) => (
            <motion.div
              key={conflict.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <AlertTriangle className="h-5 w-5 text-red-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{conflict.type}</h4>
                    <p className="text-sm text-gray-600">{conflict.description}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(conflict.severity)}`}>
                    {conflict.severity} severity
                  </div>
                  <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(conflict.status)}`}>
                    {getStatusIcon(conflict.status)}
                    <span className="capitalize">{conflict.status}</span>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                <div>
                  <p className="text-sm text-gray-600">Affected Trains</p>
                  <p className="font-medium text-gray-900">{conflict.affectedTrains.join(', ')}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Predicted Time</p>
                  <p className="font-medium text-gray-900">{conflict.predictedTime}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Confidence</p>
                  <p className="font-medium text-gray-900">{conflict.confidence}%</p>
                </div>
              </div>
              
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-700">
                  <strong>Resolution:</strong> {conflict.resolution}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* AI Prevention Engine */}
      <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl border border-red-200 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-orange-600 rounded-lg flex items-center justify-center">
            <Target className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">AI Prevention Engine</h3>
            <p className="text-sm text-gray-600">Proactive conflict detection and resolution</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-red-600">94.2%</p>
            <p className="text-sm text-gray-600">Prevention Rate</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-orange-600">2.3s</p>
            <p className="text-sm text-gray-600">Detection Time</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">98.5%</p>
            <p className="text-sm text-gray-600">Resolution Success</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProactiveConflictsAlert;

