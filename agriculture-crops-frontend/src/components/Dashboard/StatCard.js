import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUpIcon, TrendingDownIcon } from '@heroicons/react/outline';

const StatCard = ({ title, value, change, icon: Icon, color, trend }) => {
  return (
    <motion.div
      whileHover={{
        y: -10,
        transition: { duration: 0.3, ease: "easeOut" }
      }}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl p-6 border border-gray-100 dark:border-gray-700 transition-shadow duration-300 relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 -m-4 h-24 w-24 bg-gradient-to-br from-white/10 to-transparent rounded-full pointer-events-none" />

      <div className="flex items-center justify-between relative z-10">
        <div>
          <p className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">{title}</p>
          <div className="flex items-baseline mt-1">
            <p className="text-3xl font-black text-gray-800 dark:text-white">{value}</p>
          </div>
          <div className="flex items-center mt-4 bg-gray-50 dark:bg-gray-700/50 w-fit px-2 py-1 rounded-lg border border-gray-100 dark:border-gray-600">
            {trend === 'up' ? (
              <div className="bg-green-100 dark:bg-green-900/30 p-0.5 rounded-md mr-1.5">
                <TrendingUpIcon className="h-3 w-3 text-green-500" />
              </div>
            ) : (
              <div className="bg-red-100 dark:bg-red-900/30 p-0.5 rounded-md mr-1.5">
                <TrendingDownIcon className="h-3 w-3 text-red-500" />
              </div>
            )}
            <span className={`text-xs font-bold ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
              {change}
            </span>
          </div>
        </div>

        <motion.div
          whileHover={{ rotate: [0, -10, 10, 0] }}
          className={`${color} p-4 rounded-2xl shadow-lg ring-4 ring-opacity-10 ${color.replace('bg-', 'ring-')}`}
        >
          <Icon className="h-7 w-7 text-white" />
        </motion.div>
      </div>

      <div className="mt-4 flex items-center text-xs text-gray-500 dark:text-gray-400">
        <span className="font-medium">vs last month</span>
        <div className="ml-2 h-1 w-12 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "70%" }}
            transition={{ duration: 1, delay: 0.5 }}
            className={`h-full ${color}`}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;