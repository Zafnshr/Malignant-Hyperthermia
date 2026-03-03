export default function Footer() {
    const team = [
        "John Farag Rashad",
        "Omar Mostafa Ismail",
        "Abdelrahman Hani Zakaria",
        "Montaha Mazhar Fayez",
        "Youssef Waleed Elsaeed",
        "Ali Mohamed Idris"
    ];

    return (
        <footer className="bg-gray-900 border-t border-gray-800 py-12 px-6 mt-16">
            <div className="max-w-4xl mx-auto text-center space-y-6">
                <h3 className="text-xl font-bold text-gray-100 flex items-center justify-center space-x-2">
                    <span className="text-clinical-400">Team</span> Credits
                </h3>
                <p className="text-sm text-gray-400 max-w-2xl mx-auto">
                    This interactive educational tool was developed by doctorate-level pharmacology students to
                    provide an immersive learning experience on Malignant Hyperthermia.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-gray-300">
                    {team.map((member, i) => (
                        <div key={i} className="bg-gray-800/50 p-3 rounded-lg hover:bg-gray-800 transition-colors">
                            <span className="font-medium text-sm">{member}</span>
                        </div>
                    ))}
                </div>
                <div className="text-xs text-gray-500 pt-8 mt-8 border-t border-gray-800">
                    © {new Date().getFullYear()} Malignant Hyperthermia Explorer. Developed for educational purposes.
                </div>
            </div>
        </footer>
    );
}
