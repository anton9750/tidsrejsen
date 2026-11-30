import { useCallback, useEffect, useState } from 'react'
import { fetchWikiSummary } from '../services/wikipedia'
import { HISTORICAL_FIGURES } from '../data/historicalFigures'

export interface PictureQuizQuestion {
  correctAnswer: string
  imageUrl?: string
  options: string[]
}

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)]
}

function buildOptions(correctAnswer: string): string[] {
  const decoyPool = HISTORICAL_FIGURES.filter((name) => name !== correctAnswer)
  const decoys: string[] = []

  while (decoys.length < 3 && decoyPool.length > 0) {
    const index = Math.floor(Math.random() * decoyPool.length)
    decoys.push(decoyPool[index])
    decoyPool.splice(index, 1)
  }

  const options = [correctAnswer, ...decoys]
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[options[i], options[j]] = [options[j], options[i]]
  }
  return options
}

export function usePictureQuizQuestion() {
  const [question, setQuestion] = useState<PictureQuizQuestion | null>(null)
  const [loading, setLoading] = useState(true)

  const loadNextQuestion = useCallback(() => {
    let cancelled = false
    setLoading(true)

    async function load() {
      let attempts = 0
      while (attempts < 5) {
        const correctAnswer = pickRandom(HISTORICAL_FIGURES)
        try {
          const summary = await fetchWikiSummary(correctAnswer, 'en')
          if (summary.thumbnailUrl) {
            if (!cancelled) {
              setQuestion({
                correctAnswer,
                imageUrl: summary.thumbnailUrl,
                options: buildOptions(correctAnswer),
              })
              setLoading(false)
            }
            return
          }
        } catch {
          // prøv en anden person
        }
        attempts++
      }

      if (!cancelled) {
        const correctAnswer = pickRandom(HISTORICAL_FIGURES)
        setQuestion({ correctAnswer, options: buildOptions(correctAnswer) })
        setLoading(false)
      }
    }

    load()

    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => loadNextQuestion(), [loadNextQuestion])

  return { question, loading, loadNextQuestion }
}
