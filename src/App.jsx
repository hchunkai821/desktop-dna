import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Landing from './components/Landing.jsx';
import Quiz from './components/Quiz.jsx';
import Analyzing from './components/Analyzing.jsx';
import Result from './components/Result.jsx';
import { QUESTIONS, getResult } from './data.js';

const page = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.22, ease: 'easeIn' } },
};

export default function App() {
  const [view, setView] = useState('landing');
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);

  const go = (v) => {
    setView(v);
    window.scrollTo({ top: 0 });
  };

  const start = () => {
    setAnswers([]);
    go('quiz');
  };

  const answer = (type) => {
    const next = [...answers, type];
    setAnswers(next);
    if (next.length === QUESTIONS.length) {
      setResult(getResult(next));
      go('analyzing');
    }
  };

  const back = () => {
    if (answers.length === 0) go('landing');
    else setAnswers((a) => a.slice(0, -1));
  };

  const finishAnalyzing = useCallback(() => go('result'), []);

  return (
    <div className="min-h-[100dvh] w-full overflow-x-hidden bg-outer">
      <main className="relative mx-auto min-h-[100dvh] w-full max-w-[430px] overflow-x-hidden bg-mist sm:shadow-[0_0_0_1px_#E0DFDA,0_30px_80px_-40px_rgba(24,24,27,0.35)]">
        <AnimatePresence mode="wait">
          <motion.div key={view} variants={page} initial="initial" animate="animate" exit="exit">
            {view === 'landing' && <Landing onStart={start} />}
            {view === 'quiz' && <Quiz answers={answers} onAnswer={answer} onBack={back} />}
            {view === 'analyzing' && <Analyzing onDone={finishAnalyzing} />}
            {view === 'result' && result && <Result type={result} onRestart={start} />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
