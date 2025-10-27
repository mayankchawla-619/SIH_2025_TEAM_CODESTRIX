import React from 'react';
import { motion } from 'framer-motion';
import { 
  Train, 
  Clock, 
  AlertTriangle, 
  CheckCircle, 
  TrendingUp,
  Users,
  Wrench
} from 'lucide-react';

const StatsCards = () => {
  const stats = [
    {
      title: 'Active Trains',
      value: '24',
      change: '+2.5%',
      changeType: 'positive',
      icon: Train,
      gradient: 'from-primary-500 to-primary-600',
      bgGradient: 'from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20',
      iconBg: 'bg-primary-100 dark:bg-primary-900/30',
      iconColor: 'text-primary-600 dark:text-primary-400',
      borderColor: 'border-primary-200 dark:border-primary-700'
    },
    {
      title: 'On-Time Performance',
      value: '96.8%',
      change: '+1.2%',
      changeType: 'positive',
      icon: Clock,
      gradient: 'from-accent-500 to-accent-600',
      bgGradient: 'from-accent-50 to-accent-100 dark:from-accent-900/20 dark:to-accent-800/20',
      iconBg: 'bg-accent-100 dark:bg-accent-900/30',
      iconColor: 'text-accent-600 dark:text-accent-400',
      borderColor: 'border-accent-200 dark:border-accent-700'
    },
    {
      title: 'Active Alerts',
      value: '3',
      change: '-1',
      changeType: 'negative',
      icon: AlertTriangle,
      gradient: 'from-red-500 to-red-600',
      bgGradient: 'from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20',
      iconBg: 'bg-red-100 dark:bg-red-900/30',
      iconColor: 'text-red-600 dark:text-red-400',
      borderColor: 'border-red-200 dark:border-red-700'
    },
    {
      title: 'Maintenance Completed',
      value: '18',
      change: '+5',
      changeType: 'positive',
      icon: CheckCircle,
      gradient: 'from-secondary-500 to-secondary-600',
      bgGradient: 'from-secondary-50 to-secondary-100 dark:from-secondary-900/20 dark:to-secondary-800/20',
      iconBg: 'bg-secondary-100 dark:bg-secondary-900/30',
      iconColor: 'text-secondary-600 dark:text-secondary-400',
      borderColor: 'border-secondary-200 dark:border-secondary-700'
    },
    {
      title: 'Staff Available',
      value: '142',
      change: '+8',
      changeType: 'positive',
      icon: Users,
      gradient: 'from-metro-orange to-metro-yellow',
      bgGradient: 'from-yellow-50 to-orange-100 dark:from-yellow-900/20 dark:to-orange-800/20',
      iconBg: 'bg-yellow-100 dark:bg-yellow-900/30',
      iconColor: 'text-yellow-600 dark:text-yellow-400',
      borderColor: 'border-yellow-200 dark:border-yellow-700'
    },
    {
      title: 'Bay Utilization',
      value: '78%',
      change: '+3.2%',
      changeType: 'positive',
      icon: Wrench,
      gradient: 'from-metro-pink to-metro-purple',
      bgGradient: 'from-pink-50 to-purple-100 dark:from-pink-900/20 dark:to-purple-800/20',
      iconBg: 'bg-pink-100 dark:bg-pink-900/30',
      iconColor: 'text-pink-600 dark:text-pink-400',
      borderColor: 'border-pink-200 dark:border-pink-700'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ scale: 1.02, y: -4 }}
          className={`bg-gradient-to-br ${stat.bgGradient} rounded-2xl shadow-soft border ${stat.borderColor} p-6 hover:shadow-medium transition-all duration-300 backdrop-blur-sm group`}
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 ${stat.iconBg} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
              <stat.icon className={`h-6 w-6 ${stat.iconColor}`} />
            </div>
            <div className={`w-8 h-8 bg-gradient-to-br ${stat.gradient} rounded-lg flex items-center justify-center shadow-medium`}>
              <TrendingUp 
                className={`h-4 w-4 ${
                  stat.changeType === 'positive' ? 'text-white' : 'text-white'
                }`} 
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <p className="text-sm font-medium text-surface-600 dark:text-surface-400">
              {stat.title}
            </p>
            <p className="text-2xl font-bold text-surface-900 dark:text-surface-50">
              {stat.value}
            </p>
            <div className="flex items-center">
              <span className={`text-sm font-medium ${
                stat.changeType === 'positive' ? 'text-accent-600 dark:text-accent-400' : 'text-red-600 dark:text-red-400'
              }`}>
                {stat.change}
              </span>
              <span className="text-sm text-surface-500 dark:text-surface-400 ml-2">vs last week</span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default StatsCards;
