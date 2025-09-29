import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Calendar, 
  UserPlus,
  Filter,
  Search,
  MapPin,
  Phone,
  Mail
} from 'lucide-react';

const StaffAvailability = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const staff = [
    {
      id: 'EMP-001',
      name: 'John Smith',
      role: 'Train Operator',
      department: 'Operations',
      status: 'available',
      shift: 'Morning (6 AM - 2 PM)',
      location: 'Aluva Station',
      phone: '+91 98765 43210',
      email: 'john.smith@kmrl.com',
      experience: '5 years',
      lastActive: '2 hours ago',
      nextShift: 'Tomorrow 6 AM'
    },
    {
      id: 'EMP-002',
      name: 'Sarah Johnson',
      role: 'Maintenance Engineer',
      department: 'Maintenance',
      status: 'busy',
      shift: 'Evening (2 PM - 10 PM)',
      location: 'Maintenance Bay',
      phone: '+91 98765 43211',
      email: 'sarah.johnson@kmrl.com',
      experience: '8 years',
      lastActive: '30 minutes ago',
      nextShift: 'Today 2 PM'
    },
    {
      id: 'EMP-003',
      name: 'Mike Wilson',
      role: 'Station Manager',
      department: 'Station Operations',
      status: 'available',
      shift: 'Day (8 AM - 4 PM)',
      location: 'Kochi Metro Station',
      phone: '+91 98765 43212',
      email: 'mike.wilson@kmrl.com',
      experience: '10 years',
      lastActive: '1 hour ago',
      nextShift: 'Today 8 AM'
    },
    {
      id: 'EMP-004',
      name: 'Lisa Brown',
      role: 'Safety Inspector',
      department: 'Safety',
      status: 'off-duty',
      shift: 'Night (10 PM - 6 AM)',
      location: 'Safety Office',
      phone: '+91 98765 43213',
      email: 'lisa.brown@kmrl.com',
      experience: '6 years',
      lastActive: '8 hours ago',
      nextShift: 'Tonight 10 PM'
    },
    {
      id: 'EMP-005',
      name: 'David Lee',
      role: 'Control Room Operator',
      department: 'Operations',
      status: 'available',
      shift: 'Rotating',
      location: 'Control Room',
      phone: '+91 98765 43214',
      email: 'david.lee@kmrl.com',
      experience: '4 years',
      lastActive: '15 minutes ago',
      nextShift: 'Current Shift'
    },
    {
      id: 'EMP-006',
      name: 'Emma Davis',
      role: 'Customer Service',
      department: 'Customer Relations',
      status: 'busy',
      shift: 'Day (9 AM - 5 PM)',
      location: 'Customer Service Desk',
      phone: '+91 98765 43215',
      email: 'emma.davis@kmrl.com',
      experience: '3 years',
      lastActive: '45 minutes ago',
      nextShift: 'Tomorrow 9 AM'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'available':
        return 'text-green-600 bg-green-100';
      case 'busy':
        return 'text-yellow-600 bg-yellow-100';
      case 'off-duty':
        return 'text-gray-600 bg-gray-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'available':
        return <CheckCircle className="h-4 w-4" />;
      case 'busy':
        return <Clock className="h-4 w-4" />;
      case 'off-duty':
        return <XCircle className="h-4 w-4" />;
      default:
        return <Users className="h-4 w-4" />;
    }
  };

  const filteredStaff = staff.filter(employee => {
    const matchesSearch = employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = filterDepartment === 'all' || employee.department === filterDepartment;
    const matchesStatus = filterStatus === 'all' || employee.status === filterStatus;
    return matchesSearch && matchesDepartment && matchesStatus;
  });

  const departmentStats = {
    'Operations': staff.filter(emp => emp.department === 'Operations').length,
    'Maintenance': staff.filter(emp => emp.department === 'Maintenance').length,
    'Station Operations': staff.filter(emp => emp.department === 'Station Operations').length,
    'Safety': staff.filter(emp => emp.department === 'Safety').length,
    'Customer Relations': staff.filter(emp => emp.department === 'Customer Relations').length
  };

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
                placeholder="Search staff..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <select
              value={filterDepartment}
              onChange={(e) => setFilterDepartment(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Departments</option>
              <option value="Operations">Operations</option>
              <option value="Maintenance">Maintenance</option>
              <option value="Station Operations">Station Operations</option>
              <option value="Safety">Safety</option>
              <option value="Customer Relations">Customer Relations</option>
            </select>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="available">Available</option>
              <option value="busy">Busy</option>
              <option value="off-duty">Off Duty</option>
            </select>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all"
          >
            <UserPlus className="h-4 w-4" />
            <span>Add Staff</span>
          </motion.button>
        </div>
      </div>

      {/* Department Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {Object.entries(departmentStats).map(([dept, count], index) => (
          <motion.div
            key={dept}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 text-center"
          >
            <p className="text-2xl font-bold text-gray-900">{count}</p>
            <p className="text-sm text-gray-600">{dept}</p>
          </motion.div>
        ))}
      </div>

      {/* Staff Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredStaff.map((employee, index) => (
          <motion.div
            key={employee.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02, y: -2 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-lg">
                    {employee.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{employee.name}</h3>
                  <p className="text-sm text-gray-600">{employee.role}</p>
                </div>
              </div>
              <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(employee.status)}`}>
                {getStatusIcon(employee.status)}
                <span className="capitalize">{employee.status.replace('-', ' ')}</span>
              </div>
            </div>

            {/* Details */}
            <div className="space-y-3 mb-4">
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-600">{employee.department}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-600">{employee.shift}</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-600">{employee.location}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-600">{employee.experience}</span>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-2 mb-4 p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-600">{employee.phone}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-600">{employee.email}</span>
              </div>
            </div>

            {/* Status Info */}
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>Last active: {employee.lastActive}</span>
              <span>Next: {employee.nextShift}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Staff Availability Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">{staff.length}</p>
            <p className="text-sm text-gray-600">Total Staff</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">
              {staff.filter(emp => emp.status === 'available').length}
            </p>
            <p className="text-sm text-gray-600">Available</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-yellow-600">
              {staff.filter(emp => emp.status === 'busy').length}
            </p>
            <p className="text-sm text-gray-600">Busy</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-600">
              {staff.filter(emp => emp.status === 'off-duty').length}
            </p>
            <p className="text-sm text-gray-600">Off Duty</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffAvailability;

