// Importerer React hooks
import { useEffect, useState } from 'react';
// Importerer LatLng type til koordinater
import type { LatLng } from '../types/content';

// Type for position status
export type PositionStatus = 'idle' | 'loading' | 'ready' | 'error';

/** Spørger browseren om brugerens position. Kører kun når request() kaldes, aldrig ved sideindlæsning. */
export function useCurrentPosition() {
  // State for brugerens position (lat/lng)
  const [position, setPosition] = useState<LatLng | null>(null);
  // State for status af position-hentning
  const [status, setStatus] = useState<PositionStatus>('idle');
  // State til at holde request-funktionen (erstatning for useCallback)
  const [request, setRequest] = useState<() => void>(() => () => {});

  // Opretter request-funktion én gang (erstatning for useCallback med tom dependency array)
  useEffect(() => {
    const requestFn = () => {
      if (!navigator.geolocation) {
        setStatus('error');
        return;
      }

      setStatus('loading');
      navigator.geolocation.getCurrentPosition(
        result => {
          setPosition({ lat: result.coords.latitude, lng: result.coords.longitude });
          setStatus('ready');
        },
        () => setStatus('error'),
        { enableHighAccuracy: false, timeout: 10000, maximumAge: 5 * 60 * 1000 }
      );
    };
    setRequest(requestFn);
  }, []);

  return { position, status, request };
}
