import { Activity, BookOpen, ThermometerSun } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navbar({ mode, setMode }) {
    return (
        <nav className="fixed top-0 left-0 right-0 h-16 bg-white dark:bg-clinical-950 border-b border-gray-200 dark:border-clinical-800 z-50 flex items-center justify-between px-6 shadow-sm">
            <div className="flex items-center space-x-3">
                <ThermometerSun className="h-8 w-8 text-alert-500" />
                <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
                    Malignant Hyperthermia <span className="text-clinical-500">Explorer</span>
                </span>
            </div>

            <div className="flex bg-gray-100 dark:bg-clinical-900 p-1 rounded-lg">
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
