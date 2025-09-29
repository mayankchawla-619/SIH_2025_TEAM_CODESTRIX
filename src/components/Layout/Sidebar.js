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
  Settings
} from 'lucide-react';

const Sidebar = ({ onClose }) => {
  const menuItems = [
    {
      name: 'Dashboard',
      path: '/dashboard',
      icon: LayoutDashboard,
      description: 'Overview & Analytics'
    },
    {
      name: 'Data Collection',
      path: '/data-collection',
      icon: Database,
      description: 'Job Cards & Certificates'
    },
    {
      name: 'Maintenance',
      path: '/maintenance',
      icon: Wrench,
      description: 'Reliability & Alerts'
    },
    {
      name: 'Operational Efficiency',
      path: '/operational-efficiency',
      icon: TrendingUp,
      description: 'Smart Bay Allocation'
    },
    {
      name: 'Commercial Alerts',
      path: '/commercial-alerts',
      icon: AlertTriangle,
      description: 'Strategic Notifications'
    },
    {
      name: 'AI Chatbot',
      path: '/ai-chatbot',
      icon: MessageSquare,
      description: 'RAG Assistant'
    },
    {
      name: 'Train Tracking',
      path: '/train-tracking',
      icon: MapPin,
      description: 'Live Monitoring'
    }
  ];

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Close button for mobile */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 lg:hidden">
        <h2 className="text-lg font-semibold text-gray-900">Navigation</h2>
        <button
          onClick={onClose}
          className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {menuItems.map((item, index) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <NavLink
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center px-3 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 text-white shadow-lg hover:shadow-xl'
                    : 'text-gray-700 hover:bg-gradient-to-r hover:from-pink-50 hover:via-purple-50 hover:to-cyan-50 hover:text-gray-900'
                }`
              }
            >
              <item.icon className="mr-3 h-5 w-5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="truncate">{item.name}</p>
                <p className={`text-xs truncate ${
                  window.location.pathname === item.path 
                    ? 'text-blue-100' 
                    : 'text-gray-500'
                }`}>
                  {item.description}
                </p>
              </div>
            </NavLink>
          </motion.div>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center space-x-3 p-3 bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg">
          <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-blue-600 rounded-lg flex items-center justify-center">
            <Train className="h-5 w-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900">KMRL Metro</p>
            <p className="text-xs text-gray-500">AI-Powered Operations</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
