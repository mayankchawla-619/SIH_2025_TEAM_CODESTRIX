import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Activity } from 'lucide-react';

const TrainStatusChart = () => {
  // Sample data for charts
  const performanceData = [
    { time: '06:00', performance: 95, trains: 18 },
    { time: '08:00', performance: 98, trains: 24 },
    { time: '10:00', performance: 96, trains: 22 },
    { time: '12:00', performance: 94, trains: 20 },
    { time: '14:00', performance: 97, trains: 23 },
    { time: '16:00', performance: 99, trains: 25 },
    { time: '18:00', performance: 96, trains: 24 },
    { time: '20:00', performance: 93, trains: 19 },
  ];

  const statusData = [
    { name: 'Ready', value: 15, color: '#10B981' },
    { name: 'In Service', value: 8, color: '#3B82F6' },
    { name: 'Maintenance', value: 3, color: '#F59E0B' },
    { name: 'Standby', value: 4, color: '#6B7280' },
  ];

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Train Performance</h3>
          <p className="text-sm text-gray-600">Real-time performance metrics</p>
        </div>
        <div className="flex items-center space-x-2">
          <Activity className="h-5 w-5 text-blue-600" />
          <span className="text-sm font-medium text-gray-600">Live Data</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Performance Line Chart */}
        <div className="lg:col-span-2">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis 
                  dataKey="time" 
                  stroke="#6b7280"
                  fontSize={12}
                />
                <YAxis 
                  stroke="#6b7280"
                  fontSize={12}
                  domain={[90, 100]}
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
                  dataKey="performance" 
                  stroke="#3B82F6" 
                  strokeWidth={3}
                  dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: '#3B82F6', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Pie Chart */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium text-gray-900">Train Status Distribution</h4>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          {/* Legend */}
          <div className="space-y-2">
            {statusData.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item.color }}
                ></div>
                <span className="text-sm text-gray-600">{item.name}</span>
                <span className="text-sm font-medium text-gray-900 ml-auto">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-cyan-50 to-blue-100 rounded-xl p-4 shadow-lg">
          <div className="flex items-center">
            <TrendingUp className="h-5 w-5 text-cyan-600 mr-2" />
            <div>
              <p className="text-sm font-medium text-cyan-900">Peak Performance</p>
              <p className="text-2xl font-bold text-cyan-600">99%</p>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-emerald-50 to-green-100 rounded-xl p-4 shadow-lg">
          <div className="flex items-center">
            <Activity className="h-5 w-5 text-emerald-600 mr-2" />
            <div>
              <p className="text-sm font-medium text-emerald-900">Avg Response Time</p>
              <p className="text-2xl font-bold text-emerald-600">2.3s</p>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-violet-50 to-purple-100 rounded-xl p-4 shadow-lg">
          <div className="flex items-center">
            <TrendingUp className="h-5 w-5 text-violet-600 mr-2" />
            <div>
              <p className="text-sm font-medium text-violet-900">Efficiency Score</p>
              <p className="text-2xl font-bold text-violet-600">94.2</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrainStatusChart;
