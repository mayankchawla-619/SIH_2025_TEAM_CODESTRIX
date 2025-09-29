import React from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { TrendingUp, TrendingDown, Target, Clock, Users, Zap } from 'lucide-react';

const PerformanceMetrics = () => {
  const efficiencyData = [
    { metric: 'Punctuality', current: 96.8, target: 95, trend: 'up' },
    { metric: 'Utilization', current: 78.2, target: 80, trend: 'up' },
    { metric: 'Maintenance', current: 92.1, target: 90, trend: 'up' },
    { metric: 'Safety', current: 99.5, target: 99, trend: 'up' },
    { metric: 'Energy', current: 85.3, target: 85, trend: 'up' },
    { metric: 'Customer', current: 88.7, target: 90, trend: 'down' }
  ];

  const weeklyData = [
    { day: 'Mon', efficiency: 94, punctuality: 96, safety: 99 },
    { day: 'Tue', efficiency: 92, punctuality: 95, safety: 98 },
    { day: 'Wed', efficiency: 96, punctuality: 97, safety: 99 },
    { day: 'Thu', efficiency: 95, punctuality: 96, safety: 99 },
    { day: 'Fri', efficiency: 98, punctuality: 98, safety: 100 },
    { day: 'Sat', efficiency: 89, punctuality: 92, safety: 98 },
    { day: 'Sun', efficiency: 87, punctuality: 90, safety: 97 }
  ];

  const getTrendIcon = (trend) => {
    return trend === 'up' ? (
      <TrendingUp className="h-4 w-4 text-green-500" />
    ) : (
      <TrendingDown className="h-4 w-4 text-red-500" />
    );
  };

  const getTrendColor = (trend) => {
    return trend === 'up' ? 'text-green-600' : 'text-red-600';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Performance Metrics</h3>
          <p className="text-sm text-gray-600">Key performance indicators and trends</p>
        </div>
        <div className="flex items-center space-x-2">
          <Target className="h-5 w-5 text-blue-600" />
          <span className="text-sm font-medium text-gray-600">KPI Dashboard</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Indicators */}
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-4">Key Performance Indicators</h4>
          <div className="space-y-4">
            {efficiencyData.map((item, index) => (
              <motion.div
                key={item.metric}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-4 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">{item.metric}</span>
                  <div className="flex items-center space-x-1">
                    {getTrendIcon(item.trend)}
                    <span className={`text-sm font-medium ${getTrendColor(item.trend)}`}>
                      {item.trend === 'up' ? '+' : '-'}2.1%
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-gray-900">{item.current}%</span>
                    <span className="text-sm text-gray-500">/ {item.target}%</span>
                  </div>
                  <div className={`w-16 h-2 bg-gray-200 rounded-full overflow-hidden`}>
                    <div 
                      className={`h-full ${item.current >= item.target ? 'bg-green-500' : 'bg-yellow-500'} transition-all duration-500`}
                      style={{ width: `${Math.min((item.current / item.target) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Weekly Trends Chart */}
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-4">Weekly Performance Trends</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis 
                  dataKey="day" 
                  stroke="#6b7280"
                  fontSize={12}
                />
                <YAxis 
                  stroke="#6b7280"
                  fontSize={12}
                  domain={[80, 100]}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="efficiency" 
                  stroke="#3B82F6" 
                  strokeWidth={2}
                  dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="punctuality" 
                  stroke="#10B981" 
                  strokeWidth={2}
                  dot={{ fill: '#10B981', strokeWidth: 2, r: 4 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="safety" 
                  stroke="#F59E0B" 
                  strokeWidth={2}
                  dot={{ fill: '#F59E0B', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          
          {/* Legend */}
          <div className="flex items-center justify-center space-x-6 mt-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Efficiency</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Punctuality</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Safety</span>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="flex items-center">
            <Clock className="h-5 w-5 text-blue-600 mr-2" />
            <div>
              <p className="text-sm font-medium text-blue-900">Avg Response</p>
              <p className="text-xl font-bold text-blue-600">2.3s</p>
            </div>
          </div>
        </div>
        
        <div className="bg-green-50 rounded-lg p-4">
          <div className="flex items-center">
            <Users className="h-5 w-5 text-green-600 mr-2" />
            <div>
              <p className="text-sm font-medium text-green-900">Satisfaction</p>
              <p className="text-xl font-bold text-green-600">88.7%</p>
            </div>
          </div>
        </div>
        
        <div className="bg-purple-50 rounded-lg p-4">
          <div className="flex items-center">
            <Zap className="h-5 w-5 text-purple-600 mr-2" />
            <div>
              <p className="text-sm font-medium text-purple-900">Efficiency</p>
              <p className="text-xl font-bold text-purple-600">94.2%</p>
            </div>
          </div>
        </div>
        
        <div className="bg-orange-50 rounded-lg p-4">
          <div className="flex items-center">
            <Target className="h-5 w-5 text-orange-600 mr-2" />
            <div>
              <p className="text-sm font-medium text-orange-900">Goal Met</p>
              <p className="text-xl font-bold text-orange-600">5/6</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceMetrics;

