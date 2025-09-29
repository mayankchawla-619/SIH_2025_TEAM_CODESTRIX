import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  Train, 
  Navigation, 
  Clock, 
  Users, 
  AlertTriangle,
  RefreshCw,
  Filter,
  Layers,
  Satellite,
  Maximize2
} from 'lucide-react';

const TrainTracking = () => {
  const [mapView, setMapView] = useState('satellite');
  const [selectedTrain, setSelectedTrain] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Mock train data
  const trains = [
    {
      id: 'KM-001',
      name: 'Aluva Express',
      status: 'in-service',
      speed: 45,
      passengers: 120,
      capacity: 200,
      location: { lat: 9.9312, lng: 76.2673 },
      nextStation: 'Kochi Metro',
      eta: '2 min',
      delay: 0,
      route: 'Line 1',
      color: 'bg-gradient-to-r from-emerald-400 to-green-500'
    },
    {
      id: 'KM-002',
      name: 'Kochi Metro',
      status: 'in-service',
      speed: 38,
      passengers: 95,
      capacity: 200,
      location: { lat: 9.9252, lng: 76.2673 },
      nextStation: 'Pettah',
      eta: '5 min',
      delay: 2,
      route: 'Line 1',
      color: 'bg-gradient-to-r from-cyan-400 to-blue-500'
    },
    {
      id: 'KM-003',
      name: 'Pettah Local',
      status: 'standby',
      speed: 0,
      passengers: 0,
      capacity: 200,
      location: { lat: 9.9202, lng: 76.2673 },
      nextStation: 'JLN Stadium',
      eta: '15 min',
      delay: 0,
      route: 'Line 1',
      color: 'bg-gradient-to-r from-amber-400 to-yellow-500'
    },
    {
      id: 'KM-004',
      name: 'JLN Stadium',
      status: 'maintenance',
      speed: 0,
      passengers: 0,
      capacity: 200,
      location: { lat: 9.9152, lng: 76.2673 },
      nextStation: 'Kaloor',
      eta: '30 min',
      delay: 0,
      route: 'Line 1',
      color: 'bg-gradient-to-r from-rose-400 to-red-500'
    }
  ];

  const stations = [
    { name: 'Aluva', lat: 9.9312, lng: 76.2673, passengers: 450 },
    { name: 'Kochi Metro', lat: 9.9252, lng: 76.2673, passengers: 320 },
    { name: 'Pettah', lat: 9.9202, lng: 76.2673, passengers: 280 },
    { name: 'JLN Stadium', lat: 9.9152, lng: 76.2673, passengers: 380 },
    { name: 'Kaloor', lat: 9.9102, lng: 76.2673, passengers: 290 }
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

  const getStatusIcon = (status) => {
    switch (status) {
      case 'in-service':
        return <Navigation className="h-4 w-4" />;
      case 'standby':
        return <Clock className="h-4 w-4" />;
      case 'maintenance':
        return <AlertTriangle className="h-4 w-4" />;
      default:
        return <Train className="h-4 w-4" />;
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 2000);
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
            <h1 className="text-3xl font-bold text-gray-900">Live Train Tracking</h1>
            <p className="text-gray-600 mt-1">
              Real-time monitoring of KMRL Metro trains and stations
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm text-gray-500">Last updated</p>
              <p className="text-lg font-semibold text-gray-900">
                {new Date().toLocaleTimeString()}
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`h-5 w-5 ${isRefreshing ? 'animate-spin' : ''}`} />
            </motion.button>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Map */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Metro Network Map</h3>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setMapView('satellite')}
                  className={`p-2 rounded-lg transition-colors ${
                    mapView === 'satellite' ? 'bg-blue-100 text-blue-600' : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  <Satellite className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setMapView('standard')}
                  className={`p-2 rounded-lg transition-colors ${
                    mapView === 'standard' ? 'bg-blue-100 text-blue-600' : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  <Layers className="h-4 w-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg transition-colors">
                  <Maximize2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Mock Map */}
            <div className="relative h-96 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg border border-gray-200 overflow-hidden">
              {/* Map Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-indigo-200"></div>
              
              {/* Metro Line */}
              <div className="absolute top-1/2 left-0 right-0 h-2 bg-gray-400 transform -translate-y-1/2"></div>
              
              {/* Stations */}
              {stations.map((station, index) => (
                <div
                  key={station.name}
                  className="absolute top-1/2 transform -translate-y-1/2"
                  style={{ left: `${15 + index * 20}%` }}
                >
                  <div className="w-6 h-6 bg-white border-2 border-gray-400 rounded-full flex items-center justify-center shadow-lg">
                    <MapPin className="h-3 w-3 text-gray-600" />
                  </div>
                  <div className="absolute top-8 left-1/2 transform -translate-x-1/2 text-xs font-medium text-gray-700 whitespace-nowrap bg-white px-2 py-1 rounded shadow-sm">
                    {station.name}
                  </div>
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-xs text-gray-500 bg-white px-1 py-0.5 rounded">
                    {station.passengers}
                  </div>
                </div>
              ))}
              
              {/* Trains */}
              {trains.map((train, index) => (
                <motion.div
                  key={train.id}
                  initial={{ x: 0 }}
                  animate={{ 
                    x: train.status === 'in-service' ? `${15 + index * 20 + Math.random() * 10}%` : `${15 + index * 20}%`
                  }}
                  transition={{ duration: 3, repeat: Infinity, repeatType: 'reverse' }}
                  className="absolute top-1/2 transform -translate-y-1/2 -translate-x-1/2"
                  onClick={() => setSelectedTrain(train)}
                >
                  <div className={`w-8 h-8 ${train.color} rounded-full border-2 border-white shadow-lg cursor-pointer hover:scale-110 transition-transform flex items-center justify-center`}>
                    <Train className="h-4 w-4 text-white" />
                  </div>
                  <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 text-xs font-medium text-gray-700 bg-white px-2 py-1 rounded shadow-sm whitespace-nowrap">
                    {train.id}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Map Controls */}
            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">In Service</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Standby</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-gradient-to-r from-rose-400 to-red-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Maintenance</span>
                </div>
              </div>
              <div className="text-sm text-gray-500">
                {mapView === 'satellite' ? 'Satellite View' : 'Standard View'}
              </div>
            </div>
          </div>
        </div>

        {/* Train List */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Active Trains</h3>
            <div className="space-y-3">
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
                      <div className={`w-3 h-3 ${train.color} rounded-full shadow-sm`}></div>
                      <span className="text-sm font-medium text-gray-900">{train.id}</span>
                    </div>
                    <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(train.status)}`}>
                      {getStatusIcon(train.status)}
                      <span className="capitalize">{train.status.replace('-', ' ')}</span>
                    </div>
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
                      <span>{train.passengers}/{train.capacity}</span>
                    </div>
                    {train.speed > 0 && (
                      <div className="flex items-center space-x-1">
                        <Navigation className="h-3 w-3" />
                        <span>{train.speed} km/h</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Active Trains</span>
                <span className="text-sm font-medium text-gray-900">
                  {trains.filter(t => t.status === 'in-service').length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Total Passengers</span>
                <span className="text-sm font-medium text-gray-900">
                  {trains.reduce((acc, train) => acc + train.passengers, 0)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Avg Speed</span>
                <span className="text-sm font-medium text-gray-900">
                  {Math.round(trains.filter(t => t.speed > 0).reduce((acc, train) => acc + train.speed, 0) / trains.filter(t => t.speed > 0).length)} km/h
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Delays</span>
                <span className="text-sm font-medium text-gray-900">
                  {trains.filter(t => t.delay > 0).length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Selected Train Details */}
      {selectedTrain && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              {selectedTrain.id} - {selectedTrain.name}
            </h3>
            <button
              onClick={() => setSelectedTrain(null)}
              className="text-gray-400 hover:text-gray-600"
            >
              ×
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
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
              <p className="font-semibold text-gray-900">
                {selectedTrain.passengers}/{selectedTrain.capacity}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default TrainTracking;
