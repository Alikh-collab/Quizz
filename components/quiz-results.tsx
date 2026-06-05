'use client'

import { motion } from 'framer-motion'
import { Trophy, RotateCcw, Home, Star, Percent, CheckCircle } from 'lucide-react'
import { useLanguage } from './language-provider'

interface QuizResultsProps {
  score: number
  total: number
  onRetry: () => void
  onNewQuiz: () => void
}

export function QuizResults({ score, total, onRetry, onNewQuiz }: QuizResultsProps) {
  const { t } = useLanguage()
  const percentage = Math.round((score / total) * 100)
  
  const getEmoji = () => {
    if (percentage >= 90) return '🏆'
    if (percentage >= 70) return '🎉'
    if (percentage >= 50) return '💪'
    return '📚'
  }

  const getMessage = () => {
    if (percentage >= 90) return t('excellent')
    if (percentage >= 70) return t('good')
    return t('needsWork')
  }

  const getColor = () => {
    if (percentage >= 70) return 'text-success'
    if (percentage >= 50) return 'text-warning'
    return 'text-destructive'
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-md mx-auto"
    >
      <div className="bg-card rounded-3xl shadow-xl border border-border overflow-hidden">
        {/* Header */}
        <div className="p-8 text-center bg-primary/5">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', bounce: 0.6, delay: 0.2 }}
            className="text-8xl mb-4"
          >
            {getEmoji()}
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-2xl font-bold text-foreground mb-1"
          >
            {t('results')}
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className={`text-xl font-semibold ${getColor()}`}
          >
            {getMessage()}
          </motion.p>
        </div>

        {/* Stats */}
        <div className="p-6 space-y-4">
          {/* Score */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="flex items-center justify-between p-4 bg-muted/50 rounded-2xl"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Trophy className="w-5 h-5 text-primary" />
              </div>
              <span className="font-medium text-foreground">{t('yourScore')}</span>
            </div>
            <span className="text-2xl font-bold text-foreground">{score}</span>
          </motion.div>

          {/* Correct Answers */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="flex items-center justify-between p-4 bg-muted/50 rounded-2xl"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-success" />
              </div>
              <span className="font-medium text-foreground">{t('correctAnswers')}</span>
            </div>
            <span className="text-2xl font-bold text-foreground">{score} / {total}</span>
          </motion.div>

          {/* Percentage */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            className="flex items-center justify-between p-4 bg-muted/50 rounded-2xl"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent/50 flex items-center justify-center">
                <Percent className="w-5 h-5 text-accent-foreground" />
              </div>
              <span className="font-medium text-foreground">{t('percentage')}</span>
            </div>
            <span className={`text-2xl font-bold ${getColor()}`}>{percentage}%</span>
          </motion.div>

          {/* Stars Display */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex justify-center gap-2 py-4"
          >
            {[...Array(5)].map((_, i) => {
              const filled = i < Math.round(percentage / 20)
              return (
                <motion.div
                  key={i}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.9 + i * 0.1, type: 'spring', bounce: 0.5 }}
                >
                  <Star
                    className={`w-8 h-8 ${
                      filled ? 'text-warning fill-warning' : 'text-muted-foreground'
                    }`}
                  />
                </motion.div>
              )
            })}
          </motion.div>
        </div>

        {/* Actions */}
        <div className="p-6 pt-0 space-y-3">
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onRetry}
            className="w-full py-4 px-6 bg-primary text-primary-foreground rounded-2xl font-semibold flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-lg shadow-primary/30"
          >
            <RotateCcw className="w-5 h-5" />
            {t('tryAgain')}
          </motion.button>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onNewQuiz}
            className="w-full py-4 px-6 bg-secondary text-secondary-foreground rounded-2xl font-semibold flex items-center justify-center gap-2 hover:brightness-110 transition-all"
          >
            <Home className="w-5 h-5" />
            {t('newQuiz')}
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}
