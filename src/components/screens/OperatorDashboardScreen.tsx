import { useState } from 'react';
import { BIN_MAX_CAPACITY_KG, type TranslationPack } from '../../data/translations';
import type { BinStatus, DropOffToken, Language, PinAreaInfo } from '../../types';
import { LanguageToggle, RoleToggle, ThemeToggle } from '../GlobalControls';
import { ResilientImage } from '../Icons';

interface OperatorDashboardScreenProps {
  t: TranslationPack;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onSwitchRole: (role: 'caregiver' | 'operator') => void;
  resolvedArea: PinAreaInfo;
  status: BinStatus;
  binWeightKg: number;
  tokens: DropOffToken[];
  onUpdateStatus: (status: BinStatus) => void;
  onConfirmHandover: (tokenId: string) => void;
  onPreviewLookup: () => void;
}

const GAUGE_CIRCUMFERENCE = 201;

export function OperatorDashboardScreen({
  t,
  language,
  onChangeLanguage,
  onSwitchRole,
  resolvedArea,
  status,
  binWeightKg,
  tokens,
  onUpdateStatus,
  onConfirmHandover,
  onPreviewLookup,
}: OperatorDashboardScreenProps) {
  const [notifOpen, setNotifOpen] = useState(false);

  const isFull = status === 'full';
  const isAccepting = status === 'accepting';

  const clampedWeight = Math.min(BIN_MAX_CAPACITY_KG, Math.max(0, binWeightKg));
  const fillPercent = Math.round((clampedWeight / BIN_MAX_CAPACITY_KG) * 100);
  const formattedWeight = Number.isInteger(clampedWeight)
    ? `${clampedWeight}`
    : clampedWeight.toFixed(1);

  const gaugeStroke = isAccepting ? '#10B981' : isFull ? '#EF4444' : '#677A78';
  const gaugeOffset = isAccepting
    ? Math.max(0, GAUGE_CIRCUMFERENCE - (GAUGE_CIRCUMFERENCE * Math.max(fillPercent, 2)) / 100)
    : isFull
      ? 0
      : 120;
  const gaugePctText = isAccepting ? `${fillPercent}%` : isFull ? '100%' : 'OFF';
  const gaugeTextColor = isAccepting
    ? 'text-on-success-container'
    : isFull
      ? 'text-on-danger-container'
      : 'text-on-surface-variant';
  const gaugeTitle = isAccepting
    ? fillPercent === 0
      ? t.gaugeTitleOpen
      : `${fillPercent}% FULL — READY`
    : isFull
      ? t.gaugeTitleFull
      : t.gaugeTitleClosed;
  const gaugeSub = isAccepting
    ? `${t.gaugeSubUsedLabel} ${formattedWeight} kg / ${BIN_MAX_CAPACITY_KG} kg`
    : isFull
      ? `${t.gaugeSubUsedLabel} ${BIN_MAX_CAPACITY_KG} kg / ${BIN_MAX_CAPACITY_KG} kg ${t.gaugeSubReachedLabel}`
      : t.gaugeSubClosed;

  const pickupText = isAccepting
    ? t.pickupClearedText
    : isFull
      ? t.pickupScheduledText
      : t.pickupPausedText;
  const pickupClasses = isAccepting
    ? 'text-on-success-container bg-success-container'
    : isFull
      ? 'text-on-warning-container bg-warning-container'
      : 'text-on-surface-variant bg-surface-container';

  const dropOffTokens = tokens.filter((tok) => tok.mode === 'dropoff');

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 bg-surface border-b border-outline-variant px-md py-sm flex flex-col gap-sm shadow-sm overflow-x-hidden">
        <div className="flex items-center justify-between gap-sm min-w-0">
          <span className="font-headline text-[15px] leading-snug text-on-surface truncate min-w-0 flex-1">
            {t.operatorHeaderTitle}
          </span>
          <div className="flex items-center gap-xs shrink-0">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              aria-label="Notifications"
              aria-expanded={notifOpen}
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-surface-container-low text-on-surface border border-outline-variant shrink-0 hover:bg-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                notifications
              </span>
            </button>
          </div>
        </div>

        {/* Role Switcher + Language Switcher */}
        <div className="flex items-center justify-between gap-xs min-w-0 pt-xs border-t border-outline-variant/60">
          <RoleToggle activeRole="operator" onSwitchRole={onSwitchRole} t={t} compact />
          <LanguageToggle language={language} onChangeLanguage={onChangeLanguage} compact />
        </div>

        {notifOpen && (
          <div className="rounded-sm bg-warning-container border border-warning p-sm text-on-warning-container font-body text-body-md">
            {isAccepting ? t.pickupClearedText : t.pickupNotif}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 px-lg py-lg pb-2xl flex flex-col gap-lg">
        {/* Operator Location Banner */}
        <section className="rounded-md bg-surface border border-outline-variant shadow-sm overflow-hidden">
          <ResilientImage
            src="/src/assets/images/greencross_pharmacy_counter_1798023772741.jpg"
            alt="GreenCross Pharmacy take-back counter"
            className="w-full h-28 object-cover"
            fallbackLabel="GreenCross Pharmacy"
          />
          <div className="p-md flex items-center justify-between gap-sm">
            <div className="min-w-0">
              <h1 className="font-headline text-title-md text-on-surface truncate">
                GreenCross Pharmacy
              </h1>
              <p className="font-body text-body-md text-on-surface-variant tabular-nums">
                PIN {resolvedArea.pin} • {resolvedArea.areaName}
              </p>
            </div>
            <span className="inline-flex items-center px-sm py-xs rounded-full bg-primary-container text-on-primary-container font-label text-label-sm shrink-0">
              {t.verifiedBadge}
            </span>
          </div>
        </section>

        {/* Interactive Bin Status Switcher */}
        <section
          aria-labelledby="status-heading"
          className="rounded-md border border-outline-variant bg-surface p-lg shadow-sm flex flex-col gap-md"
        >
          <h2 id="status-heading" className="font-title text-title-md text-on-surface">
            {t.statusSwitcherHeading}
          </h2>

          <div role="radiogroup" aria-label="Bin availability status" className="flex flex-col gap-sm">
            <button
              type="button"
              role="radio"
              aria-checked={isFull}
              onClick={() => onUpdateStatus('full')}
              className={`w-full min-h-[48px] px-lg py-sm rounded-[12px] flex items-center justify-between gap-sm text-left transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                isFull
                  ? 'border-2 border-danger bg-danger-container'
                  : 'border border-outline-variant bg-surface-container-low hover:bg-surface-container'
              }`}
            >
              <span className="flex items-center gap-sm min-w-0">
                <span className="w-3 h-3 rounded-full bg-danger shrink-0" />
                <span
                  className={`font-label text-label-md ${
                    isFull ? 'text-on-danger-container' : 'text-on-surface'
                  }`}
                >
                  {t.statusOptFull}
                </span>
              </span>
              {isFull && (
                <span className="material-symbols-outlined text-[20px] text-on-danger-container shrink-0" aria-hidden="true">
                  warning
                </span>
              )}
            </button>

            <div className="grid grid-cols-2 gap-sm">
              <button
                type="button"
                role="radio"
                aria-checked={isAccepting}
                onClick={() => onUpdateStatus('accepting')}
                className={`min-h-[44px] px-md py-sm rounded-[12px] flex items-center gap-xs text-left transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isAccepting
                    ? 'border-2 border-success bg-success-container'
                    : 'border border-outline-variant bg-surface-container-low hover:bg-surface-container'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-full bg-success shrink-0" />
                <span
                  className={`font-label text-label-sm leading-snug ${
                    isAccepting ? 'text-on-success-container' : 'text-on-surface'
                  }`}
                >
                  {t.statusOptAccepting}
                </span>
              </button>

              <button
                type="button"
                role="radio"
                aria-checked={status === 'closed'}
                onClick={() => onUpdateStatus('closed')}
                className={`min-h-[44px] px-md py-sm rounded-[12px] flex items-center gap-xs text-left transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  status === 'closed'
                    ? 'border-2 border-outline bg-surface-container'
                    : 'border border-outline-variant bg-surface-container-low hover:bg-surface-container'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-full bg-outline shrink-0" />
                <span className="font-label text-label-sm text-on-surface-variant">
                  {t.statusOptClosed}
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* Visual Capacity Gauge */}
        <section
          aria-label="Visual capacity gauge"
          className="rounded-md border border-outline-variant bg-surface p-lg shadow-sm flex items-center gap-lg"
        >
          <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 80 80" className="w-20 h-20 -rotate-90" aria-hidden="true">
              <circle cx="40" cy="40" r="32" stroke="#E8F5F1" strokeWidth="8" fill="none" />
              <circle
                cx="40"
                cy="40"
                r="32"
                stroke={gaugeStroke}
                strokeWidth="8"
                strokeDasharray={GAUGE_CIRCUMFERENCE}
                strokeDashoffset={gaugeOffset}
                strokeLinecap="round"
                fill="none"
                style={{ transition: 'stroke-dashoffset 250ms ease-out, stroke 200ms ease-out' }}
              />
            </svg>
            <span className={`absolute font-headline text-label-lg tabular-nums ${gaugeTextColor}`}>
              {gaugePctText}
            </span>
          </div>

          <div className="flex flex-col gap-xs min-w-0">
            <span className={`font-title text-title-md tabular-nums ${gaugeTextColor}`}>
              {gaugeTitle}
            </span>
            <span className="font-body text-body-md text-on-surface tabular-nums">
              {gaugeSub}
            </span>
            <span className="font-body text-body-md text-on-surface-variant text-pretty">
              {t.gaugeAutoNote}
            </span>
          </div>
        </section>

        {/* Active Action Card */}
        <section
          aria-labelledby="pickup-heading"
          className="rounded-md border border-outline-variant bg-surface p-lg shadow-sm flex flex-col gap-md"
        >
          <header className="flex flex-col gap-xs">
            <h2 id="pickup-heading" className="font-title text-title-md text-on-surface">
              {t.clearanceHeading}
            </h2>
            <p className={`font-body text-body-md px-sm py-xs rounded-sm inline-block tabular-nums ${pickupClasses}`}>
              {pickupText}
            </p>
          </header>

          <footer className="flex flex-col gap-sm">
            <button
              type="button"
              onClick={() => onUpdateStatus('accepting')}
              className="w-full inline-flex items-center justify-center gap-sm min-h-[48px] px-xl py-md rounded-full bg-primary text-on-primary font-label text-label-lg hover:opacity-95 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                bolt
              </span>
              <span>{t.clearReopenBtn}</span>
            </button>
            <button
              type="button"
              onClick={onPreviewLookup}
              className="w-full inline-flex items-center justify-center gap-xs min-h-[44px] px-lg py-sm rounded-full border border-outline-variant bg-surface-container-low text-primary font-label text-label-md hover:bg-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>{t.previewCaregiverBtn}</span>
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </footer>
        </section>

        {/* Pending Caregiver Drop-Offs (Cross-Role Token Verification) */}
        <section
          aria-labelledby="pending-tokens-heading"
          className="rounded-md border border-outline-variant bg-surface p-lg shadow-sm flex flex-col gap-md"
        >
          <header className="flex items-center justify-between gap-sm">
            <div className="flex items-center gap-sm min-w-0">
              <span className="material-symbols-outlined text-[20px] text-primary shrink-0" aria-hidden="true">
                qr_code_2
              </span>
              <h2 id="pending-tokens-heading" className="font-title text-title-md text-on-surface">
                {t.pendingDropOffsHeading}
              </h2>
            </div>
            <span className="font-label text-label-sm text-primary tabular-nums shrink-0">
              {dropOffTokens.filter((tok) => tok.status === 'ready').length}
            </span>
          </header>

          {dropOffTokens.length === 0 ? (
            <p className="font-body text-body-md text-on-surface-variant bg-surface-container-low rounded-sm p-md">
              {t.noPendingTokens}
            </p>
          ) : (
            <ul className="flex flex-col gap-sm">
              {dropOffTokens.map((tok) => {
                const isDisposed = tok.status === 'disposed';
                const formLabel = t.guides[tok.form].shortLabel;
                return (
                  <li
                    key={tok.id}
                    className={`rounded-sm border p-md flex flex-col gap-sm ${
                      isDisposed
                        ? 'bg-surface-container-low border-success/50'
                        : 'bg-mint-surface border-primary/30'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-sm">
                      <div className="flex flex-col gap-[2px] min-w-0">
                        <span className="font-mono text-mono-md text-on-surface tabular-nums font-semibold">
                          {tok.id} — {formLabel}
                        </span>
                        <span className="font-body text-body-md text-on-surface-variant truncate">
                          {tok.locationName} • {tok.createdAt}
                        </span>
                      </div>
                      {isDisposed ? (
                        <span className="inline-flex items-center px-sm py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm whitespace-nowrap shrink-0">
                          {t.handoverConfirmedBadge}
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-sm py-xs rounded-full bg-primary-container text-on-primary-container font-label text-label-sm whitespace-nowrap shrink-0">
                          +0.5 kg
                        </span>
                      )}
                    </div>

                    {!isDisposed && (
                      <button
                        type="button"
                        onClick={() => onConfirmHandover(tok.id)}
                        className="w-full inline-flex items-center justify-center gap-xs min-h-[40px] px-lg py-xs rounded-full bg-primary text-on-primary font-label text-label-md hover:opacity-95 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          check_circle
                        </span>
                        <span>{t.confirmHandoverBtn}</span>
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* Bottom Footer */}
        <p className="font-body text-body-md text-on-surface-variant text-center px-sm">
          {t.operatorFooterNote}
        </p>
      </main>
    </div>
  );
}
