export interface Question {
  id: number
  question: string
  answers: string[]
  correctAnswer: string
}

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

export function parseQuestions(text: string): Question[] {
  const questions: Question[] = []
  
  // Try to parse as JSON first
  try {
    const json = JSON.parse(text)
    if (Array.isArray(json)) {
      return json.map((q, index) => ({
        id: index + 1,
        question: q.question || q.text || q.q,
        answers: shuffleArray(q.answers || q.options || q.choices || []),
        correctAnswer: q.correctAnswer || q.correct || q.answer,
      })).filter(q => q.question && q.answers.length > 0 && q.correctAnswer)
    }
  } catch {
    // Not JSON, continue with text parsing
  }

  // Try CSV format
  if (text.includes(',') && text.includes('\n')) {
    const lines = text.trim().split('\n')
    const csvQuestions: Question[] = []
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim()
      if (!line) continue
      
      // CSV format: question,answer1,answer2,answer3,answer4,correct_answer
      const parts = line.split(',').map(p => p.trim())
      if (parts.length >= 3) {
        const question = parts[0]
        const answers = parts.slice(1, -1)
        const correctAnswer = parts[parts.length - 1]
        
        if (answers.includes(correctAnswer)) {
          csvQuestions.push({
            id: csvQuestions.length + 1,
            question,
            answers: shuffleArray(answers),
            correctAnswer,
          })
        }
      }
    }
    
    if (csvQuestions.length > 0) {
      return csvQuestions
    }
  }

  // Parse text format (Russian)
  const questionBlocks = text.split(/(?=Вопрос:|Сұрақ:)/i).filter(block => block.trim())
  
  for (const block of questionBlocks) {
    const lines = block.trim().split('\n').map(l => l.trim()).filter(l => l)
    
    let questionText = ''
    const answers: string[] = []
    let correctAnswer = ''
    
    let inAnswers = false
    
    for (const line of lines) {
      // Match question line (Russian or Kazakh)
      if (line.match(/^(Вопрос|Сұрақ):/i)) {
        questionText = line.replace(/^(Вопрос|Сұрақ):\s*/i, '').trim()
        continue
      }
      
      // Match answers section start
      if (line.match(/^(Ответы|Жауаптар):/i)) {
        inAnswers = true
        continue
      }
      
      // Match correct answer line (Russian or Kazakh)
      if (line.match(/^(Правильный|Дұрыс):/i)) {
        correctAnswer = line.replace(/^(Правильный|Дұрыс):\s*/i, '').trim()
        inAnswers = false
        continue
      }
      
      // Match answer items
      if (inAnswers && line.startsWith('*')) {
        answers.push(line.replace(/^\*\s*/, '').trim())
      }
    }
    
    if (questionText && answers.length > 0 && correctAnswer) {
      questions.push({
        id: questions.length + 1,
        question: questionText,
        answers: shuffleArray(answers),
        correctAnswer,
      })
    }
  }
  
  return questions
}

export function reshuffleAnswers(questions: Question[]): Question[] {
  return questions.map(q => ({
    ...q,
    answers: shuffleArray(q.answers),
  }))
}
