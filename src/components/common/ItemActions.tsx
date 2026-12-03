import styled from 'styled-components';
import { useT } from '../../hooks/useT';
import { useUserData } from '../../hooks/useUserData';
import type { ItemRef } from '../../types/content';
import { AddToCollection } from './AddToCollection';
import { RatingStars } from './RatingStars';
import { ShareButton } from './ShareButton';

const Panel = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(4)};
  margin: ${({ theme }) => theme.spacing(6)} 0;
  padding: ${({ theme }) => theme.spacing(5)};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
`;

const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(3)};
`;

const FavoriteToggle = styled.button<{ $active: boolean }>`
  padding: ${({ theme }) => theme.spacing(2)} ${({ theme }) => theme.spacing(4)};
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid ${({ theme }) => theme.colors.primary};
  background: ${({ theme, $active }) => ($active ? theme.colors.primary : 'transparent')};
  color: ${({ theme, $active }) => ($active ? theme.colors.primaryText : theme.colors.primary)};
  font: inherit;
  font-weight: 600;
  cursor: pointer;
`;

const Label = styled.span`
  font-weight: 600;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

/** Favourite, rating, add-to-collection and share for one event or person. */
export function ItemActions({ item }: { item: ItemRef }) {
  const t = useT();
  const { isFavorite, toggleFavorite, getRating, rate } = useUserData();
  const favorite = isFavorite(item);

  return (
    <Panel aria-label={t('rating_title')}>
      <Row>
        <FavoriteToggle
          type="button"
          $active={favorite}
          aria-pressed={favorite}
          onClick={() => toggleFavorite(item)}
        >
          {favorite ? t('favorite_remove') : t('favorite_add')}
        </FavoriteToggle>
        <ShareButton />
      </Row>
      <Row>
        <Label>{t('rating_title')}</Label>
        <RatingStars value={getRating(item)} onRate={value => rate(item, value)} />
      </Row>
      <Row>
        <AddToCollection item={item} />
      </Row>
    </Panel>
  );
}
