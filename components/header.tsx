'use client'

import { useTheme } from './theme-provider'
import { useLanguage } from './language-provider'
import { motion } from 'framer-motion'
import { Sun, Moon, Globe } from 'lucide-react'

export function Header() {
  const { theme, toggleTheme } = useTheme()
  const { language, setLanguage, t } = useLanguage()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <span className="text-3xl">🎯</span>
          <span className="font-bold text-xl text-foreground">{t('title')}</span>
        </motion.div>

        <div className="flex items-center gap-2">
          {/* Language Toggle */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setLanguage(language === 'ru' ? 'kk' : 'ru')}
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-secondary/50 hover:bg-secondary text-secondary-foreground transition-colors"
          >
            <Globe className="w-4 h-4" />
            <span className="text-sm font-medium uppercase">{language}</span>
          </motion.button>

          {/* Theme Toggle */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-accent/50 hover:bg-accent text-accent-foreground transition-colors"
            aria-label={theme === 'light' ? t('darkTheme') : t('lightTheme')}
          >
            {theme === 'light' ? (
              <Moon className="w-5 h-5" />
            ) : (
              <Sun className="w-5 h-5" />
            )}
          </motion.button>
        </div>
      </div>
    </header>
  )
}
