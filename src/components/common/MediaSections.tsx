import styled from 'styled-components';
import { useT } from '../../hooks/useT';
import { useTopicMedia } from '../../hooks/useTopicMedia';

const Section = styled.section`
  margin-top: ${({ theme }) => theme.spacing(10)};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  padding-top: ${({ theme }) => theme.spacing(6)};
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: ${({ theme }) => theme.spacing(4)};
  margin-bottom: ${({ theme }) => theme.spacing(4)};
`;

const Card = styled.a`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(2)};
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.9rem;
  min-width: 0;

  &:hover {
    text-decoration: underline;
  }
`;

const Thumb = styled.img`
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: ${({ theme }) => theme.radii.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
`;

const Caption = styled.span`
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.4;
`;

const SourceNote = styled.p`
  font-size: 0.8rem;
  color: ${({ theme }) => theme.colors.textMuted};
  margin: 0;
`;

const Heading = styled.h2`
  margin-top: 0;
`;

/**
 * Gallery, museum objects and books for one English search term.
 * Each source is labelled so the user can see where the material comes from.
 */
export function MediaSections({ term }: { term: string | null }) {
  const t = useT();
  const { images, objects, books, loading } = useTopicMedia(term);

  if (loading) {
    return (
      <Section>
        <p>{t('media_loading')}</p>
      </Section>
    );
  }

  return (
    <>
      <Section aria-labelledby="gallery-heading">
        <Heading id="gallery-heading">{t('gallery_title')}</Heading>
        {images.length === 0 ? (
          <p>{t('gallery_empty')}</p>
        ) : (
          <>
            <Grid>
              {images.map(image => (
                <Card
                  key={image.thumbUrl}
                  href={image.pageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Thumb src={image.thumbUrl} alt={image.caption} loading="lazy" />
                  <Caption>{image.caption}</Caption>
                </Card>
              ))}
            </Grid>
            <SourceNote>{t('gallery_source')}</SourceNote>
          </>
        )}
      </Section>

      <Section aria-labelledby="museum-heading">
        <Heading id="museum-heading">{t('museum_title')}</Heading>
        {objects.length === 0 ? (
          <p>{t('museum_empty')}</p>
        ) : (
          <>
            <Grid>
              {objects.map(object => (
                <Card key={object.id} href={object.url} target="_blank" rel="noopener noreferrer">
                  <Thumb src={object.imageUrl} alt={object.title} loading="lazy" />
                  <Caption>
                    {object.title}
                    {(object.artist || object.date) && (
                      <>
                        <br />
                        {t('museum_by', { artist: object.artist ?? '', date: object.date ?? '' })}
                      </>
                    )}
                  </Caption>
                </Card>
              ))}
            </Grid>
            <SourceNote>{t('museum_source')}</SourceNote>
          </>
        )}
      </Section>

      <Section aria-labelledby="books-heading">
        <Heading id="books-heading">{t('books_title')}</Heading>
        {books.length === 0 ? (
          <p>{t('books_empty')}</p>
        ) : (
          <>
            <Grid>
              {books.map(book => (
                <Card key={book.key} href={book.url} target="_blank" rel="noopener noreferrer">
                  {book.coverUrl ? (
                    <Thumb src={book.coverUrl} alt={book.title} loading="lazy" />
                  ) : (
                    <Thumb as="div" aria-hidden="true" />
                  )}
                  <Caption>
                    {book.title}
                    {book.authors.length > 0 && (
                      <>
                        <br />
                        {t('books_by', { authors: book.authors.slice(0, 2).join(', ') })}
                      </>
                    )}
                    {book.year && (
                      <>
                        <br />
                        {t('books_year', { year: book.year })}
                      </>
                    )}
                  </Caption>
                </Card>
              ))}
            </Grid>
            <SourceNote>{t('books_source')}</SourceNote>
          </>
        )}
      </Section>
    </>
  );
}
