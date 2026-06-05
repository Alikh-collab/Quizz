'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, XCircle, ChevronRight } from 'lucide-react'
import { useLanguage } from './language-provider'
import { Question } from '@/lib/quiz-parser'

interface QuizGameProps {
  questions: Question[]
  onComplete: (score: number, total: number) => void
}

export function QuizGame({ questions, onComplete }: QuizGameProps) {
  const { t } = useLanguage()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)

  const currentQuestion = questions[currentIndex]
  const progress = ((currentIndex) / questions.length) * 100

  const handleAnswer = useCallback((answer: string) => {
    if (showResult) return
    
    setSelectedAnswer(answer)
    setShowResult(true)
    
    const correct = answer === currentQuestion.correctAnswer
    setIsCorrect(correct)
    
    if (correct) {
      setScore((prev) => prev + 1)
    }
  }, [showResult, currentQuestion.correctAnswer])

  useEffect(() => {
    if (!showResult) return

    const timer = setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex((prev) => prev + 1)
        setSelectedAnswer(null)
        setShowResult(false)
      } else {
        onComplete(score + (isCorrect ? 1 : 0), questions.length)
      }
    }, 1500)

    return () => clearTimeout(timer)
  }, [showResult, currentIndex, questions.length, score, isCorrect, onComplete])

  const getButtonStyle = (answer: string) => {
    if (!showResult) {
      return 'bg-card hover:bg-accent hover:scale-[1.02] border-border'
    }
    
    if (answer === currentQuestion.correctAnswer) {
      return 'bg-success text-success-foreground border-success scale-[1.02]'
    }
    
    if (answer === selectedAnswer && !isCorrect) {
      return 'bg-destructive text-destructive-foreground border-destructive'
    }
    
    return 'bg-muted border-border opacity-50'
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full max-w-2xl mx-auto"
    >
      {/* Progress and Score Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full">
              {t('question')} {currentIndex + 1} {t('of')} {questions.length}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">⭐</span>
            <span className="font-bold text-lg text-foreground">
              {t('score')}: {score}
            </span>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="h-3 bg-muted rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-primary rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          className="bg-card rounded-3xl shadow-xl border border-border overflow-hidden"
        >
          {/* Question */}
          <div className="p-6 bg-primary/5 border-b border-border">
            <div className="flex items-start gap-4">
              <span className="text-4xl">❓</span>
              <h2 className="text-xl font-semibold text-foreground leading-relaxed">
                {currentQuestion.question}
              </h2>
            </div>
          </div>

          {/* Answers */}
          <div className="p-6 space-y-3">
            {currentQuestion.answers.map((answer, index) => (
              <motion.button
                key={answer}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => handleAnswer(answer)}
                disabled={showResult}
                className={`w-full p-4 rounded-2xl border-2 text-left font-medium transition-all flex items-center gap-3 ${getButtonStyle(answer)}`}
              >
                <span className="w-8 h-8 rounded-full bg-background/50 flex items-center justify-center text-sm font-bold shrink-0">
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="flex-1">{answer}</span>
                {showResult && answer === currentQuestion.correctAnswer && (
                  <CheckCircle2 className="w-6 h-6 shrink-0" />
                )}
                {showResult && answer === selectedAnswer && !isCorrect && (
                  <XCircle className="w-6 h-6 shrink-0" />
                )}
                {!showResult && (
                  <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />
                )}
              </motion.button>
            ))}
          </div>

          {/* Feedback */}
          <AnimatePresence>
            {showResult && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className={`p-4 text-center font-bold text-lg ${
                  isCorrect ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'
                }`}
              >
                {isCorrect ? (
                  <span className="flex items-center justify-center gap-2">
                    ✅ {t('correct')}
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    ❌ {t('incorrect')}
                  </span>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}
