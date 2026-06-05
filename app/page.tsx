import { ThemeProvider } from '@/components/theme-provider'
import { LanguageProvider } from '@/components/language-provider'
import { QuizApp } from '@/components/quiz-app'

export default function Home() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <QuizApp />
      </LanguageProvider>
    </ThemeProvider>
  )
}