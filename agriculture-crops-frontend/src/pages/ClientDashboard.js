import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShoppingCartIcon,
  CheckCircleIcon,
  TruckIcon,
  CurrencyDollarIcon
} from '@heroicons/react/outline';
import StatCard from '../components/Dashboard/StatCard';

const ClientDashboard = () => {
  const stats = [
    {
      title: 'My Orders',
      value: '8',
      change: '+2',
      icon: ShoppingCartIcon,
      color: 'bg-blue-500',
      trend: 'up'
    },
    {
      title: 'Total Spent',
      value: '$2,450',
      change: '+15%',
      icon: CurrencyDollarIcon,
      color: 'bg-green-500',
      trend: 'up'
    },
    {
      title: 'Pending Orders',
      value: '3',
      change: '-1',
      icon: TruckIcon,
      color: 'bg-yellow-500',
      trend: 'down'
    },
    {
      title: 'Completed',
      value: '5',
      change: '+3',
      icon: CheckCircleIcon,
      color: 'bg-purple-500',
      trend: 'up'
    }
  ];

  const recentPurchases = [
    { id: 1, crop: 'Organic Wheat', quantity: '100kg', price: '$450', date: '2024-01-15', status: 'Delivered' },
    { id: 2, crop: 'Basmati Rice', quantity: '50kg', price: '$425', date: '2024-01-10', status: 'Processing' },
    { id: 3, crop: 'Fresh Tomatoes', quantity: '200kg', price: '$500', date: '2024-01-05', status: 'Delivered' },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Client Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">Track your orders and purchases</p>
        </div>
        <button className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200">
          Browse Crops
        </button>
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

      {/* Recent Purchases */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
      >
        <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">Recent Purchases</h2>
        <div className="space-y-4">
          {recentPurchases.map((purchase, index) => (
            <motion.div
              key={purchase.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="flex items-center justify-between p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-green-400 to-blue-500 flex items-center justify-center">
                  <ShoppingCartIcon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">{purchase.crop}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Order #{purchase.id} • {purchase.date}</p>
                </div>
              </div>
              
              <div className="text-center">
                <p className="font-semibold text-gray-800 dark:text-white">{purchase.quantity}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Quantity</p>
              </div>
              
              <div className="text-center">
                <p className="font-semibold text-green-600 dark:text-green-400">{purchase.price}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Amount</p>
              </div>
              
              <div>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  purchase.status === 'Delivered' 
                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                }`}>
                  {purchase.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default ClientDashboard;