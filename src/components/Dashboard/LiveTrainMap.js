import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Train, Navigation, Clock, Users, X } from 'lucide-react';

const LiveTrainMap = () => {
  const [selectedTrain, setSelectedTrain] = useState(null);

  // Mock train data
  const trains = [
    {
      id: 'KM-001',
      status: 'in-service',
      location: { lat: 9.9312, lng: 76.2673 },
      speed: 45,
      passengers: 120,
      nextStation: 'Aluva',
      eta: '2 min',
      color: 'bg-green-500'
    },
    {
      id: 'KM-002',
      status: 'in-service',
      location: { lat: 9.9252, lng: 76.2673 },
      speed: 38,
      passengers: 95,
      nextStation: 'Kochi Metro',
      eta: '5 min',
      color: 'bg-blue-500'
    },
    {
      id: 'KM-003',
      status: 'standby',
      location: { lat: 9.9202, lng: 76.2673 },
      speed: 0,
      passengers: 0,
      nextStation: 'Pettah',
      eta: '15 min',
      color: 'bg-yellow-500'
    },
    {
      id: 'KM-004',
      status: 'maintenance',
      location: { lat: 9.9152, lng: 76.2673 },
      speed: 0,
      passengers: 0,
      nextStation: 'JLN Stadium',
      eta: '30 min',
      color: 'bg-red-500'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'in-service':
        return 'text-green-600 bg-green-100';
      case 'standby':
        return 'text-yellow-600 bg-yellow-100';
      case 'maintenance':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Live Train Tracking</h3>
          <p className="text-sm text-gray-600">Real-time train positions and status</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm font-medium text-gray-600">Live</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map Placeholder */}
        <div className="lg:col-span-2">
          <div className="relative h-80 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg border border-gray-200 overflow-hidden">
            {/* Mock Map Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-indigo-200"></div>
            
            {/* Metro Line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-400 transform -translate-y-1/2"></div>
            
            {/* Station Markers */}
            {['Aluva', 'Kochi Metro', 'Pettah', 'JLN Stadium'].map((station, index) => (
              <div
                key={station}
                className="absolute top-1/2 transform -translate-y-1/2"
                style={{ left: `${20 + index * 20}%` }}
              >
                <div className="w-4 h-4 bg-white border-2 border-gray-400 rounded-full"></div>
                <div className="absolute top-6 left-1/2 transform -translate-x-1/2 text-xs font-medium text-gray-700 whitespace-nowrap">
                  {station}
                </div>
              </div>
            ))}
            
            {/* Train Markers */}
            {trains.map((train, index) => (
              <motion.div
                key={train.id}
                initial={{ x: 0 }}
                animate={{ 
                  x: train.status === 'in-service' ? `${20 + index * 20 + Math.random() * 10}%` : `${20 + index * 20}%`
                }}
                transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
                className="absolute top-1/2 transform -translate-y-1/2 -translate-x-1/2"
                onClick={() => setSelectedTrain(train)}
              >
                <div className={`w-6 h-6 ${train.color} rounded-full border-2 border-white shadow-lg cursor-pointer hover:scale-110 transition-transform`}>
                  <Train className="h-4 w-4 text-white m-1" />
                </div>
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-xs font-medium text-gray-700 bg-white px-2 py-1 rounded shadow-sm">
                  {train.id}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Train List */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-gray-900 mb-3">Active Trains</h4>
          {trains.map((train, index) => (
            <motion.div
              key={train.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-3 rounded-lg border cursor-pointer transition-all duration-200 ${
                selectedTrain?.id === train.id 
                  ? 'border-blue-300 bg-blue-50' 
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
              onClick={() => setSelectedTrain(train)}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 ${train.color} rounded-full`}></div>
                  <span className="text-sm font-medium text-gray-900">{train.id}</span>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(train.status)}`}>
                  {train.status.replace('-', ' ')}
                </span>
              </div>
              
              <div className="space-y-1 text-xs text-gray-600">
                <div className="flex items-center space-x-1">
                  <MapPin className="h-3 w-3" />
                  <span>Next: {train.nextStation}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="h-3 w-3" />
                  <span>ETA: {train.eta}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="h-3 w-3" />
                  <span>Passengers: {train.passengers}</span>
                </div>
                {train.speed > 0 && (
                  <div className="flex items-center space-x-1">
                    <Navigation className="h-3 w-3" />
                    <span>Speed: {train.speed} km/h</span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Selected Train Details */}
      {selectedTrain && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200"
        >
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-lg font-semibold text-gray-900">
              {selectedTrain.id} Details
            </h4>
            <button
              onClick={() => setSelectedTrain(null)}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-sm text-gray-600">Status</p>
              <p className="font-semibold text-gray-900 capitalize">
                {selectedTrain.status.replace('-', ' ')}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600">Next Station</p>
              <p className="font-semibold text-gray-900">{selectedTrain.nextStation}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600">ETA</p>
              <p className="font-semibold text-gray-900">{selectedTrain.eta}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600">Passengers</p>
              <p className="font-semibold text-gray-900">{selectedTrain.passengers}</p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default LiveTrainMap;
