// Importerer styled-components til styling
import styled from 'styled-components';
// Importerer Link til navigation
import { Link } from 'react-router-dom';
// Importerer hooks til data og oversættelser
import { useFeaturedSummaries } from '../hooks/useFeaturedSummaries';
import { useOnThisDay } from '../hooks/useOnThisDay';
import { useSettings } from '../hooks/useSettings';
import { useT } from '../hooks/useT';
// Importerer udvalgte data (personer, slag, tidsaldre)
import {
  FEATURED_BATTLES,
  FEATURED_ERAS,
  FEATURED_PEOPLE,
  MODERN_ERA_IMAGE,
} from '../data/featured';
// Importerer URL-hjælpefunktioner
import { eventPath, personPath } from '../utils/links';
// Importerer skeleton-loader
import { Skeleton } from '../components/common/Skeleton';
// Importerer oversættelsesnøgle-type
import type { TranslationKey } from '../locales/da';

// Hero-sektion på forsiden
const Hero = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(4)};
  padding: ${({ theme }) => theme.spacing(10)} 0;
  text-align: center;
`;

// Hovedoverskrift
const Title = styled.h1`
  font-size: 2.75rem;
  margin: 0;
`;

// Undertekst/tagline
const Tagline = styled.p`
  font-size: 1.125rem;
  color: ${({ theme }) => theme.colors.textMuted};
  max-width: 60ch;
  margin: 0 auto;
`;

// Knap-container i hero
const HeroActions = styled.div`
  display: flex;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing(4)};
  flex-wrap: wrap;
`;

// Primær knap (fyldt)
const PrimaryButton = styled(Link)`
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.primaryText};
  padding: ${({ theme }) => theme.spacing(3)} ${({ theme }) => theme.spacing(6)};
  border-radius: ${({ theme }) => theme.radii.md};
  font-weight: 600;
`;

// Sekundær knap (outline)
const SecondaryButton = styled(Link)`
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text};
  padding: ${({ theme }) => theme.spacing(3)} ${({ theme }) => theme.spacing(6)};
  border-radius: ${({ theme }) => theme.radii.md};
  font-weight: 600;
`;

// Generel sektions-styling
const Section = styled.section`
  padding: ${({ theme }) => theme.spacing(10)} 0;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

// Sektions-overskrift med link
const SectionHeading = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing(4)};
  margin-bottom: ${({ theme }) => theme.spacing(6)};
  flex-wrap: wrap;
`;

// Link i sektions-overskrift
const SectionLink = styled(Link)`
  font-weight: 600;
  white-space: nowrap;
`;

// Grid til "på denne dag" begivenheder
const OnThisDayGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: ${({ theme }) => theme.spacing(5)};
`;

// Kort for en begivenhed
const EventCard = styled(Link)`
  display: block;
  padding: ${({ theme }) => theme.spacing(5)};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  color: inherit;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

// Årstal i begivenhedskort
const EventYear = styled.span`
  display: block;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.5rem;
  color: ${({ theme }) => theme.colors.accent};
`;

// Titel i begivenhedskort
const EventTitle = styled.h3`
  margin: ${({ theme }) => theme.spacing(2)} 0;
  font-size: 1rem;
`;

// Beskrivelse i begivenhedskort
const EventDescription = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.925rem;
`;

// Grid til features (tidslinje, kort, osv.)
const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: ${({ theme }) => theme.spacing(5)};
`;

// Feature-kort
const FeatureCard = styled(Link)`
  display: block;
  padding: ${({ theme }) => theme.spacing(6)};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  color: inherit;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

// Feature-titel
const FeatureTitle = styled.h3`
  margin: 0 0 ${({ theme }) => theme.spacing(2)};
`;

// Feature-beskrivelse
const FeatureDescription = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.925rem;
`;

// Horisontal strip til personer
const PersonsStrip = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing(4)};
  overflow-x: auto;
  padding: ${({ theme }) => theme.spacing(4)} ${({ theme }) => theme.spacing(2)};
`;

// Person-slide i strip
const PersonSlide = styled(Link)`
  flex: 0 0 auto;
  width: 110px;
  text-align: center;
  color: inherit;
  opacity: 0.55;
  filter: grayscale(40%);
  transition:
    transform 0.45s ease,
    opacity 0.45s ease,
    filter 0.45s ease;

  &:hover,
  &:focus-visible {
    transform: scale(1.18);
    opacity: 1;
    filter: none;
  }
`;

// Wrapper til person-billede
const PersonImageWrap = styled.div`
  width: 96px;
  height: 96px;
  border-radius: 50%;
  overflow: hidden;
  margin: 0 auto ${({ theme }) => theme.spacing(2)};
  border: 2px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
`;

// Person-billede
const PersonImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

// Person-navn
const PersonName = styled.span`
  display: block;
  font-size: 0.8rem;
  font-weight: 600;
`;

// Grid til slag/begivenheder
const BattleGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: ${({ theme }) => theme.spacing(5)};
`;

// Slag-figur
const BattleFigure = styled.figure`
  margin: 0;
`;

// Slag-billede
const BattleImage = styled.div<{ $src?: string }>`
  height: 140px;
  border-radius: ${({ theme }) => theme.radii.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme, $src }) => ($src ? `url(${$src}) center/cover no-repeat` : theme.colors.surface)};
`;

// Figurtekst til slag
const Caption = styled.figcaption`
  margin-top: ${({ theme }) => theme.spacing(2)};
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.textMuted};
  text-align: center;
`;

// Grid til tidsaldre
const EraGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: ${({ theme }) => theme.spacing(5)};
`;

// Tidsalder-figur
const EraFigure = styled.figure`
  margin: 0;
`;

