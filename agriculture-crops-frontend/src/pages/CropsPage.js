import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  PlusIcon,
  SearchIcon,
  FilterIcon,
  PencilIcon,
  TrashIcon,
  EyeIcon
} from '@heroicons/react/outline';
import CropModal from '../components/Crops/CropModal';

const CropsPage = () => {
  const [crops, setCrops] = useState([
    {
      id: 1,
      name: 'Golden Organic Wheat',
      type: 'Grains',
      quantity: 1200,
      price: 48,
      farmer: 'Bismillah Farms',
      location: 'Punjab',
      status: 'Available',
      image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=1200'
    },
    {
      id: 2,
      name: 'Super Kernel Basmati',
      type: 'Rice',
      quantity: 850,
      price: 95,
      farmer: 'Indus Valley Agro',
      location: 'Sindh',
      status: 'Limited',
      image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=1200'
    },
    {
      id: 3,
      name: 'Sun-Ripened Tomatoes',
      type: 'Vegetables',
      quantity: 500,
      price: 35,
      farmer: 'Eco Gardeners',
      location: 'KPK',
      status: 'Available',
      image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=1200'
    },
    {
      id: 4,
      name: 'Sweet Honey Corn',
      type: 'Vegetables',
      quantity: 2000,
      price: 32,
      farmer: 'Sunshine Farms',
      location: 'Punjab',
      status: 'Available',
      image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&q=80&w=1200'
    },
    {
      id: 5,
      name: 'Premium Aseb Dates',
      type: 'Fruits',
      quantity: 700,
      price: 150,
      farmer: 'Makran Orchards',
      location: 'Balochistan',
      status: 'Available',
      image: 'https://gnspk.com/wp-content/uploads/2025/06/aseel-dates-pk7x7.jpg'
    },
    {
      id: 6,
      name: 'Hunza Golden Apricots',
      type: 'Dry Fruits',
      quantity: 400,
      price: 220,
      farmer: 'Northern Heights',
      location: 'Gilgit Baltistan',
      status: 'Limited',
      image: 'https://images.unsplash.com/photo-1596591606975-97ee5cef3a1e?auto=format&fit=crop&q=80&w=1200'
    },
    {
      id: 7,
      name: 'Royal Gala Red Apples',
      type: 'Fruits',
      quantity: 1500,
      price: 65,
      farmer: 'Quetta Gardens',
      location: 'Balochistan',
      status: 'Available',
      image: 'https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?auto=format&fit=crop&q=80&w=1200'
    },
    {
      id: 8,
      name: 'Fine Cotton Bales',
      type: 'Fiber',
      quantity: 5000,
      price: 180,
      farmer: 'Cotton Gold Co.',
      location: 'Sindh',
      status: 'Available',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJGgmio-c6H8I-2oSla4NRa9tFmcvQniEj5w&s'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [filter, setFilter] = useState('all');

  const filteredCrops = crops.filter(crop => {
    const matchesSearch = crop.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      crop.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' || crop.status === filter;
    return matchesSearch && matchesFilter;
  });

  const handleDelete = (id) => {
    setCrops(crops.filter(crop => crop.id !== id));
  };

  const statusColors = {
    Available: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    Limited: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    OutOfStock: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Crops Management</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage all agricultural crops</p>
        </div>

        <button
          onClick={() => {
            setSelectedCrop(null);
            setShowModal(true);
          }}
          className="flex items-center justify-center bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
        >
          <PlusIcon className="h-5 w-5 mr-2" />
          Add New Crop
        </button>
      </div>

      {/* Search and Filter */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search crops by name or type..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="relative">
          <FilterIcon className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none"
          >
            <option value="all">All Status</option>
            <option value="Available">Available</option>
            <option value="Limited">Limited</option>
            <option value="OutOfStock">Out of Stock</option>
          </select>
        </div>
      </div>

      {/* Crops Grid */}
      <motion.div
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: {
              staggerChildren: 0.1
            }
          }
        }}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredCrops.map((crop) => (
            <motion.div
              key={crop.id}
              variants={{
                hidden: { opacity: 0, scale: 0.9, y: 20 },
                show: { opacity: 1, scale: 1, y: 0 }
              }}
              exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
              layout
            >
              <motion.div
                whileHover={{ y: -8 }}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden border border-gray-100 dark:border-gray-700 hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="relative h-56 overflow-hidden">
                  <motion.img
                    src={crop.image}
                    alt={crop.name}
                    className="w-full h-full object-cover transition-transform duration-700"
                    whileHover={{ scale: 1.1 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="absolute top-4 right-4">
                    <motion.span
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold shadow-lg backdrop-blur-md ${statusColors[crop.status]}`}
                    >
                      {crop.status}
                    </motion.span>
                  </div>
                </div>

                <div className="p-6 relative">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-extrabold text-gray-800 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors duration-300">
                        {crop.name}
                      </h3>
                      <p className="text-sm font-bold text-green-500 uppercase tracking-wider mt-1">{crop.type}</p>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-2xl font-black text-green-600 dark:text-green-400">
                        ${crop.price}
                      </span>
                      <span className="text-[10px] font-bold text-gray-400">per kilogram</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-xl border border-gray-100 dark:border-gray-600">
                      <span className="block text-[10px] font-bold text-gray-400 uppercase">Quantity</span>
                      <span className="font-bold text-gray-800 dark:text-white">{crop.quantity} kg</span>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-xl border border-gray-100 dark:border-gray-600">
                      <span className="block text-[10px] font-bold text-gray-400 uppercase">Location</span>
                      <span className="font-bold text-gray-800 dark:text-white">{crop.location}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-50 dark:border-gray-700">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setSelectedCrop(crop);
                        setShowModal(true);
                      }}
                      className="flex items-center text-sm font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700"
                    >
                      <EyeIcon className="h-4 w-4 mr-1.5" />
                      Full Details
                    </motion.button>

                    <div className="flex space-x-2">
                      <motion.button
                        whileHover={{ scale: 1.1, backgroundColor: 'rgba(34, 197, 94, 0.1)' }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => {
                          setSelectedCrop(crop);
                          setShowModal(true);
                        }}
                        className="p-2.5 text-gray-400 hover:text-green-600 transition-colors rounded-xl"
                      >
                        <PencilIcon className="h-5 w-5" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1, backgroundColor: 'rgba(239, 68, 68, 0.1)' }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleDelete(crop.id)}
                        className="p-2.5 text-gray-400 hover:text-red-600 transition-colors rounded-xl"
                      >
                        <TrashIcon className="h-5 w-5" />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <CropModal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setSelectedCrop(null);
        }}
        crop={selectedCrop}
        onSave={(cropData) => {
          if (selectedCrop) {
            // Update existing crop
            setCrops(crops.map(c => c.id === selectedCrop.id ? { ...c, ...cropData } : c));
          } else {
            // Add new crop
            setCrops([...crops, { ...cropData, id: Date.now() }]);
          }
        }}
      />
    </div>
  );
};

export default CropsPage;