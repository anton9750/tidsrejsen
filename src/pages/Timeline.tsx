import { useState } from 'react';
import styled from 'styled-components';
import { Link, useSearchParams } from 'react-router-dom';
import { FilterBar } from '../components/common/FilterBar';
import { EventList } from '../components/common/EventList';
import { ScrollReveal } from '../components/common/ScrollReveal';
import { Skeleton } from '../components/common/Skeleton';
import { CURATED_EVENTS } from '../data/events';
import { countryLabel } from '../data/countries';
import { TOPIC_LABEL_KEYS } from '../data/topics';
import { useOnThisDay } from '../hooks/useOnThisDay';
import { useSettings } from '../hooks/useSettings';
import { useT } from '../hooks/useT';
import { eventPath } from '../utils/links';
import {
  filterEvents,
  filtersToParams,
  parseFilters,
  uniqueCountries,
  type TimelineFilters,
} from '../utils/filters';
import { formatYear } from '../utils/format';
import type { CuratedEvent } from '../types/content';

type Tab = 'timeline' | 'bydate' | 'today';

const TabBar = styled.div`
  display: flex;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing(3)};
  margin: ${({ theme }) => theme.spacing(6)} 0;
  flex-wrap: wrap;
`;

const TabButton = styled.button<{ $active: boolean }>`
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme, $active }) => ($active ? theme.colors.primary : 'transparent')};
  color: ${({ theme, $active }) => ($active ? theme.colors.primaryText : theme.colors.text)};
  border-radius: ${({ theme }) => theme.radii.md};
  padding: ${({ theme }) => theme.spacing(2)} ${({ theme }) => theme.spacing(5)};
  font-weight: 600;
  cursor: pointer;
`;

const List = styled.div`
  list-style: none;
  margin: 0;
  padding: 0;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(5)};
  border-left: 2px solid ${({ theme }) => theme.colors.border};
  padding-left: ${({ theme }) => theme.spacing(6)};
`;

const Item = styled.div`
  position: relative;

  &::before {
    content: '';
    position: absolute;
    left: calc(-${({ theme }) => theme.spacing(6)} - 7px);
    top: 0.6em;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.accent};
  }
`;

const Year = styled.span`
  display: block;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.5rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.accent};
`;

const Meta = styled.span`
  display: block;
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const EventTitle = styled(Link)`
  font-size: 1.1rem;
  font-weight: 600;
`;

const Note = styled.p`
  font-size: 0.8rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const DateInput = styled.label`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(3)};
  justify-content: center;
  margin-bottom: ${({ theme }) => theme.spacing(6)};
  font-weight: 600;

  input {
    padding: ${({ theme }) => theme.spacing(2)};
    border-radius: ${({ theme }) => theme.radii.sm};
    border: 1px solid ${({ theme }) => theme.colors.border};
    background: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.text};
    font: inherit;
  }
`;

function todayAsInputValue() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${today.getFullYear()}-${month}-${day}`;
}

const ALL_EVENTS = [...CURATED_EVENTS].sort((a, b) => a.year - b.year);
const COUNTRIES = uniqueCountries(ALL_EVENTS);

export function Timeline() {
  const t = useT();
  const { lang } = useSettings();
  const [searchParams, setSearchParams] = useSearchParams();
  const [tab, setTab] = useState<Tab>('timeline');
  const [dateValue, setDateValue] = useState(todayAsInputValue);

  const filters = parseFilters(searchParams);
  const events = filterEvents(ALL_EVENTS, filters);

  function updateFilters(next: TimelineFilters) {
    setSearchParams(filtersToParams(next), { replace: true });
  }

  const [, month, day] = dateValue.split('-').map(Number);
  const todayData = useOnThisDay(undefined, undefined, tab === 'today');
  const byDateData = useOnThisDay(month, day, tab === 'bydate');

  return (
    <section>
      <h1>{t('timeline_title')}</h1>
      <p>{t('timeline_intro')}</p>

      <TabBar role="tablist">
        <TabButton
          type="button"
          role="tab"
          aria-selected={tab === 'timeline'}
          $active={tab === 'timeline'}
          onClick={() => setTab('timeline')}
        >
          {t('tab_timeline')}
        </TabButton>
        <TabButton
          type="button"
          role="tab"
          aria-selected={tab === 'bydate'}
          $active={tab === 'bydate'}
          onClick={() => setTab('bydate')}
        >
          {t('tab_bydate')}
        </TabButton>
        <TabButton
          type="button"
          role="tab"
          aria-selected={tab === 'today'}
          $active={tab === 'today'}
          onClick={() => setTab('today')}
        >
          {t('tab_today')}
        </TabButton>
      </TabBar>

      {tab === 'timeline' && (
        <>
          <FilterBar filters={filters} countries={COUNTRIES} onChange={updateFilters} />
          {events.length === 0 ? (
            <p>{t('timeline_empty')}</p>
          ) : (
            <List role="list">
              {events.map((event: CuratedEvent) => (
                <ScrollReveal key={event.id}>
                  <Item>
                    <Year>{formatYear(event.year, t)}</Year>
                    <Meta>
                      {t(TOPIC_LABEL_KEYS[event.topic])} · {countryLabel(event.country, lang)}
                    </Meta>
                    <EventTitle to={eventPath(lang, event.title[lang])}>
                      {event.title[lang]}
                    </EventTitle>
                  </Item>
                </ScrollReveal>
              ))}
            </List>
          )}
        </>
      )}

      {tab === 'bydate' && (
        <>
          <DateInput>
            {t('filter_date')}
            <input
              type="date"
              value={dateValue}
              onChange={event => setDateValue(event.target.value)}
            />
          </DateInput>
          {byDateData.loading && <Skeleton $height="160px" />}
          {byDateData.error && <p>{t('error_generic')}</p>}
          {byDateData.data && <EventList events={byDateData.data.data.Events} />}
          <Note>{t('history_english_note')}</Note>
        </>
      )}

      {tab === 'today' && (
        <>
          {todayData.loading && <Skeleton $height="160px" />}
          {todayData.error && <p>{t('error_generic')}</p>}
          {todayData.data && <EventList events={todayData.data.data.Events} />}
          <Note>{t('history_english_note')}</Note>
        </>
      )}
    </section>
  );
}
