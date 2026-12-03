import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { useT } from '../hooks/useT';
import { useUserData } from '../hooks/useUserData';
import { itemKey } from '../context/userDataReducer';
import { itemPath } from '../utils/links';
import { formatYear } from '../utils/format';
import type { ItemRef } from '../types/content';

const List = styled.ul`
  list-style: none;
  margin: 0 0 ${({ theme }) => theme.spacing(8)};
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(3)};
`;

const Row = styled.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(3)};
  flex-wrap: wrap;
  padding: ${({ theme }) => theme.spacing(3)} ${({ theme }) => theme.spacing(4)};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
`;

const Badge = styled.span`
  font-size: 0.8rem;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-left: ${({ theme }) => theme.spacing(2)};
`;

const SmallButton = styled.button`
  padding: ${({ theme }) => theme.spacing(1)} ${({ theme }) => theme.spacing(3)};
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: transparent;
  color: ${({ theme }) => theme.colors.text};
  font: inherit;
  cursor: pointer;
`;

export function Favorites() {
  const t = useT();
  const { state, toggleFavorite } = useUserData();

  const events = state.favorites.filter(item => item.kind === 'event');
  const people = state.favorites.filter(item => item.kind === 'person');
  const ratings = Object.values(state.ratings);

  function renderItem(item: ItemRef) {
    return (
      <Row key={itemKey(item)}>
        <span>
          <Link to={itemPath(item)}>{item.displayTitle}</Link>
          {item.year !== undefined && <Badge>{formatYear(item.year, t)}</Badge>}
        </span>
        <SmallButton type="button" onClick={() => toggleFavorite(item)}>
          {t('collections_remove_item')}
        </SmallButton>
      </Row>
    );
  }

  const hasAny = state.favorites.length > 0 || ratings.length > 0;

  return (
    <section>
      <h1>{t('favorites_title')}</h1>
      <p>{t('favorites_intro')}</p>

      {!hasAny && <p>{t('favorites_empty')}</p>}

      {events.length > 0 && (
        <>
          <h2>{t('favorites_events')}</h2>
          <List>{events.map(renderItem)}</List>
        </>
      )}

      {people.length > 0 && (
        <>
          <h2>{t('favorites_people')}</h2>
          <List>{people.map(renderItem)}</List>
        </>
      )}

      <h2>{t('favorites_ratings')}</h2>
      {ratings.length === 0 ? (
        <p>{t('favorites_ratings_empty')}</p>
      ) : (
        <List>
          {ratings.map(entry => (
            <Row key={itemKey(entry.item)}>
              <span>
                <Link to={itemPath(entry.item)}>{entry.item.displayTitle}</Link>
              </span>
              <span aria-label={`${entry.value} / 5`}>
                {'★'.repeat(entry.value)}
                {'☆'.repeat(5 - entry.value)}
              </span>
            </Row>
          ))}
        </List>
      )}
    </section>
  );
}
