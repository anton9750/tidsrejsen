import { Link, useParams } from 'react-router-dom';
import styled from 'styled-components';
import { ItemActions } from '../components/common/ItemActions';
import { MediaSections } from '../components/common/MediaSections';
import { Skeleton } from '../components/common/Skeleton';
import { CURATED_EVENTS } from '../data/events';
import { countryLabel } from '../data/countries';
import { useSettings } from '../hooks/useSettings';
import { useT } from '../hooks/useT';
import { useWikiTopic } from '../hooks/useWikiTopic';
import { countryPath, isLang } from '../utils/links';
import { formatYear } from '../utils/format';
import type { ItemRef, Lang } from '../types/content';

const Image = styled.img`
  display: block;
  max-width: 480px;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: ${({ theme }) => theme.radii.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
  margin: ${({ theme }) => theme.spacing(6)} 0;
`;

const Extract = styled.p`
  max-width: 70ch;
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.7;
  font-size: 1.05rem;
`;

const Facts = styled.dl`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing(6)};
  margin: 0;

  dt {
    font-size: 0.8rem;
    color: ${({ theme }) => theme.colors.textMuted};
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  dd {
    margin: 0;
    font-weight: 600;
  }
`;

const WikiLink = styled.a`
  font-weight: 600;
`;

/**
 * Event page. The URL is /begivenhed/:lang/:title, so the article is always fetched in the
 * same language as the link. Curated events also show year, country and extra media.
 */
export function EventDetail() {
  const params = useParams();
  const t = useT();
  const { lang: uiLang } = useSettings();
  const wikiLang: Lang = isLang(params.lang) ? params.lang : uiLang;
  const title = params.title ?? '';

  const { topic, loading, error } = useWikiTopic(title || null, wikiLang);
  const curated =
    CURATED_EVENTS.find(event => event.title.da === title || event.title.en === title) ?? null;

  if (loading) {
    return (
      <section>
        <Skeleton $height="260px" />
      </section>
    );
  }

  if (error || !topic) {
    return (
      <section>
        <h1>{title}</h1>
        <p>{t('error_fetch')}</p>
      </section>
    );
  }

  const item: ItemRef = {
    kind: 'event',
    lang: wikiLang,
    title,
    displayTitle: topic.displayTitle,
    year: curated?.year,
  };

  return (
    <article>
      <h1>{topic.displayTitle}</h1>

      {curated && (
        <Facts>
          <div>
            <dt>{t('detail_year')}</dt>
            <dd>{formatYear(curated.year, t)}</dd>
          </div>
          <div>
            <dt>{t('detail_country')}</dt>
            <dd>
              <Link to={countryPath(curated.country)}>{countryLabel(curated.country, uiLang)}</Link>
            </dd>
          </div>
        </Facts>
      )}

      {topic.thumbnailUrl && <Image src={topic.thumbnailUrl} alt={topic.displayTitle} />}

      <Extract>{topic.extract || t('detail_no_description')}</Extract>

      <WikiLink
        href={`https://${wikiLang}.wikipedia.org/wiki/${encodeURIComponent(title)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        Wikipedia →
      </WikiLink>

      <ItemActions item={item} />

      <MediaSections term={curated?.title.en ?? title} />
    </article>
  );
}
