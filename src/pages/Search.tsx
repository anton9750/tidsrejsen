import { useState, type FormEvent } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { Skeleton } from '../components/common/Skeleton';
import { useCurrentPosition } from '../hooks/useCurrentPosition';
import { useNearbyArticles } from '../hooks/useNearbyArticles';
import { useSettings } from '../hooks/useSettings';
import { useT } from '../hooks/useT';
import { useWikiSuggestions } from '../hooks/useWikiSuggestions';
import { fetchWikiSummary, type WikiSummary } from '../services/wikipedia';
import { eventPath } from '../utils/links';

const SearchForm = styled.form`
  position: relative;
  max-width: 480px;
  margin: ${({ theme }) => theme.spacing(6)} 0;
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

const ResultsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: ${({ theme }) => theme.spacing(5)};
  margin-top: ${({ theme }) => theme.spacing(6)};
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

const ErrorText = styled.p`
  color: ${({ theme }) => theme.colors.accent};
`;

const NearbySection = styled.section`
  margin-top: ${({ theme }) => theme.spacing(10)};
  padding-top: ${({ theme }) => theme.spacing(6)};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

const NearbyList = styled.ul`
  list-style: none;
  padding: 0;
  margin: ${({ theme }) => theme.spacing(4)} 0 0;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(3)};
`;

const NearbyItem = styled.li`
  display: flex;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing(4)};
  padding: ${({ theme }) => theme.spacing(3)} ${({ theme }) => theme.spacing(4)};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  flex-wrap: wrap;
`;

const Distance = styled.span`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.9rem;
  white-space: nowrap;
`;

const Button = styled.button`
  padding: ${({ theme }) => theme.spacing(3)} ${({ theme }) => theme.spacing(6)};
  border: none;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.primaryText};
  font: inherit;
  font-weight: 600;
  cursor: pointer;
`;

const Page = styled.section`
  min-height: 70vh;
`;

export function Search() {
  const t = useT();
  const { lang } = useSettings();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<WikiSummary[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { suggestions } = useWikiSuggestions(query, lang);

  const position = useCurrentPosition();
  const nearby = useNearbyArticles(position.position, lang);

  async function addResult(title: string) {
    setQuery('');
    setError(null);

    try {
      const summary = await fetchWikiSummary(title, lang);
      setResults(previous => [summary, ...previous]);
    } catch {
      setError(t('search_error', { title }));
    }
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (query.trim()) {
      addResult(query.trim());
    }
  }

  return (
    <Page>
      <h1>{t('search_title')}</h1>
      <p>{t('search_intro')}</p>

      <SearchForm onSubmit={handleSubmit} role="search">
        <Input
          type="search"
          value={query}
          aria-label={t('search_title')}
          placeholder={t('search_placeholder')}
          onChange={event => setQuery(event.target.value)}
        />
        {suggestions.length > 0 && (
          <SuggestionsList>
            {suggestions.map(title => (
              <SuggestionItem key={title}>
                <button type="button" onMouseDown={() => addResult(title)}>
                  {title}
                </button>
              </SuggestionItem>
            ))}
          </SuggestionsList>
        )}
      </SearchForm>

      {error && <ErrorText role="alert">{error}</ErrorText>}

      <ResultsGrid>
        {results.map(result => (
          <ResultCard key={`${result.title}-${result.displayTitle}`}>
            {result.thumbnailUrl && <ResultImage src={result.thumbnailUrl} alt="" />}
            <ResultBody>
              <ResultTitle>
                <Link to={eventPath(lang, result.title)}>{result.displayTitle}</Link>
              </ResultTitle>
              <ResultExtract>{result.extract}</ResultExtract>
            </ResultBody>
          </ResultCard>
        ))}
      </ResultsGrid>

      <NearbySection aria-labelledby="nearby-heading">
        <h2 id="nearby-heading">{t('search_nearby_title')}</h2>
        <p>{t('search_nearby_intro')}</p>

        <Button type="button" onClick={position.request} disabled={position.status === 'loading'}>
          {t('search_nearby_button')}
        </Button>

        {position.status === 'loading' && (
          <>
            <p>{t('search_nearby_loading')}</p>
            <Skeleton $height="80px" />
          </>
        )}
        {position.status === 'error' && (
          <ErrorText role="alert">{t('search_nearby_error')}</ErrorText>
        )}
        {position.status === 'ready' && nearby.loading && <Skeleton $height="80px" />}
        {position.status === 'ready' && nearby.error && (
          <ErrorText role="alert">{t('error_fetch')}</ErrorText>
        )}
        {position.status === 'ready' &&
          !nearby.loading &&
          !nearby.error &&
          nearby.articles.length === 0 && <p>{t('search_nearby_empty')}</p>}

        {nearby.articles.length > 0 && (
          <NearbyList>
            {nearby.articles.map(article => (
              <NearbyItem key={article.pageid}>
                <Link to={eventPath(lang, article.title)}>{article.title}</Link>
                <Distance>
                  {t('search_distance', { km: (article.dist / 1000).toFixed(1) })}
                </Distance>
              </NearbyItem>
            ))}
          </NearbyList>
        )}
      </NearbySection>
    </Page>
  );
}
