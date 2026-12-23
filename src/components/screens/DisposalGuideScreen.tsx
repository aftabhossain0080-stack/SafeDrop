import type { TranslationPack } from '../../data/translations';
import type { Language, MedicineFormId, PinAreaInfo } from '../../types';
import { LanguageToggle, RoleToggle, ThemeToggle } from '../GlobalControls';
import { DrainBanIcon, ResilientImage, TrashBanIcon } from '../Icons';

interface DisposalGuideScreenProps {
  t: TranslationPack;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onSwitchRole: (role: 'caregiver' | 'operator') => void;
  selectedForm: MedicineFormId;
  resolvedArea: PinAreaInfo;
  prepChecks: [boolean, boolean, boolean];
  onTogglePrepCheck: (index: 0 | 1 | 2) => void;
  onBack: () => void;
  onFindDropOff: () => void;
}

export function DisposalGuideScreen({
  t,
  language,
  onChangeLanguage,
  onSwitchRole,
  selectedForm,
  resolvedArea,
  prepChecks,
  onTogglePrepCheck,
  onBack,
  onFindDropOff,
}: DisposalGuideScreenProps) {
  const guide = t.guides[selectedForm];
  const completedCount = prepChecks.filter(Boolean).length;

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
            aria-label={t.backHome}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-low text-on-surface border border-outline-variant shrink-0 hover:bg-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
              arrow_back
            </span>
          </button>
          <div className="flex flex-col gap-[2px] min-w-0 flex-1">
            <h1 className="font-headline text-[16px] leading-snug text-on-surface text-balance">
              {guide.title}
            </h1>
            <div>
              <span
                role="status"
                className="inline-flex items-center gap-xs px-sm py-[2px] rounded-full bg-success-container text-on-success-container font-label text-label-sm"
              >
                <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                  check_circle
                </span>
                <span>{t.guidelinesBadge}</span>
              </span>
            </div>
          </div>
          <ThemeToggle />
        </div>

        {/* Visual Progress Bar: Step 1 of 3 (Preparation) */}
        <div className="flex flex-col gap-xs pt-xs">
          <div className="flex items-center justify-between gap-sm">
            <span className="font-label text-label-sm text-primary">{t.stepProgress}</span>
            <span className="font-label text-label-sm text-on-surface-variant">{t.nextStepLabel}</span>
          </div>
          <div className="grid grid-cols-3 gap-xs">
            <span className="h-2 rounded-full bg-primary" />
            <span className="h-2 rounded-full bg-surface-container-high" />
            <span className="h-2 rounded-full bg-surface-container-high" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-lg py-lg pb-3xl flex flex-col gap-lg">
        {/* Illustrated Subheader Banner */}
        <div className="rounded-md bg-surface border border-outline-variant shadow-sm overflow-hidden">
          <ResilientImage
            src="/src/assets/images/regenerated_image_1798025371408.png"
            alt="Sealed amber medicine bottle, zip pouch, and marker prepared for safe disposal"
            className="w-full h-36 object-cover object-center"
            fallbackLabel={guide.shortLabel}
          />
        </div>

        {/* Section 1: 3 SAFE STEPS TO PREPARE (Interactive Prep Checkboxes) */}
        <section
          aria-labelledby="safesteps-heading"
          className="rounded-md border-2 border-primary bg-surface p-lg shadow-sm flex flex-col gap-md"
        >
          <header className="flex items-center justify-between gap-sm">
            <div className="flex items-center gap-sm min-w-0">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-success-container text-on-success-container shrink-0">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  check_circle
                </span>
              </span>
              <h2 id="safesteps-heading" className="font-headline text-title-md text-on-surface">
                {t.safeStepsHeading}
              </h2>
            </div>
            <span className="font-label text-label-sm text-primary tabular-nums whitespace-nowrap shrink-0">
              {completedCount}/3 {t.prepCompletedLabel}
            </span>
          </header>

          <p className="font-body text-body-md text-on-surface-variant -mt-sm">
            {t.prepTapHint}
          </p>

          <ol className="flex flex-col gap-sm">
            {guide.steps.map((step, idx) => {
              const stepIdx = idx as 0 | 1 | 2;
              const isChecked = prepChecks[stepIdx];
              return (
                <li key={step.title}>
                  <label
                    className={`flex items-start gap-md p-sm rounded-sm border cursor-pointer transition-colors duration-state-change ${
                      isChecked
                        ? 'bg-surface-container-low border-success/50'
                        : 'bg-surface border-outline-variant/60 hover:bg-surface-container-low'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => onTogglePrepCheck(stepIdx)}
                      className="sr-only"
                    />
                    <span
                      className={`inline-flex items-center justify-center w-7 h-7 rounded-full font-label text-label-md tabular-nums shrink-0 mt-[2px] transition-colors duration-state-change ${
                        isChecked
                          ? 'bg-success text-surface'
                          : 'bg-primary-container text-on-primary-container'
                      }`}
                    >
                      {isChecked ? (
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                          check
                        </span>
                      ) : (
                        idx + 1
                      )}
                    </span>
                    <div className="flex flex-col gap-xs min-w-0 flex-1">
                      <span
                        className={`font-title text-title-md ${
                          isChecked ? 'text-on-success-container' : 'text-on-surface'
                        }`}
                      >
                        {step.title}
                      </span>
                      <p className="font-body text-body-md text-on-surface-variant text-pretty">
                        {step.desc}
                      </p>
                    </div>
                  </label>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Section 2: NEVER DO THIS (Softened Caution Card) */}
        <section
          aria-labelledby="donot-heading"
          className="rounded-md border border-warning/50 bg-warning-container/50 p-lg shadow-sm flex flex-col gap-md"
        >
          <header className="flex items-center gap-sm">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-surface text-on-warning-container border border-warning/60 shrink-0">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                do_not_disturb_on
              </span>
            </span>
            <h2 id="donot-heading" className="font-headline text-title-md text-on-warning-container">
              {t.neverDoHeading}
            </h2>
          </header>

          <ul className="flex flex-col gap-sm">
            <li className="flex items-center gap-md rounded-sm bg-surface/90 border border-warning/25 p-sm">
              <DrainBanIcon />
              <p className="font-body text-body-md text-on-surface text-pretty">
                {guide.donot1}
              </p>
            </li>
            <li className="flex items-center gap-md rounded-sm bg-surface/90 border border-warning/25 p-sm">
              <TrashBanIcon />
              <p className="font-body text-body-md text-on-surface text-pretty">
                {guide.donot2}
              </p>
            </li>
          </ul>
        </section>

        {/* Trust Banner */}
        <div className="rounded-md bg-surface border border-outline-variant p-md flex items-center gap-sm shadow-sm">
          <span className="material-symbols-outlined text-[20px] text-primary shrink-0" aria-hidden="true">
            local_pharmacy
          </span>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            {t.trustBanner}
          </p>
        </div>
      </main>

      {/* Bottom Sticky Action */}
      <footer className="sticky bottom-0 z-20 bg-surface border-t border-outline-variant px-lg py-md shadow-sm">
        <button
          type="button"
          onClick={onFindDropOff}
          className="w-full inline-flex items-center justify-center gap-sm min-h-[48px] px-xl py-md rounded-full bg-primary text-on-primary font-label text-label-lg shadow-sm transition-colors duration-state-change hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            location_on
          </span>
          <span>
            {t.guideCtaPrefix} {resolvedArea.pin}
          </span>
        </button>
      </footer>
    </div>
  );
}
