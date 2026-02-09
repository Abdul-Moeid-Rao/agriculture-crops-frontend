import React from 'react';
import { motion } from 'framer-motion';
import { 
  UserIcon, 
  ShoppingCartIcon, 
  ChartBarIcon,
  ClockIcon
} from '@heroicons/react/outline';

const RecentActivity = ({ activities }) => {
  const getIcon = (type) => {
    switch (type) {
      case 'user':
        return <UserIcon className="h-5 w-5 text-purple-500" />;
      case 'order':
        return <ShoppingCartIcon className="h-5 w-5 text-blue-500" />;
      case 'crop':
        return <ChartBarIcon className="h-5 w-5 text-green-500" />;
      default:
        return <UserIcon className="h-5 w-5 text-gray-500" />;
    }
  };

  return (
    <div className="space-y-4">
      {activities.map((activity, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="flex items-center p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
        >
          <div className="flex-shrink-0">
            <div className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
              {getIcon(activity.type)}
            </div>
          </div>
          <div className="ml-4 flex-1">
            <p className="text-sm font-medium text-gray-800 dark:text-white">
              <span className="font-semibold">{activity.user}</span> {activity.action}
            </p>
            <div className="flex items-center mt-1 text-sm text-gray-500 dark:text-gray-400">
              <ClockIcon className="h-4 w-4 mr-1" />
              {activity.time}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default RecentActivity;