import { useState, useEffect, useRef } from 'react';
import * as Location from 'expo-location';
import { MeterSettings, TripSummary } from '../types/Settings';
import { getDistanceKm, Coords } from '../utils/gpsMath';

export function useMeterEngine(settings: MeterSettings) {
  const [status, setStatus] = useState<'VACANT' | 'HIRED' | 'PAUSED'>('VACANT');
  const [fare, setFare] = useState(settings.flagDown);
  const [distanceKm, setDistanceKm] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [extras, setExtras] = useState(0);
  const [tolls, setTolls] = useState(0);
  const [salikCount, setSalikCount] = useState(0);
  const [receipt, setReceipt] = useState<TripSummary | null>(null);
  const lastCoords = useRef<Coords | null>(null);

  useEffect(() => {
    if (status === 'VACANT') setFare(settings.flagDown);
  }, [settings.flagDown, status]);

  useEffect(() => {
    if (status !== 'HIRED') return;
    const timer = setInterval(() => {
      setSeconds((s) => s + 1);
      if (settings.simulationMode) {
        const addedKm = 55 / 3600;
        setDistanceKm((d) => d + addedKm);
        setFare((f) => f + addedKm * settings.ratePerKm);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [status, settings]);

  useEffect(() => {
    if (status !== 'HIRED' || settings.simulationMode) return;
    let sub: Location.LocationSubscription | null = null;
    (async () => {
      const { status: perm } = await Location.requestForegroundPermissionsAsync();
      if (perm !== 'granted') return;
      sub = await Location.watchPositionAsync(
        { accuracy: Location.Accuracy.BestForNavigation, timeInterval: 1000, distanceInterval: 2 },
        (loc) => {
          const current = { latitude: loc.coords.latitude, longitude: loc.coords.longitude };
          if (lastCoords.current) {
            const delta = getDistanceKm(lastCoords.current, current);
            if (delta > 0.002 && delta < 0.5) {
              setDistanceKm((d) => d + delta);
              setFare((f) => f + delta * settings.ratePerKm);
            }
          }
          lastCoords.current = current;
        }
      );
    })();
    return () => {
      sub?.remove();
      lastCoords.current = null;
    };
  }, [status, settings]);

  const toggleMeter = () => {
    if (status === 'VACANT') {
      setFare(settings.flagDown);
      setDistanceKm(0);
      setSeconds(0);
      setExtras(0);
      setTolls(0);
      setSalikCount(0);
      setStatus('HIRED');
    } else {
      setStatus(status === 'HIRED' ? 'PAUSED' : 'HIRED');
    }
  };

  const addToll = () => {
    if (status !== 'HIRED') return;
    setSalikCount((c) => c + 1);
    setTolls((t) => t + settings.salikFee);
    setFare((f) => f + settings.salikFee);
  };

  const addExtra = () => {
    if (status !== 'HIRED') return;
    setExtras((e) => e + settings.extrasStep);
    setFare((f) => f + settings.extrasStep);
  };

  const endTrip = () => {
    if (status === 'VACANT') return;
    setReceipt({
      totalFare: fare,
      distanceKm,
      durationSec: seconds,
      salikCount,
      salikTotal: tolls,
      currency: settings.currency,
    });
    setStatus('VACANT');
    setFare(settings.flagDown);
    setDistanceKm(0);
    setSeconds(0);
    setExtras(0);
    setTolls(0);
    setSalikCount(0);
  };

  return {
    status, fare, distanceKm, seconds, extras, tolls, receipt,
    setReceipt, toggleMeter, addToll, addExtra, endTrip,
  };
}
