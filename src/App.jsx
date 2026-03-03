import { useState } from 'react';
import Navbar from './components/Navbar';
import SimulationMode from './components/SimulationMode';
import ReviewMode from './components/ReviewMode';
import Footer from './components/Footer';

function App() {
    const [mode, setMode] = useState('simulation'); // 'simulation' | 'review'

    return (
        <div className="min-h-screen flex flex-col pt-16">
            <Navbar mode={mode} setMode={setMode} />

            <main className="flex-1 flex flex-col">
                {mode === 'simulation' ? <SimulationMode /> : <ReviewMode />}
            </main>

            <Footer />
        </div>
    );
}

export default App;
