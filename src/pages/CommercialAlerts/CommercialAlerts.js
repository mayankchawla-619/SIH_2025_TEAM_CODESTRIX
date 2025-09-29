import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  AlertTriangle, 
  Bell, 
  TrendingUp, 
  Users, 
  Target, 
  Clock,
  CheckCircle,
  XCircle,
  Settings,
  Send,
  Filter
} from 'lucide-react';

const CommercialAlerts = () => {
  const [activeTab, setActiveTab] = useState('dashboards');

  const tabs = [
    { id: 'dashboards', name: 'Supervisor & Auditor Dashboards', icon: '📊' },
    { id: 'punctuality', name: 'Punctuality Focused Planning', icon: '⏰' },
    { id: 'advertising', name: 'Prioritizing Advertising Tray', icon: '📢' },
    { id: 'alerts', name: 'Strategic Alerts', icon: '🚨' }
  ];

  const supervisorData = [
    {
      id: 'DASH-001',
      title: 'Train Readiness Overview',
      status: 'excellent',
      value: '96.8%',
      change: '+2.1%',
      description: 'All trains ready for service',
      icon: CheckCircle,
      color: 'text-green-600'
    },
    {
      id: 'DASH-002',
      title: 'Cleaning & Detailing Status',
      status: 'good',
      value: '94.2%',
      change: '+1.5%',
      description: 'Minor delays in bay cleaning',
      icon: Target,
      color: 'text-blue-600'
    },
    {
      id: 'DASH-003',
      title: 'Branding & Contract Compliance',
      status: 'warning',
      value: '87.5%',
      change: '-1.2%',
      description: '2 contracts expiring soon',
      icon: AlertTriangle,
      color: 'text-yellow-600'
    },
    {
      id: 'DASH-004',
      title: 'Shunting Efficiency',
      status: 'excellent',
      value: '98.1%',
      change: '+3.2%',
      description: 'Optimal shunting operations',
      icon: TrendingUp,
      color: 'text-green-600'
    }
  ];

  const punctualityAlerts = [
    {
      id: 'PUNCT-001',
      train: 'KM-024',
      route: 'Aluva to Kochi Metro',
      scheduledTime: '14:30',
      actualTime: '14:32',
      delay: 2,
      reason: 'Passenger boarding delay',
      priority: 'low',
      status: 'resolved'
    },
    {
      id: 'PUNCT-002',
      train: 'KM-018',
      route: 'Kochi Metro to Pettah',
      scheduledTime: '15:15',
      actualTime: '15:20',
      delay: 5,
      reason: 'Signal failure',
      priority: 'medium',
      status: 'investigating'
    },
    {
      id: 'PUNCT-003',
      train: 'KM-012',
      route: 'Pettah to JLN Stadium',
      scheduledTime: '16:00',
      actualTime: '16:08',
      delay: 8,
      reason: 'Maintenance issue',
      priority: 'high',
      status: 'active'
    }
  ];

  const advertisingData = [
    {
      id: 'AD-001',
      advertiser: 'TechCorp Solutions',
      type: 'Digital Screens',
      value: 50000,
      status: 'active',
      expiryDate: '2024-06-30',
      performance: 94.2,
      priority: 'high'
    },
    {
      id: 'AD-002',
      advertiser: 'Fashion Brand',
      type: 'Train Wraps',
      value: 35000,
      status: 'expiring-soon',
      expiryDate: '2024-02-15',
      performance: 87.5,
      priority: 'high'
    },
    {
      id: 'AD-003',
      advertiser: 'Food Chain',
      type: 'Station Banners',
      value: 25000,
      status: 'pending',
      expiryDate: '2024-03-01',
      performance: 0,
      priority: 'medium'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'excellent':
        return 'text-green-600 bg-green-100';
      case 'good':
        return 'text-blue-600 bg-blue-100';
      case 'warning':
        return 'text-yellow-600 bg-yellow-100';
      case 'critical':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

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

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboards':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {supervisorData.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                      <item.icon className={`h-5 w-5 ${item.color}`} />
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                      {item.status}
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">{item.value}</h3>
                  <p className="text-sm text-gray-600 mb-2">{item.title}</p>
                  <p className="text-xs text-gray-500 mb-2">{item.description}</p>
                  <div className="flex items-center">
                    <span className={`text-sm font-medium ${item.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                      {item.change}
                    </span>
                    <span className="text-sm text-gray-500 ml-1">vs last week</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        );
      
      case 'punctuality':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Punctuality Alerts</h3>
              <div className="space-y-4">
                {punctualityAlerts.map((alert, index) => (
                  <motion.div
                    key={alert.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all duration-200"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Clock className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{alert.train}</h4>
                          <p className="text-sm text-gray-600">{alert.route}</p>
                        </div>
                      </div>
                      <div className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(alert.priority)}`}>
                        {alert.priority} priority
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div>
                        <p className="text-sm text-gray-600">Scheduled</p>
                        <p className="font-medium text-gray-900">{alert.scheduledTime}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Actual</p>
                        <p className="font-medium text-gray-900">{alert.actualTime}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Delay</p>
                        <p className="font-medium text-red-600">{alert.delay} min</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Status</p>
                        <p className="font-medium text-gray-900 capitalize">{alert.status}</p>
                      </div>
                    </div>
                    
                    <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-700">
                        <strong>Reason:</strong> {alert.reason}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        );
      
      case 'advertising':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Advertising Tray Priority</h3>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all"
                >
                  <Target className="h-4 w-4" />
                  <span>Optimize Priority</span>
                </motion.button>
              </div>
              
              <div className="space-y-4">
                {advertisingData.map((ad, index) => (
                  <motion.div
                    key={ad.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all duration-200"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                          <TrendingUp className="h-5 w-5 text-purple-600" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{ad.advertiser}</h4>
                          <p className="text-sm text-gray-600">{ad.type}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(ad.status)}`}>
                          {ad.status.replace('-', ' ')}
                        </div>
                        <div className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(ad.priority)}`}>
                          {ad.priority} priority
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div>
                        <p className="text-sm text-gray-600">Value</p>
                        <p className="font-medium text-gray-900">₹{ad.value.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Expiry</p>
                        <p className="font-medium text-gray-900">{ad.expiryDate}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Performance</p>
                        <p className="font-medium text-gray-900">{ad.performance}%</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                          <Send className="h-4 w-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                          <Settings className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        );
      
      default:
        return <div>Content for {activeTab}</div>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-xl shadow-sm p-6 border border-gray-200"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Commercial Strategic Alerts</h1>
            <p className="text-gray-600 mt-1">
              Strategic monitoring and commercial operations management
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Alert Status</p>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-red-600">3 Active Alerts</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-1"
      >
        <div className="flex flex-wrap gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <span className="text-lg">{tab.icon}</span>
              <span>{tab.name}</span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {renderContent()}
      </motion.div>
    </div>
  );
};

export default CommercialAlerts;

