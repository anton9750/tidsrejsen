import styled from 'styled-components';
import { TOPIC_LABEL_KEYS } from '../../data/topics';
import { countryLabel } from '../../data/countries';
import { useSettings } from '../../hooks/useSettings';
import { useT } from '../../hooks/useT';
import { NO_FILTERS, TOPICS, type TimelineFilters } from '../../utils/filters';

const Bar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: ${({ theme }) => theme.spacing(4)};
  margin-bottom: ${({ theme }) => theme.spacing(6)};
`;

const Field = styled.label`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(1)};
  font-weight: 600;
  font-size: 0.9rem;

  input,
  select {
    padding: ${({ theme }) => theme.spacing(2)} ${({ theme }) => theme.spacing(3)};
    border-radius: ${({ theme }) => theme.radii.sm};
    border: 1px solid ${({ theme }) => theme.colors.border};
    background: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.text};
    font: inherit;
    min-width: 0;
  }

  input {
    width: 110px;
  }
`;

const ResetButton = styled.button`
  padding: ${({ theme }) => theme.spacing(2)} ${({ theme }) => theme.spacing(4)};
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: transparent;
  color: ${({ theme }) => theme.colors.text};
  cursor: pointer;
  font: inherit;
`;

function toNumberOrNull(value: string): number | null {
  if (value.trim() === '') return null;
  const parsed = Number(value);
  return Number.isInteger(parsed) ? parsed : null;
}

interface FilterBarProps {
  filters: TimelineFilters;
  countries: string[];
  onChange: (next: TimelineFilters) => void;
}

export function FilterBar({ filters, countries, onChange }: FilterBarProps) {
  const t = useT();
  const { lang } = useSettings();
  const isFiltered = JSON.stringify(filters) !== JSON.stringify(NO_FILTERS);

  return (
    <Bar role="group" aria-label={t('timeline_title')}>
      <Field>
        {t('filter_from')}
        <input
          type="number"
          value={filters.from ?? ''}
          onChange={event => onChange({ ...filters, from: toNumberOrNull(event.target.value) })}
        />
      </Field>
      <Field>
        {t('filter_to')}
        <input
          type="number"
          value={filters.to ?? ''}
          onChange={event => onChange({ ...filters, to: toNumberOrNull(event.target.value) })}
        />
      </Field>
      <Field>
        {t('filter_topic')}
        <select
          value={filters.topic ?? ''}
          onChange={event =>
            onChange({
              ...filters,
              topic: TOPICS.find(topic => topic === event.target.value) ?? null,
            })
          }
        >
          <option value="">{t('filter_all')}</option>
          {TOPICS.map(topic => (
            <option key={topic} value={topic}>
              {t(TOPIC_LABEL_KEYS[topic])}
            </option>
          ))}
        </select>
      </Field>
      <Field>
        {t('filter_country')}
        <select
          value={filters.country ?? ''}
          onChange={event => onChange({ ...filters, country: event.target.value || null })}
        >
          <option value="">{t('filter_all')}</option>
          {countries.map(country => (
            <option key={country} value={country}>
              {countryLabel(country, lang)}
            </option>
          ))}
        </select>
      </Field>
      {isFiltered && (
        <ResetButton type="button" onClick={() => onChange(NO_FILTERS)}>
          {t('filter_reset')}
        </ResetButton>
      )}
    </Bar>
  );
}
