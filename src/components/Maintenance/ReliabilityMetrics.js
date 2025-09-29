import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Target, 
  Activity, 
  CheckCircle, 
  AlertTriangle, 
  Clock,
  BarChart3,
  PieChart,
  Settings,
  RefreshCw
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart as RechartsPieChart, Pie, Cell } from 'recharts';

const ReliabilityMetrics = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  const reliabilityData = [
    { month: 'Jan', reliability: 94.2, availability: 96.8, maintainability: 92.1, safety: 99.5 },
    { month: 'Feb', reliability: 95.1, availability: 97.2, maintainability: 93.5, safety: 99.3 },
    { month: 'Mar', reliability: 93.8, availability: 96.5, maintainability: 91.8, safety: 99.7 },
    { month: 'Apr', reliability: 96.3, availability: 98.1, maintainability: 94.2, safety: 99.8 },
    { month: 'May', reliability: 95.7, availability: 97.6, maintainability: 93.9, safety: 99.6 },
    { month: 'Jun', reliability: 97.1, availability: 98.4, maintainability: 95.8, safety: 99.9 }
  ];

  const componentReliability = [
    { component: 'Brake System', reliability: 98.5, failures: 2, mttr: 4.2 },
    { component: 'Engine', reliability: 96.8, failures: 5, mttr: 6.8 },
    { component: 'Electrical', reliability: 94.2, failures: 8, mttr: 3.5 },
    { component: 'Hydraulics', reliability: 97.1, failures: 3, mttr: 5.2 },
    { component: 'Communication', reliability: 99.1, failures: 1, mttr: 2.1 }
  ];

  const failureDistribution = [
    { type: 'Mechanical', count: 15, color: '#3B82F6' },
    { type: 'Electrical', count: 8, color: '#10B981' },
    { type: 'Software', count: 5, color: '#F59E0B' },
    { type: 'Human Error', count: 3, color: '#EF4444' }
  ];

  const kpis = [
    {
      title: 'Overall Reliability',
      value: '96.8%',
      target: '95%',
      trend: 'up',
      change: '+1.2%',
      icon: Target,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Mean Time Between Failures',
      value: '245 hrs',
      target: '200 hrs',
      trend: 'up',
      change: '+22.5%',
      icon: Clock,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Mean Time To Repair',
      value: '4.2 hrs',
      target: '6 hrs',
      trend: 'up',
      change: '+30%',
      icon: Activity,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Availability',
      value: '98.4%',
      target: '95%',
      trend: 'up',
      change: '+3.4%',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    }
  ];

  const getTrendColor = (trend) => {
    return trend === 'up' ? 'text-green-600' : 'text-red-600';
  };

  const getTrendIcon = (trend) => {
    return trend === 'up' ? (
      <TrendingUp className="h-4 w-4 text-green-500" />
    ) : (
      <AlertTriangle className="h-4 w-4 text-red-500" />
    );
  };

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Reliability Metrics</h2>
            <p className="text-sm text-gray-600">System reliability analysis and performance indicators</p>
          </div>
          
          <div className="flex items-center space-x-2">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
              <option value="year">This Year</option>
            </select>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Refresh</span>
            </motion.button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, index) => (
          <motion.div
            key={kpi.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 ${kpi.bgColor} rounded-lg flex items-center justify-center`}>
                <kpi.icon className={`h-5 w-5 ${kpi.color}`} />
              </div>
              <div className="flex items-center space-x-1">
                {getTrendIcon(kpi.trend)}
                <span className={`text-sm font-medium ${getTrendColor(kpi.trend)}`}>
                  {kpi.change}
                </span>
              </div>
            </div>
            
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{kpi.value}</h3>
            <p className="text-sm text-gray-600 mb-2">{kpi.title}</p>
            <p className="text-xs text-gray-500">Target: {kpi.target}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Reliability Trend */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Reliability Trends</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={reliabilityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
                <YAxis stroke="#6b7280" fontSize={12} domain={[90, 100]} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Line type="monotone" dataKey="reliability" stroke="#3B82F6" strokeWidth={2} />
                <Line type="monotone" dataKey="availability" stroke="#10B981" strokeWidth={2} />
                <Line type="monotone" dataKey="maintainability" stroke="#F59E0B" strokeWidth={2} />
                <Line type="monotone" dataKey="safety" stroke="#EF4444" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Failure Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Failure Distribution</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPieChart>
                <Pie
                  data={failureDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={2}
                  dataKey="count"
                >
                  {failureDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </RechartsPieChart>
            </ResponsiveContainer>
          </div>
          
          {/* Legend */}
          <div className="grid grid-cols-2 gap-2 mt-4">
            {failureDistribution.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item.color }}
                ></div>
                <span className="text-sm text-gray-600">{item.type}</span>
                <span className="text-sm font-medium text-gray-900 ml-auto">{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Component Reliability */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Component Reliability</h3>
        <div className="space-y-4">
          {componentReliability.map((component, index) => (
            <motion.div
              key={component.component}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 bg-gray-50 rounded-lg"
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-gray-900">{component.component}</h4>
                <span className="text-sm font-medium text-gray-900">{component.reliability}%</span>
              </div>
              
              <div className="flex items-center space-x-4 mb-2">
                <div className="flex-1">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-500 ${
                        component.reliability >= 95 ? 'bg-green-500' : 
                        component.reliability >= 90 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${component.reliability}%` }}
                    ></div>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Failures: </span>
                  <span className="font-medium text-gray-900">{component.failures}</span>
                </div>
                <div>
                  <span className="text-gray-600">MTTR: </span>
                  <span className="font-medium text-gray-900">{component.mttr} hrs</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <BarChart3 className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">AI Reliability Insights</h3>
            <p className="text-sm text-gray-600">Machine learning-powered reliability analysis</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">96.8%</p>
            <p className="text-sm text-gray-600">Predicted Reliability</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-600">2.1 hrs</p>
            <p className="text-sm text-gray-600">Predicted MTTR</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">98.5%</p>
            <p className="text-sm text-gray-600">Confidence Level</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReliabilityMetrics;

