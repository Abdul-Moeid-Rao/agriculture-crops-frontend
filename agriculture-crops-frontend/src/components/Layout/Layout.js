import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HomeIcon,
  UserGroupIcon,
  ShoppingCartIcon,
  ChartBarIcon,
  UserIcon,
  SunIcon,
  MoonIcon,
  BellIcon,
  ChevronDownIcon,
  LogoutIcon
} from '@heroicons/react/outline';
import { useAuth } from '../../context/AuthContext';
import Logo from '../Common/Logo';

const Layout = ({ darkMode, setDarkMode }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', href: '/', icon: HomeIcon, roles: ['admin', 'farmer', 'broker', 'client'] },
    { name: 'Crops', href: '/crops', icon: ChartBarIcon, roles: ['admin', 'farmer', 'broker', 'client'] },
    { name: 'Users', href: '/users', icon: UserGroupIcon, roles: ['admin'] },
    { name: 'Orders', href: '/orders', icon: ShoppingCartIcon, roles: ['admin', 'farmer', 'broker', 'client'] },
  ];



  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* Mobile sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden fixed inset-0 z-40 bg-gray-600 bg-opacity-75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="lg:hidden fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-800 shadow-2xl"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200 dark:border-gray-700">
                  <Logo />
                  <button onClick={() => setSidebarOpen(false)} className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
                  {navigation
                    .filter(item => item.roles.includes(user?.role))
                    .map((item, index) => (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Link
                          to={item.href}
                          onClick={() => setSidebarOpen(false)}
                          className={`group flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${location.pathname === item.href
                            ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg'
                            : 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700'
                            }`}
                        >
                          <item.icon className={`mr-3 h-5 w-5 ${location.pathname === item.href ? 'text-white' : 'text-gray-400 group-hover:text-green-500'}`} />
                          {item.name}
                        </Link>
                      </motion.div>
                    ))}
                </nav>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main layout */}
      <div className="flex h-screen overflow-hidden">
        {/* Desktop sidebar */}
        <div className="hidden lg:flex lg:flex-shrink-0">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="flex flex-col w-64 border-r border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 transition-colors duration-300 shadow-xl z-10"
          >
            <div className="flex items-center h-16 flex-shrink-0 px-6 border-b border-gray-200 dark:border-gray-700">
              <Logo />
            </div>
            <div className="flex-1 flex flex-col overflow-y-auto">
              <nav className="flex-1 px-4 py-8 space-y-3">
                {navigation
                  .filter(item => item.roles.includes(user?.role))
                  .map((item, index) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + index * 0.1 }}
                      whileHover={{ x: 5 }}
                    >
                      <Link
                        to={item.href}
                        className={`group flex items-center px-4 py-3 text-sm font-semibold rounded-xl transition-all duration-300 ${location.pathname === item.href
                          ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg transform scale-105'
                          : 'text-gray-600 hover:bg-green-50 dark:text-gray-400 dark:hover:bg-gray-700 hover:text-green-600'
                          }`}
                      >
                        <item.icon className={`mr-3 h-5 w-5 transition-colors duration-300 ${location.pathname === item.href ? 'text-white' : 'text-gray-400 group-hover:text-green-500'}`} />
                        {item.name}
                      </Link>
                    </motion.div>
                  ))}
              </nav>

              <div className="p-4 border-t border-gray-100 dark:border-gray-700">
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-gray-700 dark:to-gray-800 p-4 rounded-2xl border border-green-100 dark:border-gray-600">
                  <p className="text-sm font-bold text-green-800 dark:text-green-400">Pro Tip</p>
                  <p className="text-xs text-green-700 dark:text-gray-400 mt-1">Upgrade to premium for advanced analytics.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Main content */}
        <div className="flex flex-col flex-1 overflow-hidden">
          {/* Top navigation */}
          <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md sticky top-0 z-30 shadow-soft border-b border-gray-200 dark:border-gray-700 transition-colors duration-300">
            <div className="px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-16">
                <div className="flex items-center">
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSidebarOpen(true)}
                    className="lg:hidden p-2 rounded-xl text-gray-500 hover:text-green-600 dark:text-gray-400 dark:hover:text-green-400 hover:bg-green-50 dark:hover:bg-gray-700 transition-all"
                  >
                    <span className="sr-only">Open sidebar</span>
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                  </motion.button>
                  <div className="ml-4">
                    <h1 className="text-xl font-semibold text-gray-800 dark:text-white">
                      {location.pathname === '/' ? 'Dashboard' :
                        location.pathname.split('/')[1].charAt(0).toUpperCase() +
                        location.pathname.split('/')[1].slice(1)}
                    </h1>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <motion.button
                    whileHover={{ rotate: 15, scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setDarkMode(!darkMode)}
                    className="p-2 rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200 shadow-sm"
                  >
                    {darkMode ? (
                      <SunIcon className="h-5 w-5 text-yellow-500" />
                    ) : (
                      <MoonIcon className="h-5 w-5 text-blue-600" />
                    )}
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 relative shadow-sm"
                  >
                    <BellIcon className="h-5 w-5" />
                    <span className="absolute top-2 right-2 h-2.5 w-2.5 bg-red-500 rounded-full border-2 border-white dark:border-gray-700"></span>
                  </motion.button>

                  <div className="relative">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                      className="flex items-center space-x-3 p-1.5 pr-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 border border-transparent hover:border-gray-200 dark:hover:border-gray-600"
                    >
                      <div className="h-9 w-9 bg-gradient-to-br from-green-400 to-emerald-600 rounded-lg flex items-center justify-center text-white shadow-md">
                        <UserIcon className="h-6 w-6" />
                      </div>
                      <div className="hidden md:block text-left">
                        <p className="text-sm font-bold text-gray-700 dark:text-gray-200 leading-none">
                          {user?.name}
                        </p>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                          {user?.role}
                        </span>
                      </div>
                      <ChevronDownIcon className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${userDropdownOpen ? 'rotate-180' : ''}`} />
                    </motion.button>

                    <AnimatePresence>
                      {userDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl py-2 z-50 border border-gray-100 dark:border-gray-700"
                        >
                          <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700 mb-1">
                            <p className="text-xs text-gray-500 dark:text-gray-400">Signed in as</p>
                            <p className="text-sm font-bold text-gray-800 dark:text-white truncate">{user?.email || 'user@example.com'}</p>
                          </div>
                          <Link
                            to="/profile"
                            className="flex items-center px-4 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-green-50 dark:hover:bg-gray-700 hover:text-green-600 transition-colors"
                            onClick={() => setUserDropdownOpen(false)}
                          >
                            <UserIcon className="mr-3 h-5 w-5 opacity-70" />
                            Personal Profile
                          </Link>
                          <button
                            onClick={() => {
                              logout();
                              setUserDropdownOpen(false);
                            }}
                            className="flex items-center w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                          >
                            <LogoutIcon className="mr-3 h-5 w-5 opacity-70" />
                            Sign out
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* Main content area */}
          <main className="flex-1 relative overflow-y-auto focus:outline-none p-4 md:p-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-7xl mx-auto"
            >
              <Outlet />
            </motion.div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Layout;