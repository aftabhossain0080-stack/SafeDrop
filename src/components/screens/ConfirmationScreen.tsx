import { useState } from 'react';
import type { TranslationPack } from '../../data/translations';
import type { DropOffToken, Language } from '../../types';
import { LanguageToggle, RoleToggle, ThemeToggle } from '../GlobalControls';

interface ConfirmationScreenProps {
  t: TranslationPack;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onSwitchRole: (role: 'caregiver' | 'operator') => void;
  token: DropOffToken;
  notifyEnabled: boolean;
  reminderEnabled: boolean;
  onToggleReminder: () => void;
  onCopyDetails: (summaryText: string) => Promise<boolean> | boolean;
  onBack: () => void;
  onDisposeAnother: () => void;
}

export function ConfirmationScreen({
  t,
  language,
  onChangeLanguage,
  onSwitchRole,
  token,
  notifyEnabled,
  reminderEnabled,
  onToggleReminder,
  onCopyDetails,
  onBack,
  onDisposeAnother,
}: ConfirmationScreenProps) {
  const [copiedInline, setCopiedInline] = useState(false);

  const isHomeStorage = token.mode === 'home_storage';
  const isDisposed = token.status === 'disposed';
  const formLabel = t.forms[token.form].title;
  const locationDisplay = isHomeStorage
    ? t.homeStorageLocationName
    : `${token.locationName}${token.distanceKm && token.distanceKm !== '—' ? ` (${token.distanceKm})` : ''}`;

  const statusLabel = isDisposed
    ? t.statusSafelyDisposed
    : isHomeStorage
      ? t.statusHomeStored
      : t.statusReadyDropOff;

  const summaryText = [
    `SafeDrop MedGuide — ${t.confirmHeaderTitle}`,
    `${t.passTokenLabel}: ${token.id}`,
    `Status: ${statusLabel}`,
    `${t.areaPinLabel}: ${token.pin}`,
    `${t.medicineFormLabel}: ${formLabel}`,
    `${t.selectedPointLabel}: ${locationDisplay}`,
    `${t.hoursLabel}: ${token.hours}`,
    ...(isHomeStorage && notifyEnabled
      ? [`${t.reopenAlertSavedGreenCross} (PIN ${token.pin})`]
      : []),
  ].join('\n');

  const mapsDestination = isHomeStorage
    ? `HealthPlus Take-Back Counter, ${token.pin}`
    : `${token.locationName}, ${token.pin}`;
  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapsDestination)}&travelmode=driving`;

  const handleCopy = async () => {
    const ok = await onCopyDetails(summaryText);
    if (ok) {
      setCopiedInline(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-20 bg-surface border-b border-outline-variant px-md py-sm flex flex-col gap-sm shadow-sm overflow-x-hidden">
        <div className="flex items-center justify-between gap-xs pb-xs border-b border-outline-variant/60 min-w-0">
          <RoleToggle activeRole="caregiver" onSwitchRole={onSwitchRole} t={t} compact />
          <LanguageToggle language={language} onChangeLanguage={onChangeLanguage} compact />
        </div>

        <div className="flex items-center gap-sm min-w-0">
          <button
            type="button"
            onClick={onBack}
            aria-label={t.backToDropOffBtn}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-low text-on-surface border border-outline-variant shrink-0 hover:bg-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
              arrow_back
            </span>
          </button>
          <h1 className="font-headline text-[16px] leading-snug text-on-surface text-balance flex-1 min-w-0">
            {t.confirmHeaderTitle}
          </h1>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-lg py-lg pb-3xl flex flex-col gap-lg">
        {/* Success Banner Card */}
        <section
          aria-live="polite"
          className="rounded-md border-2 border-success bg-surface p-lg shadow-sm flex flex-col items-start gap-sm"
        >
          <div className="flex items-start gap-md">
            <span
              className="material-symbols-outlined text-[28px] text-success shrink-0"
              aria-hidden="true"
            >
              check_circle
            </span>
            <div className="flex flex-col gap-xs">
              <h2 className="font-headline text-title-md text-on-surface text-balance">
                {isHomeStorage ? t.confirmTitleHome : t.confirmTitleDropOff}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {isHomeStorage ? t.confirmSubtitleHome : t.confirmSubtitleDropOff}
              </p>
            </div>
          </div>

          {isHomeStorage && (
            <div
              className={`w-full mt-xs pt-sm border-t border-outline-variant flex items-center gap-xs font-label text-label-sm ${
                notifyEnabled ? 'text-on-success-container' : 'text-on-surface-variant'
              }`}
            >
              <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
                {notifyEnabled ? 'notifications_active' : 'notifications_off'}
              </span>
              <span>
                {notifyEnabled
                  ? `${t.reopenAlertSavedGreenCross} (PIN ${token.pin})`
                  : t.reopenAlertOffNote}
              </span>
            </div>
          )}
        </section>

        {/* Reference Pass Card */}
        <section
          aria-labelledby="pass-card-heading"
          className="rounded-md border border-outline-variant bg-surface p-lg shadow-sm flex flex-col gap-md"
        >
          <header className="flex items-center justify-between gap-sm flex-wrap">
            <h2 id="pass-card-heading" className="font-title text-title-md text-on-surface">
              {t.passCardHeading}
            </h2>
            <span className="inline-flex items-center gap-xs font-label text-label-sm bg-success-container text-on-success-container px-sm py-xs rounded-full">
              {statusLabel}
            </span>
          </header>

          <div className="flex items-center justify-between gap-md rounded-sm bg-surface-container-low border border-outline-variant px-md py-sm">
            <span className="font-label text-label-sm text-on-surface-variant">
              {t.passTokenLabel}
            </span>
            <span className="font-mono text-mono-md font-semibold bg-primary-container text-on-primary-container px-sm py-xs rounded-sm tracking-wide tabular-nums">
              {token.id}
            </span>
          </div>

          <dl className="flex flex-col divide-y divide-outline-variant/60">
            <div className="py-sm flex items-start justify-between gap-md">
              <dt className="font-body text-body-md text-on-surface-variant shrink-0">
                {t.areaPinLabel}
              </dt>
              <dd className="font-body text-body-md font-semibold text-on-surface text-right tabular-nums">
                {token.pin}
              </dd>
            </div>
            <div className="py-sm flex items-start justify-between gap-md">
              <dt className="font-body text-body-md text-on-surface-variant shrink-0">
                {t.medicineFormLabel}
              </dt>
              <dd className="font-body text-body-md font-semibold text-on-surface text-right">
                {formLabel}
              </dd>
            </div>
            <div className="py-sm flex items-start justify-between gap-md">
              <dt className="font-body text-body-md text-on-surface-variant shrink-0">
                {t.selectedPointLabel}
              </dt>
              <dd className="font-body text-body-md font-semibold text-on-surface text-right text-pretty">
                {locationDisplay}
              </dd>
            </div>
            <div className="pt-sm flex items-start justify-between gap-md">
              <dt className="font-body text-body-md text-on-surface-variant shrink-0">
                {t.hoursLabel}
              </dt>
              <dd className="font-body text-body-md font-semibold text-on-surface text-right tabular-nums">
                {token.hours}
              </dd>
            </div>
          </dl>
        </section>

        {/* Eco-Impact & Flat Thank-You Perk Card */}
        <section
          aria-labelledby="eco-impact-heading"
          className="rounded-md border border-outline-variant bg-surface-container-low p-lg flex flex-col gap-sm"
        >
          <div className="inline-flex items-center gap-xs font-label text-label-sm text-on-success-container bg-success-container px-sm py-xs rounded-full self-start">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              eco
            </span>
            <h2 id="eco-impact-heading">{t.ecoBadgeTitle}</h2>
          </div>
          <p className="font-body text-body-md text-on-surface text-pretty">
            {t.ecoPerkText}
          </p>
        </section>

        {/* Helpful Utility Controls */}
        <section className="rounded-md border border-outline-variant bg-surface p-lg shadow-sm flex flex-col gap-md">
          <div className="flex flex-col gap-xs">
            <div className="grid grid-cols-2 gap-sm">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-xs min-h-[48px] px-sm py-sm rounded-full border border-outline-variant bg-surface-container-low text-on-surface font-label text-label-sm leading-tight text-center hover:bg-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="material-symbols-outlined text-[18px] text-primary shrink-0" aria-hidden="true">
                  content_copy
                </span>
                <span>{t.copyShareBtn}</span>
              </button>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-xs min-h-[48px] px-sm py-sm rounded-full border border-primary bg-surface text-primary font-label text-label-sm leading-tight text-center hover:bg-primary-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
                  map
                </span>
                <span>View Route &amp; Open Map</span>
              </a>
            </div>
            {copiedInline && (
              <p
                role="status"
                className="font-label text-label-sm text-on-success-container text-center"
              >
                {t.copiedInlineMsg}
              </p>
            )}
          </div>

          <div className="pt-sm border-t border-outline-variant">
            <label className="w-full flex items-center justify-between gap-md cursor-pointer">
              <span className="inline-flex items-center gap-xs font-body text-body-md text-on-surface text-pretty">
                <span
                  className="material-symbols-outlined text-[18px] text-primary shrink-0"
                  aria-hidden="true"
                >
                  schedule
                </span>
                <span>{t.reminderToggleLabel}</span>
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={reminderEnabled}
                aria-label={t.reminderToggleLabel}
                onClick={onToggleReminder}
                className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full p-xs transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  reminderEnabled ? 'bg-primary' : 'bg-surface-container-high'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 rounded-full bg-surface transition-transform duration-state-change ${
                    reminderEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </label>
          </div>
        </section>

        {/* Strict Non-Medical Footer Notice */}
        <div
          role="note"
          className="flex items-start gap-sm rounded-md bg-warning-container p-md text-on-warning-container border border-warning"
        >
          <span className="material-symbols-outlined text-[20px] shrink-0 mt-xs" aria-hidden="true">
            info
          </span>
          <p className="font-body text-body-md text-pretty">{t.confirmNonMedicalFooter}</p>
        </div>
      </main>

      {/* Bottom Primary Button */}
      <footer className="sticky bottom-0 z-20 bg-surface border-t border-outline-variant px-lg py-md shadow-sm">
        <button
          type="button"
          onClick={onDisposeAnother}
          className="w-full inline-flex items-center justify-center gap-sm min-h-[48px] px-xl py-md rounded-full bg-primary text-on-primary font-label text-label-lg hover:opacity-95 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <span>{t.disposeAnotherBtn}</span>
        </button>
      </footer>
    </div>
  );
}
