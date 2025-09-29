import React from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Wrench, 
  AlertTriangle, 
  FileText, 
  Users, 
  Settings,
  Train,
  Clock,
  MapPin
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const QuickActions = () => {
  const navigate = useNavigate();

  const actions = [
    {
      title: 'Add New Train',
      description: 'Register a new train in the system',
      icon: Plus,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
      onClick: () => navigate('/data-collection')
    },
    {
      title: 'Schedule Maintenance',
      description: 'Plan maintenance activities',
      icon: Wrench,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600',
      onClick: () => navigate('/maintenance')
    },
    {
      title: 'Create Alert',
      description: 'Send system-wide notifications',
      icon: AlertTriangle,
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-50',
      iconColor: 'text-red-600',
      onClick: () => navigate('/commercial-alerts')
    },
    {
      title: 'Generate Report',
      description: 'Create operational reports',
      icon: FileText,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600',
      onClick: () => console.log('Generate Report')
    },
    {
      title: 'Staff Management',
      description: 'Manage staff schedules',
      icon: Users,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600',
      onClick: () => navigate('/operational-efficiency')
    },
    {
      title: 'System Settings',
      description: 'Configure system parameters',
      icon: Settings,
      color: 'from-gray-500 to-gray-600',
      bgColor: 'bg-gray-50',
      iconColor: 'text-gray-600',
      onClick: () => console.log('System Settings')
    }
  ];

  const quickStats = [
    {
      label: 'Active Trains',
      value: '24',
      icon: Train,
      color: 'text-blue-600'
    },
    {
      label: 'Next Departure',
      value: '2 min',
      icon: Clock,
      color: 'text-green-600'
    },
    {
      label: 'Stations',
      value: '16',
      icon: MapPin,
      color: 'text-purple-600'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
        <div className="grid grid-cols-3 gap-4">
          {quickStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <stat.icon className={`h-6 w-6 ${stat.color} mx-auto mb-2`} />
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 gap-3">
          {actions.map((action, index) => (
            <motion.button
              key={action.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.98 }}
              onClick={action.onClick}
              className="flex items-center p-3 rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-200 text-left group"
            >
              <div className={`w-10 h-10 ${action.bgColor} rounded-lg flex items-center justify-center mr-3 group-hover:scale-110 transition-transform`}>
                <action.icon className={`h-5 w-5 ${action.iconColor}`} />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-medium text-gray-900 group-hover:text-gray-700">
                  {action.title}
                </h4>
                <p className="text-xs text-gray-600 group-hover:text-gray-500">
                  {action.description}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Emergency Actions */}
      <div className="bg-red-50 rounded-xl border border-red-200 p-4">
        <h4 className="text-sm font-medium text-red-900 mb-2">Emergency Actions</h4>
        <div className="space-y-2">
          <button className="w-full text-left text-sm text-red-700 hover:text-red-800 hover:bg-red-100 p-2 rounded transition-colors">
            🚨 Emergency Stop All Trains
          </button>
          <button className="w-full text-left text-sm text-red-700 hover:text-red-800 hover:bg-red-100 p-2 rounded transition-colors">
            📢 Broadcast Emergency Alert
          </button>
          <button className="w-full text-left text-sm text-red-700 hover:text-red-800 hover:bg-red-100 p-2 rounded transition-colors">
            🆘 Contact Emergency Services
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;

