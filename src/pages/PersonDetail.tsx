import { useParams } from 'react-router-dom';
import styled from 'styled-components';
import { ItemActions } from '../components/common/ItemActions';
import { MediaSections } from '../components/common/MediaSections';
import { Skeleton } from '../components/common/Skeleton';
import { useSettings } from '../hooks/useSettings';
import { useT } from '../hooks/useT';
import { useWikiTopic } from '../hooks/useWikiTopic';
import { isLang } from '../utils/links';
import type { ItemRef, Lang } from '../types/content';

const Image = styled.img`
  display: block;
  max-width: 400px;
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

const WikiLink = styled.a`
  font-weight: 600;
`;

export function PersonDetail() {
  const params = useParams();
  const t = useT();
  const { lang: uiLang } = useSettings();
  const wikiLang: Lang = isLang(params.lang) ? params.lang : uiLang;
  const title = params.title ?? '';

  const { topic, loading, error } = useWikiTopic(title || null, wikiLang);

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

  const item: ItemRef = { kind: 'person', lang: wikiLang, title, displayTitle: topic.displayTitle };

  return (
    <article>
      <h1>{topic.displayTitle}</h1>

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

      <MediaSections term={title} />
    </article>
  );
}
