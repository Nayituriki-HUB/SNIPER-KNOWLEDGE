
import React, { useState, useCallback, useEffect } from 'react';
import { GameState, Question, Topic } from './types';
import { fetchTriviaQuestions } from './services/geminiService';
import StartScreen from './components/StartScreen';
import Loader from './components/Loader';
import GameScreen from './components/GameScreen';
import GameOverScreen from './components/GameOverScreen';
import Crosshair from './components/Crosshair';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.Start);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);

  useEffect(() => {
    // Preload background image
    const img = new Image();
    img.src = 'https://picsum.photos/seed/sniper-bg/1920/1080';
  }, []);

  const handleStartGame = useCallback(async (topic: Topic) => {
    setGameState(GameState.Loading);
    const fetchedQuestions = await fetchTriviaQuestions(topic);
    setQuestions(fetchedQuestions);
    setCurrentQuestionIndex(0);
    setScore(0);
    setGameState(GameState.Playing);
  }, []);

  const handleAnswer = useCallback((isCorrect: boolean) => {
    if (isCorrect) {
      setScore(prevScore => prevScore + 1);
    }
    
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prevIndex => prevIndex + 1);
    } else {
      setGameState(GameState.GameOver);
    }
  }, [currentQuestionIndex, questions.length]);

  const handleRestart = useCallback(() => {
    setGameState(GameState.Start);
  }, []);

  const renderContent = () => {
    switch (gameState) {
      case GameState.Start:
        return <StartScreen onStart={handleStartGame} />;
      case GameState.Loading:
        return <Loader text="GENERATING INTEL..." />;
      case GameState.Playing:
        return questions.length > 0 && (
          <GameScreen
            question={questions[currentQuestionIndex]}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={questions.length}
            score={score}
            onAnswer={handleAnswer}
          />
        );
      case GameState.GameOver:
        return <GameOverScreen score={score} totalQuestions={questions.length} onRestart={handleRestart} />;
      default:
        return <StartScreen onStart={handleStartGame} />;
    }
  };

  return (
    <main 
      className="h-screen w-screen bg-gray-900 overflow-hidden flex items-center justify-center cursor-none bg-cover bg-center"
      style={{ backgroundImage: "url('https://picsum.photos/seed/sniper-bg/1920/1080')" }}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>
      <div className="relative w-full h-full max-w-7xl mx-auto p-4 animate-scope-in">
        {gameState === GameState.Playing && <Crosshair />}
        {renderContent()}
      </div>
    </main>
  );
};

export default App;
