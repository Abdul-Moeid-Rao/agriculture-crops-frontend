import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  SearchIcon,
  FilterIcon,
  EyeIcon,
  TruckIcon,
  CheckCircleIcon,
  ClockIcon
} from '@heroicons/react/outline';

const OrdersPage = () => {
  const [orders, setOrders] = useState([
    { id: 1, crop: 'Organic Wheat', farmer: 'John Farmer', client: 'ABC Corp', quantity: '500kg', price: '$2,250', status: 'Delivered', date: '2024-01-15' },
    { id: 2, crop: 'Basmati Rice', farmer: 'Ali Farm', client: 'XYZ Ltd', quantity: '300kg', price: '$2,550', status: 'Processing', date: '2024-01-14' },
    { id: 3, crop: 'Tomatoes', farmer: 'Green Valley', client: 'Food Co', quantity: '200kg', price: '$500', status: 'Pending', date: '2024-01-13' },
    { id: 4, crop: 'Potatoes', farmer: 'Farm Fresh', client: 'Restaurant Chain', quantity: '1000kg', price: '$1,500', status: 'Shipped', date: '2024-01-12' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.crop.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.farmer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.client.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || order.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Delivered':
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
      case 'Shipped':
        return <TruckIcon className="h-5 w-5 text-blue-500" />;
      case 'Processing':
        return <ClockIcon className="h-5 w-5 text-yellow-500" />;
      default:
        return <ClockIcon className="h-5 w-5 text-gray-500" />;
    }
  };

  const statusColors = {
    Pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    Processing: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    Shipped: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
    Delivered: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Orders Management</h1>
        <p className="text-gray-600 dark:text-gray-400">Track and manage all orders</p>
      </div>

      {/* Search and Filter */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search orders by crop, farmer, or client..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
        </div>
        
        <div className="relative">
          <FilterIcon className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none"
          >
            <option value="all">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Processing">Processing</option>
            <option value="Shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
          </select>
        </div>
      </div>

      {/* Orders Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredOrders.map((order, index) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white">Order #{order.id}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{order.date}</p>
                </div>
                <div className="flex items-center">
                  {getStatusIcon(order.status)}
                  <span className={`ml-2 px-3 py-1 rounded-full text-sm font-semibold ${statusColors[order.status]}`}>
                    {order.status}
                  </span>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Crop</p>
                    <p className="font-semibold text-gray-800 dark:text-white">{order.crop}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Quantity</p>
                    <p className="font-semibold text-gray-800 dark:text-white">{order.quantity}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Farmer</p>
                    <p className="font-semibold text-gray-800 dark:text-white">{order.farmer}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Client</p>
                    <p className="font-semibold text-gray-800 dark:text-white">{order.client}</p>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Total Amount</p>
                      <p className="text-2xl font-bold text-green-600 dark:text-green-400">{order.price}</p>
                    </div>
                    <button className="flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
                      <EyeIcon className="h-5 w-5 mr-1" />
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default OrdersPage;