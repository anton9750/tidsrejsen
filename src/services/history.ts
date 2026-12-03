import type { HistoryData } from '../types/history';

/** history.muffinlabs.com: "On this day" events, Wikipedia-sourced. Omit month/day for today. */
export function historyUrl(month?: number, day?: number): string {
  return month && day
    ? `https://history.muffinlabs.com/date/${month}/${day}`
    : 'https://history.muffinlabs.com/date';
}

export type { HistoryData };
