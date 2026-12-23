import { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { buildExternalMapsUrl } from '../data/mapLocations';
import type { MapDestination, TravelMode } from '../types';

interface MapDirectionsSheetProps {
  destination: MapDestination;
  primaryButtonLabel: string;
  onProceed: () => void;
  onClose: () => void;
}

export function MapDirectionsSheet({
  destination,
  primaryButtonLabel,
  onProceed,
  onClose,
}: MapDirectionsSheetProps) {
  const [travelMode, setTravelMode] = useState<TravelMode>('driving');
  const [useFallback, setUseFallback] = useState<boolean>(
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );
  const [fallbackZoom, setFallbackZoom] = useState<number>(1);
  const [retryCount, setRetryCount] = useState<number>(0);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const routeLayerRef = useRef<L.Polyline | null>(null);
  const tileErrorsRef = useRef<number>(0);

  const etaMins = travelMode === 'driving' ? destination.drivingMins : destination.walkingMins;
  const steps = travelMode === 'driving' ? destination.drivingSteps : destination.walkingSteps;
  const externalUrl = useMemo(
    () => buildExternalMapsUrl(destination, travelMode),
    [destination, travelMode]
  );

  // Keyboard Escape handler
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  // Initialize Leaflet interactive OpenStreetMap map with automatic offline SVG fallback
  useEffect(() => {
    if (useFallback || !mapContainerRef.current) return;

    tileErrorsRef.current = 0;

    const map = L.map(mapContainerRef.current, {
      zoomControl: false,
      attributionControl: true,
      scrollWheelZoom: true,
      dragging: true,
    });

    const tileLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap',
    });

    tileLayer.on('tileerror', () => {
      tileErrorsRef.current += 1;
      if (tileErrorsRef.current >= 2) {
        setUseFallback(true);
      }
    });

    tileLayer.addTo(map);

    // Build custom teardrop HTML pins (zero dependency on Leaflet default image assets)
    const originIcon = L.divIcon({
      className: 'safedrop-leaflet-marker',
      html: `<div style="display:flex;flex-direction:column;align-items:center;transform:translate(-50%,-100%);">
        <span style="white-space:nowrap;background:#FEE2E2;color:#991B1B;border:1px solid #EF4444;border-radius:9999px;padding:2px 6px;font-family:Nunito,sans-serif;font-size:10px;font-weight:700;box-shadow:0 1px 3px rgba(0,0,0,0.18);margin-bottom:3px;">${destination.originLabel}</span>
        <span style="width:16px;height:16px;border-radius:9999px;background:${destination.originIsFull ? '#EF4444' : '#3B82F6'};border:2.5px solid #FFFFFF;box-shadow:0 2px 5px rgba(0,0,0,0.28);display:block;"></span>
      </div>`,
      iconSize: [0, 0],
      iconAnchor: [0, 0],
    });

    const shortDestLabel = destination.name.split(' ')[0] + ' (Open)';
    const destIcon = L.divIcon({
      className: 'safedrop-leaflet-marker',
      html: `<div style="display:flex;flex-direction:column;align-items:center;transform:translate(-50%,-100%);">
        <span style="white-space:nowrap;background:#D1FAE5;color:#065F46;border:1px solid #10B981;border-radius:9999px;padding:2px 7px;font-family:Nunito,sans-serif;font-size:10px;font-weight:700;box-shadow:0 1px 3px rgba(0,0,0,0.18);margin-bottom:3px;">${shortDestLabel}</span>
        <span style="width:18px;height:18px;border-radius:9999px;background:#10B981;border:2.5px solid #FFFFFF;box-shadow:0 2px 5px rgba(0,0,0,0.28);display:block;"></span>
      </div>`,
      iconSize: [0, 0],
      iconAnchor: [0, 0],
    });

    const originLatLng: L.LatLngExpression = [destination.originLat, destination.originLng];
    const destLatLng: L.LatLngExpression = [destination.destLat, destination.destLng];
    const midLat = (destination.originLat + destination.destLat) / 2 + 0.0012;
    const midLng = (destination.originLng + destination.destLng) / 2 - 0.0008;

    const routeLine = L.polyline([originLatLng, [midLat, midLng], destLatLng], {
      color: '#0B6A68',
      weight: 4,
      opacity: 0.92,
      dashArray: '8, 6',
      lineCap: 'round',
    }).addTo(map);

    L.marker(originLatLng, { icon: originIcon }).addTo(map);
    L.marker(destLatLng, { icon: destIcon }).addTo(map);

    map.fitBounds(L.latLngBounds([originLatLng, destLatLng]), {
      padding: [42, 42],
      maxZoom: 16,
    });

    mapInstanceRef.current = map;
    routeLayerRef.current = routeLine;

    // Ensure proper tile sizing after slide-up animation paints
    const resizeTimer = window.setTimeout(() => {
      map.invalidateSize();
    }, 120);

    return () => {
      window.clearTimeout(resizeTimer);
      map.remove();
      mapInstanceRef.current = null;
      routeLayerRef.current = null;
    };
  }, [destination, useFallback, retryCount]);

  // Update dashed route styling subtly when toggling driving vs walking
  useEffect(() => {
    if (!routeLayerRef.current) return;
    routeLayerRef.current.setStyle({
      dashArray: travelMode === 'walking' ? '3, 7' : '8, 6',
      weight: travelMode === 'walking' ? 4 : 4.5,
    });
  }, [travelMode]);

  const handleZoomIn = () => {
    if (useFallback) {
      setFallbackZoom((z) => Math.min(1.6, +(z + 0.2).toFixed(2)));
    } else {
      mapInstanceRef.current?.zoomIn();
    }
  };

  const handleZoomOut = () => {
    if (useFallback) {
      setFallbackZoom((z) => Math.max(1, +(z - 0.2).toFixed(2)));
    } else {
      mapInstanceRef.current?.zoomOut();
    }
  };

  const handleRecenter = () => {
    if (useFallback) {
      setFallbackZoom(1);
    } else if (mapInstanceRef.current) {
      mapInstanceRef.current.fitBounds(
        L.latLngBounds([
          [destination.originLat, destination.originLng],
          [destination.destLat, destination.destLng],
        ]),
        { padding: [42, 42], maxZoom: 16 }
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-on-surface/50 flex items-end justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="map-sheet-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[390px] mx-auto max-h-[92vh] rounded-t-lg bg-surface border-t border-outline-variant shadow-lg flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag Handle */}
        <div className="pt-sm pb-xs flex justify-center shrink-0">
          <span className="w-10 h-1 rounded-full bg-outline-variant" aria-hidden="true" />
        </div>

        {/* Sheet Header */}
        <header className="px-lg pb-md pt-xs border-b border-outline-variant flex items-start justify-between gap-sm shrink-0">
          <div className="flex flex-col gap-xs min-w-0">
            <div className="flex items-center gap-sm flex-wrap">
              <h2
                id="map-sheet-title"
                className="font-headline text-title-md text-on-surface text-balance"
              >
                {destination.name}
              </h2>
              <span className="inline-flex items-center gap-xs px-sm py-[2px] rounded-full bg-success-container text-on-success-container font-label text-label-sm shrink-0">
                <span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />
                <span>Open Now</span>
              </span>
            </div>
            <p className="font-body text-body-md text-on-surface-variant tabular-nums">
              {destination.distanceKm} • PIN {destination.pin} • {destination.hours}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close map and directions"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-low border border-outline-variant text-on-surface shrink-0 hover:bg-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-lg py-md flex flex-col gap-md">
          {/* Travel Mode Switcher */}
          <div
            role="tablist"
            aria-label="Choose travel mode"
            className="grid grid-cols-2 gap-xs p-xs rounded-full bg-surface-container-low border border-outline-variant"
          >
            <button
              type="button"
              role="tab"
              aria-selected={travelMode === 'driving'}
              onClick={() => setTravelMode('driving')}
              className={`inline-flex items-center justify-center gap-xs min-h-[38px] px-sm py-xs rounded-full font-label text-label-sm transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                travelMode === 'driving'
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'text-on-surface-variant hover:bg-surface-container'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                directions_car
              </span>
              <span className="tabular-nums">Driving ({destination.drivingMins} mins)</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={travelMode === 'walking'}
              onClick={() => setTravelMode('walking')}
              className={`inline-flex items-center justify-center gap-xs min-h-[38px] px-sm py-xs rounded-full font-label text-label-sm transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                travelMode === 'walking'
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'text-on-surface-variant hover:bg-surface-container'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                directions_walk
              </span>
              <span className="tabular-nums">Walking ({destination.walkingMins} mins)</span>
            </button>
          </div>

          {/* Interactive Map View with Offline SVG Fallback */}
          <div className="relative h-52 rounded-md border border-outline-variant overflow-hidden bg-surface-container-low">
            {useFallback ? (
              <svg
                viewBox="0 0 340 200"
                className="w-full h-full block transition-transform duration-200 ease-out"
                style={{ transform: `scale(${fallbackZoom})`, transformOrigin: '50% 50%' }}
                role="img"
                aria-label={`Route preview from ${destination.originLabel} to ${destination.name}`}
              >
                <rect width="340" height="200" fill="#F3FAF8" />
                <path d="M0 44 L340 52" stroke="#FFFFFF" strokeWidth="8" />
                <path d="M0 108 L340 100" stroke="#FFFFFF" strokeWidth="10" />
                <path d="M0 162 L340 156" stroke="#FFFFFF" strokeWidth="7" />
                <path d="M90 0 L96 200" stroke="#FFFFFF" strokeWidth="8" />
                <path d="M214 0 L208 200" stroke="#FFFFFF" strokeWidth="9" />
                <rect x="234" y="14" width="84" height="58" rx="10" fill="#D1FAE5" opacity="0.65" />
                <path
                  d="M66 132 Q145 78 268 86"
                  stroke="#0B6A68"
                  strokeWidth="4"
                  strokeDasharray={travelMode === 'walking' ? '4 6' : '8 6'}
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Origin Marker */}
                <circle
                  cx="66"
                  cy="132"
                  r="9"
                  fill={destination.originIsFull ? '#EF4444' : '#3B82F6'}
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                />
                <rect x="12" y="96" width="124" height="20" rx="10" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1" />
                <text
                  x="74"
                  y="109"
                  textAnchor="middle"
                  fontFamily="Nunito, sans-serif"
                  fontSize="9.5"
                  fontWeight="700"
                  fill="#991B1B"
                >
                  {destination.originLabel}
                </text>
                {/* Destination Marker */}
                <circle cx="268" cy="86" r="10" fill="#10B981" stroke="#FFFFFF" strokeWidth="2.5" />
                <rect x="210" y="50" width="116" height="20" rx="10" fill="#D1FAE5" stroke="#10B981" strokeWidth="1" />
                <text
                  x="268"
                  y="63"
                  textAnchor="middle"
                  fontFamily="Nunito, sans-serif"
                  fontSize="9.5"
                  fontWeight="700"
                  fill="#065F46"
                >
                  {destination.name.split(' ')[0]} (Open)
                </text>
                {/* Floating ETA Pill */}
                <rect x="92" y="160" width="156" height="24" rx="12" fill="#FFFFFF" stroke="#C2D6D2" strokeWidth="1" />
                <text
                  x="170"
                  y="175"
                  textAnchor="middle"
                  fontFamily="Nunito, sans-serif"
                  fontSize="10.5"
                  fontWeight="700"
                  fill="#063D3C"
                >
                  {destination.distanceKm} • {etaMins} mins {travelMode}
                </text>
              </svg>
            ) : (
              <div ref={mapContainerRef} className="w-full h-full z-0" />
            )}

            {/* Top-left ETA pill */}
            <div className="pointer-events-none absolute top-sm left-sm z-[400] inline-flex items-center gap-xs px-sm py-[3px] rounded-full bg-surface/95 border border-outline-variant shadow-sm">
              <span className="material-symbols-outlined text-[14px] text-primary" aria-hidden="true">
                {travelMode === 'driving' ? 'directions_car' : 'directions_walk'}
              </span>
              <span className="font-label text-label-sm text-on-surface tabular-nums">
                {etaMins} mins • {destination.distanceKm}
              </span>
            </div>

            {/* Bottom-right mode toggle when on offline fallback */}
            {useFallback && (
              <button
                type="button"
                onClick={() => {
                  setUseFallback(false);
                  setRetryCount((c) => c + 1);
                }}
                className="absolute bottom-sm left-sm z-[400] inline-flex items-center gap-xs px-sm py-[3px] rounded-full bg-surface border border-outline-variant shadow-sm font-label text-[11px] text-primary hover:bg-surface-container-low"
              >
                <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                  refresh
                </span>
                <span>Retry Live Map</span>
              </button>
            )}

            {/* Zoom & Recenter Controls */}
            <div className="absolute bottom-sm right-sm z-[400] flex flex-col rounded-sm bg-surface border border-outline-variant shadow-sm overflow-hidden">
              <button
                type="button"
                aria-label="Zoom in map"
                onClick={handleZoomIn}
                className="w-7 h-7 flex items-center justify-center text-on-surface hover:bg-surface-container-low border-b border-outline-variant"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  add
                </span>
              </button>
              <button
                type="button"
                aria-label="Zoom out map"
                onClick={handleZoomOut}
                className="w-7 h-7 flex items-center justify-center text-on-surface hover:bg-surface-container-low border-b border-outline-variant"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  remove
                </span>
              </button>
              <button
                type="button"
                aria-label="Recenter route"
                onClick={handleRecenter}
                className="w-7 h-7 flex items-center justify-center text-primary hover:bg-surface-container-low"
              >
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  my_location
                </span>
              </button>
            </div>
          </div>

          {/* Compact Mock Turn-by-Turn Steps */}
          <section
            aria-label="Turn-by-turn directions"
            className="rounded-md border border-outline-variant bg-surface-container-low p-md flex flex-col gap-sm"
          >
            <div className="flex items-center justify-between gap-sm">
              <h3 className="font-title text-label-md text-on-surface">
                Quick Route Steps ({travelMode === 'driving' ? 'Driving' : 'Walking'})
              </h3>
              <span className="font-label text-label-sm text-primary tabular-nums">
                {etaMins} min ETA
              </span>
            </div>
            <ol className="flex flex-col divide-y divide-outline-variant/60">
              {steps.map((step, idx) => (
                <li key={idx} className="py-xs flex items-start gap-sm">
                  <span
                    className={`w-6 h-6 rounded-full inline-flex items-center justify-center shrink-0 mt-[1px] ${
                      idx === 2
                        ? 'bg-success-container text-on-success-container'
                        : 'bg-primary-container text-on-primary-container'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                      {step.icon}
                    </span>
                  </span>
                  <span className="flex-1 font-body text-body-md text-on-surface text-pretty">
                    {step.instruction}
                  </span>
                  <span className="font-label text-label-sm text-on-surface-variant shrink-0 tabular-nums">
                    {step.distance}
                  </span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* Sticky Bottom Action Buttons */}
        <footer className="px-lg py-md border-t border-outline-variant bg-surface flex flex-col gap-sm shrink-0">
          <button
            type="button"
            onClick={onProceed}
            className="w-full inline-flex items-center justify-center gap-sm min-h-[48px] px-xl py-md rounded-full bg-primary text-on-primary font-label text-label-lg hover:opacity-95 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <span>{primaryButtonLabel}</span>
          </button>
          <a
            href={externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-sm min-h-[44px] px-lg py-sm rounded-full border border-primary bg-surface text-primary font-label text-label-md hover:bg-primary-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span>Open in External Maps App</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              open_in_new
            </span>
          </a>
        </footer>
      </div>
    </div>
  );
}
