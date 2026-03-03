import { motion } from 'framer-motion';
import { BookOpen, Thermometer, BrainCircuit, HeartPulse, ShieldAlert, Zap, Activity } from 'lucide-react';
import { useState } from 'react';

const sections = [
    {
        id: "definition",
        title: "Definition & Etiology",
        icon: <BookOpen className="w-8 h-8 text-clinical-500" />,
        bullets: [
            "Malignant hyperthermia (MH) is a rare life-threatening condition.",
            "It is caused by an excitation–contraction coupling defect.",
            "Susceptibility to MH is often inherited as an autosomal dominant disorder.",
            "Burn victims and individuals with muscular dystrophy, myopathy, and osteogenesis imperfecta are susceptible."
        ]
    },
    {
        id: "pathophysiology",
        title: "Pathophysiology & The Core Problem",
        icon: <BrainCircuit className="w-8 h-8 text-clinical-500" />,
        bullets: [
            "Most commonly due to a mutation in the RYR1 gene, and sometimes involves CACNA1S.",
            "These mutations cause uncontrolled Ca²⁺ release from the SR.",
            "When a susceptible patient receives volatile anesthetics or Succinylcholine, the mutated RYR1 calcium channel stays OPEN.",
            "Massive Ca²⁺ floods the cytoplasm with no regulation, leading to sustained muscle contraction, massive ATP consumption, and hypermetabolism.",
            "Hyperthermia is secondary to a hypermetabolic crisis."
        ]
    },
    {
        id: "consequences",
        title: "Downstream Cellular Consequences",
        icon: <Zap className="w-8 h-8 text-yellow-500" />,
        bullets: [
            "Because ATP gets depleted, the muscle cell membrane destabilizes and rhabdomyolysis occurs.",
            "Potassium leaks causing hyperkalemia.",
            "Myoglobin is released and metabolic acidosis develops."
        ]
    },
    {
        id: "presentation",
        title: "Clinical Presentation (Early vs. Late)",
        icon: <Activity className="w-8 h-8 text-alert-500" />,
        bullets: [
            "Early Signs (during anesthesia): Increase in CO₂, tachycardia, muscle rigidity, and rapid breathing / ↑ O2 consumption.",
            "Late Signs: Hyperthermia, acidosis (metabolic + respiratory), hyperkalemia, and arrhythmias.",
            "Severe Complications (if untreated): Rhabdomyolysis, myoglobin in urine, kidney failure, and cardiovascular collapse."
        ]
    },
    {
        id: "prevention",
        title: "Prevention & Investigations",
        icon: <ShieldAlert className="w-8 h-8 text-blue-500" />,
        bullets: [
            "Prevention: Take a detailed family history for pre-surgery screening. Strictly avoid volatile gases and succinylcholine; use safe alternatives like Propofol or regional nerve blocks. Flush anesthesia machines thoroughly with high-flow oxygen.",
            "Investigations: Acute blood tests show severe hyperkalaemia, mixed acidosis, and massive Creatine Kinase (CK >10,000 U/L).",
            "The Gold Standard Diagnosis is the Caffeine-Halothane Contracture Test (CHCT), performed post-recovery using a fresh muscle biopsy."
        ]
    },
    {
        id: "management",
        title: "Case Management (Treatment & Support)",
        icon: <HeartPulse className="w-8 h-8 text-green-500" />,
        bullets: [
            "Immediate Action: Instantly halt all triggering anesthetics and hyperventilate with 100% oxygen.",
            "The Antidote: Administer Dantrolene Sodium (2.5 mg/kg IV). It directly locks the RYR1 receptor.",
            "Active Cooling: Physically cool core temperature using ice packs and cold IV fluids.",
            "Renal Protection: Administer massive IV fluids and sodium bicarbonate.",
            "Cardiac Care: Treat hyperkalaemia with insulin and glucose. NEVER use calcium channel blockers with Dantrolene.",
            "ICU Protocol: Mandatory observation for 24-48 hours due to a high 25% relapse rate."
        ]
    }
];

const questions = [
    {
        q: "What is the genetic pattern most commonly associated with MH?",
        options: ["Autosomal recessive", "Autosomal dominant", "X-linked recessive", "Mitochondrial inheritance"],
        answer: 1 // index 1
    },
    {
        q: "Which of the following is a common triggering agent for MH?",
        options: ["Propofol and Fentanyl", "Nitrous oxide and Rocuronium", "Volatile anesthetic agents and succinylcholine", "Ketamine and Midazolam"],
        answer: 2
    },
    {
        q: "Which muscle-related complication is associated with MH?",
        options: ["Muscle atrophy", "Muscle spasm with rigidity", "Flaccid paralysis", "Fasciculations only"],
        answer: 1
    },
    {
        q: "Which receptor is primarily responsible for the release of Ca2+ from the SR during muscle contraction?",
        options: ["Nicotinic acetylcholine receptor", "Dihydropyridine receptor (DHPR)", "Ryanodine receptor (RYR)", "GABA receptor"],
        answer: 2
    },
    {
        q: "What is the effect of increased intracellular Ca2+ during malignant hyperthermia?",
        options: ["Decreased ATP consumption", "Muscle relaxation", "Hypothermia", "Increased heat production and metabolism"],
        answer: 3
    }
];

