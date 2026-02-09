import React from 'react';
import { motion } from 'framer-motion';
import { 
  UsersIcon, 
  ChartBarIcon, 
  ShoppingCartIcon, 
  CurrencyDollarIcon,
  TrendingUpIcon,
  CheckCircleIcon
} from '@heroicons/react/outline';
import StatCard from '../components/Dashboard/StatCard';
import ChartComponent from '../components/Dashboard/ChartComponent';
import RecentActivity from '../components/Dashboard/RecentActivity';

const AdminDashboard = () => {
  const stats = [
    {
      title: 'Total Users',
      value: '1,254',
      change: '+12%',
      icon: UsersIcon,
      color: 'bg-purple-500',
      trend: 'up'
    },
    {
      title: 'Total Crops',
      value: '5,678',
      change: '+8%',
      icon: ChartBarIcon,
      color: 'bg-green-500',
      trend: 'up'
    },
    {
      title: 'Total Orders',
      value: '2,345',
      change: '+15%',
      icon: ShoppingCartIcon,
      color: 'bg-blue-500',
      trend: 'up'
    },
    {
      title: 'Revenue',
      value: '$124,560',
      change: '+23%',
      icon: CurrencyDollarIcon,
      color: 'bg-yellow-500',
      trend: 'up'
    }
  ];

  const activities = [
    { user: 'John Farmer', action: 'added new crop', time: '2 min ago', type: 'crop' },
    { user: 'Sarah Broker', action: 'approved order', time: '15 min ago', type: 'order' },
    { user: 'Mike Client', action: 'placed new order', time: '1 hour ago', type: 'order' },
    { user: 'Admin', action: 'updated user role', time: '2 hours ago', type: 'user' }
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Admin Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">Welcome back! Here's what's happening today.</p>
        </div>
        <div className="flex items-center space-x-2 text-green-600 dark:text-green-400">
          <TrendingUpIcon className="h-5 w-5" />
          <span className="font-semibold">System Status: Active</span>
          <CheckCircleIcon className="h-5 w-5 text-green-500" />
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <StatCard {...stat} />
          </motion.div>
        ))}
      </div>

      {/* Charts and Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2"
        >
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">Revenue Overview</h2>
            <ChartComponent />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">Recent Activity</h2>
            <RecentActivity activities={activities} />
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
      >
        <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Add User', icon: UsersIcon, color: 'bg-purple-500' },
            { label: 'Manage Crops', icon: ChartBarIcon, color: 'bg-green-500' },
            { label: 'View Orders', icon: ShoppingCartIcon, color: 'bg-blue-500' },
            { label: 'Generate Report', icon: CurrencyDollarIcon, color: 'bg-yellow-500' }
          ].map((action, index) => (
            <button
              key={action.label}
              className={`${action.color} text-white p-4 rounded-xl hover:opacity-90 transition-opacity duration-200 transform hover:scale-105`}
            >
              <action.icon className="h-8 w-8 mx-auto mb-2" />
              <span className="font-semibold">{action.label}</span>
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default AdminDashboard;