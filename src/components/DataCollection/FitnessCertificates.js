import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, 
  Calendar, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Download,
  Eye,
  RefreshCw,
  FileCheck,
  XCircle
} from 'lucide-react';

const FitnessCertificates = () => {
  const [filterStatus, setFilterStatus] = useState('all');

  const certificates = [
    {
      id: 'FC-001',
      trainId: 'KM-024',
      type: 'Annual Safety Certificate',
      status: 'valid',
      issueDate: '2024-01-01',
      expiryDate: '2025-01-01',
      issuedBy: 'Safety Inspector John',
      lastInspection: '2024-01-15',
      nextInspection: '2024-07-15',
      validityDays: 180,
      requirements: ['Brake System', 'Electrical', 'Mechanical', 'Safety Equipment']
    },
    {
      id: 'FC-002',
      trainId: 'KM-018',
      type: 'Monthly Fitness Certificate',
      status: 'expiring-soon',
      issueDate: '2024-01-01',
      expiryDate: '2024-02-01',
      issuedBy: 'Maintenance Lead Sarah',
      lastInspection: '2024-01-15',
      nextInspection: '2024-01-25',
      validityDays: 5,
      requirements: ['Engine Check', 'Transmission', 'Hydraulics']
    },
    {
      id: 'FC-003',
      trainId: 'KM-012',
      type: 'Emergency Certificate',
      status: 'expired',
      issueDate: '2023-12-01',
      expiryDate: '2024-01-01',
      issuedBy: 'Emergency Inspector Mike',
      lastInspection: '2023-12-15',
      nextInspection: '2024-01-15',
      validityDays: -15,
      requirements: ['Emergency Systems', 'Communication', 'Evacuation']
    },
    {
      id: 'FC-004',
      trainId: 'KM-007',
      type: 'Comprehensive Certificate',
      status: 'valid',
      issueDate: '2024-01-10',
      expiryDate: '2024-04-10',
      issuedBy: 'Senior Inspector Lisa',
      lastInspection: '2024-01-10',
      nextInspection: '2024-02-10',
      validityDays: 90,
      requirements: ['Full System Check', 'Performance Test', 'Safety Audit']
    },
    {
      id: 'FC-005',
      trainId: 'KM-031',
      type: 'Pre-Service Certificate',
      status: 'pending',
      issueDate: '2024-01-16',
      expiryDate: '2024-01-23',
      issuedBy: 'Service Inspector David',
      lastInspection: '2024-01-16',
      nextInspection: '2024-01-20',
      validityDays: 7,
      requirements: ['Pre-Service Check', 'System Validation']
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'valid':
        return 'text-green-600 bg-green-100 border-green-200';
      case 'expiring-soon':
        return 'text-yellow-600 bg-yellow-100 border-yellow-200';
      case 'expired':
        return 'text-red-600 bg-red-100 border-red-200';
      case 'pending':
        return 'text-blue-600 bg-blue-100 border-blue-200';
      default:
        return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'valid':
        return <CheckCircle className="h-4 w-4" />;
      case 'expiring-soon':
        return <Clock className="h-4 w-4" />;
      case 'expired':
        return <XCircle className="h-4 w-4" />;
      case 'pending':
        return <RefreshCw className="h-4 w-4" />;
      default:
        return <Shield className="h-4 w-4" />;
    }
  };

  const getValidityColor = (days) => {
    if (days < 0) return 'text-red-600';
    if (days <= 7) return 'text-yellow-600';
    if (days <= 30) return 'text-orange-600';
    return 'text-green-600';
  };

  const filteredCertificates = certificates.filter(cert => 
    filterStatus === 'all' || cert.status === filterStatus
  );

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex items-center space-x-4">
            <h2 className="text-xl font-semibold text-gray-900">Fitness Certificates</h2>
            <div className="flex items-center space-x-2">
              <Shield className="h-5 w-5 text-blue-600" />
              <span className="text-sm text-gray-600">Safety Compliance</span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="valid">Valid</option>
              <option value="expiring-soon">Expiring Soon</option>
              <option value="expired">Expired</option>
              <option value="pending">Pending</option>
            </select>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <Download className="h-4 w-4" />
              <span>Export</span>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Certificates Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredCertificates.map((cert, index) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02, y: -2 }}
            className={`bg-white rounded-xl shadow-sm border-2 p-6 hover:shadow-md transition-all duration-200 ${getStatusColor(cert.status).split(' ')[2]}`}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-gray-600" />
                <span className="font-semibold text-gray-900">{cert.id}</span>
              </div>
              <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(cert.status)}`}>
                {getStatusIcon(cert.status)}
                <span className="capitalize">{cert.status.replace('-', ' ')}</span>
              </div>
            </div>

            {/* Train Info */}
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{cert.trainId}</h3>
              <p className="text-sm text-gray-600">{cert.type}</p>
            </div>

            {/* Validity Info */}
            <div className="mb-4 p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Validity</span>
                <span className={`text-sm font-bold ${getValidityColor(cert.validityDays)}`}>
                  {cert.validityDays < 0 ? `${Math.abs(cert.validityDays)} days overdue` : 
                   cert.validityDays === 0 ? 'Expires today' : 
                   `${cert.validityDays} days remaining`}
                </span>
              </div>
              <div className="text-xs text-gray-600">
                <p>Issued: {cert.issueDate}</p>
                <p>Expires: {cert.expiryDate}</p>
              </div>
            </div>

            {/* Inspector Info */}
            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-1">Issued by: {cert.issuedBy}</p>
              <p className="text-xs text-gray-500">
                Last inspection: {cert.lastInspection}
              </p>
            </div>

            {/* Requirements */}
            <div className="mb-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Requirements:</p>
              <div className="flex flex-wrap gap-1">
                {cert.requirements.map((req, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                  >
                    {req}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between">
              <div className="text-xs text-gray-500">
                Next inspection: {cert.nextInspection}
              </div>
              
              <div className="flex items-center space-x-2">
                <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                  <Eye className="h-4 w-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                  <FileCheck className="h-4 w-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                  <Download className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Certificate Status Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">
              {certificates.filter(cert => cert.status === 'valid').length}
            </p>
            <p className="text-sm text-gray-600">Valid Certificates</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-yellow-600">
              {certificates.filter(cert => cert.status === 'expiring-soon').length}
            </p>
            <p className="text-sm text-gray-600">Expiring Soon</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-red-600">
              {certificates.filter(cert => cert.status === 'expired').length}
            </p>
            <p className="text-sm text-gray-600">Expired</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">
              {certificates.filter(cert => cert.status === 'pending').length}
            </p>
            <p className="text-sm text-gray-600">Pending</p>
          </div>
        </div>
      </div>

      {/* Alert for Expiring Certificates */}
      {certificates.filter(cert => cert.status === 'expiring-soon' || cert.status === 'expired').length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 border border-red-200 rounded-xl p-4"
        >
          <div className="flex items-center space-x-2">
            <AlertTriangle className="h-5 w-5 text-red-600" />
            <h4 className="text-sm font-medium text-red-900">Action Required</h4>
          </div>
          <p className="text-sm text-red-700 mt-1">
            {certificates.filter(cert => cert.status === 'expired').length} certificates have expired and{' '}
            {certificates.filter(cert => cert.status === 'expiring-soon').length} are expiring soon. 
            Please take immediate action to renew them.
          </p>
        </motion.div>
      )}
    </div>
  );
};

export default FitnessCertificates;

