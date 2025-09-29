import React from 'react';
import { motion } from 'framer-motion';
import { 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Wrench,
  X,
  Bell
} from 'lucide-react';

const RecentAlerts = () => {
  const alerts = [
    {
      id: 1,
      type: 'warning',
      title: 'Maintenance Due',
      description: 'Train #KM-024 requires scheduled maintenance',
      time: '2 minutes ago',
      priority: 'high',
      icon: Wrench,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200'
    },
    {
      id: 2,
      type: 'success',
      title: 'Service Completed',
      description: 'Train #KM-018 maintenance completed successfully',
      time: '15 minutes ago',
      priority: 'medium',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200'
    },
    {
      id: 3,
      type: 'info',
      title: 'Schedule Update',
      description: 'Peak hour schedule adjusted for better efficiency',
      time: '1 hour ago',
      priority: 'low',
      icon: Clock,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200'
    },
    {
      id: 4,
      type: 'error',
      title: 'System Alert',
      description: 'Minor delay detected on Line 1 - investigating',
      time: '2 hours ago',
      priority: 'high',
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200'
    }
  ];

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

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Bell className="h-5 w-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">Recent Alerts</h3>
        </div>
        <span className="text-sm text-gray-500">Live Updates</span>
      </div>

      <div className="space-y-3">
        {alerts.map((alert, index) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className={`p-4 rounded-lg border-l-4 ${alert.borderColor} ${alert.bgColor} hover:shadow-md transition-all duration-200`}
          >
            <div className="flex items-start space-x-3">
              <div className={`p-2 rounded-full ${alert.bgColor}`}>
                <alert.icon className={`h-4 w-4 ${alert.color}`} />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-medium text-gray-900">
                    {alert.title}
                  </h4>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(alert.priority)}`}>
                    {alert.priority}
                  </span>
                </div>
                
                <p className="text-sm text-gray-600 mt-1">
                  {alert.description}
                </p>
                
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-gray-500">
                    {alert.time}
                  </span>
                  <button className="text-gray-400 hover:text-gray-600 transition-colors">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <button className="w-full text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors">
          View All Alerts
        </button>
      </div>
    </div>
  );
};

export default RecentAlerts;

