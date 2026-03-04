/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Rocket, FileText, Banknote, Leaf } from 'lucide-react';
import FeasibilityStudy from './FeasibilityStudy';
import ComprehensiveReport from './ComprehensiveReport';

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'feasibility' | 'comprehensive'>('home');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 120 },
    },
  };

  const buttonHover = {
    scale: 1.02,
    transition: { type: 'spring', stiffness: 400, damping: 10 },
  };

  const buttonTap = { scale: 0.95 };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans" dir="rtl">
      <AnimatePresence mode="wait">
        {currentView === 'feasibility' ? (
          <FeasibilityStudy key="feasibility" onBack={() => setCurrentView('home')} />
        ) : currentView === 'comprehensive' ? (
          <ComprehensiveReport key="comprehensive" onBack={() => setCurrentView('home')} />
        ) : (
          <div key="home" className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
              <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-neon-green/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-neon-green/5 rounded-full blur-3xl"></div>
            </div>

            <motion.div
              className="z-10 w-full max-w-md flex flex-col items-center gap-8"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {/* Header Section */}
              <motion.div variants={itemVariants} className="text-center space-y-2">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 2, repeatDelay: 3 }}
                  >
                    <Leaf className="w-10 h-10 text-neon-green drop-shadow-[0_0_10px_rgba(57,255,20,0.5)]" />
                  </motion.div>
                  <h1 className="text-5xl font-bold text-white drop-shadow-[0_0_15px_rgba(57,255,20,0.3)] tracking-wide">
                    محصول
                  </h1>
                </div>
                <p className="text-gray-400 text-sm md:text-base font-medium leading-relaxed max-w-xs mx-auto">
                  كل ما تحتاجه للتعرف على مستقبل الزراعة الذكية في مكان واحد.
                </p>
              </motion.div>

              {/* Buttons Section */}
              <motion.div variants={itemVariants} className="w-full space-y-4">
                {/* Button 1: Live Demo */}
                <motion.a
                  href="https://mahsol12.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between w-full p-5 bg-neon-green text-black rounded-2xl font-bold text-lg shadow-[0_0_20px_rgba(57,255,20,0.3)] hover:shadow-[0_0_30px_rgba(57,255,20,0.5)] transition-shadow group cursor-pointer"
                  whileHover={buttonHover}
                  whileTap={buttonTap}
                >
                  <span className="flex items-center gap-3">
                    <span className="bg-black/10 p-2 rounded-full">
                      <Rocket className="w-6 h-6" />
                    </span>
                    <span>تجربة التطبيق (Live Demo)</span>
                  </span>
                </motion.a>

                {/* Button 2: Report */}
                <motion.button
                  onClick={() => setCurrentView('comprehensive')}
                  className="flex items-center justify-between w-full p-5 bg-transparent border-2 border-neon-green/50 text-white rounded-2xl font-bold text-lg hover:bg-neon-green/5 hover:border-neon-green transition-colors group cursor-pointer"
                  whileHover={buttonHover}
                  whileTap={buttonTap}
                >
                  <span className="flex items-center gap-3">
                    <span className="bg-neon-green/10 p-2 rounded-full text-neon-green">
                      <FileText className="w-6 h-6" />
                    </span>
                    <span>التقرير الشامل للمشروع</span>
                  </span>
                </motion.button>

                {/* Button 3: Feasibility Study */}
                <motion.button
                  onClick={() => setCurrentView('feasibility')}
                  className="flex items-center justify-between w-full p-5 bg-transparent border-2 border-neon-green/50 text-white rounded-2xl font-bold text-lg hover:bg-neon-green/5 hover:border-neon-green transition-colors group cursor-pointer"
                  whileHover={buttonHover}
                  whileTap={buttonTap}
                >
                  <span className="flex items-center gap-3">
                    <span className="bg-neon-green/10 p-2 rounded-full text-neon-green">
                      <Banknote className="w-6 h-6" />
                    </span>
                    <span>دراسة الجدوى المالية</span>
                  </span>
                </motion.button>
              </motion.div>

              {/* Footer */}
              <motion.div variants={itemVariants} className="mt-8 text-center">
                <p className="text-gray-600 text-xs font-medium tracking-widest uppercase">
                  فريق محصول - مسابقة Hult Prize 2026
                </p>
              </motion.div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
