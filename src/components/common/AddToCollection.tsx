import { useState } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { useT } from '../../hooks/useT';
import { useUserData } from '../../hooks/useUserData';
import type { ItemRef } from '../../types/content';

const Wrap = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing(2)};
`;

const Select = styled.select`
  padding: ${({ theme }) => theme.spacing(2)};
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  font: inherit;
`;

const Button = styled.button`
  padding: ${({ theme }) => theme.spacing(2)} ${({ theme }) => theme.spacing(4)};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  font: inherit;
  cursor: pointer;
`;

const Message = styled.span`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export function AddToCollection({ item }: { item: ItemRef }) {
  const t = useT();
  const { state, addToCollection } = useUserData();
  const [selectedId, setSelectedId] = useState('');
  const [message, setMessage] = useState<string | null>(null);

  if (state.collections.length === 0) {
    return (
      <Wrap>
        <Message>{t('collection_none')}</Message>
        <Link to="/samlinger">{t('collection_create_link')}</Link>
      </Wrap>
    );
  }

  const chosenId = state.collections.some(collection => collection.id === selectedId)
    ? selectedId
    : state.collections[0].id;

  return (
    <Wrap>
      <Select
        aria-label={t('collection_choose')}
        value={chosenId}
        onChange={event => {
          setSelectedId(event.target.value);
          setMessage(null);
        }}
      >
        {state.collections.map(collection => (
          <option key={collection.id} value={collection.id}>
            {collection.name}
          </option>
        ))}
      </Select>
      <Button
        type="button"
        onClick={() => {
          addToCollection(chosenId, item);
          setMessage(t('collection_added'));
        }}
      >
        {t('collection_add')}
      </Button>
      {message && <Message role="status">{message}</Message>}
    </Wrap>
  );
}
