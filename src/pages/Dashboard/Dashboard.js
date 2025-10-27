import React from 'react';
import { motion } from 'framer-motion';
import StatsCards from '../../components/Dashboard/StatsCards';
import TrainStatusChart from '../../components/Dashboard/TrainStatusChart';
import RecentAlerts from '../../components/Dashboard/RecentAlerts';
import LiveTrainMap from '../../components/Dashboard/LiveTrainMap';
import QuickActions from '../../components/Dashboard/QuickActions';
import PerformanceMetrics from '../../components/Dashboard/PerformanceMetrics';

const Dashboard = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="card-elevated p-8"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-surface-900 dark:text-surface-50 mb-2">
              Dashboard
            </h1>
            <p className="text-surface-600 dark:text-surface-400 text-lg">
              Real-time monitoring of KMRL Metro operations
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-surface-500 dark:text-surface-400 mb-1">Last updated</p>
            <p className="text-xl font-semibold text-surface-900 dark:text-surface-50">
              {new Date().toLocaleTimeString()}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
      >
        <StatsCards />
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="xl:col-span-2 space-y-8">
          {/* Train Status Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          >
            <TrainStatusChart />
          </motion.div>

          {/* Live Train Map */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          >
            <LiveTrainMap />
          </motion.div>

          {/* Performance Metrics */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          >
            <PerformanceMetrics />
          </motion.div>
        </div>

        {/* Right Column */}
        <div className="space-y-8">
          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          >
            <QuickActions />
          </motion.div>

          {/* Recent Alerts */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          >
            <RecentAlerts />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
