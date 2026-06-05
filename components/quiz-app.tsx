'use client'

import { useState, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Header } from '@/components/header'
import { QuizSetup } from '@/components/quiz-setup'
import { QuizGame } from '@/components/quiz-game'
import { QuizResults } from '@/components/quiz-results'
import { Question, reshuffleAnswers } from '@/lib/quiz-parser'

type GameState = 'setup' | 'playing' | 'results'

export function QuizApp() {
  const [gameState, setGameState] = useState<GameState>('setup')
  const [questions, setQuestions] = useState<Question[]>([])
  const [score, setScore] = useState(0)
  const [total, setTotal] = useState(0)

  const handleStart = useCallback((parsedQuestions: Question[]) => {
    setQuestions(parsedQuestions)
    setGameState('playing')
  }, [])

  const handleComplete = useCallback((finalScore: number, totalQuestions: number) => {
    setScore(finalScore)
    setTotal(totalQuestions)
    setGameState('results')
  }, [])

  const handleRetry = useCallback(() => {
    // Reshuffle answers for retry
    setQuestions(reshuffleAnswers(questions))
    setGameState('playing')
  }, [questions])

  const handleNewQuiz = useCallback(() => {
    setQuestions([])
    setScore(0)
    setTotal(0)
    setGameState('setup')
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Decorative Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      {/* Main Content */}
      <main className="relative pt-24 pb-12 px-4">
        <AnimatePresence mode="wait">
          {gameState === 'setup' && (
            <QuizSetup key="setup" onStart={handleStart} />
          )}
          {gameState === 'playing' && (
            <QuizGame
              key="playing"
              questions={questions}
              onComplete={handleComplete}
            />
          )}
          {gameState === 'results' && (
            <QuizResults
              key="results"
              score={score}
              total={total}
              onRetry={handleRetry}
              onNewQuiz={handleNewQuiz}
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}
