import { useState } from 'react';
import styled from 'styled-components';
import { Link, useSearchParams } from 'react-router-dom';
import { ShareButton } from '../components/common/ShareButton';
import { useSettings } from '../hooks/useSettings';
import { useT } from '../hooks/useT';
import { useWikiSuggestions } from '../hooks/useWikiSuggestions';
import { useWikiTopic } from '../hooks/useWikiTopic';
import { Skeleton } from '../components/common/Skeleton';
import { eventPath } from '../utils/links';

const Columns = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: ${({ theme }) => theme.spacing(8)};
  margin-top: ${({ theme }) => theme.spacing(6)};
`;

const Column = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(4)};
`;

const SearchBox = styled.div`
  position: relative;
`;

const Input = styled.input`
  width: 100%;
  padding: ${({ theme }) => theme.spacing(3)} ${({ theme }) => theme.spacing(4)};
  font: inherit;
  font-size: 1rem;
  border-radius: ${({ theme }) => theme.radii.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
`;

const SuggestionsList = styled.ul`
  position: absolute;
  z-index: 2;
  top: 100%;
  left: 0;
  right: 0;
  margin: ${({ theme }) => theme.spacing(1)} 0 0;
  padding: 0;
  list-style: none;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  overflow: hidden;
`;

const SuggestionItem = styled.li`
  button {
    display: block;
    width: 100%;
    text-align: left;
    padding: ${({ theme }) => theme.spacing(3)} ${({ theme }) => theme.spacing(4)};
    background: none;
    border: none;
    color: ${({ theme }) => theme.colors.text};
    font: inherit;
    cursor: pointer;

    &:hover {
      background: ${({ theme }) => theme.colors.background};
    }
  }
`;

const ResultCard = styled.article`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  overflow: hidden;
`;

const ResultImage = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
`;

const ResultBody = styled.div`
  padding: ${({ theme }) => theme.spacing(4)};
`;

const ResultTitle = styled.h3`
  margin: 0 0 ${({ theme }) => theme.spacing(2)};
`;

const ResultExtract = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.925rem;
  line-height: 1.6;
`;

const Placeholder = styled.div`
  padding: ${({ theme }) => theme.spacing(6)};
  color: ${({ theme }) => theme.colors.textMuted};
  text-align: center;
  border: 1px dashed ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
`;

const ShareHint = styled.p`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

interface PeriodColumnProps {
  label: string;
  title: string;
  onSelect: (title: string) => void;
}

function PeriodColumn({ label, title, onSelect }: PeriodColumnProps) {
  const t = useT();
  const { lang } = useSettings();
  const [query, setQuery] = useState('');
  const { suggestions } = useWikiSuggestions(query, lang);
  const { topic, loading, error } = useWikiTopic(title || null, lang);

  function pick(pickedTitle: string) {
    setQuery('');
    onSelect(pickedTitle);
  }

  return (
    <Column>
      <h2>{label}</h2>
      <SearchBox>
        <Input
          type="search"
          value={query}
          aria-label={label}
          placeholder={t('compare_search_placeholder')}
          onChange={event => setQuery(event.target.value)}
        />
        {suggestions.length > 0 && (
          <SuggestionsList>
            {suggestions.map(suggestion => (
              <SuggestionItem key={suggestion}>
                <button type="button" onMouseDown={() => pick(suggestion)}>
                  {suggestion}
                </button>
              </SuggestionItem>
            ))}
          </SuggestionsList>
        )}
      </SearchBox>

      {!title && <Placeholder>{t('compare_pick_prompt')}</Placeholder>}
      {title && loading && <Skeleton $height="200px" />}
      {title && error && <Placeholder>{t('compare_not_found', { title })}</Placeholder>}
      {title && !loading && !error && topic && (
        <ResultCard>
          {topic.thumbnailUrl && <ResultImage src={topic.thumbnailUrl} alt="" />}
          <ResultBody>
            <ResultTitle>
              <Link to={eventPath(lang, title)}>{topic.displayTitle}</Link>
            </ResultTitle>
            <ResultExtract>{topic.extract}</ResultExtract>
          </ResultBody>
        </ResultCard>
      )}
    </Column>
  );
}

export function Compare() {
  const t = useT();
  const [searchParams, setSearchParams] = useSearchParams();
  const left = searchParams.get('venstre') ?? '';
  const right = searchParams.get('hoejre') ?? '';

  function updateParam(key: 'venstre' | 'hoejre', value: string) {
    const next = new URLSearchParams(searchParams);
    next.set(key, value);
    setSearchParams(next, { replace: true });
  }

  return (
    <section>
      <h1>{t('compare_title')}</h1>
      <p>{t('compare_intro')}</p>
      <ShareHint>{t('compare_share_hint')}</ShareHint>
      <ShareButton />

      <Columns>
        <PeriodColumn
          label={t('compare_period_1')}
          title={left}
          onSelect={title => updateParam('venstre', title)}
        />
        <PeriodColumn
          label={t('compare_period_2')}
          title={right}
          onSelect={title => updateParam('hoejre', title)}
        />
      </Columns>
    </section>
  );
}
