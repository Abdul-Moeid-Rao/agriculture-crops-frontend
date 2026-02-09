import React from 'react';
import { motion } from 'framer-motion';
import { 
  UsersIcon,
  CurrencyDollarIcon,
  TrendingUpIcon,
  CheckCircleIcon
} from '@heroicons/react/outline';
import StatCard from '../components/Dashboard/StatCard';

const BrokerDashboard = () => {
  const stats = [
    {
      title: 'Active Deals',
      value: '12',
      change: '+3',
      icon: UsersIcon,
      color: 'bg-blue-500',
      trend: 'up'
    },
    {
      title: 'Commission',
      value: '$4,560',
      change: '+18%',
      icon: CurrencyDollarIcon,
      color: 'bg-yellow-500',
      trend: 'up'
    },
    {
      title: 'Transactions',
      value: '45',
      change: '+12%',
      icon: TrendingUpIcon,
      color: 'bg-green-500',
      trend: 'up'
    },
    {
      title: 'Success Rate',
      value: '94%',
      change: '+2%',
      icon: CheckCircleIcon,
      color: 'bg-purple-500',
      trend: 'up'
    }
  ];

  const activeDeals = [
    { id: 1, buyer: 'ABC Corp', seller: 'John Farm', crop: 'Wheat', amount: '$5,000', status: 'Negotiating' },
    { id: 2, buyer: 'XYZ Ltd', seller: 'Green Valley', crop: 'Rice', amount: '$8,500', status: 'Finalizing' },
    { id: 3, buyer: 'Food Co', seller: 'Ali Farm', crop: 'Tomatoes', amount: '$2,300', status: 'Completed' },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Broker Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage deals and coordinate sales</p>
        </div>
        <div className="flex items-center space-x-2 text-blue-600 dark:text-blue-400">
          <UsersIcon className="h-5 w-5" />
          <span className="font-semibold">Active Connections: 28</span>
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

      {/* Active Deals */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white">Active Deals</h2>
          <button className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-4 py-2 rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200">
            New Deal
          </button>
        </div>
        
        <div className="space-y-4">
          {activeDeals.map((deal, index) => (
            <motion.div
              key={deal.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="flex items-center justify-between p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
            >
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800 dark:text-white">Deal #{deal.id}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {deal.buyer} ←→ {deal.seller}
                </p>
              </div>
              <div className="text-center">
                <p className="font-semibold text-gray-800 dark:text-white">{deal.crop}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Crop Type</p>
              </div>
              <div className="text-center">
                <p className="font-semibold text-green-600 dark:text-green-400">{deal.amount}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Amount</p>
              </div>
              <div>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  deal.status === 'Completed' 
                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    : deal.status === 'Finalizing'
                    ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                    : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                }`}>
                  {deal.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default BrokerDashboard;