import { useCallback, useState } from 'react'
import type { LatLng } from '../types/content'

export type PositionStatus = 'idle' | 'loading' | 'ready' | 'error'

/** Asks the browser for the user's location. Only runs when request() is called, never on page load. */
export function useCurrentPosition() {
  const [position, setPosition] = useState<LatLng | null>(null)
  const [status, setStatus] = useState<PositionStatus>('idle')

  const request = useCallback(() => {
    if (!navigator.geolocation) {
      setStatus('error')
      return
    }

    setStatus('loading')
    navigator.geolocation.getCurrentPosition(
      (result) => {
        setPosition({ lat: result.coords.latitude, lng: result.coords.longitude })
        setStatus('ready')
      },
      () => setStatus('error'),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 5 * 60 * 1000 },
    )
  }, [])

  return { position, status, request }
}
