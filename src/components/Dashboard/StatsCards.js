import React from 'react';
import { motion } from 'framer-motion';
import { 
  Train, 
  Clock, 
  AlertTriangle, 
  CheckCircle, 
  TrendingUp,
  Users,
  Wrench,
  MapPin
} from 'lucide-react';

const StatsCards = () => {
  const stats = [
    {
      title: 'Active Trains',
      value: '24',
      change: '+2.5%',
      changeType: 'positive',
      icon: Train,
      color: 'from-cyan-400 to-blue-500',
      bgColor: 'bg-gradient-to-br from-cyan-50 to-blue-50',
      iconColor: 'text-cyan-600',
      borderColor: 'border-cyan-200'
    },
    {
      title: 'On-Time Performance',
      value: '96.8%',
      change: '+1.2%',
      changeType: 'positive',
      icon: Clock,
      color: 'from-emerald-400 to-green-500',
      bgColor: 'bg-gradient-to-br from-emerald-50 to-green-50',
      iconColor: 'text-emerald-600',
      borderColor: 'border-emerald-200'
    },
    {
      title: 'Active Alerts',
      value: '3',
      change: '-1',
      changeType: 'negative',
      icon: AlertTriangle,
      color: 'from-rose-400 to-red-500',
      bgColor: 'bg-gradient-to-br from-rose-50 to-red-50',
      iconColor: 'text-rose-600',
      borderColor: 'border-rose-200'
    },
    {
      title: 'Maintenance Completed',
      value: '18',
      change: '+5',
      changeType: 'positive',
      icon: CheckCircle,
      color: 'from-violet-400 to-purple-500',
      bgColor: 'bg-gradient-to-br from-violet-50 to-purple-50',
      iconColor: 'text-violet-600',
      borderColor: 'border-violet-200'
    },
    {
      title: 'Staff Available',
      value: '142',
      change: '+8',
      changeType: 'positive',
      icon: Users,
      color: 'from-amber-400 to-orange-500',
      bgColor: 'bg-gradient-to-br from-amber-50 to-orange-50',
      iconColor: 'text-amber-600',
      borderColor: 'border-amber-200'
    },
    {
      title: 'Bay Utilization',
      value: '78%',
      change: '+3.2%',
      changeType: 'positive',
      icon: Wrench,
      color: 'from-pink-400 to-rose-500',
      bgColor: 'bg-gradient-to-br from-pink-50 to-rose-50',
      iconColor: 'text-pink-600',
      borderColor: 'border-pink-200'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ scale: 1.02, y: -2 }}
          className={`${stat.bgColor} rounded-xl shadow-lg border ${stat.borderColor} p-6 hover:shadow-xl transition-all duration-300 backdrop-blur-sm`}
        >
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-600 mb-1">
                {stat.title}
              </p>
              <p className="text-2xl font-bold text-gray-900 mb-1">
                {stat.value}
              </p>
              <div className="flex items-center">
                <TrendingUp 
                  className={`h-4 w-4 mr-1 ${
                    stat.changeType === 'positive' ? 'text-green-500' : 'text-red-500'
                  }`} 
                />
                <span className={`text-sm font-medium ${
                  stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.change}
                </span>
                <span className="text-sm text-gray-500 ml-1">vs last week</span>
              </div>
            </div>
            <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center shadow-lg`}>
              <stat.icon className="h-6 w-6 text-white" />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default StatsCards;
