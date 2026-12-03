import styled from 'styled-components';
import { useT } from '../../hooks/useT';
import { MAX_RATING, MIN_RATING } from '../../context/userDataReducer';

const Wrap = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing(2)};
`;

const Star = styled.button<{ $filled: boolean }>`
  border: none;
  background: none;
  padding: 0 2px;
  font-size: 1.6rem;
  line-height: 1;
  cursor: pointer;
  color: ${({ theme, $filled }) => ($filled ? theme.colors.accent : theme.colors.border)};

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 2px;
  }
`;

const ClearButton = styled.button`
  border: none;
  background: none;
  color: ${({ theme }) => theme.colors.textMuted};
  text-decoration: underline;
  cursor: pointer;
  font: inherit;
  font-size: 0.85rem;
`;

interface RatingStarsProps {
  value: number | undefined;
  onRate: (value: number | null) => void;
}

export function RatingStars({ value, onRate }: RatingStarsProps) {
  const t = useT();
  const stars = Array.from(
    { length: MAX_RATING - MIN_RATING + 1 },
    (_, index) => index + MIN_RATING
  );

  return (
    <Wrap role="group" aria-label={t('rating_title')}>
      {stars.map(star => (
        <Star
          key={star}
          type="button"
          $filled={value !== undefined && star <= value}
          aria-label={t('rating_star_label', { n: star })}
          aria-pressed={value === star}
          onClick={() => onRate(star)}
        >
          ★
        </Star>
      ))}
      {value !== undefined && (
        <ClearButton type="button" onClick={() => onRate(null)}>
          {t('rating_clear')}
        </ClearButton>
      )}
    </Wrap>
  );
}
