import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  RefreshCw,
  Settings,
  FileCheck,
  Zap,
  Activity
} from 'lucide-react';

const AutoCheckCertificates = () => {
  const [isChecking, setIsChecking] = useState(false);

  const certificates = [
    {
      id: 'CERT-001',
      trainId: 'KM-024',
      type: 'Safety Certificate',
      status: 'valid',
      expiryDate: '2024-06-30',
      lastChecked: '2024-01-15',
      nextCheck: '2024-02-15',
      autoCheck: true,
      confidence: 98.5
    },
    {
      id: 'CERT-002',
      trainId: 'KM-018',
      type: 'Fitness Certificate',
      status: 'expiring-soon',
      expiryDate: '2024-02-15',
      lastChecked: '2024-01-10',
      nextCheck: '2024-01-25',
      autoCheck: true,
      confidence: 94.2
    },
    {
      id: 'CERT-003',
      trainId: 'KM-012',
      type: 'Maintenance Certificate',
      status: 'valid',
      expiryDate: '2024-08-20',
      lastChecked: '2024-01-12',
      nextCheck: '2024-02-12',
      autoCheck: true,
      confidence: 99.1
    },
    {
      id: 'CERT-004',
      trainId: 'KM-007',
      type: 'Emergency Certificate',
      status: 'expired',
      expiryDate: '2024-01-10',
      lastChecked: '2024-01-05',
      nextCheck: '2024-01-20',
      autoCheck: false,
      confidence: 0
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'valid':
        return 'text-green-600 bg-green-100';
      case 'expiring-soon':
        return 'text-yellow-600 bg-yellow-100';
      case 'expired':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'valid':
        return <CheckCircle className="h-4 w-4" />;
      case 'expiring-soon':
        return <Clock className="h-4 w-4" />;
      case 'expired':
        return <AlertTriangle className="h-4 w-4" />;
      default:
        return <Shield className="h-4 w-4" />;
    }
  };

  const handleAutoCheck = () => {
    setIsChecking(true);
    setTimeout(() => {
      setIsChecking(false);
    }, 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Auto Check Certificates</h2>
            <p className="text-sm text-gray-600">AI-powered automatic certificate validation</p>
          </div>
          
          <div className="flex items-center space-x-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAutoCheck}
              disabled={isChecking}
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all disabled:opacity-50"
            >
              {isChecking ? (
                <RefreshCw className="h-4 w-4 animate-spin" />
              ) : (
                <Zap className="h-4 w-4" />
              )}
              <span>{isChecking ? 'Checking...' : 'Run Auto Check'}</span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <Settings className="h-4 w-4" />
              <span>Settings</span>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-600">Total Certificates</p>
            <Shield className="h-5 w-5 text-blue-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{certificates.length}</p>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-600">Valid</p>
            <CheckCircle className="h-5 w-5 text-green-600" />
          </div>
          <p className="text-2xl font-bold text-green-600">
            {certificates.filter(cert => cert.status === 'valid').length}
          </p>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-600">Expiring Soon</p>
            <Clock className="h-5 w-5 text-yellow-600" />
          </div>
          <p className="text-2xl font-bold text-yellow-600">
            {certificates.filter(cert => cert.status === 'expiring-soon').length}
          </p>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-600">Auto Check Rate</p>
            <Activity className="h-5 w-5 text-purple-600" />
          </div>
          <p className="text-2xl font-bold text-purple-600">
            {Math.round((certificates.filter(cert => cert.autoCheck).length / certificates.length) * 100)}%
          </p>
        </div>
      </div>

      {/* Certificates List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Certificate Status</h3>
        <div className="space-y-4">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FileCheck className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{cert.id}</h4>
                    <p className="text-sm text-gray-600">{cert.trainId} - {cert.type}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(cert.status)}`}>
                    {getStatusIcon(cert.status)}
                    <span className="capitalize">{cert.status.replace('-', ' ')}</span>
                  </div>
                  {cert.autoCheck && (
                    <div className="flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-600">
                      <Activity className="h-3 w-3" />
                      <span>Auto</span>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Expiry Date</p>
                  <p className="font-medium text-gray-900">{cert.expiryDate}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Last Checked</p>
                  <p className="font-medium text-gray-900">{cert.lastChecked}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Next Check</p>
                  <p className="font-medium text-gray-900">{cert.nextCheck}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Confidence</p>
                  <p className="font-medium text-gray-900">{cert.confidence}%</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* AI Status */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Zap className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">AI Auto-Check Engine</h3>
            <p className="text-sm text-gray-600">Machine learning-powered certificate validation</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">98.5%</p>
            <p className="text-sm text-gray-600">Accuracy Rate</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-600">2.1s</p>
            <p className="text-sm text-gray-600">Avg Check Time</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">24/7</p>
            <p className="text-sm text-gray-600">Monitoring Active</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AutoCheckCertificates;