// Tidsalder-billede
const EraImage = styled.div<{ $src?: string }>`
  height: 180px;
  border-radius: ${({ theme }) => theme.radii.lg};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme, $src }) => ($src ? `url(${$src}) center/cover no-repeat` : theme.colors.surface)};
`;

// Figurtekst til tidsalder
const EraCaption = styled.figcaption`
  margin-top: ${({ theme }) => theme.spacing(2)};
  font-weight: 600;
  text-align: center;
`;

// Note/kommentar tekst
const Note = styled.p`
  font-size: 0.8rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

// Features-array med rute, titel og beskrivelse
const features: { to: string; title: TranslationKey; description: TranslationKey }[] = [
  { to: '/tidslinje', title: 'feature_timeline', description: 'feature_timeline_desc' },
  { to: '/kort', title: 'feature_map', description: 'feature_map_desc' },
  { to: '/sammenlign', title: 'feature_compare', description: 'feature_compare_desc' },
  { to: '/quiz', title: 'feature_quiz', description: 'feature_quiz_desc' },
];

// Hovedkomponent for forsiden
export function Home() {
  const t = useT();
  const { lang } = useSettings();
  // Henter "på denne dag" begivenheder
  const onThisDay = useOnThisDay();
  // Henter udvalgte personer, slag og tidsaldre med summaries
  const people = useFeaturedSummaries(FEATURED_PEOPLE);
  const battles = useFeaturedSummaries(FEATURED_BATTLES);
  const eras = useFeaturedSummaries(FEATURED_ERAS);

  // Filtrerer og begrænser "på denne dag" begivenheder til 3
  const onThisDayEvents = (onThisDay.data?.data.Events ?? [])
    .filter(event => event.links[0]?.title)
    .slice(0, 3);

  return (
    <>
      {/* Hero-sektion med overskrift, tagline og CTA-knapper */}
      <Hero>
        <Title>Tidsrejsen</Title>
        <Tagline>{t('home_tagline')}</Tagline>
        <HeroActions>
          <PrimaryButton to="/tidslinje">{t('home_start_timeline')}</PrimaryButton>
          <SecondaryButton to="/kort">{t('home_explore_map')}</SecondaryButton>
        </HeroActions>
      </Hero>

      {/* "På denne dag" sektionen */}
      <Section aria-labelledby="on-this-day">
        <SectionHeading>
          <h2 id="on-this-day">{t('home_on_this_day')}</h2>
          <SectionLink to="/tidslinje">{t('home_see_timeline')}</SectionLink>
        </SectionHeading>
        {onThisDay.loading && <Skeleton $height="140px" />}
        {!onThisDay.loading && onThisDayEvents.length === 0 && <p>{t('home_on_this_day_empty')}</p>}
        <OnThisDayGrid>
          {onThisDayEvents.map(event => (
            <EventCard
              key={`${event.year}-${event.links[0].title}`}
              to={eventPath('en', event.links[0].title)}
            >
              <EventYear>{event.year}</EventYear>
              <EventTitle>
                {event.text.replace(new RegExp(`^${event.year}\\s*[-–]\\s*`), '')}
              </EventTitle>
              <EventDescription>{event.links[0].title}</EventDescription>
            </EventCard>
          ))}
        </OnThisDayGrid>
        <Note>{t('history_english_note')}</Note>
      </Section>

      {/* Udforsk-sektion med features */}
      <Section aria-labelledby="explore">
        <SectionHeading>
          <h2 id="explore">{t('home_explore')}</h2>
        </SectionHeading>
        <FeatureGrid>
          {features.map(feature => (
            <FeatureCard key={feature.to} to={feature.to}>
              <FeatureTitle>{t(feature.title)}</FeatureTitle>
              <FeatureDescription>{t(feature.description)}</FeatureDescription>
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      {/* Kendte personer sektionen */}
      <Section aria-labelledby="people">
        <SectionHeading>
          <h2 id="people">{t('home_people')}</h2>
        </SectionHeading>
        <PersonsStrip>
          {people.items.map(person => (
            <PersonSlide key={person.title} to={personPath(lang, person.title)}>
              <PersonImageWrap>
                {person.thumbnailUrl && <PersonImage src={person.thumbnailUrl} alt="" />}
              </PersonImageWrap>
              <PersonName>{person.displayTitle}</PersonName>
            </PersonSlide>
          ))}
        </PersonsStrip>
      </Section>

      {/* Berømte slag sektionen */}
      <Section aria-labelledby="battles">
        <SectionHeading>
          <h2 id="battles">{t('home_battles')}</h2>
        </SectionHeading>
        <BattleGrid>
          {battles.items.map(battle => (
            <BattleFigure key={battle.title}>
              <Link to={eventPath(lang, battle.title)} aria-label={battle.displayTitle}>
                <BattleImage $src={battle.thumbnailUrl} />
              </Link>
              <Caption>{battle.displayTitle}</Caption>
            </BattleFigure>
          ))}
        </BattleGrid>
      </Section>

      {/* Tidsaldre sektionen */}
      <Section aria-labelledby="eras">
        <SectionHeading>
          <h2 id="eras">{t('home_eras')}</h2>
        </SectionHeading>
        <EraGrid>
          {eras.items.map((era, index) => (
            <EraFigure key={era.title}>
              <EraImage
                $src={
                  index === FEATURED_ERAS.length - 1
                    ? `${import.meta.env.BASE_URL}${MODERN_ERA_IMAGE}`
                    : era.thumbnailUrl
                }
              />
              <EraCaption>{era.displayTitle}</EraCaption>
            </EraFigure>
          ))}
        </EraGrid>
      </Section>
    </>
  );
}
