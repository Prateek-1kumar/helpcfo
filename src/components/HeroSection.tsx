import React from 'react';
import { motion } from 'framer-motion';
import { HiGlobeAlt, HiPhone } from 'react-icons/hi2';
import Logo from './Logo';
import GeometricPatterns from './GeometricPatterns';

const HeroSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6, // Removed ease property for testing
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.9, rotate: 10 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 15,
      transition: {
        duration: 1, // Removed ease property for testing
      },
    },
  };

  // @ts-ignore
    // @ts-ignore
    return (
    <div className="h-screen relative overflow-hidden">
      {/* Professional Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-700 via-teal-700 to-slate-600"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-teal-800/80 via-slate-700/70 to-teal-600/60"></div>

      {/* Geometric Patterns */}
      <GeometricPatterns />

      {/* Main Content Container - Fixed height */}
      <motion.div
        className="relative z-10 h-screen flex items-center py-8 lg:py-12"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="container mx-auto px-6 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center h-full">

            {/* Left Content Section - Condensed spacing */}
            <div className="lg:col-span-6 space-y-4 lg:space-y-6 text-left">

              {/* Logo */}
              <motion.div variants={itemVariants}>
                <Logo className="justify-start" />
              </motion.div>

              {/* Main Headline - Reduced font sizes */}
              <motion.div variants={itemVariants} className="space-y-0 lg:space-y-1">
                <h1 className="text-3xl py-2 sm:text-4xl lg:text-5xl xl:text-6xl font-black text-white leading-[0.8] tracking-tight">
                  HELPING
                </h1>
                <h1 className="text-3xl py-2 sm:text-4xl lg:text-5xl xl:text-6xl font-black text-white leading-[0.8] tracking-tight">
                  BUSINESS TO
                </h1>
                <h1 className="text-3xl py-2 sm:text-4xl lg:text-5xl xl:text-6xl font-black text-white leading-[0.8] tracking-tight">
                  ACHIEVE NEW
                </h1>
                <h1 className="text-3xl py-2 sm:text-4xl lg:text-5xl xl:text-6xl font-black text-white leading-[0.8] tracking-tight">
                  HEIGHTS
                </h1>
              </motion.div>

              {/* Services List - Reduced spacing and font size */}
              <motion.div variants={itemVariants} className="mt-4 lg:mt-6">
                <p className="text-slate-200 text-base lg:text-lg xl:text-xl font-normal leading-relaxed">
                  Indirect Taxes | GST Compliance | CFO Services | Book-keeping |
                </p>
              </motion.div>

              {/* Professional Divider Line */}
              <motion.div variants={itemVariants} className="mt-4 lg:mt-6">
                <div className="w-16 h-0.5 bg-white/80"></div>
              </motion.div>

              {/* Contact Information Section - Condensed */}
              <motion.div variants={itemVariants} className="space-y-3 mt-4 lg:mt-6">
                <h3 className="text-white text-lg lg:text-xl xl:text-2xl font-bold tracking-tight">Contact Us:</h3>

                <div className="space-y-2">
                  <div className="flex items-center space-x-3">
                    <HiGlobeAlt className="text-slate-300 text-lg lg:text-xl flex-shrink-0" />
                    <span className="text-slate-200 text-sm lg:text-base xl:text-lg font-medium">kushish@helpcfo.com</span>
                  </div>

                  <div className="flex items-center space-x-3">
                    <HiPhone className="text-slate-300 text-lg lg:text-xl flex-shrink-0" />
                    <span className="text-slate-200 text-sm lg:text-base xl:text-lg font-medium">+91 7247388696</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Content - Diamond Image Container - Matching image exactly */}
            <div className="lg:col-span-6 flex justify-end items-center relative">
              <motion.div
                variants={imageVariants}
                className="relative ml-auto"
              >
                {/* Diamond Container - Exact dimensions and styling */}
                <div className="relative w-80 h-80 lg:w-96 lg:h-96 xl:w-[450px] xl:h-[450px]">
                  {/* Main Diamond Shape with curved edges like in image */}
                  <div
                    className="w-full h-full bg-cover bg-center transform rotate-[-14deg] shadow-2xl relative overflow-hidden"
                    style={{
                      clipPath: 'polygon(25% 5%, 75% 5%, 95% 25%, 95% 75%, 75% 95%, 25% 95%, 5% 75%, 5% 25%)',
                      backgroundImage: `url('https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80')`
                    }}
                  >
                    {/* Professional overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/10"></div>
                  </div>

                  {/* UI Elements positioned exactly like in the image */}
                  {/* Orange square element - top right */}
                  <div className="absolute -top-4 -right-4 lg:-top-6 lg:-right-6 w-12 h-12 lg:w-16 lg:h-16 bg-orange-400 rounded-2xl flex items-center justify-center shadow-xl transform rotate-12">
                    <div className="w-6 h-6 lg:w-8 lg:h-8 bg-white rounded-lg opacity-90"></div>
                  </div>

                  {/* Large white circle with lightbulb - bottom left */}
                  <div className="absolute -bottom-6 -left-6 lg:-bottom-8 lg:-left-8 w-20 h-20 lg:w-24 lg:h-24 bg-white/95 rounded-full flex items-center justify-center shadow-xl">
                    <svg className="w-10 h-10 lg:w-12 lg:h-12 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>

                  {/* Green rectangle - right side */}
                  <div className="absolute top-1/2 -right-8 lg:-right-12 w-12 h-8 lg:w-16 lg:h-10 bg-green-400 rounded-xl shadow-lg transform -rotate-12"></div>

                  {/* Small circular elements scattered around */}
                  <div className="absolute bottom-1/4 -left-4 lg:-left-6 w-8 h-8 lg:w-10 lg:h-10 bg-blue-400 rounded-full shadow-lg"></div>

                  <div className="absolute top-1/4 left-1/4 w-4 h-4 lg:w-5 lg:h-5 bg-yellow-300 rounded-full shadow-md opacity-80"></div>

                  <div className="absolute top-3/4 right-1/4 w-3 h-3 lg:w-4 lg:h-4 bg-pink-300 rounded-full shadow-md opacity-70"></div>

                  {/* Additional UI elements for authenticity */}
                  <div className="absolute top-1/3 -left-2 w-6 h-6 lg:w-8 lg:h-8 bg-purple-300 rounded-lg shadow-md transform rotate-45 opacity-75"></div>

                  <div className="absolute bottom-1/3 -right-4 w-5 h-5 lg:w-6 lg:h-6 bg-indigo-300 rounded-full shadow-md opacity-80"></div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default HeroSection;
