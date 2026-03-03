import { Activity, BookOpen, ThermometerSun } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navbar({ mode, setMode }) {
    return (
        <nav className="sticky top-0 z-50 bg-white dark:bg-clinical-950 border-b border-gray-200 dark:border-clinical-800 shadow-sm flex flex-col md:flex-row items-center justify-between px-4 sm:px-6 py-3 md:py-0 md:h-16 gap-3 md:gap-0">
            <div className="flex items-center space-x-2 md:space-x-3">
                <ThermometerSun className="h-6 w-6 md:h-8 md:w-8 text-alert-500 flex-shrink-0" />
                <span className="text-lg md:text-xl text-center md:text-left font-bold tracking-tight text-gray-900 dark:text-gray-100 leading-tight">
                    Malignant Hyperthermia <span className="text-clinical-500">Explorer</span>
                </span>
            </div>

            <div className="flex bg-gray-100 dark:bg-clinical-900 p-1 rounded-lg w-full sm:w-auto justify-center">
                <button
                    onClick={() => setMode('simulation')}
                    className={`relative flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-md transition-colors ${mode === 'simulation' ? 'text-white' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                        }`}
                >
                    {mode === 'simulation' && (
                        <motion.div
                            layoutId="nav-pill"
                            className="absolute inset-0 bg-clinical-500 rounded-md shadow"
                            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        />
                    )}
                    <Activity className="w-4 h-4 relative z-10" />
                    <span className="relative z-10">Simulation</span>
                </button>

                <button
                    onClick={() => setMode('review')}
                    className={`relative flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-md transition-colors ${mode === 'review' ? 'text-white' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                        }`}
                >
                    {mode === 'review' && (
                        <motion.div
                            layoutId="nav-pill"
                            className="absolute inset-0 bg-clinical-500 rounded-md shadow"
                            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        />
                    )}
                    <BookOpen className="w-4 h-4 relative z-10" />
                    <span className="relative z-10">Review</span>
                </button>
            </div>
        </nav>
    );
}