export default function ReviewMode() {
    return (
        <div className="flex-1 bg-white dark:bg-clinical-950 px-6 py-12 lg:py-24">
            <div className="max-w-3xl mx-auto space-y-32">
                {/* Header Intro */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="text-center"
                >
                    <Thermometer className="w-16 h-16 mx-auto text-clinical-500 mb-6" />
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-gray-100 tracking-tight mb-6">
                        Clinical Review
                    </h1>
                    <p className="text-xl text-gray-600 dark:text-gray-400">
                        A scrollytelling journey through the pathophysiology, presentation, and management of Malignant Hyperthermia.
                    </p>
                </motion.div>

                {/* Content Sections */}
                {sections.map((section, index) => (
                    <motion.div
                        key={section.id}
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-150px" }}
                        transition={{ duration: 0.8, type: "spring", bounce: 0.2 }}
                        className="relative"
                    >
                        {/* Thread Line connecting sections (mobile hidden) */}
                        {index !== sections.length - 1 && (
                            <div className="hidden md:block absolute left-8 top-24 bottom-[-128px] w-0.5 bg-gray-200 dark:bg-gray-800" />
                        )}

                        <div className="bg-gray-50 dark:bg-gray-900 rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 dark:border-gray-800 relative z-10">
                            <div className="flex items-center space-x-4 mb-8">
                                <div className="p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 text-clinical-600">
                                    {section.icon}
                                </div>
                                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-100">
                                    {section.title}
                                </h2>
                            </div>

                            <ul className="space-y-4">
                                {section.bullets.map((bullet, i) => (
                                    <motion.li
                                        key={i}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.1 * i, duration: 0.5 }}
                                        className="flex text-lg text-gray-700 dark:text-gray-300 leading-relaxed"
                                    >
                                        <span className="text-clinical-500 mr-3 font-bold mt-1">•</span>
                                        <span>{bullet}</span>
                                    </motion.li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                ))}

                {/* Interactive Quiz Section */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="pt-16"
                >
                    <QuizSection />
                </motion.div>

            </div>
        </div>
    );
}

function QuizSection() {
    const [currentQ, setCurrentQ] = useState(0);
    const [selected, setSelected] = useState(null);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);

    const handleSelect = (idx) => {
        if (selected !== null) return;
        setSelected(idx);

        setTimeout(() => {
            if (idx === questions[currentQ].answer) {
                setScore(s => s + 1);
            }

            if (currentQ < questions.length - 1) {
                setCurrentQ(q => q + 1);
                setSelected(null);
            } else {
                setShowResult(true);
            }
        }, 1500);
    };

    const resetQuiz = () => {
        setCurrentQ(0);
        setSelected(null);
        setScore(0);
        setShowResult(false);
    };

    return (
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 md:p-12 shadow-xl border border-gray-200 dark:border-gray-700">
            <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">Knowledge Check</h2>
                <p className="text-gray-500 dark:text-gray-400">Test your understanding of Malignant Hyperthermia.</p>
            </div>

            {!showResult ? (
                <div>
                    <div className="flex justify-between items-center mb-6 text-sm font-medium text-gray-500">
                        <span>Question {currentQ + 1} of {questions.length}</span>
                        <span>Score: {score}</span>
                    </div>

                    <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-6 leading-tight">
                        {questions[currentQ].q}
                    </h3>

                    <div className="space-y-3">
                        {questions[currentQ].options.map((opt, i) => {
                            const isSelected = selected === i;
                            const isCorrect = i === questions[currentQ].answer;
                            const hasAnswered = selected !== null;

                            let btnClass = "w-full text-left p-4 rounded-xl border-2 transition-all ";
                            if (!hasAnswered) {
                                btnClass += "border-gray-200 dark:border-gray-700 hover:border-clinical-400 hover:bg-clinical-50 dark:hover:bg-clinical-900/20 text-gray-700 dark:text-gray-300";
                            } else if (isCorrect) {
                                btnClass += "border-green-500 bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-200";
                            } else if (isSelected && !isCorrect) {
                                btnClass += "border-red-500 bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-200";
                            } else {
                                btnClass += "border-gray-200 dark:border-gray-700 text-gray-400 dark:text-gray-600 opacity-50";
                            }

                            return (
                                <button
                                    key={i}
                                    disabled={hasAnswered}
                                    onClick={() => handleSelect(i)}
                                    className={btnClass}
                                >
                                    {opt}
                                </button>
                            );
                        })}
                    </div>
                </div>
            ) : (
                <div className="text-center py-8">
                    <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-clinical-100 dark:bg-clinical-900 text-clinical-600 dark:text-clinical-400 mb-6">
                        <span className="text-3xl font-bold">{score}/{questions.length}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                        {score === questions.length ? "Perfect Score! Excellent." : "Good Effort!"}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-8">
                        You completed the clinical review and knowledge check.
                    </p>
                    <button
                        onClick={resetQuiz}
                        className="px-6 py-3 bg-clinical-600 hover:bg-clinical-700 text-white rounded-lg font-medium transition-colors"
                    >
                        Retake Quiz
                    </button>
                </div>
            )}
        </div>
    );
}
