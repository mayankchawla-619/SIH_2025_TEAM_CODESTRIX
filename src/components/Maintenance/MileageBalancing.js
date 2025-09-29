import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Gauge, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  RefreshCw,
  Settings,
  BarChart3,
  Target,
  Clock,
  Zap
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const MileageBalancing = () => {
  const [isBalancing, setIsBalancing] = useState(false);

  const trainMileage = [
    {
      id: 'KM-001',
      currentMileage: 12500,
      targetMileage: 15000,
      utilization: 83.3,
      status: 'balanced',
      lastService: '2024-01-10',
      nextService: '2024-02-15',
      efficiency: 94.2
    },
    {
      id: 'KM-002',
      currentMileage: 18900,
      targetMileage: 15000,
      utilization: 126.0,
      status: 'over-utilized',
      lastService: '2024-01-05',
      nextService: '2024-01-20',
      efficiency: 87.5
    },
    {
      id: 'KM-003',
      currentMileage: 8500,
      targetMileage: 15000,
      utilization: 56.7,
      status: 'under-utilized',
      lastService: '2024-01-15',
      nextService: '2024-03-01',
      efficiency: 91.8
    },
    {
      id: 'KM-004',
      currentMileage: 14200,
      targetMileage: 15000,
      utilization: 94.7,
      status: 'balanced',
      lastService: '2024-01-12',
      nextService: '2024-02-20',
      efficiency: 96.1
    },
    {
      id: 'KM-005',
      currentMileage: 21000,
      targetMileage: 15000,
      utilization: 140.0,
      status: 'critical',
      lastService: '2024-01-01',
      nextService: '2024-01-18',
      efficiency: 82.3
    }
  ];

  const mileageDistribution = [
    { range: 'Under 10K', count: 2, color: '#10B981' },
    { range: '10K - 15K', count: 8, color: '#3B82F6' },
    { range: '15K - 20K', count: 12, color: '#F59E0B' },
    { range: 'Over 20K', count: 3, color: '#EF4444' }
  ];

  const efficiencyTrend = [
    { month: 'Jan', efficiency: 92, mileage: 14500 },
    { month: 'Feb', efficiency: 94, mileage: 15200 },
    { month: 'Mar', efficiency: 91, mileage: 14800 },
    { month: 'Apr', efficiency: 96, mileage: 15800 },
    { month: 'May', efficiency: 93, mileage: 15100 },
    { month: 'Jun', efficiency: 95, mileage: 15500 }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'balanced':
        return 'text-green-600 bg-green-100';
      case 'over-utilized':
        return 'text-yellow-600 bg-yellow-100';
      case 'under-utilized':
        return 'text-blue-600 bg-blue-100';
      case 'critical':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'balanced':
        return <CheckCircle className="h-4 w-4" />;
      case 'over-utilized':
        return <AlertTriangle className="h-4 w-4" />;
      case 'under-utilized':
        return <Clock className="h-4 w-4" />;
      case 'critical':
        return <AlertTriangle className="h-4 w-4" />;
      default:
        return <Gauge className="h-4 w-4" />;
    }
  };

  const handleBalanceMileage = () => {
    setIsBalancing(true);
    setTimeout(() => {
      setIsBalancing(false);
    }, 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Mileage Balancing</h2>
            <p className="text-sm text-gray-600">AI-powered mileage distribution optimization</p>
          </div>
          
          <div className="flex items-center space-x-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleBalanceMileage}
              disabled={isBalancing}
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all disabled:opacity-50"
            >
              {isBalancing ? (
                <RefreshCw className="h-4 w-4 animate-spin" />
              ) : (
                <Zap className="h-4 w-4" />
              )}
              <span>{isBalancing ? 'Balancing...' : 'Auto Balance'}</span>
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
            <p className="text-sm font-medium text-gray-600">Total Trains</p>
            <Gauge className="h-5 w-5 text-blue-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{trainMileage.length}</p>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-600">Balanced</p>
            <CheckCircle className="h-5 w-5 text-green-600" />
          </div>
          <p className="text-2xl font-bold text-green-600">
            {trainMileage.filter(train => train.status === 'balanced').length}
          </p>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-600">Over-utilized</p>
            <AlertTriangle className="h-5 w-5 text-yellow-600" />
          </div>
          <p className="text-2xl font-bold text-yellow-600">
            {trainMileage.filter(train => train.status === 'over-utilized' || train.status === 'critical').length}
          </p>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-600">Avg Efficiency</p>
            <TrendingUp className="h-5 w-5 text-purple-600" />
          </div>
          <p className="text-2xl font-bold text-purple-600">
            {(trainMileage.reduce((acc, train) => acc + train.efficiency, 0) / trainMileage.length).toFixed(1)}%
          </p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Mileage Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Mileage Distribution</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mileageDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="range" stroke="#6b7280" fontSize={12} />
                <YAxis stroke="#6b7280" fontSize={12} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Bar dataKey="count" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Efficiency Trend */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Efficiency Trend</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={efficiencyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
                <YAxis stroke="#6b7280" fontSize={12} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Line type="monotone" dataKey="efficiency" stroke="#10B981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Train Mileage Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Train Mileage Status</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-700">Train ID</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Current Mileage</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Target</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Utilization</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Efficiency</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Next Service</th>
              </tr>
            </thead>
            <tbody>
              {trainMileage.map((train, index) => (
                <motion.tr
                  key={train.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="border-b border-gray-100 hover:bg-gray-50"
                >
                  <td className="py-3 px-4 text-sm font-medium text-gray-900">{train.id}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{train.currentMileage.toLocaleString()}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{train.targetMileage.toLocaleString()}</td>
                  <td className="py-3 px-4 text-sm text-gray-900">{train.utilization.toFixed(1)}%</td>
                  <td className="py-3 px-4">
                    <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(train.status)}`}>
                      {getStatusIcon(train.status)}
                      <span className="capitalize">{train.status.replace('-', ' ')}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">{train.efficiency}%</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{train.nextService}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Target className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">AI Recommendations</h3>
            <p className="text-sm text-gray-600">Optimized mileage distribution suggestions</p>
          </div>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-start space-x-3 p-3 bg-white rounded-lg border border-gray-200">
            <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-gray-900">High Priority: KM-005</p>
              <p className="text-sm text-gray-600">Critical over-utilization detected. Immediate service required.</p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3 p-3 bg-white rounded-lg border border-gray-200">
            <Clock className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-gray-900">Schedule Adjustment: KM-003</p>
              <p className="text-sm text-gray-600">Under-utilized train can take additional routes to balance workload.</p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3 p-3 bg-white rounded-lg border border-gray-200">
            <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-gray-900">Optimal Performance: KM-001, KM-004</p>
              <p className="text-sm text-gray-600">These trains are perfectly balanced and operating efficiently.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MileageBalancing;

