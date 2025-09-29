import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Edit, 
  CheckCircle, 
  Clock, 
  AlertTriangle,
  FileText,
  Calendar,
  User
} from 'lucide-react';

const JobCardStatus = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const jobCards = [
    {
      id: 'JC-001',
      trainId: 'KM-024',
      type: 'Routine Maintenance',
      status: 'completed',
      priority: 'medium',
      assignedTo: 'John Smith',
      startDate: '2024-01-15',
      endDate: '2024-01-16',
      description: 'Regular inspection and minor repairs',
      progress: 100
    },
    {
      id: 'JC-002',
      trainId: 'KM-018',
      type: 'Emergency Repair',
      status: 'in-progress',
      priority: 'high',
      assignedTo: 'Sarah Johnson',
      startDate: '2024-01-16',
      endDate: '2024-01-18',
      description: 'Brake system repair and testing',
      progress: 65
    },
    {
      id: 'JC-003',
      trainId: 'KM-012',
      type: 'Scheduled Service',
      status: 'pending',
      priority: 'low',
      assignedTo: 'Mike Wilson',
      startDate: '2024-01-20',
      endDate: '2024-01-22',
      description: 'Complete overhaul and system check',
      progress: 0
    },
    {
      id: 'JC-004',
      trainId: 'KM-007',
      type: 'Safety Inspection',
      status: 'completed',
      priority: 'high',
      assignedTo: 'Lisa Brown',
      startDate: '2024-01-14',
      endDate: '2024-01-15',
      description: 'Comprehensive safety system inspection',
      progress: 100
    },
    {
      id: 'JC-005',
      trainId: 'KM-031',
      type: 'Preventive Maintenance',
      status: 'in-progress',
      priority: 'medium',
      assignedTo: 'David Lee',
      startDate: '2024-01-17',
      endDate: '2024-01-19',
      description: 'Engine maintenance and oil change',
      progress: 40
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-100';
      case 'in-progress':
        return 'text-blue-600 bg-blue-100';
      case 'pending':
        return 'text-yellow-600 bg-yellow-100';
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

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4" />;
      case 'in-progress':
        return <Clock className="h-4 w-4" />;
      case 'pending':
        return <AlertTriangle className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const filteredCards = jobCards.filter(card => {
    const matchesSearch = card.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         card.trainId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         card.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || card.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search job cards..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <Download className="h-4 w-4" />
              <span>Export</span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all"
            >
              <Plus className="h-4 w-4" />
              <span>New Job Card</span>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Job Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredCards.map((card, index) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02, y: -2 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <FileText className="h-5 w-5 text-gray-600" />
                <span className="font-semibold text-gray-900">{card.id}</span>
              </div>
              <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(card.status)}`}>
                {getStatusIcon(card.status)}
                <span className="capitalize">{card.status.replace('-', ' ')}</span>
              </div>
            </div>

            {/* Train Info */}
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{card.trainId}</h3>
              <p className="text-sm text-gray-600">{card.type}</p>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-600 mb-4">{card.description}</p>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Progress</span>
                <span className="text-sm text-gray-600">{card.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-500 ${
                    card.progress === 100 ? 'bg-green-500' : 
                    card.progress > 50 ? 'bg-blue-500' : 'bg-yellow-500'
                  }`}
                  style={{ width: `${card.progress}%` }}
                ></div>
              </div>
            </div>

            {/* Details */}
            <div className="space-y-2 mb-4">
              <div className="flex items-center space-x-2">
                <User className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-600">{card.assignedTo}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-600">
                  {card.startDate} - {card.endDate}
                </span>
              </div>
            </div>

            {/* Priority and Actions */}
            <div className="flex items-center justify-between">
              <div className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(card.priority)}`}>
                {card.priority} priority
              </div>
              
              <div className="flex items-center space-x-2">
                <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                  <Edit className="h-4 w-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                  <Filter className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Summary Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">{jobCards.length}</p>
            <p className="text-sm text-gray-600">Total Job Cards</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">
              {jobCards.filter(card => card.status === 'completed').length}
            </p>
            <p className="text-sm text-gray-600">Completed</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">
              {jobCards.filter(card => card.status === 'in-progress').length}
            </p>
            <p className="text-sm text-gray-600">In Progress</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-yellow-600">
              {jobCards.filter(card => card.status === 'pending').length}
            </p>
            <p className="text-sm text-gray-600">Pending</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobCardStatus;

