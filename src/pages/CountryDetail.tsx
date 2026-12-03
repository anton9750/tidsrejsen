import { Link, useParams } from 'react-router-dom';
import styled from 'styled-components';
import { MediaSections } from '../components/common/MediaSections';
import { Skeleton } from '../components/common/Skeleton';
import { CURATED_EVENTS } from '../data/events';
import { useCountry } from '../hooks/useCountry';
import { useSettings } from '../hooks/useSettings';
import { useT } from '../hooks/useT';
import { eventPath } from '../utils/links';
import { formatYear } from '../utils/format';

const Flag = styled.img`
  display: block;
  max-width: 320px;
  width: 100%;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid ${({ theme }) => theme.colors.border};
  margin: ${({ theme }) => theme.spacing(4)} 0;
`;

const Facts = styled.dl`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing(6)};
  margin: 0 0 ${({ theme }) => theme.spacing(6)};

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

const Extract = styled.p`
  max-width: 70ch;
  line-height: 1.7;
  color: ${({ theme }) => theme.colors.text};
`;

const EventList = styled.ul`
  padding-left: ${({ theme }) => theme.spacing(5)};
  line-height: 1.8;
`;

export function CountryDetail() {
  const { name = '' } = useParams();
  const t = useT();
  const { lang } = useSettings();
  const { country, summary, history, notFound, loading, error } = useCountry(name, lang);

  if (loading) {
    return (
      <section>
        <Skeleton $height="260px" />
      </section>
    );
  }

  if (notFound) {
    return (
      <section>
        <h1>{name}</h1>
        <p>{t('country_not_found')}</p>
      </section>
    );
  }

  if (error || !country) {
    return (
      <section>
        <h1>{name}</h1>
        <p>{t('error_fetch')}</p>
      </section>
    );
  }

  const displayName = lang === 'da' && country.danishName ? country.danishName : country.name;
  const numberLocale = lang === 'da' ? 'da-DK' : 'en-GB';
  const eventsHere = CURATED_EVENTS.filter(event => event.country === name);

  return (
    <article>
      <h1>{displayName}</h1>

      {country.flagUrl && (
        <Flag src={country.flagUrl} alt={t('country_flag_alt', { name: displayName })} />
      )}

      <Facts>
        {country.capital && (
          <div>
            <dt>{t('country_capital')}</dt>
            <dd>{country.capital}</dd>
          </div>
        )}
        {country.region && (
          <div>
            <dt>{t('country_region')}</dt>
            <dd>{country.region}</dd>
          </div>
        )}
        {country.population !== undefined && (
          <div>
            <dt>{t('country_population')}</dt>
            <dd>{country.population.toLocaleString(numberLocale)}</dd>
          </div>
        )}
      </Facts>

      <h2>{t('country_history')}</h2>
      <Extract>{summary?.extract || history?.extract || t('detail_no_description')}</Extract>
      {history?.extract && summary?.extract && <Extract>{history.extract}</Extract>}

      {eventsHere.length > 0 && (
        <>
          <h2>{t('country_events')}</h2>
          <EventList>
            {eventsHere.map(event => (
              <li key={event.id}>
                {formatYear(event.year, t)}:{' '}
                <Link to={eventPath(lang, event.title[lang])}>{event.title[lang]}</Link>
              </li>
            ))}
          </EventList>
        </>
      )}

      <MediaSections term={country.name} />
    </article>
  );
}
