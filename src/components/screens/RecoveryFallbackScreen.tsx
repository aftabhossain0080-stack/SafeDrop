import { useState } from 'react';
import type { TranslationPack } from '../../data/translations';
import type { Language, PinAreaInfo } from '../../types';
import { LanguageToggle, RoleToggle, ThemeToggle } from '../GlobalControls';

interface RecoveryFallbackScreenProps {
  t: TranslationPack;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onSwitchRole: (role: 'caregiver' | 'operator') => void;
  resolvedArea: PinAreaInfo;
  notifyEnabled: boolean;
  onToggleNotify: () => void;
  onBack: () => void;
  onGoToHealthPlus: () => void;
  onConfirmHomeStorage: () => void;
}

export function RecoveryFallbackScreen({
  t,
  language,
  onChangeLanguage,
  onSwitchRole,
  resolvedArea,
  notifyEnabled,
  onToggleNotify,
  onBack,
  onGoToHealthPlus,
  onConfirmHomeStorage,
}: RecoveryFallbackScreenProps) {
  const [checkPouch, setCheckPouch] = useState(true);
  const [checkCabinet, setCheckCabinet] = useState(true);
  const [alertFeedback, setAlertFeedback] = useState<string | null>(null);
  const [navStarted, setNavStarted] = useState(false);

  const { healthplus } = resolvedArea.locations;

  const handleToggleNotify = () => {
    const nextState = !notifyEnabled;
    onToggleNotify();
    setAlertFeedback(
      nextState ? `${t.reopenAlertPrefix} ${resolvedArea.pin}` : t.mockAlertOff
    );
  };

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
            aria-label={t.backLookup}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-low text-on-surface border border-outline-variant shrink-0 hover:bg-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
              arrow_back
            </span>
          </button>
          <h1 className="font-headline text-[16px] leading-snug text-on-surface text-balance flex-1 min-w-0">
            {t.recoveryTitle}
          </h1>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-lg py-lg pb-3xl flex flex-col gap-lg">
        {/* Warning Banner */}
        <div
          role="alert"
          className="flex items-start gap-md rounded-md border border-warning bg-warning-container p-md text-on-warning-container shadow-sm"
        >
          <span className="material-symbols-outlined text-[22px] shrink-0 mt-xs" aria-hidden="true">
            warning
          </span>
          <p className="font-body text-body-md text-pretty">{t.recoveryWarning}</p>
        </div>

        {/* Recovery Option 1: Recommended Alternative */}
        <section
          aria-labelledby="rec-heading"
          className="rounded-md border-2 border-success bg-surface p-lg shadow-sm flex flex-col gap-md"
        >
          <header className="flex flex-col gap-xs">
            <div className="flex items-center justify-between gap-sm">
              <span className="inline-flex items-center gap-xs font-label text-label-sm text-on-success-container bg-success-container px-sm py-xs rounded-full">
                {t.recommendedBadge}
              </span>
              <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                {healthplus.driveMins}
              </span>
            </div>
            <h2 id="rec-heading" className="font-title text-title-md text-on-surface">
              {t.nextNearestHeading}
            </h2>
          </header>

          <p className="font-body text-body-lg text-on-surface tabular-nums">
            {healthplus.name} ({healthplus.distanceKm} {t.awayLabel} • {healthplus.hours})
          </p>

          {/* Visual Map Snippet with Route */}
          <div className="rounded-sm border border-outline-variant overflow-hidden bg-surface-container-low">
            <svg
              viewBox="0 0 320 104"
              className="w-full h-28 block"
              role="img"
              aria-label={`Route from GreenCross Pharmacy to ${healthplus.name}`}
            >
              <rect width="320" height="104" fill="#F3FAF8" />
              <path d="M0 32 L320 42" stroke="#FFFFFF" strokeWidth="6" />
              <path d="M0 72 L320 64" stroke="#FFFFFF" strokeWidth="5" />
              <path d="M88 0 L98 104" stroke="#FFFFFF" strokeWidth="6" />
              <path d="M225 0 L218 104" stroke="#FFFFFF" strokeWidth="6" />
              <path
                d="M44 58 Q115 26 266 40"
                stroke="#0B6A68"
                strokeWidth="3.5"
                strokeDasharray="6 4"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="44" cy="58" r="8" fill="#EF4444" stroke="#FFFFFF" strokeWidth="2" />
              <rect x="12" y="14" width="78" height="18" rx="9" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1" />
              <text x="51" y="26" textAnchor="middle" fontFamily="Nunito, sans-serif" fontSize="9" fontWeight="700" fill="#991B1B">
                GreenCross (Full)
              </text>
              <circle cx="266" cy="40" r="9" fill="#10B981" stroke="#FFFFFF" strokeWidth="2" />
              <rect x="218" y="14" width="90" height="18" rx="9" fill="#D1FAE5" stroke="#10B981" strokeWidth="1" />
              <text x="263" y="26" textAnchor="middle" fontFamily="Nunito, sans-serif" fontSize="9" fontWeight="700" fill="#065F46">
                HealthPlus (Open)
              </text>
              <rect x="30" y="72" width="260" height="22" rx="11" fill="#FFFFFF" stroke="#C2D6D2" strokeWidth="1" />
              <text x="160" y="86.5" textAnchor="middle" fontFamily="Nunito, sans-serif" fontSize="10.5" fontWeight="700" fill="#065F46">
                {t.routePillNote}
              </text>
            </svg>
          </div>

          <footer>
            <button
              id="nav-alt-btn"
              type="button"
              onClick={() => {
                setNavStarted(true);
                onGoToHealthPlus();
              }}
              className="w-full inline-flex items-center justify-center gap-sm min-h-[48px] px-xl py-md rounded-full bg-primary text-on-primary font-label text-label-lg hover:opacity-95 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                explore
              </span>
              <span>{t.getDirectionsNow}</span>
            </button>
            {navStarted && (
              <p
                role="status"
                className="mt-sm font-body text-body-md text-on-success-container"
              >
                {t.navStartedPrefix} {healthplus.distanceKm} via {resolvedArea.landmarks.arterial}.
              </p>
            )}
          </footer>
        </section>

        {/* Recovery Option 2: Temporary Home Backup — Safe Fallback */}
        <section
          aria-labelledby="storage-heading"
          className="rounded-md border border-outline-variant bg-surface p-lg shadow-sm flex flex-col gap-md"
        >
          <header className="flex items-center gap-sm">
            <span className="material-symbols-outlined text-[20px] text-primary shrink-0" aria-hidden="true">
              home
            </span>
            <h2 id="storage-heading" className="font-title text-title-md text-on-surface text-balance">
              {t.storageHeading}
            </h2>
          </header>

          <img
            src="/src/assets/images/safe_home_storage_pouch.png"
            alt="Sealed medicine bottles inside a leak-proof pouch on a high locked shelf"
            className="w-full h-28 object-cover rounded-sm border border-outline-variant"
          />

          <div className="flex flex-col gap-md">
            <label className="flex items-center gap-md p-sm rounded-sm bg-surface-container-low cursor-pointer">
              <input
                type="checkbox"
                checked={checkPouch}
                onChange={(e) => setCheckPouch(e.target.checked)}
                className="h-5 w-5 rounded-[4px] border-outline-variant accent-primary text-primary focus:ring-primary shrink-0"
              />
              <span className="font-body text-body-md text-on-surface text-pretty">
                {t.storageCheck1}
              </span>
            </label>

            <label className="flex items-center gap-md p-sm rounded-sm bg-surface-container-low cursor-pointer">
              <input
                type="checkbox"
                checked={checkCabinet}
                onChange={(e) => setCheckCabinet(e.target.checked)}
                className="h-5 w-5 rounded-[4px] border-outline-variant accent-primary text-primary focus:ring-primary shrink-0"
              />
              <span className="font-body text-body-md text-on-surface text-pretty">
                {t.storageCheck2}
              </span>
            </label>

            {/* Toggle Switch */}
            <div className="pt-xs border-t border-outline-variant flex flex-col gap-xs">
              <label className="w-full flex items-center justify-between gap-md cursor-pointer">
                <span className="inline-flex items-center gap-xs font-body text-body-md text-on-surface text-pretty">
                  <span className="material-symbols-outlined text-[18px] text-primary shrink-0" aria-hidden="true">
                    notifications_active
                  </span>
                  <span>{t.notifyLabel}</span>
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={notifyEnabled}
                  aria-label={t.notifyLabel}
                  onClick={handleToggleNotify}
                  className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full p-xs transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    notifyEnabled ? 'bg-primary' : 'bg-surface-container-high'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 rounded-full bg-surface transition-transform duration-state-change ${
                      notifyEnabled ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </label>
              {alertFeedback && (
                <span
                  role="status"
                  className={`font-label text-label-sm ${
                    notifyEnabled ? 'text-on-success-container' : 'text-on-surface-variant'
                  }`}
                >
                  {alertFeedback}
                </span>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Action */}
      <footer className="sticky bottom-0 z-20 bg-surface border-t border-outline-variant px-lg py-md shadow-sm">
        <button
          type="button"
          onClick={onConfirmHomeStorage}
          className="w-full inline-flex items-center justify-center gap-sm min-h-[48px] px-xl py-md rounded-full bg-primary text-on-primary font-label text-label-lg hover:opacity-95 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <span>{t.confirmReturnBtn}</span>
        </button>
      </footer>
    </div>
  );
}
