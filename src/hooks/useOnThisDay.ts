import { historyUrl, type HistoryData } from '../services/history';
import { useFetch } from './useFetch';

/** Pass enabled=false to skip the request, for example while another tab is showing. */
export function useOnThisDay(month?: number, day?: number, enabled = true) {
  return useFetch<HistoryData>(enabled ? historyUrl(month, day) : '');
}
