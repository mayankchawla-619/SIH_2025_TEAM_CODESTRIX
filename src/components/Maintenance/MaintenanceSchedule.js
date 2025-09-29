import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  Clock, 
  Wrench, 
  CheckCircle, 
  AlertTriangle, 
  Plus,
  Edit,
  Trash2,
  Filter,
  Download
} from 'lucide-react';

const MaintenanceSchedule = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [filterStatus, setFilterStatus] = useState('all');

  const maintenanceSchedule = [
    {
      id: 'MS-001',
      trainId: 'KM-024',
      type: 'Routine Maintenance',
      scheduledDate: '2024-01-20',
      startTime: '08:00',
      endTime: '16:00',
      duration: '8 hours',
      status: 'scheduled',
      priority: 'medium',
      assignedTo: 'John Smith',
      bay: 'Bay A',
      description: 'Regular inspection and minor repairs'
    },
    {
      id: 'MS-002',
      trainId: 'KM-018',
      type: 'Emergency Repair',
      scheduledDate: '2024-01-18',
      startTime: '14:00',
      endTime: '22:00',
      duration: '8 hours',
      status: 'in-progress',
      priority: 'high',
      assignedTo: 'Sarah Johnson',
      bay: 'Bay B',
      description: 'Brake system repair and testing'
    },
    {
      id: 'MS-003',
      trainId: 'KM-012',
      type: 'Scheduled Service',
      scheduledDate: '2024-01-22',
      startTime: '06:00',
      endTime: '18:00',
      duration: '12 hours',
      status: 'pending',
      priority: 'low',
      assignedTo: 'Mike Wilson',
      bay: 'Bay C',
      description: 'Complete overhaul and system check'
    },
    {
      id: 'MS-004',
      trainId: 'KM-007',
      type: 'Safety Inspection',
      scheduledDate: '2024-01-16',
      startTime: '10:00',
      endTime: '14:00',
      duration: '4 hours',
      status: 'completed',
      priority: 'high',
      assignedTo: 'Lisa Brown',
      bay: 'Bay A',
      description: 'Comprehensive safety system inspection'
    },
    {
      id: 'MS-005',
      trainId: 'KM-031',
      type: 'Preventive Maintenance',
      scheduledDate: '2024-01-19',
      startTime: '12:00',
      endTime: '20:00',
      duration: '8 hours',
      status: 'scheduled',
      priority: 'medium',
      assignedTo: 'David Lee',
      bay: 'Bay D',
      description: 'Engine maintenance and oil change'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'scheduled':
        return 'text-blue-600 bg-blue-100';
      case 'in-progress':
        return 'text-yellow-600 bg-yellow-100';
      case 'completed':
        return 'text-green-600 bg-green-100';
      case 'pending':
        return 'text-gray-600 bg-gray-100';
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
      case 'scheduled':
        return <Calendar className="h-4 w-4" />;
      case 'in-progress':
        return <Clock className="h-4 w-4" />;
      case 'completed':
        return <CheckCircle className="h-4 w-4" />;
      case 'pending':
        return <AlertTriangle className="h-4 w-4" />;
      default:
        return <Wrench className="h-4 w-4" />;
    }
  };

  const filteredSchedule = maintenanceSchedule.filter(item => {
    const matchesDate = selectedDate === '' || item.scheduledDate === selectedDate;
    const matchesStatus = filterStatus === 'all' || item.status === filterStatus;
    return matchesDate && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Maintenance Schedule</h2>
            <p className="text-sm text-gray-600">Planned maintenance activities and scheduling</p>
          </div>
          
          <div className="flex items-center space-x-2">
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="scheduled">Scheduled</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
            </select>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all"
            >
              <Plus className="h-4 w-4" />
              <span>New Schedule</span>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-600">Total Scheduled</p>
            <Calendar className="h-5 w-5 text-blue-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{maintenanceSchedule.length}</p>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-600">In Progress</p>
            <Clock className="h-5 w-5 text-yellow-600" />
          </div>
          <p className="text-2xl font-bold text-yellow-600">
            {maintenanceSchedule.filter(item => item.status === 'in-progress').length}
          </p>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-600">Completed</p>
            <CheckCircle className="h-5 w-5 text-green-600" />
          </div>
          <p className="text-2xl font-bold text-green-600">
            {maintenanceSchedule.filter(item => item.status === 'completed').length}
          </p>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-600">Pending</p>
            <AlertTriangle className="h-5 w-5 text-gray-600" />
          </div>
          <p className="text-2xl font-bold text-gray-600">
            {maintenanceSchedule.filter(item => item.status === 'pending').length}
          </p>
        </div>
      </div>

      {/* Schedule List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Maintenance Activities</h3>
          <div className="flex items-center space-x-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <Filter className="h-4 w-4" />
              <span>Filter</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <Download className="h-4 w-4" />
              <span>Export</span>
            </motion.button>
          </div>
        </div>
        
        <div className="space-y-4">
          {filteredSchedule.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Wrench className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{item.id}</h4>
                    <p className="text-sm text-gray-600">{item.trainId} - {item.type}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                    {getStatusIcon(item.status)}
                    <span className="ml-1 capitalize">{item.status.replace('-', ' ')}</span>
                  </div>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(item.priority)}`}>
                    {item.priority} priority
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-3">
                <div>
                  <p className="text-sm text-gray-600">Date & Time</p>
                  <p className="font-medium text-gray-900">{item.scheduledDate} {item.startTime}-{item.endTime}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Duration</p>
                  <p className="font-medium text-gray-900">{item.duration}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Assigned To</p>
                  <p className="font-medium text-gray-900">{item.assignedTo}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Bay</p>
                  <p className="font-medium text-gray-900">{item.bay}</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-600">{item.description}</p>
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                    <Edit className="h-4 w-4" />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-red-600 transition-colors">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Calendar View */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Calendar View</h3>
        <div className="grid grid-cols-7 gap-2 mb-4">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="text-center text-sm font-medium text-gray-600 py-2">
              {day}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 31 }, (_, i) => i + 1).map(day => {
            const hasMaintenance = maintenanceSchedule.some(item => 
              item.scheduledDate === `2024-01-${day.toString().padStart(2, '0')}`
            );
            return (
              <div
                key={day}
                className={`h-12 flex items-center justify-center text-sm rounded-lg border ${
                  hasMaintenance 
                    ? 'bg-blue-100 border-blue-300 text-blue-700' 
                    : 'bg-gray-50 border-gray-200 text-gray-600'
                }`}
              >
                {day}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MaintenanceSchedule;

