import React from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Database, 
  Wrench, 
  TrendingUp, 
  AlertTriangle, 
  MessageSquare, 
  MapPin,
  X,
  Train,
  ChevronRight
} from 'lucide-react';

const Sidebar = ({ onClose }) => {
  const menuItems = [
    {
      name: 'Dashboard',
      path: '/dashboard',
      icon: LayoutDashboard,
      description: 'Overview & Analytics',
      color: 'from-primary-500 to-primary-600'
    },
    {
      name: 'Data Collection',
      path: '/data-collection',
      icon: Database,
      description: 'Job Cards & Certificates',
      color: 'from-secondary-500 to-secondary-600'
    },
    {
      name: 'Maintenance',
      path: '/maintenance',
      icon: Wrench,
      description: 'Reliability & Alerts',
      color: 'from-accent-500 to-accent-600'
    },
    {
      name: 'Operational Efficiency',
      path: '/operational-efficiency',
      icon: TrendingUp,
      description: 'Smart Bay Allocation',
      color: 'from-metro-orange to-metro-yellow'
    },
    {
      name: 'Commercial Alerts',
      path: '/commercial-alerts',
      icon: AlertTriangle,
      description: 'Strategic Notifications',
      color: 'from-metro-red to-metro-pink'
    },
    {
      name: 'AI Chatbot',
      path: '/ai-chatbot',
      icon: MessageSquare,
      description: 'RAG Assistant',
      color: 'from-metro-purple to-metro-indigo'
    },
    {
      name: 'Train Tracking',
      path: '/train-tracking',
      icon: MapPin,
      description: 'Live Monitoring',
      color: 'from-metro-cyan to-metro-blue'
    }
  ];

  return (
    <div className="h-full flex flex-col bg-white/95 backdrop-blur-xl dark:bg-surface-900/95">
      {/* Close button for mobile */}
      <div className="flex items-center justify-between p-6 border-b border-surface-200/50 dark:border-surface-700/50 lg:hidden">
        <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-50">Navigation</h2>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onClose}
          className="p-2 rounded-xl text-surface-600 hover:text-surface-900 hover:bg-surface-100 dark:text-surface-400 dark:hover:text-surface-50 dark:hover:bg-surface-800 transition-all duration-200"
        >
          <X className="h-5 w-5" />
        </motion.button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-6 py-6 space-y-2 overflow-y-auto">
        {menuItems.map((item, index) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1, duration: 0.3 }}
          >
            <NavLink
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center px-4 py-4 rounded-2xl text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? `bg-gradient-to-r ${item.color} text-white shadow-medium hover:shadow-glow`
                    : 'text-surface-700 hover:bg-surface-100 dark:text-surface-300 dark:hover:bg-surface-800 hover:text-surface-900 dark:hover:text-surface-50'
                }`
              }
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mr-4 transition-all duration-300 ${
                window.location.pathname === item.path 
                  ? 'bg-white/20' 
                  : 'bg-surface-100 dark:bg-surface-800 group-hover:bg-surface-200 dark:group-hover:bg-surface-700'
              }`}>
                <item.icon className={`h-5 w-5 ${
                  window.location.pathname === item.path 
                    ? 'text-white' 
                    : 'text-surface-600 dark:text-surface-400 group-hover:text-surface-900 dark:group-hover:text-surface-50'
                }`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="truncate font-semibold">{item.name}</p>
                <p className={`text-xs truncate transition-colors duration-300 ${
                  window.location.pathname === item.path 
                    ? 'text-white/80' 
                    : 'text-surface-500 dark:text-surface-400 group-hover:text-surface-700 dark:group-hover:text-surface-300'
                }`}>
                  {item.description}
                </p>
              </div>
              {window.location.pathname === item.path && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  <ChevronRight className="h-4 w-4 text-white/80" />
                </motion.div>
              )}
            </NavLink>
          </motion.div>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-6 border-t border-surface-200/50 dark:border-surface-700/50">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="flex items-center space-x-4 p-4 bg-gradient-to-r from-surface-50 to-primary-50 dark:from-surface-800 dark:to-primary-900/20 rounded-2xl border border-surface-200/50 dark:border-surface-700/50"
        >
          <div className="w-12 h-12 bg-gradient-to-br from-metro-red to-metro-blue rounded-2xl flex items-center justify-center shadow-medium">
            <Train className="h-6 w-6 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-surface-900 dark:text-surface-50">KMRL Metro</p>
            <p className="text-xs text-surface-600 dark:text-surface-400">AI-Powered Operations</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Sidebar;
