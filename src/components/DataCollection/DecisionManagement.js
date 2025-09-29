import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Brain, 
  Target, 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  TrendingUp,
  Settings,
  Play,
  Pause,
  BarChart3,
  Zap,
  Activity
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const DecisionManagement = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('all');

  const decisionAlgorithms = [
    {
      id: 'ALG-001',
      name: 'Train Scheduling Optimizer',
      description: 'AI-powered scheduling for optimal train operations',
      status: 'active',
      accuracy: 96.8,
      lastRun: '2 minutes ago',
      decisions: 1247,
      icon: Clock,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      id: 'ALG-002',
      name: 'Maintenance Predictor',
      description: 'Predictive maintenance using machine learning',
      status: 'active',
      accuracy: 94.2,
      lastRun: '5 minutes ago',
      decisions: 89,
      icon: Target,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      id: 'ALG-003',
      name: 'Resource Allocator',
      description: 'Smart allocation of staff and equipment',
      status: 'warning',
      accuracy: 91.5,
      lastRun: '12 minutes ago',
      decisions: 156,
      icon: Activity,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50'
    },
    {
      id: 'ALG-004',
      name: 'Emergency Response',
      description: 'Automated emergency decision making',
      status: 'standby',
      accuracy: 99.1,
      lastRun: '1 hour ago',
      decisions: 3,
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    }
  ];

  const decisionHistory = [
    { time: '14:30', decision: 'Schedule Train KM-024 for maintenance', confidence: 94.2, impact: 'high' },
    { time: '14:25', decision: 'Reallocate staff to Station A', confidence: 87.5, impact: 'medium' },
    { time: '14:20', decision: 'Delay departure by 3 minutes', confidence: 91.8, impact: 'low' },
    { time: '14:15', decision: 'Activate backup power system', confidence: 98.9, impact: 'high' },
    { time: '14:10', decision: 'Adjust speed limit to 35 km/h', confidence: 89.3, impact: 'medium' }
  ];

  const performanceData = [
    { day: 'Mon', accuracy: 94, decisions: 45, efficiency: 92 },
    { day: 'Tue', accuracy: 96, decisions: 52, efficiency: 95 },
    { day: 'Wed', accuracy: 93, decisions: 38, efficiency: 89 },
    { day: 'Thu', accuracy: 97, decisions: 61, efficiency: 96 },
    { day: 'Fri', accuracy: 95, decisions: 48, efficiency: 93 },
    { day: 'Sat', accuracy: 91, decisions: 32, efficiency: 87 },
    { day: 'Sun', accuracy: 88, decisions: 28, efficiency: 84 }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'text-green-600 bg-green-100';
      case 'warning':
        return 'text-yellow-600 bg-yellow-100';
      case 'standby':
        return 'text-blue-600 bg-blue-100';
      case 'error':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getImpactColor = (impact) => {
    switch (impact) {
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

  const handleProcessDecision = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">AI Decision Management</h2>
            <p className="text-sm text-gray-600">Intelligent decision making using AI algorithms</p>
          </div>
          
          <div className="flex items-center space-x-2">
            <select
              value={selectedAlgorithm}
              onChange={(e) => setSelectedAlgorithm(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Algorithms</option>
              <option value="scheduling">Scheduling</option>
              <option value="maintenance">Maintenance</option>
              <option value="resource">Resource</option>
              <option value="emergency">Emergency</option>
            </select>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleProcessDecision}
              disabled={isProcessing}
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-lg hover:from-purple-600 hover:to-pink-700 transition-all disabled:opacity-50"
            >
              {isProcessing ? (
                <Activity className="h-4 w-4 animate-pulse" />
              ) : (
                <Brain className="h-4 w-4" />
              )}
              <span>{isProcessing ? 'Processing...' : 'Process Decision'}</span>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Algorithm Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {decisionAlgorithms.map((algorithm, index) => (
          <motion.div
            key={algorithm.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 ${algorithm.bgColor} rounded-lg flex items-center justify-center`}>
                <algorithm.icon className={`h-5 w-5 ${algorithm.color}`} />
              </div>
              <div className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(algorithm.status)}`}>
                {algorithm.status}
              </div>
            </div>
            
            <h3 className="font-semibold text-gray-900 mb-2">{algorithm.name}</h3>
            <p className="text-sm text-gray-600 mb-4">{algorithm.description}</p>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Accuracy:</span>
                <span className="font-medium text-gray-900">{algorithm.accuracy}%</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Decisions:</span>
                <span className="font-medium text-gray-900">{algorithm.decisions}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Last Run:</span>
                <span className="font-medium text-gray-900">{algorithm.lastRun}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Performance Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Decision Performance</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" stroke="#6b7280" fontSize={12} />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip 
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Line type="monotone" dataKey="accuracy" stroke="#3B82F6" strokeWidth={2} />
              <Line type="monotone" dataKey="efficiency" stroke="#10B981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Decisions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Decisions</h3>
        <div className="space-y-3">
          {decisionHistory.map((decision, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-sm font-medium text-gray-900">{decision.time}</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getImpactColor(decision.impact)}`}>
                    {decision.impact} impact
                  </span>
                </div>
                <p className="text-sm text-gray-700">{decision.decision}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{decision.confidence}%</p>
                <p className="text-xs text-gray-600">confidence</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-200 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg flex items-center justify-center">
            <Brain className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">AI Insights</h3>
            <p className="text-sm text-gray-600">Machine learning recommendations</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-600">96.8%</p>
            <p className="text-sm text-gray-600">Decision Accuracy</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-pink-600">2.1s</p>
            <p className="text-sm text-gray-600">Avg Response Time</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-indigo-600">1,247</p>
            <p className="text-sm text-gray-600">Decisions Today</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DecisionManagement;

