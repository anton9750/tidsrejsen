import { useState, type FormEvent } from 'react';
import styled from 'styled-components';
import { usePictureQuizQuestion } from '../hooks/usePictureQuizQuestion';
import { useSettings } from '../hooks/useSettings';
import { useT } from '../hooks/useT';
import { calculatePoints } from '../utils/scoring';
import type { Lang } from '../types/content';

interface Question {
  event: Record<Lang, string>;
  year: number;
}

const QUESTIONS: Question[] = [
  {
    event: { da: 'Danmark fik sin første grundlov', en: 'Denmark got its first constitution' },
    year: 1849,
  },
  { event: { da: 'Berlinmuren faldt', en: 'The Berlin Wall fell' }, year: 1989 },
  {
    event: { da: 'Den Franske Revolution begyndte', en: 'The French Revolution began' },
    year: 1789,
  },
  { event: { da: 'Columbus nåede Amerika', en: 'Columbus reached the Americas' }, year: 1492 },
  { event: { da: 'Anden Verdenskrig sluttede', en: 'World War II ended' }, year: 1945 },
  { event: { da: 'Mennesket landede på Månen', en: 'Humans landed on the Moon' }, year: 1969 },
  { event: { da: 'Romerriget faldt i vest', en: 'The Western Roman Empire fell' }, year: 476 },
  { event: { da: 'Danmark blev medlem af EF', en: 'Denmark joined the EEC' }, year: 1973 },
];

const PICTURE_QUIZ_ROUNDS = 10;
const POINTS_PER_CORRECT_PICTURE = 10;

const ModeSelector = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing(3)};
  margin-bottom: ${({ theme }) => theme.spacing(6)};
  flex-wrap: wrap;
`;

const ModeButton = styled.button<{ $active: boolean }>`
  padding: ${({ theme }) => theme.spacing(3)} ${({ theme }) => theme.spacing(5)};
  border-radius: ${({ theme }) => theme.radii.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme, $active }) => ($active ? theme.colors.primary : theme.colors.surface)};
  color: ${({ theme, $active }) => ($active ? theme.colors.primaryText : theme.colors.text)};
  font: inherit;
  font-weight: 600;
  cursor: pointer;
`;

const Form = styled.form`
  display: flex;
  gap: ${({ theme }) => theme.spacing(3)};
  align-items: center;
  margin: ${({ theme }) => theme.spacing(6)} 0;
`;

const YearInput = styled.input`
  width: 120px;
  padding: ${({ theme }) => theme.spacing(3)};
  font: inherit;
  font-size: 1.1rem;
  border-radius: ${({ theme }) => theme.radii.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
`;

const SubmitButton = styled.button`
  padding: ${({ theme }) => theme.spacing(3)} ${({ theme }) => theme.spacing(6)};
  border: none;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.primaryText};
  font: inherit;
  font-weight: 600;
  cursor: pointer;
`;

const ResultBox = styled.div`
  padding: ${({ theme }) => theme.spacing(5)};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  margin-bottom: ${({ theme }) => theme.spacing(6)};
`;

const ScoreLine = styled.p`
  font-weight: 600;
  font-size: 1.1rem;
`;

const PersonImage = styled.img`
  display: block;
  max-width: 260px;
  max-height: 320px;
  border-radius: ${({ theme }) => theme.radii.lg};
  border: 1px solid ${({ theme }) => theme.colors.border};
  margin: ${({ theme }) => theme.spacing(5)} 0;
  object-fit: cover;
`;

const OptionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(160px, 1fr));
  gap: ${({ theme }) => theme.spacing(3)};
  max-width: 500px;
`;

const OptionButton = styled.button<{ $state?: 'correct' | 'wrong' }>`
  padding: ${({ theme }) => theme.spacing(3)} ${({ theme }) => theme.spacing(4)};
  border-radius: ${({ theme }) => theme.radii.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme, $state }) =>
    $state === 'correct' ? '#2e7d32' : $state === 'wrong' ? '#c62828' : theme.colors.surface};
  color: ${({ theme, $state }) => ($state ? '#fff' : theme.colors.text)};
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  text-align: left;
`;

