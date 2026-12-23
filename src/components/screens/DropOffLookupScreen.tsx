import { useRef, useState } from 'react';
import type { TranslationPack } from '../../data/translations';
import type { BinStatus, FilterId, Language, MedicineFormId, PinAreaInfo } from '../../types';
import { LanguageToggle, RoleToggle, ThemeToggle } from '../GlobalControls';
import { ResilientImage } from '../Icons';

interface DropOffLookupScreenProps {
  t: TranslationPack;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onSwitchRole: (role: 'caregiver' | 'operator') => void;
  selectedForm: MedicineFormId;
  resolvedArea: PinAreaInfo;
  greenCrossStatus: BinStatus;
  onBack: () => void;
  onOpenRecovery: () => void;
  onSelectOpenLocation: (location: {
    id: 'greencross' | 'healthplus' | 'ward14';
    name: string;
    distanceKm: string;
    hours: string;
  }) => void;
}

export function DropOffLookupScreen({
  t,
  language,
  onChangeLanguage,
  onSwitchRole,
  selectedForm,
  resolvedArea,
  greenCrossStatus,
  onBack,
  onOpenRecovery,
  onSelectOpenLocation,
}: DropOffLookupScreenProps) {
  const [filter, setFilter] = useState<FilterId>('all');
  const [mapZoom, setMapZoom] = useState<number>(1);

  const gcRef = useRef<HTMLElement | null>(null);
  const hpRef = useRef<HTMLElement | null>(null);
  const wardRef = useRef<HTMLElement | null>(null);

  const guide = t.guides[selectedForm];
  const isGcOpen = greenCrossStatus === 'accepting';
  const isGcFull = greenCrossStatus === 'full';

  const fullCount = isGcFull ? 1 : 0;
  const openCount = isGcOpen ? 3 : 2;

  const showGc = filter === 'all' || filter === 'form' || (filter === 'open' && isGcOpen);

  const jumpToCard = (target: 'gc' | 'hp' | 'ward') => {
    setFilter('all');
    const ref = target === 'gc' ? gcRef : target === 'hp' ? hpRef : wardRef;
    requestAnimationFrame(() => {
      ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  };

  const { greencross, healthplus, ward14 } = resolvedArea.locations;

  const pin1Stroke = isGcOpen ? '#10B981' : isGcFull ? '#EF4444' : '#677A78';
  const pin1Text = isGcOpen ? '#065F46' : isGcFull ? '#991B1B' : '#3D4F4D';
  const pin1Label = isGcOpen
    ? `Open • ${greencross.distanceKm}`
    : isGcFull
      ? `Full • ${greencross.distanceKm}`
      : `Closed • ${greencross.distanceKm}`;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 bg-surface border-b border-outline-variant px-md py-sm flex flex-col gap-sm shadow-sm overflow-x-hidden">
        {/* Persistent compact global controls row */}
        <div className="flex items-center justify-between gap-xs pb-xs border-b border-outline-variant/60 min-w-0">
          <RoleToggle activeRole="caregiver" onSwitchRole={onSwitchRole} t={t} compact />
          <LanguageToggle language={language} onChangeLanguage={onChangeLanguage} compact />
        </div>

        <div className="flex items-center gap-sm min-w-0">
          <button
            type="button"
            onClick={onBack}
            aria-label={t.backGuide}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-low text-on-surface border border-outline-variant shrink-0 hover:bg-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
              arrow_back
            </span>
          </button>
          <div className="flex flex-col min-w-0 flex-1">
            <h1 className="font-headline text-[16px] leading-snug text-on-surface tabular-nums truncate">
              {t.lookupTitlePrefix} {resolvedArea.pin}
            </h1>
            <span className="font-body text-[13px] text-on-surface-variant truncate">
              {resolvedArea.areaName} • {guide.shortLabel}
            </span>
          </div>
          <ThemeToggle />
        </div>

        {/* Filter Chips */}
        <div role="group" aria-label="Filter drop-off points" className="flex items-center gap-sm flex-wrap">
          <button
            type="button"
            onClick={() => setFilter('all')}
            aria-pressed={filter === 'all'}
            className={`inline-flex items-center gap-xs min-h-[36px] px-md py-xs rounded-full font-label text-label-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              filter === 'all'
                ? 'bg-primary-container text-on-primary-container border border-primary/30'
                : 'border border-outline-variant bg-surface text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
              near_me
            </span>
            <span>{t.filterNearest}</span>
          </button>
          <button
            type="button"
            onClick={() => setFilter('open')}
            aria-pressed={filter === 'open'}
            className={`inline-flex items-center gap-xs min-h-[36px] px-md py-xs rounded-full font-label text-label-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              filter === 'open'
                ? 'bg-primary-container text-on-primary-container border border-primary/30'
                : 'border border-outline-variant bg-surface text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-success shrink-0" />
            <span>{t.filterOpenNow}</span>
          </button>
          <button
            type="button"
            onClick={() => setFilter('form')}
            aria-pressed={filter === 'form'}
            className={`inline-flex items-center gap-xs min-h-[36px] px-md py-xs rounded-full font-label text-label-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              filter === 'form'
                ? 'bg-primary-container text-on-primary-container border border-primary/30'
                : 'border border-outline-variant bg-surface text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
              science
            </span>
            <span>{guide.filterLabel}</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-lg py-lg pb-2xl flex flex-col gap-lg">
        {/* Uncovered PIN Amber Fallback Notice */}
        {!resolvedArea.isCovered && (
          <div
            role="alert"
            className="rounded-md border border-warning bg-warning-container p-md text-on-warning-container shadow-sm flex flex-col gap-sm"
          >
            <div className="flex items-start gap-sm">
              <span className="material-symbols-outlined text-[20px] shrink-0 mt-[2px]" aria-hidden="true">
                warning
              </span>
              <p className="font-body text-body-md text-pretty">{t.uncoveredPinNotice}</p>
            </div>
            <button
              type="button"
              onClick={onOpenRecovery}
              className="self-start inline-flex items-center gap-xs font-label text-label-sm text-on-warning-container underline hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warning rounded-[6px]"
            >
              <span>{t.safeStorageLink}</span>
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        )}

        {/* Embedded Visual Map Widget */}
        <section
          aria-label={`Map of drop-off points in ${resolvedArea.areaName}`}
          className="rounded-md bg-surface border border-outline-variant shadow-sm overflow-hidden"
        >
          <div className="relative overflow-hidden bg-[#F1F3F4]">
            <svg
              viewBox="0 0 360 220"
              className="w-full h-56 block select-none transition-transform duration-200 ease-out"
              style={{ transform: `scale(${mapZoom})`, transformOrigin: '50% 48%' }}
              role="img"
              aria-label={`${resolvedArea.areaName} map showing your location and nearby drop-off pins`}
            >
              <defs>
                <filter id="gmap-pin-shadow" x="-30%" y="-30%" width="160%" height="160%">
                  <feDropShadow dx="0" dy="1.8" stdDeviation="2" floodColor="#202124" floodOpacity="0.28" />
                </filter>
                <filter id="gmap-pill-shadow" x="-15%" y="-30%" width="130%" height="160%">
                  <feDropShadow dx="0" dy="1" stdDeviation="1.8" floodColor="#202124" floodOpacity="0.18" />
                </filter>
              </defs>

              {/* Base Land Canvas (Google Maps Light Gray) */}
              <rect width="360" height="220" fill="#F1F3F4" />

              {/* Commercial / Retail Zone Tint */}
              <rect x="0" y="138" width="122" height="52" fill="#FEF7E0" opacity="0.7" />
              <rect x="190" y="0" width="60" height="50" fill="#FCE8E6" opacity="0.4" />

              {/* Subtle Google Maps Building Footprints */}
              <g fill="#E4E7E9" stroke="#D7DBDE" strokeWidth="0.6">
                <rect x="8" y="8" width="44" height="28" rx="1.5" />
                <rect x="12" y="54" width="38" height="32" rx="1.5" />
                <rect x="8" y="100" width="44" height="26" rx="1.5" />
                <rect x="74" y="10" width="36" height="26" rx="1.5" />
                <rect x="76" y="52" width="32" height="24" rx="1.5" />
                <rect x="142" y="12" width="36" height="24" rx="1.5" />
                <rect x="196" y="14" width="38" height="22" rx="1.5" />
                <rect x="144" y="56" width="36" height="26" rx="1.5" />
                <rect x="198" y="58" width="38" height="22" rx="1.5" />
                <rect x="146" y="102" width="36" height="26" rx="1.5" />
                <rect x="200" y="102" width="44" height="26" rx="1.5" />
                <rect x="78" y="146" width="30" height="24" rx="1.5" />
                <rect x="144" y="146" width="44" height="24" rx="1.5" />
                <rect x="202" y="146" width="38" height="22" rx="1.5" />
                <rect x="306" y="114" width="42" height="26" rx="1.5" />
                <rect x="308" y="152" width="36" height="22" rx="1.5" />
              </g>

              {/* Water Canal (Google Maps Sky Blue) */}
              <path
                d="M-4 189 Q75 173 148 189 T312 185 Q342 179 364 187 L364 224 L-4 224 Z"
                fill="#AADAFF"
              />
              <path
                d="M-4 189 Q75 173 148 189 T312 185 Q342 179 364 187"
                stroke="#8CC6F2"
                strokeWidth="1"
                fill="none"
              />

              {/* Parks (Google Maps Mint Green) */}
              <path
                d="M244 8 C286 4, 336 14, 354 48 L354 96 C318 102, 274 92, 248 68 Z"
                fill="#CEEAD6"
              />
              <path
                d="M262 34 Q292 48 332 42"
                stroke="#E6F4EA"
                strokeWidth="1.6"
                strokeDasharray="3 2.5"
                fill="none"
              />
              <circle cx="268" cy="28" r="5" fill="#A8DAB5" />
              <circle cx="316" cy="26" r="6" fill="#A8DAB5" />
              <circle cx="332" cy="70" r="5.5" fill="#A8DAB5" />
              <circle cx="282" cy="72" r="4.5" fill="#A8DAB5" />

              {/* Small Mall Plaza */}
              <rect x="10" y="144" width="54" height="30" rx="4" fill="#CEEAD6" />
              <rect x="18" y="150" width="38" height="16" rx="2" fill="#FFFFFF" stroke="#B7DEC2" strokeWidth="0.9" />

              {/* Secondary Street Casings */}
              <g fill="none" stroke="#DADCE0" strokeLinecap="round" strokeLinejoin="round">
                <path d="M-2 46 L362 52" strokeWidth="8.5" />
                <path d="M-2 94 L362 88" strokeWidth="7.5" />
                <path d="M-2 138 L362 136" strokeWidth="8.5" />
                <path d="M64 -2 L70 222" strokeWidth="7.5" />
                <path d="M188 -2 L192 184" strokeWidth="7.5" />
                <path d="M254 88 L266 186" strokeWidth="7" />
                <path d="M294 -2 L300 186" strokeWidth="6.5" />
              </g>

              {/* Major Arterial Highway Casing (Google Maps Yellow-Amber Highway) */}
              <path d="M122 -2 L132 222" stroke="#EAB308" strokeWidth="14" fill="none" opacity="0.65" />

              {/* Secondary Street Fills (Crisp White) */}
              <g fill="none" stroke="#FFFFFF" strokeLinecap="round" strokeLinejoin="round">
                <path d="M-2 46 L362 52" strokeWidth="6.5" />
                <path d="M-2 94 L362 88" strokeWidth="5.5" />
                <path d="M-2 138 L362 136" strokeWidth="6.5" />
                <path d="M64 -2 L70 222" strokeWidth="5.5" />
                <path d="M188 -2 L192 184" strokeWidth="5.5" />
                <path d="M254 88 L266 186" strokeWidth="5" />
                <path d="M294 -2 L300 186" strokeWidth="4.5" />
              </g>

              {/* Major Arterial Highway Fill (Google Maps Pale Yellow) */}
              <path d="M122 -2 L132 222" stroke="#FDE293" strokeWidth="11.5" fill="none" />
              <path d="M122 -2 L132 222" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="5 5" fill="none" opacity="0.85" />

              {/* Roundabout */}
              <circle cx="127" cy="91" r="13" fill="#FDE293" stroke="#EAB308" strokeWidth="1" />
              <circle cx="127" cy="91" r="6" fill="#CEEAD6" stroke="#81C995" strokeWidth="1" />

              {/* Active Navigation Route (Classic Google Maps Blue #4285F4) */}
              <path
                d={
                  isGcOpen
                    ? 'M68 112 L68 94 L112 91 L124 62'
                    : 'M68 112 L68 94 L127 91 L190 90 L226 84'
                }
                stroke="#1967D2"
                strokeWidth="6.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                opacity="0.9"
              />
              <path
                d={
                  isGcOpen
                    ? 'M68 112 L68 94 L112 91 L124 62'
                    : 'M68 112 L68 94 L127 91 L190 90 L226 84'
                }
                stroke="#4285F4"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              {/* Route Directional Chevrons */}
              {!isGcOpen && (
                <path
                  d="M158 90.5 L154 88 M158 90.5 L154 93"
                  stroke="#FFFFFF"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              )}

              {/* Google Maps-Style White-Haloed Street & Place Labels */}
              <text
                x="194"
                y="24"
                fontFamily="Roboto, Nunito, sans-serif"
                fontSize="8.5"
                fontWeight="700"
                fill="#5F6368"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                paintOrder="stroke"
              >
                {resolvedArea.landmarks.arterial}
              </text>
              <text
                x="298"
                y="57"
                textAnchor="middle"
                fontFamily="Roboto, Nunito, sans-serif"
                fontSize="9"
                fontWeight="700"
                fill="#137333"
                stroke="#E6F4EA"
                strokeWidth="2.5"
                paintOrder="stroke"
              >
                {resolvedArea.landmarks.park}
              </text>
              <text
                x="37"
                y="161"
                textAnchor="middle"
                fontFamily="Roboto, Nunito, sans-serif"
                fontSize="8.2"
                fontWeight="700"
                fill="#137333"
              >
                {resolvedArea.landmarks.mall}
              </text>
              <text
                x="126"
                y="206"
                textAnchor="middle"
                fontFamily="Roboto, Nunito, sans-serif"
                fontSize="8"
                fontWeight="700"
                fill="#1967D2"
                opacity="0.8"
              >
                {resolvedArea.pin === '700156' ? 'East Kolkata Wetland Canal' : 'Waterfront Canal'}
              </text>

              {/* Highway Shield Badge */}
              <g transform="translate(124, 158)" filter="url(#gmap-pill-shadow)">
                <rect x="-13" y="-7" width="26" height="14" rx="3" fill="#FFFFFF" stroke="#DADCE0" strokeWidth="0.9" />
                <text
                  x="0"
                  y="3"
                  textAnchor="middle"
                  fontFamily="Roboto, Nunito, sans-serif"
                  fontSize="7"
                  fontWeight="800"
                  fill="#3C4043"
                >
                  MAR
                </text>
              </g>

              {/* Google Maps Blue User Location Dot */}
              <g transform="translate(68, 112)">
                <circle cx="0" cy="0" r="15" fill="#4285F4" fillOpacity="0.18" />
                <circle cx="0" cy="0" r="7" fill="#4285F4" stroke="#FFFFFF" strokeWidth="2.5" filter="url(#gmap-pin-shadow)" />
              </g>

              {/* Pin 1: GreenCross Pharmacy (Google Maps Pin — Live Synced) */}
              <g
                className="cursor-pointer"
                onClick={() => jumpToCard('gc')}
                transform="translate(124, 58)"
                role="button"
                tabIndex={0}
                aria-label={greencross.name}
                onKeyDown={(e) => e.key === 'Enter' && jumpToCard('gc')}
              >
                <g filter="url(#gmap-pin-shadow)">
                  <path
                    d="M0 0 C-9 -10 -12 -16 -12 -22 A12 12 0 1 1 12 -22 C12 -16 9 -10 0 0 Z"
                    fill={isGcOpen ? '#1E8E3E' : isGcFull ? '#EA4335' : '#5F6368'}
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                  />
                  <circle cx="0" cy="-22" r="4.5" fill="#FFFFFF" />
                </g>
                <g transform="translate(56, -22)" filter="url(#gmap-pill-shadow)">
                  <rect x="-39" y="-9.5" width="78" height="19" rx="9.5" fill="#FFFFFF" stroke={pin1Stroke} strokeWidth="1" />
                  <text
                    x="0"
                    y="3"
                    textAnchor="middle"
                    fontFamily="Roboto, Nunito, sans-serif"
                    fontSize="8.5"
                    fontWeight="700"
                    fill={pin1Text}
                  >
                    {pin1Label}
                  </text>
                </g>
              </g>

              {/* Pin 2: HealthPlus Take-Back Counter (Google Maps Green Pin) */}
              <g
                className="cursor-pointer"
                onClick={() => jumpToCard('hp')}
                transform="translate(226, 84)"
                role="button"
                tabIndex={0}
                aria-label={healthplus.name}
                onKeyDown={(e) => e.key === 'Enter' && jumpToCard('hp')}
              >
                <g filter="url(#gmap-pin-shadow)">
                  <path
                    d="M0 0 C-9 -10 -12 -16 -12 -22 A12 12 0 1 1 12 -22 C12 -16 9 -10 0 0 Z"
                    fill="#1E8E3E"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                  />
                  <circle cx="0" cy="-22" r="4.5" fill="#FFFFFF" />
                </g>
                <g transform="translate(0, 14)" filter="url(#gmap-pill-shadow)">
                  <rect x="-44" y="-9" width="88" height="19" rx="9.5" fill="#FFFFFF" stroke="#1E8E3E" strokeWidth="1" />
                  <text
                    x="0"
                    y="3.5"
                    textAnchor="middle"
                    fontFamily="Roboto, Nunito, sans-serif"
                    fontSize="8.5"
                    fontWeight="700"
                    fill="#137333"
                  >
                    Open • {healthplus.distanceKm}
                  </text>
                </g>
              </g>

              {/* Pin 3: Ward 14 Civic Health Center (Google Maps Teal/Blue Pin) */}
              <g
                className="cursor-pointer"
                onClick={() => jumpToCard('ward')}
                transform="translate(284, 152)"
                role="button"
                tabIndex={0}
                aria-label={ward14.name}
                onKeyDown={(e) => e.key === 'Enter' && jumpToCard('ward')}
              >
                <g filter="url(#gmap-pin-shadow)">
                  <path
                    d="M0 0 C-8.5 -9.5 -11 -15 -11 -20.5 A11 11 0 1 1 11 -20.5 C11 -15 8.5 -9.5 0 0 Z"
                    fill="#1A73E8"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                  />
                  <circle cx="0" cy="-20.5" r="4" fill="#FFFFFF" />
                </g>
                <g transform="translate(0, 12)" filter="url(#gmap-pill-shadow)">
                  <rect x="-34" y="-8.5" width="68" height="17" rx="8.5" fill="#FFFFFF" stroke="#1A73E8" strokeWidth="0.9" />
                  <text
                    x="0"
                    y="3"
                    textAnchor="middle"
                    fontFamily="Roboto, Nunito, sans-serif"
                    fontSize="8"
                    fontWeight="700"
                    fill="#1967D2"
                  >
                    {ward14.distanceKm} • Civic
                  </text>
                </g>
              </g>
            </svg>

            {/* Floating Top-Left Location Pill */}
            <div className="absolute top-sm left-sm inline-flex items-center gap-xs px-sm py-xs rounded-full bg-surface border border-outline-variant shadow-sm">
              <span className="material-symbols-outlined text-[14px] text-[#1A73E8]" aria-hidden="true">
                my_location
              </span>
              <span className="font-label text-label-sm text-on-surface tabular-nums">
                {resolvedArea.areaName.split(',')[0]} • {resolvedArea.pin}
              </span>
            </div>

            {/* Working Google Maps-Style Zoom & Recenter Controls */}
            <div className="absolute bottom-sm right-sm flex flex-col rounded-[8px] bg-surface border border-[#DADCE0] shadow-sm overflow-hidden">
              <button
                type="button"
                aria-label="Zoom in"
                onClick={() => setMapZoom((z) => Math.min(1.5, +(z + 0.15).toFixed(2)))}
                className="w-7 h-7 flex items-center justify-center text-[#5F6368] hover:bg-[#F1F3F4] border-b border-[#DADCE0] transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  add
                </span>
              </button>
              <button
                type="button"
                aria-label="Zoom out"
                onClick={() => setMapZoom((z) => Math.max(1, +(z - 0.15).toFixed(2)))}
                className="w-7 h-7 flex items-center justify-center text-[#5F6368] hover:bg-[#F1F3F4] border-b border-[#DADCE0] transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  remove
                </span>
              </button>
              <button
                type="button"
                aria-label="Reset map view"
                onClick={() => setMapZoom(1)}
                className="w-7 h-7 flex items-center justify-center text-[#1A73E8] hover:bg-[#F1F3F4] transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  my_location
                </span>
              </button>
            </div>

            {/* Subtle Map Scale Bar */}
            <div className="absolute bottom-sm left-sm flex items-center gap-[4px] bg-surface/85 px-[6px] py-[2px] rounded-[4px] border border-[#DADCE0]/70">
              <span className="font-label text-[10px] text-[#5F6368] leading-none tabular-nums">200 m</span>
              <span className="inline-block w-8 h-[4px] border-x border-b border-[#5F6368]" aria-hidden="true" />
            </div>
          </div>

          <div className="px-md py-sm bg-surface-container-low border-t border-outline-variant flex items-center justify-between gap-sm">
            <div className="flex items-center gap-md">
              <span className="inline-flex items-center gap-xs font-label text-label-sm text-on-surface-variant tabular-nums">
                <span className="w-2.5 h-2.5 rounded-full bg-danger shrink-0" />
                <span>
                  {t.binFullLegend} ({fullCount})
                </span>
              </span>
              <span className="inline-flex items-center gap-xs font-label text-label-sm text-on-surface-variant tabular-nums">
                <span className="w-2.5 h-2.5 rounded-full bg-success shrink-0" />
                <span>
                  {t.openLegend} ({openCount})
                </span>
              </span>
            </div>
            <span className="font-label text-label-sm text-primary whitespace-nowrap">
              {t.tapPinJump}
            </span>
          </div>
        </section>

        {/* Card 1: GreenCross Pharmacy & Wellness */}
        {showGc && (
          <article
            ref={gcRef}
            className={`rounded-md bg-surface shadow-sm overflow-hidden flex flex-col transition-colors duration-state-change ${
              isGcOpen
                ? 'border-2 border-success'
                : isGcFull
                  ? 'border border-danger'
                  : 'border border-outline-variant'
            }`}
          >
            <ResilientImage
              src="/src/assets/images/shop_greencross_pharmacy_1798026503124.jpg"
              alt={`${greencross.name} storefront`}
              className="w-full h-28 object-cover object-center"
              fallbackLabel={greencross.name}
            />
            <div className="p-lg flex flex-col gap-md">
              <header className="flex flex-col gap-sm">
                <div className="flex flex-col gap-xs">
                  <h2 className="font-title text-title-md text-on-surface">{greencross.name}</h2>
                  <span className="font-body text-body-md text-on-surface-variant tabular-nums">
                    {greencross.distanceKm} {t.awayLabel} • {greencross.landmark}
                  </span>
                </div>
                <div>
                  {isGcOpen ? (
                    <span
                      role="status"
                      className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm"
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-success shrink-0" />
                      <span>{t.statusOpen}</span>
                    </span>
                  ) : isGcFull ? (
                    <span
                      role="status"
                      className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-danger-container text-on-danger-container font-label text-label-sm"
                    >
                      <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                        warning
                      </span>
                      <span>{t.statusBinFull}</span>
                    </span>
                  ) : (
                    <span
                      role="status"
                      className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-surface-container text-on-surface-variant font-label text-label-sm"
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-outline shrink-0" />
                      <span>{t.statusClosed}</span>
                    </span>
                  )}
                </div>
              </header>

              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {isGcOpen ? t.gcAlertOpen : isGcFull ? t.gcAlertFull : t.gcAlertClosed}
              </p>

              <footer>
                {isGcOpen ? (
                  <button
                    type="button"
                    onClick={() =>
                      onSelectOpenLocation({
                        id: 'greencross',
                        name: greencross.name,
                        distanceKm: greencross.distanceKm,
                        hours: greencross.hours,
                      })
                    }
                    className="w-full inline-flex items-center justify-center gap-sm min-h-[48px] px-xl py-md rounded-full bg-primary text-on-primary font-label text-label-lg hover:opacity-95 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    <span>
                      {t.navigateBtn} ({greencross.distanceKm})
                    </span>
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenRecovery}
                    className="w-full inline-flex items-center justify-center gap-sm min-h-[44px] px-lg py-sm rounded-full border-2 border-warning bg-warning-container text-on-warning-container font-label text-label-md hover:opacity-95 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warning"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      warning
                    </span>
                    <span>{t.recoveryCta}</span>
                  </button>
                )}
              </footer>
            </div>
          </article>
        )}

        {/* Card 2: HealthPlus Take-Back Counter */}
        <article
          ref={hpRef}
          className="rounded-md border-2 border-success bg-surface shadow-sm overflow-hidden flex flex-col"
        >
          <ResilientImage
            src="/src/assets/images/shop_healthplus_counter_1798026503091.jpg"
            alt={`${healthplus.name} interior counter`}
            className="w-full h-28 object-cover object-center"
            fallbackLabel={healthplus.name}
          />
          <div className="p-lg flex flex-col gap-md">
            <header className="flex flex-col gap-sm">
              <div className="flex flex-col gap-xs">
                <h2 className="font-title text-title-md text-on-surface">{healthplus.name}</h2>
                <span className="font-body text-body-md text-on-surface-variant tabular-nums">
                  {healthplus.distanceKm} {t.awayLabel} • {healthplus.landmark}
                </span>
              </div>
              <div>
                <span
                  role="status"
                  className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-success shrink-0" />
                  <span>{t.statusOpen}</span>
                </span>
              </div>
            </header>

            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {healthplus.hours} • {t.hpAcceptsNote}
            </p>

            <footer>
              <button
                type="button"
                onClick={() =>
                  onSelectOpenLocation({
                    id: 'healthplus',
                    name: healthplus.name,
                    distanceKm: healthplus.distanceKm,
                    hours: healthplus.hours,
                  })
                }
                className="w-full inline-flex items-center justify-center gap-sm min-h-[48px] px-xl py-md rounded-full bg-primary text-on-primary font-label text-label-lg hover:opacity-95 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <span>
                  {t.navigateBtn} ({healthplus.distanceKm})
                </span>
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </footer>
          </div>
        </article>

        {/* Card 3: Ward 14 Civic Health Center */}
        <article
          ref={wardRef}
          className="rounded-md border border-outline-variant bg-surface shadow-sm overflow-hidden flex flex-col"
        >
          <ResilientImage
            src="/src/assets/images/shop_ward14_civic_center_1798026504250.jpg"
            alt={`${ward14.name} building exterior`}
            className="w-full h-28 object-cover object-center"
            fallbackLabel={ward14.name}
          />
          <div className="p-lg flex flex-col gap-md">
            <header className="flex flex-col gap-sm">
              <div className="flex flex-col gap-xs">
                <h2 className="font-title text-title-md text-on-surface">{ward14.name}</h2>
                <span className="font-body text-body-md text-on-surface-variant tabular-nums">
                  {ward14.distanceKm} {t.awayLabel} • {ward14.landmark}
                </span>
              </div>
              <div>
                <span
                  role="status"
                  className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-success shrink-0" />
                  <span>{t.statusOpen}</span>
                </span>
              </div>
            </header>

            <p className="font-body text-body-md text-on-surface-variant tabular-nums">
              {ward14.hours} • {t.wardNote}
            </p>

            <footer>
              <button
                type="button"
                onClick={() =>
                  onSelectOpenLocation({
                    id: 'ward14',
                    name: ward14.name,
                    distanceKm: ward14.distanceKm,
                    hours: ward14.hours,
                  })
                }
                className="w-full inline-flex items-center justify-center gap-sm min-h-[44px] px-lg py-sm rounded-full border border-primary bg-surface-container-low text-primary font-label text-label-md hover:bg-primary-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span>
                  {t.selectPointBtn} ({ward14.distanceKm})
                </span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </footer>
          </div>
        </article>
      </main>
    </div>
  );
}
