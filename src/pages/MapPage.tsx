import { useState } from 'react';
import styled from 'styled-components';
import { Link, useSearchParams } from 'react-router-dom';
import { MapContainer, TileLayer, CircleMarker, Popup, useMapEvents } from 'react-leaflet';
import { FilterBar } from '../components/common/FilterBar';
import { CURATED_EVENTS } from '../data/events';
import {
  uniqueCountries,
  filterEvents,
  filtersToParams,
  parseFilters,
  type TimelineFilters,
} from '../utils/filters';
import { eventPath, countryPath } from '../utils/links';
import { formatYear } from '../utils/format';
import { useCountryHistory } from '../hooks/useCountryHistory';
import { useSettings } from '../hooks/useSettings';
import { useT } from '../hooks/useT';
import type { LatLng } from '../types/content';

const MapFrame = styled.div`
  height: 540px;
  width: 100%;
  border-radius: ${({ theme }) => theme.radii.lg};
  border: 1px solid ${({ theme }) => theme.colors.border};
  overflow: hidden;

  @media (max-width: 640px) {
    height: 420px;
  }
`;

const InfoPanel = styled.div`
  margin: ${({ theme }) => theme.spacing(6)} 0 0;
  padding: ${({ theme }) => theme.spacing(6)};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  max-width: 70ch;

  p {
    color: ${({ theme }) => theme.colors.textMuted};
    line-height: 1.6;
  }
`;

const Coords = styled.span`
  font-size: 0.8rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const PopupLink = styled(Link)`
  font-weight: 600;
`;

const TOPIC_COLORS: Record<string, string> = {
  politik: '#2b4c7e',
  krig: '#c0392b',
  videnskab: '#16a085',
  opdagelse: '#d68910',
  kultur: '#8e44ad',
};

function ClickHandler({ onPick }: { onPick: (point: LatLng) => void }) {
  useMapEvents({
    click(event) {
      onPick({ lat: event.latlng.lat, lng: event.latlng.lng });
    },
  });
  return null;
}

const COUNTRIES = uniqueCountries(CURATED_EVENTS);

export function MapPage() {
  const t = useT();
  const { lang } = useSettings();
  const [searchParams, setSearchParams] = useSearchParams();
  const [point, setPoint] = useState<LatLng | null>(null);
  const { country, summary, loading, error } = useCountryHistory(point);

  const filters = parseFilters(searchParams);
  const events = filterEvents(CURATED_EVENTS, filters);

  function updateFilters(next: TimelineFilters) {
    setSearchParams(filtersToParams(next), { replace: true });
  }

  return (
    <section>
      <h1>{t('map_title')}</h1>
      <p>{t('map_intro')}</p>

      <FilterBar filters={filters} countries={COUNTRIES} onChange={updateFilters} />

      <MapFrame>
        <MapContainer
          center={[25, 10]}
          zoom={2}
          minZoom={2}
          worldCopyJump
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bidragydere'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <ClickHandler onPick={setPoint} />

          {events.map(event => (
            <CircleMarker
              key={event.id}
              center={[event.lat, event.lng]}
              radius={8}
              pathOptions={{
                color: TOPIC_COLORS[event.topic],
                fillColor: TOPIC_COLORS[event.topic],
                fillOpacity: 0.85,
              }}
            >
              <Popup>
                <strong>{formatYear(event.year, t)}</strong>
                <br />
                {event.title[lang]}
                <br />
                <PopupLink to={eventPath(lang, event.title[lang])}>{t('map_read_more')}</PopupLink>
              </Popup>
            </CircleMarker>
          ))}

          {point && (
            <CircleMarker
              center={[point.lat, point.lng]}
              radius={5}
              pathOptions={{ color: '#ffffff', fillColor: '#111111', fillOpacity: 1, weight: 2 }}
            />
          )}
        </MapContainer>
      </MapFrame>

      {events.length === 0 && <p>{t('map_no_events')}</p>}

      {point && (
        <InfoPanel aria-live="polite">
          {loading && <p>{t('map_history_loading')}</p>}
          {error && <p>{t('map_history_error')}</p>}
          {!loading && !error && country && (
            <>
              <h2>{country}</h2>
              <Coords>
                {t('map_clicked')}: {point.lat.toFixed(2)}, {point.lng.toFixed(2)}
              </Coords>
              <p>{summary}</p>
              <PopupLink to={countryPath(country)}>{t('map_read_more')}</PopupLink>
            </>
          )}
        </InfoPanel>
      )}
    </section>
  );
}