function YearQuiz() {
  const t = useT();
  const { lang } = useSettings();
  const [round, setRound] = useState(0);
  const [guessInput, setGuessInput] = useState('');
  const [lastPoints, setLastPoints] = useState<number | null>(null);
  const [totalScore, setTotalScore] = useState(0);

  const isGameOver = round >= QUESTIONS.length;
  const currentQuestion = QUESTIONS[round];

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const guess = Number(guessInput);
    if (guessInput.trim() === '' || Number.isNaN(guess)) {
      return;
    }
    const points = calculatePoints(guess, currentQuestion.year);
    setTotalScore(totalScore + points);
    setLastPoints(points);
  }

  function handleNextRound() {
    setRound(round + 1);
    setGuessInput('');
    setLastPoints(null);
  }

  function handleRestart() {
    setRound(0);
    setGuessInput('');
    setLastPoints(null);
    setTotalScore(0);
  }

  if (isGameOver) {
    return (
      <ResultBox>
        <h2>{t('quiz_game_over')}</h2>
        <ScoreLine>{t('quiz_total', { score: totalScore })}</ScoreLine>
        <SubmitButton type="button" onClick={handleRestart}>
          {t('quiz_play_again')}
        </SubmitButton>
      </ResultBox>
    );
  }

  return (
    <>
      <p>{t('quiz_round', { n: round + 1, total: QUESTIONS.length, score: totalScore })}</p>

      <h2>{currentQuestion.event[lang]}</h2>

      {lastPoints === null ? (
        <Form onSubmit={handleSubmit}>
          <YearInput
            type="number"
            placeholder={t('quiz_guess_placeholder')}
            aria-label={t('quiz_guess_placeholder')}
            value={guessInput}
            onChange={event => setGuessInput(event.target.value)}
            autoFocus
          />
          <SubmitButton type="submit">{t('quiz_guess')}</SubmitButton>
        </Form>
      ) : (
        <ResultBox>
          <p>{t('quiz_correct_year', { year: currentQuestion.year })}</p>
          <ScoreLine>{t('quiz_points_round', { points: lastPoints })}</ScoreLine>
          <SubmitButton type="button" onClick={handleNextRound}>
            {t('quiz_next')}
          </SubmitButton>
        </ResultBox>
      )}
    </>
  );
}

function PictureQuiz() {
  const t = useT();
  const { question, loading, loadNextQuestion } = usePictureQuizQuestion();
  const [round, setRound] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  const isGameOver = round >= PICTURE_QUIZ_ROUNDS;

  function handleAnswer(option: string) {
    if (selectedAnswer || !question) {
      return;
    }
    setSelectedAnswer(option);
    if (option === question.correctAnswer) {
      setTotalScore(totalScore + POINTS_PER_CORRECT_PICTURE);
    }
  }

  function handleNextRound() {
    setRound(round + 1);
    setSelectedAnswer(null);
    loadNextQuestion();
  }

  function handleRestart() {
    setRound(0);
    setTotalScore(0);
    setSelectedAnswer(null);
    loadNextQuestion();
  }

  if (isGameOver) {
    return (
      <ResultBox>
        <h2>{t('quiz_game_over')}</h2>
        <ScoreLine>{t('quiz_total', { score: totalScore })}</ScoreLine>
        <SubmitButton type="button" onClick={handleRestart}>
          {t('quiz_play_again')}
        </SubmitButton>
      </ResultBox>
    );
  }

  return (
    <>
      <p>{t('quiz_round', { n: round + 1, total: PICTURE_QUIZ_ROUNDS, score: totalScore })}</p>

      <h2>{t('quiz_who')}</h2>

      {loading || !question ? (
        <p>{t('quiz_loading_image')}</p>
      ) : (
        <>
          {question.imageUrl && (
            <PersonImage src={question.imageUrl} alt={t('quiz_portrait_alt')} />
          )}

          <OptionsGrid>
            {question.options.map(option => {
              const state = !selectedAnswer
                ? undefined
                : option === question.correctAnswer
                  ? 'correct'
                  : option === selectedAnswer
                    ? 'wrong'
                    : undefined;

              return (
                <OptionButton key={option} $state={state} onClick={() => handleAnswer(option)}>
                  {option}
                </OptionButton>
              );
            })}
          </OptionsGrid>

          {selectedAnswer && (
            <ResultBox>
              <ScoreLine>
                {selectedAnswer === question.correctAnswer
                  ? t('quiz_correct')
                  : t('quiz_wrong', { name: question.correctAnswer })}
              </ScoreLine>
              <SubmitButton type="button" onClick={handleNextRound}>
                {t('quiz_next')}
              </SubmitButton>
            </ResultBox>
          )}
        </>
      )}
    </>
  );
}

export function Quiz() {
  const t = useT();
  const [mode, setMode] = useState<'year' | 'picture'>('year');

  return (
    <section>
      <h1>{t('quiz_title')}</h1>

      <ModeSelector role="group" aria-label={t('quiz_title')}>
        <ModeButton
          type="button"
          $active={mode === 'year'}
          aria-pressed={mode === 'year'}
          onClick={() => setMode('year')}
        >
          {t('quiz_mode_year')}
        </ModeButton>
        <ModeButton
          type="button"
          $active={mode === 'picture'}
          aria-pressed={mode === 'picture'}
          onClick={() => setMode('picture')}
        >
          {t('quiz_mode_person')}
        </ModeButton>
      </ModeSelector>

      {mode === 'year' ? <YearQuiz key="year" /> : <PictureQuiz key="picture" />}
    </section>
  );
}
