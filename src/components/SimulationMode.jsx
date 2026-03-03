import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, ShieldCheck, Zap, Server, Activity, ArrowRight } from 'lucide-react';

export default function SimulationMode() {
    const [stage, setStage] = useState('idle'); // idle -> crisis -> resolved | failed | dead
    const [timeLeft, setTimeLeft] = useState(30);

    // Crisis Progression Timer
    useEffect(() => {
        let timer;
        let countdown;
        if (stage === 'crisis') {
            setTimeLeft(30);
            countdown = setInterval(() => {
                setTimeLeft((prev) => Math.max(prev - 1, 0));
            }, 1000);

            timer = setTimeout(() => {
                setStage('dead');
            }, 30000); // 30 seconds until death if untreated
        } else if (stage === 'idle') {
            setTimeLeft(30);
        }

        return () => {
            clearTimeout(timer);
            clearInterval(countdown);
        };
    }, [stage]);

    // Triggering the crisis
    const handleTrigger = () => {
        setStage('crisis');
    };

    // Treatment selection
    // Treatment selection logic has been moved to drop handlers
    const handleDrop = (treatment) => {
        if (stage !== 'crisis') return;
        if (treatment === 'dantrolene') {
            setStage('resolved');
        } else if (treatment === 'calcium_blocker') {
            setStage('failed');
        }
    };

    const getBackgroundColor = () => {
        switch (stage) {
            case 'crisis': return 'bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900/50';
            case 'resolved': return 'bg-clinical-50 dark:bg-clinical-900/10 border-clinical-200 dark:border-clinical-900/50';
            case 'failed': return 'bg-orange-50 dark:bg-orange-950/20 border-red-300 dark:border-red-800/50';
            case 'dead': return 'bg-green-600/20 border-green-800'; // Make it greenish as requested
            default: return 'bg-white dark:bg-gray-800/50 border-gray-200 dark:border-gray-700/50';
        }
    };

    return (
        <div className={`flex-[1] p-6 lg:p-12 transition-colors duration-1000 ${getBackgroundColor()} ${stage === 'crisis' ? 'animate-pulse-fast' : ''}`}>
            <div className={`max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 h-full min-h-[700px] ${stage === 'dead' ? 'pointer-events-none opacity-30' : ''}`}>

                {/* Left Panel: Clinical Monitor & Medical Cart */}
                <div className="lg:col-span-4 flex flex-col space-y-6">
                    <Monitor stage={stage} />

                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6 flex-1 flex flex-col relative overflow-hidden">
                        <h3 className="font-bold text-lg mb-4 text-gray-800 dark:text-gray-100 flex items-center">
                            <Zap className="w-5 h-5 mr-2 text-clinical-500" /> Actions
                        </h3>

                        <AnimatePresence mode="popLayout">
                            {stage === 'idle' && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0 }}
                                    className="flex flex-col items-center justify-center flex-1 space-y-4"
                                >
                                    <p className="text-sm text-center text-gray-500 dark:text-gray-400">
                                        Patient is stable under general anesthesia. Select a triggering agent to observe the mechanism.
                                    </p>
                                    <button
                                        onClick={handleTrigger}
                                        className="w-full py-4 px-6 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-bold transition-all transform hover:scale-105 shadow-md flex items-center justify-center space-x-2"
                                    >
                                        <span>Administer Volatile Anesthetic</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={handleTrigger}
                                        className="w-full py-4 px-6 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-bold transition-all transform hover:scale-105 shadow-md flex items-center justify-center space-x-2"
                                    >
                                        <span>Administer Succinylcholine</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </button>
                                </motion.div>
                            )}

                            {(stage === 'crisis' || stage === 'failed' || stage === 'resolved' || stage === 'dead') && (
                                <motion.div
                                    initial={{ opacity: 0, x: -50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="flex flex-col space-y-4"
                                >
                                    <div className="flex justify-between items-center text-sm font-medium text-gray-600 dark:text-gray-300">
                                        <p className="text-sm font-medium text-gray-600 dark:text-gray-300">
                                            Medical Cart - <span className="text-clinical-500 font-bold hidden lg:inline">Drag drug to the receptor (Right)</span><span className="text-clinical-500 font-bold lg:hidden">Drag drug down to receptor</span>
                                        </p>
                                        {stage === 'crisis' && (
                                            <span className="text-red-500 font-bold animate-pulse">
                                                Time Critical: {timeLeft}s
                                            </span>
                                        )}
                                    </div>

                                    <div className="relative z-50">
                                        <motion.div
                                            drag={stage === 'crisis'}
                                            dragSnapToOrigin={true}
                                            onDragEnd={(e, info) => {
                                                if (info.offset.x > 80 || info.offset.y > 80 || info.offset.x < -80 || info.offset.y < -80) {
                                                    handleDrop('dantrolene');
                                                }
                                            }}
                                            onClick={() => handleDrop('dantrolene')}
                                            style={{ touchAction: 'none' }}
                                            whileDrag={{ scale: 1.05, zIndex: 999 }}
                                            whileHover={{ scale: stage === 'crisis' ? 1.02 : 1 }}
                                            className={`relative w-full py-4 px-4 rounded-lg font-bold border-2 transition-colors flex justify-between items-center ${stage === 'crisis' ? 'cursor-grab active:cursor-grabbing' : 'cursor-not-allowed'} ${stage === 'resolved'
                                                ? 'bg-clinical-500 border-clinical-500 text-white shadow-clinical-500/50 shadow-lg'
                                                : stage !== 'crisis'
                                                    ? 'bg-gray-100 dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-400'
                                                    : 'bg-white dark:bg-gray-800 border-clinical-500 text-clinical-600 shadow-md hover:bg-clinical-50 dark:hover:bg-clinical-900/40'
                                                }`}
                                        >
                                            <span className="text-left font-semibold text-sm">
                                                Dantrolene Sodium (2.5 mg/kg IV)
                                                <span className="block text-xs font-normal opacity-75 mt-1">Tap or drag to receptor</span>
                                            </span>
                                            <ShieldCheck className={`w-5 h-5 shrink-0 ml-2 ${stage === 'resolved' ? 'text-white' : 'text-clinical-500'}`} />
                                        </motion.div>
                                    </div>

                                    <div className="relative z-50">
                                        <motion.div
                                            drag={stage === 'crisis'}
                                            dragSnapToOrigin={true}
                                            onDragEnd={(e, info) => {
                                                if (info.offset.x > 80 || info.offset.y > 80 || info.offset.x < -80 || info.offset.y < -80) {
                                                    handleDrop('calcium_blocker');
                                                }
                                            }}
                                            onClick={() => handleDrop('calcium_blocker')}
                                            style={{ touchAction: 'none' }}
                                            whileDrag={{ scale: 1.05, zIndex: 999 }}
                                            whileHover={{ scale: stage === 'crisis' ? 1.02 : 1 }}
                                            className={`relative w-full py-4 px-4 rounded-lg font-bold border-2 transition-colors flex justify-between items-center ${stage === 'crisis' ? 'cursor-grab active:cursor-grabbing' : 'cursor-not-allowed'} ${stage === 'failed'
                                                ? 'bg-red-500 border-red-500 text-white shadow-red-500/50 shadow-lg'
                                                : stage !== 'crisis'
                                                    ? 'bg-gray-100 dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-400'
                                                    : 'bg-white dark:bg-gray-800 border-red-400 text-red-600 shadow-md hover:bg-red-50 dark:hover:bg-red-900/40'
                                                }`}
                                        >
                                            <span className="text-left font-semibold text-sm">
                                                Calcium Channel Blocker
                                                <span className="block text-xs font-normal opacity-75 mt-1">Tap or drag to receptor</span>
                                            </span>
                                            <AlertTriangle className={`w-5 h-5 shrink-0 ml-2 ${stage === 'failed' ? 'text-white' : 'text-red-500'}`} />
                                        </motion.div>
                                    </div>

                                    {stage === 'failed' && (
                                        <div className="mt-4 p-4 bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-200 rounded-md border border-red-200 dark:border-red-800 text-sm font-semibold flex items-start">
                                            <AlertTriangle className="w-5 h-5 mr-2 shrink-0" />
                                            <div>
                                                CRITICAL FAILURE: Calcium channel blockers must NEVER be used with Dantrolene. This leads to life-threatening hyperkalemia and myocardial depression.
                                            </div>
                                        </div>
                                    )}
                                    {stage === 'resolved' && (
                                        <div className="mt-4 p-4 bg-clinical-100 dark:bg-clinical-900/40 text-clinical-800 dark:text-clinical-200 rounded-md border border-clinical-200 dark:border-clinical-800 text-sm font-semibold flex items-start">
                                            <ShieldCheck className="w-5 h-5 mr-2 shrink-0" />
                                            <div>
                                                CRISIS RESOLVED: Dantrolene has successfully locked the RYR1 receptor, Halting Ca²⁺ release.
                                            </div>
                                        </div>
                                    )}

                                    {stage === 'dead' && (
                                        <div className="mt-4 p-4 bg-red-950 text-red-300 rounded-md border border-red-800 text-sm font-bold flex items-start font-mono shadow-2xl">
                                            <AlertTriangle className="w-5 h-5 mr-2 shrink-0 animate-pulse" />
                                            <div>
                                                PATIENT EXPIRED: The patient was left in an untreated hypermetabolic crisis for critical duration, leading to complete cardiovascular and metabolic failure.
                                            </div>
                                        </div>
                                    )}

                                    {(stage === 'failed' || stage === 'resolved' || stage === 'dead') && (
                                        <button
                                            onClick={() => setStage('idle')}
                                            className="mt-6 text-sm underline text-gray-500 hover:text-gray-800 dark:hover:text-gray-300 text-center w-full py-2"
                                        >
                                            Reset Simulation
                                        </button>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Right Panel: Cell Environment */}
                <div className={`lg:col-span-8 min-h-[500px] lg:min-h-0 rounded-2xl border-4 ${getBackgroundColor()} flex flex-col items-center justify-center relative overflow-hidden shadow-2xl transition-all duration-700`}>
                    <CellEnvironment stage={stage} />
                </div>
            </div>

            {/* Full-screen overlay for 'dead' stage */}
            <AnimatePresence>
                {stage === 'dead' && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 flex items-center justify-center bg-black/90 z-50"
                    >
                        <div className="text-center p-8 bg-gray-900 rounded-lg shadow-2xl border border-gray-700">
                            <AlertTriangle className="w-16 h-16 mx-auto mb-4 text-red-500 animate-pulse" />
                            <h2 className="text-3xl font-bold text-red-500 mb-2">SIMULATION ENDED</h2>
                            <p className="text-lg text-gray-300 mb-6">Patient expired due to untreated crisis.</p>
                            <button
                                onClick={() => setStage('idle')}
                                className="py-3 px-8 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-bold transition-all transform hover:scale-105 shadow-md"
                            >
                                Reset Simulation
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function Monitor({ stage }) {
    const [stats, setStats] = useState({ hr: 80, etco2: 35, temp: 36.8 });

    useEffect(() => {
        let interval;
        if (stage === 'crisis') {
            interval = setInterval(() => {
                setStats(prev => ({
                    hr: Math.min(prev.hr + Math.floor(Math.random() * 5) + 2, 160),
                    etco2: Math.min(prev.etco2 + Math.floor(Math.random() * 2) + 1, 80),
                    temp: Math.min(prev.temp + 0.1, 41.5)
                }));
            }, 1000);
        } else if (stage === 'resolved') {
            interval = setInterval(() => {
                setStats(prev => ({
                    hr: Math.max(prev.hr - 5, 85),
                    etco2: Math.max(prev.etco2 - 2, 40),
                    temp: Math.max(prev.temp - 0.2, 37.5)
                }));
            }, 1000);
        } else if (stage === 'dead') {
            // Flatline
            setStats({ hr: 0, etco2: 0, temp: prev => prev.temp });
        } else if (stage === 'idle') {
            setStats({ hr: 80, etco2: 35, temp: 36.8 });
        }
        return () => clearInterval(interval);
    }, [stage]);

    return (
        <div className="bg-black text-green-500 rounded-xl p-6 font-mono shadow-[0_0_20px_rgba(0,0,0,0.5)] border-4 border-gray-800 relative overflow-hidden">
            <div className="absolute top-2 right-4 text-xs text-gray-500 flex items-center"><Activity className="w-4 h-4 mr-1 shrink-0" /> MONITOR</div>

            {/* Grid Background */}
            <div className="absolute inset-0 opacity-10 pointer-events-none z-0" style={{ backgroundImage: 'linear-gradient(#0f0 1px, transparent 1px), linear-gradient(90deg, #0f0 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

            {/* Sweep Line Animation (Alive) */}
            {stage !== 'dead' && (
                <motion.div
                    className="absolute inset-y-0 left-0 w-2 bg-green-400/50 blur-[2px] z-0"
                    animate={{ left: ['0%', '100%'] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                />
            )}

            <div className="grid grid-cols-2 gap-6 relative z-10 mt-4">
                <div className="bg-gray-900/80 p-4 rounded-lg border border-gray-800 relative">
                    <div className="text-xs text-green-400/70 mb-1 flex items-center justify-between">
                        <span>HEART RATE</span>
                        {stage !== 'dead' && <Heart className={`w-3 h-3 ${stage === 'crisis' ? 'animate-ping text-red-500' : 'animate-pulse'}`} />}
                    </div>
                    <div className="flex items-end justify-between">
                        <div className={`text-4xl sm:text-5xl font-bold ${stage === 'crisis' ? 'text-red-500' : 'text-green-500'} transition-colors duration-300 font-mono tracking-tighter`}>
                            {stats.hr}
                        </div>
                        <div className="text-sm font-bold text-gray-500 mb-1">bpm</div>
                    </div>
                </div>

                <div className="bg-gray-900/80 p-4 rounded-lg border border-gray-800 relative">
                    <div className="text-xs text-green-400/70 mb-1 flex items-center justify-between">
                        <span>ETCO2</span>
                        {stage !== 'dead' && <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />}
                    </div>
                    <div className="flex items-end justify-between">
                        <div className={`text-4xl sm:text-5xl font-bold ${stage === 'crisis' ? 'text-red-500 animate-pulse' : 'text-green-500'} transition-colors duration-300 font-mono tracking-tighter`}>
                            {stats.etco2}
                        </div>
                        <div className="text-sm font-bold text-gray-500 mb-1">mmHg</div>
                    </div>
                </div>

                <div className="col-span-2 bg-gray-900/80 p-4 rounded-lg border border-gray-800 flex justify-between items-center relative">
                    <div>
                        <div className="text-xs text-green-400/70 mb-1 flex items-center">
                            <Thermometer className="w-3 h-3 mr-1" /> CORE TEMP
                        </div>
                        <div className={`text-3xl font-bold ${stage === 'crisis' ? 'text-orange-500' : 'text-green-500'} transition-colors duration-300 font-mono tracking-tighter`}>
                            {stats.temp.toFixed(1)}°C
                        </div>
                    </div>
                    {/* Simulated Waveform Line */}
                    <div className="flex-1 ml-4 h-12 flex items-center opacity-60">
                        {stage === 'dead' ? (
                            <div className="w-full h-0.5 bg-red-600 rounded-full" /> // Flatline
                        ) : (
                            <svg className="w-full h-full" viewBox="0 0 100 20" preserveAspectRatio="none">
                                <motion.path
                                    d={stage === 'crisis'
                                        ? "M0,10 L10,10 L15,0 L20,20 L25,5 L30,10 L100,10" // Tachycardia/chaotic
                                        : "M0,10 L40,10 L45,0 L50,15 L55,10 L100,10" // Normal sinus rhythm
                                    }
                                    fill="none"
                                    stroke={stage === 'crisis' ? '#ef4444' : '#22c55e'}
                                    strokeWidth="1.5"
                                    vectorEffect="non-scaling-stroke"
                                    animate={{ x: [-100, 0] }}
                                    transition={{ duration: stage === 'crisis' ? 0.5 : 1, repeat: Infinity, ease: "linear" }}
                                />
                            </svg>
                        )}
                    </div>
                </div>
            </div>

            {stage === 'dead' && (
                <div className="absolute inset-0 bg-red-900/20 z-20 pointer-events-none mix-blend-color-burn" />
            )}
        </div>
    );
}

function CellEnvironment({ stage }) {
    const caParticles = Array.from({ length: 40 });

    return (
        <div className="relative w-full h-full flex items-center justify-center p-8 bg-gradient-to-br from-blue-900/20 to-purple-900/20">

            {/* Sarcoplasmic Reticulum */}
            <div className="absolute top-4 sm:top-10 left-4 sm:left-10 right-4 sm:right-10 h-28 sm:h-32 lg:h-1/4 bg-blue-500/10 rounded-2xl sm:rounded-[3rem] border-4 border-blue-500/30 flex items-center justify-center overflow-hidden z-0 shadow-inner">
                <span className="text-blue-200/50 font-bold text-center text-sm sm:text-xl lg:text-2xl tracking-wide sm:tracking-widest uppercase px-4 z-10 w-full flex items-center justify-center">Sarcoplasmic Reticulum (SR)</span>
                {/* Calcium Reservoir */}
                <div className="absolute inset-0 bg-blue-400/20" />
            </div>

            {/* Cytoplasm */}
            <div className="absolute bottom-4 sm:bottom-10 left-4 sm:left-10 right-4 sm:right-10 h-28 sm:h-32 lg:h-1/4 bg-red-500/5 rounded-2xl sm:rounded-[3rem] border-4 border-red-500/20 flex flex-col items-center justify-center z-0 shadow-inner">
                <span className="text-red-200/50 font-bold text-center text-sm sm:text-xl lg:text-2xl tracking-wide sm:tracking-widest uppercase px-4">Cytoplasm</span>
            </div>

            {/* RYR1 Receptor Drop Zone */}
            <div className="relative z-10 bg-gray-900 rounded-full p-6 border-8 border-gray-700 shadow-2xl flex flex-col items-center justify-center w-56 h-56 sm:w-64 sm:h-64">

                {stage === 'crisis' && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute inset-[-40px] rounded-full border-4 border-dashed border-clinical-500/60 pointer-events-none"
                    />
                )}

                <motion.div
                    animate={
                        stage === 'crisis' ? { rotate: [0, 5, -5, 0], scale: 1.1, borderColor: '#ef4444' } :
                            stage === 'resolved' ? { rotate: 0, scale: 1, borderColor: '#14b8a6' } :
                                stage === 'dead' ? { rotate: 0, scale: 1, borderColor: '#7f1d1d' } :
                                    { borderColor: '#4b5563' }
                    }
                    transition={{ duration: 0.2, repeat: stage === 'crisis' ? Infinity : 0 }}
                    className="w-24 h-24 sm:w-32 sm:h-32 border-[8px] sm:border-[12px] rounded-full flex items-center justify-center bg-gray-800 absolute overflow-hidden"
                >
                    {/* Channel Hole */}
                    <motion.div
                        animate={{
                            scale: stage === 'crisis' || stage === 'failed' || stage === 'dead' ? 5 : stage === 'resolved' ? 0.2 : 1,
                            backgroundColor: stage === 'crisis' || stage === 'failed' ? '#ef4444' : stage === 'dead' ? '#7f1d1d' : stage === 'resolved' ? '#14b8a6' : '#9ca3af'
                        }}
                        transition={{ type: "spring", stiffness: 100 }}
                        className="w-6 h-6 sm:w-8 sm:h-8 rounded-full"
                    />
                </motion.div>

                <div className="absolute -bottom-6 sm:-bottom-8 bg-gray-800 text-gray-200 px-3 sm:px-4 py-1 rounded-full text-xs sm:text-sm font-bold border border-gray-600 shadow-lg text-center leading-tight sm:leading-normal">
                    RYR1 Receptor {stage === 'crisis' && <span className="block sm:inline text-red-400">(MUTATED)</span>}
                    {stage === 'crisis' && <div className="text-[10px] text-clinical-400 mt-1 sm:hidden uppercase font-black">Drop Here</div>}
                </div>
            </div>

            {/* Calcium Particles flowing */}
            <AnimatePresence>
                {(stage === 'crisis' || stage === 'failed') && caParticles.map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: -100, x: (Math.random() - 0.5) * 100, scale: 0 }}
                        animate={{
                            opacity: [0, 1, 0],
                            y: 200 + Math.random() * 100,
                            x: (Math.random() - 0.5) * 400,
                            scale: [0, 1.5, 0.5]
                        }}
                        exit={{ opacity: 0, scale: 0 }}
                        transition={{
                            duration: 1 + Math.random() * 2,
                            repeat: stage === 'failed' ? Infinity : Infinity,
                            delay: Math.random() * 2
                        }}
                        className="absolute rounded-full bg-blue-400 shadow-[0_0_10px_#60a5fa] w-4 h-4 z-20 font-bold text-[8px] flex items-center justify-center text-blue-900"
                    >
                        Ca²⁺
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
}
