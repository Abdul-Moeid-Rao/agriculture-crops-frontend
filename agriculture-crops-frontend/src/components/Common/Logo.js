import React from 'react';
import { motion } from 'framer-motion';

const Logo = ({ className = "h-8 w-8", textClassName = "text-xl", showText = true }) => {
    return (
        <div className="flex items-center">
            <motion.div
                whileHover={{ scale: 1.1, rotate: 10 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                className={`${className} bg-gradient-to-tr from-green-500 to-emerald-600 rounded-xl shadow-lg relative overflow-hidden flex items-center justify-center`}
            >
                <div className="absolute inset-0 bg-white/20 animate-pulse" />
                <svg
                    viewBox="0 0 100 100"
                    className="w-2/3 h-2/3 fill-white"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path d="M50 25 Q65 30 70 45 Q72 55 65 65 Q60 70 50 75 Q40 70 35 65 Q28 55 30 45 Q35 30 50 25 Z" opacity="0.95" />
                    <path d="M50 30 L50 70" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.9" />
                    <path d="M50 45 Q60 42 62 50" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.8" />
                    <path d="M50 55 Q40 52 38 60" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.8" />
                </svg>
            </motion.div>
            {showText && (
                <span className={`ml-3 font-black bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-emerald-600 dark:from-green-400 dark:to-emerald-400 tracking-tight ${textClassName}`}>
                    AgroManage
                </span>
            )}
        </div>
    );
};

export default Logo;
