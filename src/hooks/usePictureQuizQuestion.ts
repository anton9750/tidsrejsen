// Importerer React hooks
import { useEffect, useState } from 'react';
// Importerer Wikipedia service til at hente summaries
import { fetchWikiSummary } from '../services/wikipedia';
// Importerer liste af historiske figurer
import { HISTORICAL_FIGURES } from '../data/historicalFigures';

// Interface for et billed-quiz spørgsmål
export interface PictureQuizQuestion {
  correctAnswer: string;
  imageUrl?: string;
  options: string[];
}

// Hjælpefunktion: vælger et tilfældigt element fra en array
function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

// Hjælpefunktion: bygger svarmuligheder med 1 rigtig og 3 forkerte
function buildOptions(correctAnswer: string): string[] {
  const decoyPool = HISTORICAL_FIGURES.filter(name => name !== correctAnswer);
  const decoys: string[] = [];

  // Vælger 3 unikke forkerte svar
  while (decoys.length < 3 && decoyPool.length > 0) {
    const index = Math.floor(Math.random() * decoyPool.length);
    decoys.push(decoyPool[index]);
    decoyPool.splice(index, 1);
  }

  // Blander det rigtige svar med de forkerte
  const options = [correctAnswer, ...decoys];
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  return options;
}

// Hook til at håndtere billed-quiz spørgsmål
export function usePictureQuizQuestion() {
  // State for det aktuelle spørgsmål
  const [question, setQuestion] = useState<PictureQuizQuestion | null>(null);
  // State for om vi loader et nyt spørgsmål
  const [loading, setLoading] = useState(true);
  // State for loadNextQuestion funktionen (erstatning for useCallback)
  const [loadNextQuestion, setLoadNextQuestion] = useState<() => () => void>(() => () => {});

  // Opretter loadNextQuestion funktionen én gang (erstatning for useCallback med tom dependency array)
  useEffect(() => {
    let cancelled = false;

    const loadNextQuestionFn = () => {
      cancelled = false;
      setLoading(true);

      async function load() {
        let attempts = 0;
        // Forsøger op til 5 gange at finde en person med billede
        while (attempts < 5) {
          const correctAnswer = pickRandom(HISTORICAL_FIGURES);
          try {
            const summary = await fetchWikiSummary(correctAnswer, 'en');
            if (summary.thumbnailUrl) {
              if (!cancelled) {
                setQuestion({
                  correctAnswer,
                  imageUrl: summary.thumbnailUrl,
                  options: buildOptions(correctAnswer),
                });
                setLoading(false);
              }
              return;
            }
          } catch {
            // prøv en anden person
          }
          attempts++;
        }

        // Fallback: spørgsmål uden billede hvis ingen fundet med billede
        if (!cancelled) {
          const correctAnswer = pickRandom(HISTORICAL_FIGURES);
          setQuestion({ correctAnswer, options: buildOptions(correctAnswer) });
          setLoading(false);
        }
      }

      load();

      return () => {
        cancelled = true;
      };
    };

    setLoadNextQuestion(loadNextQuestionFn);
  }, []);

  // Kører loadNextQuestion ved mount (erstatning for useEffect med [loadNextQuestion])
  useEffect(() => {
    loadNextQuestion();
  }, [loadNextQuestion]);

  return { question, loading, loadNextQuestion };
}
