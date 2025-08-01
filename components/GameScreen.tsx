
import React, { useState, useEffect } from 'react';
import { Question } from '../types';
import Target from './Target';

interface GameScreenProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  score: number;
  onAnswer: (isCorrect: boolean) => void;
}

const GameScreen: React.FC<GameScreenProps> = ({ question, questionNumber, totalQuestions, score, onAnswer }) => {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    setSelectedAnswer(null);
    setIsRevealed(false);
  }, [question]);

  const handleTargetClick = (option: string) => {
    if (isRevealed) return;

    setSelectedAnswer(option);
    setIsRevealed(true);
    const isCorrect = option === question.correctAnswer;
    
    setTimeout(() => {
      onAnswer(isCorrect);
    }, 1500); // Wait for animation before moving to next question
  };
  
  // Randomize target positions
  const [positions, setPositions] = useState<{top: string, left: string}[]>([]);

  useEffect(() => {
      const generatePositions = () => {
          const newPos = [
              { top: '20%', left: '15%' },
              { top: '20%', left: '65%' },
              { top: '55%', left: '15%' },
              { top: '55%', left: '65%' },
          ];
          // Shuffle positions
          for (let i = newPos.length - 1; i > 0; i--) {
              const j = Math.floor(Math.random() * (i + 1));
              [newPos[i], newPos[j]] = [newPos[j], newPos[i]];
          }
          setPositions(newPos);
      };
      generatePositions();
  }, [question]);


  return (
    <div className="relative w-full h-full flex flex-col items-center justify-start p-4 md:p-8 animate-fadeIn">
      {/* HUD */}
      <div className="w-full flex justify-between items-center font-orbitron text-lg md:text-2xl text-cyan-300 p-4 bg-black/30 rounded-lg border border-cyan-500/50 mb-4">
        <div>SCORE: <span className="text-white">{score}</span></div>
        <div>TARGET: <span className="text-white">{questionNumber} / {totalQuestions}</span></div>
      </div>

      {/* Question */}
      <div className="w-full text-center my-4 md:my-8">
        <p className="text-xl md:text-3xl font-roboto-mono text-white p-4 bg-black/30 rounded-lg">
          {question.question}
        </p>
      </div>

      {/* Targets */}
      <div className="relative flex-1 w-full max-w-5xl">
        {question.options.map((option, index) => (
          positions[index] && (
            <div 
              key={option} 
              className="absolute transition-all duration-500"
              style={{...positions[index]}}
            >
              <Target
                text={option}
                onClick={() => handleTargetClick(option)}
                isRevealed={isRevealed}
                isCorrect={option === question.correctAnswer}
                isSelected={option === selectedAnswer}
              />
            </div>
          )
        ))}
      </div>
    </div>
  );
};

export default GameScreen;
