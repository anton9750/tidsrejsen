import { useState, type FormEvent } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { useT } from '../hooks/useT';
import { useUserData } from '../hooks/useUserData';
import { itemKey, type Collection } from '../context/userDataReducer';
import { formatYear } from '../utils/format';
import { itemPath } from '../utils/links';

const Card = styled.article`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(4)};
  padding: ${({ theme }) => theme.spacing(5)};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
`;

const CardHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing(3)};
`;

const Count = styled.span`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const Description = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing(2)};
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(3)};
  max-width: 520px;
  margin-bottom: ${({ theme }) => theme.spacing(8)};

  label {
    display: flex;
    flex-direction: column;
    gap: ${({ theme }) => theme.spacing(1)};
    font-weight: 600;
  }

  input,
  textarea {
    padding: ${({ theme }) => theme.spacing(3)};
    font: inherit;
    border-radius: ${({ theme }) => theme.radii.md};
    border: 1px solid ${({ theme }) => theme.colors.border};
    background: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
  }

  textarea {
    min-height: 72px;
    resize: vertical;
  }
`;

const Button = styled.button<{ $danger?: boolean }>`
  padding: ${({ theme }) => theme.spacing(2)} ${({ theme }) => theme.spacing(4)};
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid ${({ theme, $danger }) => ($danger ? theme.colors.accent : theme.colors.border)};
  background: ${({ theme, $danger }) => ($danger ? theme.colors.accent : 'transparent')};
  color: ${({ theme, $danger }) => ($danger ? theme.colors.primaryText : theme.colors.text)};
  font: inherit;
  cursor: pointer;
`;

const PrimaryButton = styled(Button)`
  background: ${({ theme }) => theme.colors.primary};
  border-color: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.primaryText};
  font-weight: 600;
  align-self: flex-start;
  padding: ${({ theme }) => theme.spacing(3)} ${({ theme }) => theme.spacing(6)};
`;

const ItemList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(2)};
`;

const ItemRow = styled.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(3)};
  flex-wrap: wrap;
  padding: ${({ theme }) => theme.spacing(2)} ${({ theme }) => theme.spacing(3)};
  background: ${({ theme }) => theme.colors.background};
  border-radius: ${({ theme }) => theme.radii.sm};
`;

const ErrorText = styled.p`
  color: ${({ theme }) => theme.colors.accent};
  margin: 0;
`;

function CollectionCard({ collection }: { collection: Collection }) {
  const t = useT();
  const { updateCollection, deleteCollection, removeFromCollection } = useUserData();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(collection.name);
  const [description, setDescription] = useState(collection.description);

  function startEditing() {
    setName(collection.name);
    setDescription(collection.description);
    setEditing(true);
  }

  function save(event: FormEvent) {
    event.preventDefault();
    if (!name.trim()) return;
    updateCollection(collection.id, name, description);
    setEditing(false);
  }

  function remove() {
    if (window.confirm(t('collections_delete_confirm', { name: collection.name }))) {
      deleteCollection(collection.id);
    }
  }

  return (
    <Card aria-labelledby={`collection-${collection.id}`}>
      {editing ? (
        <Form onSubmit={save}>
          <label>
            {t('collections_name')}
            <input value={name} onChange={event => setName(event.target.value)} required />
          </label>
          <label>
            {t('collections_description')}
            <textarea value={description} onChange={event => setDescription(event.target.value)} />
          </label>
          <Actions>
            <PrimaryButton type="submit">{t('collections_save')}</PrimaryButton>
            <Button type="button" onClick={() => setEditing(false)}>
              {t('collections_cancel')}
            </Button>
          </Actions>
        </Form>
      ) : (
        <>
          <CardHeader>
            <h2 id={`collection-${collection.id}`}>{collection.name}</h2>
            <Count>{t('collections_count', { n: collection.items.length })}</Count>
          </CardHeader>
          {collection.description && <Description>{collection.description}</Description>}
          <Actions>
            <Button type="button" onClick={startEditing}>
              {t('collections_edit')}
            </Button>
            <Button type="button" $danger onClick={remove}>
              {t('collections_delete')}
            </Button>
          </Actions>
        </>
      )}

      {collection.items.length === 0 ? (
        <p>{t('collections_items_empty')}</p>
      ) : (
        <ItemList>
          {collection.items.map(item => (
            <ItemRow key={itemKey(item)}>
              <Link to={itemPath(item)}>
                {item.displayTitle}
                {item.year !== undefined ? ` (${formatYear(item.year, t)})` : ''}
              </Link>
              <Button
                type="button"
                onClick={() => removeFromCollection(collection.id, itemKey(item))}
              >
                {t('collections_remove_item')}
              </Button>
            </ItemRow>
          ))}
        </ItemList>
      )}
    </Card>
  );
}

export function Collections() {
  const t = useT();
  const { state, createCollection } = useUserData();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState<string | null>(null);

  function handleCreate(event: FormEvent) {
    event.preventDefault();
    if (!name.trim()) {
      setError(t('collections_name_required'));
      return;
    }
    createCollection(name, description);
    setName('');
    setDescription('');
    setError(null);
  }

  return (
    <section>
      <h1>{t('collections_title')}</h1>
      <p>{t('collections_intro')}</p>

      <h2>{t('collections_new')}</h2>
      <Form onSubmit={handleCreate} noValidate>
        <label>
          {t('collections_name')}
          <input value={name} onChange={event => setName(event.target.value)} />
        </label>
        <label>
          {t('collections_description')}
          <textarea value={description} onChange={event => setDescription(event.target.value)} />
        </label>
        {error && <ErrorText role="alert">{error}</ErrorText>}
        <PrimaryButton type="submit">{t('collections_create')}</PrimaryButton>
      </Form>

      {state.collections.length === 0 ? (
        <p>{t('collections_empty')}</p>
      ) : (
        state.collections.map(collection => (
          <CollectionCard key={collection.id} collection={collection} />
        ))
      )}
    </section>
  );
}
