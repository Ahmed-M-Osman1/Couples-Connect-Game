"use client";

import { useReducer, useEffect } from 'react';
import { StartScreen } from './start-screen';
import { QuestionCard } from './question-card';
import { EndScreen } from './end-screen';
import { questions, type Question } from '@/lib/questions';
import { useI18n } from '@/context/i18n-context';

// Helper to shuffle an array
const shuffle = <T,>(array: T[]): T[] => {
  let currentIndex = array.length, randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
  }
  return array;
};

type GameState = {
  status: 'setup' | 'playing' | 'end';
  partners: { one: string; two: string };
  level: number;
  questionIndex: number;
  shuffledQuestions: Question[][];
  partnerAnswers: { one: boolean; two: boolean };
  key: number; // to force re-render on restart for animations
};

type GameAction =
  | { type: 'START_GAME'; payload: { partnerOne: string; partnerTwo: string } }
  | { type: 'SELECT_ANSWER'; payload: { partner: 'one' | 'two' } }
  | { type: 'NEXT_QUESTION' }
  | { type: 'RESTART' };


const createInitialState = (): GameState => ({
  status: 'setup',
  partners: { one: '', two: '' },
  level: 1,
  questionIndex: 0,
  shuffledQuestions: [],
  partnerAnswers: { one: false, two: false },
  key: Date.now(),
});

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'START_GAME': {
      const allLevels = [1, 2, 3, 4];
      const shuffledQuestions = allLevels.map(level => 
        shuffle(questions.filter(q => q.level === level)).slice(0, 10)
      );
      return {
        ...createInitialState(),
        status: 'playing',
        partners: { one: action.payload.partnerOne, two: action.payload.partnerTwo },
        shuffledQuestions,
      };
    }
    case 'SELECT_ANSWER':
      return {
        ...state,
        partnerAnswers: {
          ...state.partnerAnswers,
          [action.payload.partner]: !state.partnerAnswers[action.payload.partner],
        },
      };
    case 'NEXT_QUESTION': {
      const currentLevelQuestions = state.shuffledQuestions[state.level - 1];
      if (state.questionIndex < currentLevelQuestions.length - 1) {
        return {
          ...state,
          questionIndex: state.questionIndex + 1,
          partnerAnswers: { one: false, two: false },
        };
      } else if (state.level < 4) {
        return {
          ...state,
          level: state.level + 1,
          questionIndex: 0,
          partnerAnswers: { one: false, two: false },
        };
      } else {
        return { ...state, status: 'end' };
      }
    }
    case 'RESTART':
      return createInitialState();
    default:
      return state;
  }
}

export function CouplesConnectGame() {
  const [state, dispatch] = useReducer(gameReducer, createInitialState());
  const { language } = useI18n();

  useEffect(() => {
    const classesToRemove = Array.from(document.body.classList).filter(c => c.startsWith('level-'));
    document.body.classList.remove(...classesToRemove);

    let themeClass = 'level-1';
    if (state.status === 'playing') {
      themeClass = `level-${state.level}`;
    }
    
    document.body.classList.add(themeClass);
  }, [state.level, state.status]);

  const currentQuestion = state.status === 'playing' ? state.shuffledQuestions[state.level - 1]?.[state.questionIndex] : null;

  const renderContent = () => {
    switch (state.status) {
      case 'setup':
        return (
          <StartScreen
            onStart={(partnerOne, partnerTwo) => dispatch({ type: 'START_GAME', payload: { partnerOne, partnerTwo } })}
          />
        );
      case 'playing':
        if (!currentQuestion) return null;
        return (
          <QuestionCard
            key={`${state.level}-${state.questionIndex}`}
            level={state.level}
            questionNumber={state.questionIndex + 1}
            totalQuestions={state.shuffledQuestions[state.level - 1].length}
            questionText={currentQuestion.text[language]}
            partners={state.partners}
            partnerAnswers={state.partnerAnswers}
            onSelectAnswer={(partner) => dispatch({ type: 'SELECT_ANSWER', payload: { partner } })}
            onNextQuestion={() => dispatch({ type: 'NEXT_QUESTION' })}
          />
        );
      case 'end':
        return <EndScreen onRestart={() => dispatch({ type: 'RESTART' })} />;
      default:
        return null;
    }
  };
  
  return (
    <div key={state.key} className="w-full max-w-md mx-auto">
      {renderContent()}
    </div>
  );
}
