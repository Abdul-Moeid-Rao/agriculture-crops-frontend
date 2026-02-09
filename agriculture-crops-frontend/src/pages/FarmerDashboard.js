import React from 'react';
import { motion } from 'framer-motion';
import { 
  ChartBarIcon, 
  TrendingUpIcon,
  CheckCircleIcon,
  CurrencyDollarIcon,
  TruckIcon
} from '@heroicons/react/outline';
import StatCard from '../components/Dashboard/StatCard';

const FarmerDashboard = () => {
  const stats = [
    {
      title: 'My Crops',
      value: '45',
      change: '+8%',
      icon: ChartBarIcon,
      color: 'bg-green-500',
      trend: 'up'
    },
    {
      title: 'Total Sales',
      value: '$12,450',
      change: '+23%',
      icon: CurrencyDollarIcon,
      color: 'bg-yellow-500',
      trend: 'up'
    },
    {
      title: 'Active Orders',
      value: '18',
      change: '+5%',
      icon: TruckIcon,
      color: 'bg-blue-500',
      trend: 'up'
    },
    {
      title: 'Stock Value',
      value: '$45,670',
      change: '+15%',
      icon: TrendingUpIcon,
      color: 'bg-purple-500',
      trend: 'up'
    }
  ];

  const recentOrders = [
    { id: 1, crop: 'Organic Wheat', quantity: '500kg', price: '$2,250', status: 'Delivered' },
    { id: 2, crop: 'Basmati Rice', quantity: '300kg', price: '$2,550', status: 'Processing' },
    { id: 3, crop: 'Tomatoes', quantity: '200kg', price: '$500', status: 'Pending' },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Farmer Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage your crops and track your sales</p>
        </div>
        <div className="flex items-center space-x-2 text-green-600 dark:text-green-400">
          <CheckCircleIcon className="h-5 w-5" />
          <span className="font-semibold">Season: Active</span>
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

      {/* Recent Orders */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
      >
        <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">Recent Orders</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-semibold">Order ID</th>
                <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-semibold">Crop</th>
                <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-semibold">Quantity</th>
                <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-semibold">Price</th>
                <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="py-3 px-4 text-gray-800 dark:text-white">#{order.id}</td>
                  <td className="py-3 px-4 text-gray-800 dark:text-white">{order.crop}</td>
                  <td className="py-3 px-4 text-gray-800 dark:text-white">{order.quantity}</td>
                  <td className="py-3 px-4 text-gray-800 dark:text-white">{order.price}</td>
                  <td className="py-3 px-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      order.status === 'Delivered' 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                        : order.status === 'Processing'
                        ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                        : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default FarmerDashboard;