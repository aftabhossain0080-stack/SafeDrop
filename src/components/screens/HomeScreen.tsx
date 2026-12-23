import { DEFAULT_PIN_VALUE, type TranslationPack } from '../../data/translations';
import type { Language, MedicineFormId, PinAreaInfo } from '../../types';
import { LanguageToggle, RoleToggle, ThemeToggle } from '../GlobalControls';
import { MedicineFormIcon, ResilientImage, SafeDropLogo } from '../Icons';

const MEDICINE_FORMS: MedicineFormId[] = ['tablets', 'syrups', 'ointments', 'inhalers'];

interface HomeScreenProps {
  t: TranslationPack;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onSwitchRole: (role: 'caregiver' | 'operator') => void;
  pinInput: string;
  onChangePinInput: (val: string) => void;
  resolvedArea: PinAreaInfo;
  gpsConfirmed: boolean;
  onDetectLocation: () => void;
  selectedForm: MedicineFormId;
  onSelectForm: (form: MedicineFormId) => void;
  onContinue: () => void;
}

export function HomeScreen({
  t,
  language,
  onChangeLanguage,
  onSwitchRole,
  pinInput,
  onChangePinInput,
  resolvedArea,
  gpsConfirmed,
  onDetectLocation,
  selectedForm,
  onSelectForm,
  onContinue,
}: HomeScreenProps) {
  const hasValidSixDigit = /\b\d{6}\b/.test(pinInput);
  const showFallbackHint = pinInput.trim().length > 0 && !hasValidSixDigit;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 bg-surface border-b border-outline-variant px-md py-sm flex flex-col gap-sm shadow-sm overflow-x-hidden">
        <div className="flex items-center justify-between gap-sm min-w-0">
          <div className="flex items-center gap-xs min-w-0">
            <SafeDropLogo />
            <span className="font-headline text-title-md text-on-surface tracking-tight truncate">
              {t.brand}
            </span>
          </div>

          <RoleToggle activeRole="caregiver" onSwitchRole={onSwitchRole} t={t} compact />
        </div>

        {/* Language & Theme Selector Row */}
        <div className="flex items-center justify-between gap-sm min-w-0 pt-xs border-t border-outline-variant/60">
          <span className="font-label text-label-sm text-on-surface-variant truncate min-w-0">
            {t.brandSub}
          </span>
          <div className="flex items-center gap-xs shrink-0">
            <LanguageToggle language={language} onChangeLanguage={onChangeLanguage} compact />
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-lg py-lg pb-3xl flex flex-col gap-lg">
        {/* Warm Welcome Card with Illustration */}
        <section className="rounded-md bg-surface border border-outline-variant shadow-sm overflow-hidden flex flex-col">
          <ResilientImage
            src="/src/assets/images/family_medicine_cabinet_1798023771045.jpg"
            alt="Friendly Indian family at home safely sorting a medicine cabinet"
            className="w-full h-36 object-cover"
            fallbackLabel={t.brandSub}
          />
          <div className="p-lg flex flex-col gap-xs">
            <h1 className="font-headline text-title-lg text-on-surface text-balance">
              {t.welcome}
            </h1>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {t.welcomeSub}
            </p>
          </div>
        </section>

        {/* Calm Safety & Non-Medical Note */}
        <div
          role="note"
          className="flex items-start gap-md rounded-md border border-outline-variant bg-surface-container-low px-md py-sm text-on-surface-variant"
        >
          <span
            className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary-container text-primary shrink-0 mt-[1px]"
            aria-hidden="true"
          >
            <span className="material-symbols-outlined text-[16px]">verified_user</span>
          </span>
          <p className="font-body text-[13px] leading-[19px] font-medium text-on-surface-variant text-pretty">
            {t.disclaimer}
          </p>
        </div>

        {/* Step 1 Section: Your Area PIN Code */}
        <section
          aria-labelledby="step1-heading"
          className="rounded-md bg-surface border border-outline-variant p-lg shadow-sm flex flex-col gap-sm"
        >
          <div className="flex items-center justify-between gap-sm">
            <div className="flex items-center gap-sm min-w-0">
              <span className="material-symbols-outlined text-[20px] text-primary shrink-0" aria-hidden="true">
                location_on
              </span>
              <h2 id="step1-heading" className="font-title text-title-md text-on-surface truncate">
                {t.step1}
              </h2>
            </div>
            <button
              type="button"
              onClick={onDetectLocation}
              className="inline-flex items-center gap-xs text-primary font-label text-label-sm hover:underline whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-[8px]"
            >
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                my_location
              </span>
              <span>{t.detectLocation}</span>
            </button>
          </div>

          <label className="w-full flex flex-col gap-xs">
            <span className="sr-only">{t.step1}</span>
            <div className="relative flex items-center">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[20px] text-primary absolute left-md pointer-events-none"
              >
                pin_drop
              </span>
              <input
                type="text"
                value={pinInput}
                onChange={(e) => onChangePinInput(e.target.value)}
                onBlur={() => {
                  if (!pinInput.trim()) onChangePinInput(DEFAULT_PIN_VALUE);
                }}
                placeholder={t.pinPlaceholder}
                inputMode="text"
                className="w-full min-h-[48px] rounded-[12px] border border-outline-variant bg-surface-container-low pl-[42px] pr-lg py-sm font-body text-body-lg text-on-surface tabular-nums focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
            {gpsConfirmed && (
              <span className="font-label text-label-sm text-on-success-container">
                {t.detectedPrefix} {resolvedArea.displayValue}
              </span>
            )}
            {showFallbackHint && (
              <span className="font-label text-label-sm text-on-warning-container">
                {t.pinHintInvalid}
              </span>
            )}
          </label>
        </section>

        {/* Step 2 Section: Select Medicine Form to Dispose (2x2 Visual Card Grid) */}
        <section aria-labelledby="step2-heading" className="flex flex-col gap-md">
          <div className="flex items-center gap-sm">
            <span className="material-symbols-outlined text-[20px] text-primary" aria-hidden="true">
              medication
            </span>
            <h2 id="step2-heading" className="font-title text-title-md text-on-surface">
              {t.step2}
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-md items-stretch">
            {MEDICINE_FORMS.map((formId) => {
              const isSelected = selectedForm === formId;
              const info = t.forms[formId];
              return (
                <button
                  key={formId}
                  type="button"
                  onClick={() => onSelectForm(formId)}
                  aria-pressed={isSelected}
                  className={`h-full rounded-md bg-surface p-lg shadow-sm flex flex-col items-start justify-between gap-md text-left transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isSelected
                      ? 'border-2 border-primary'
                      : 'border border-outline-variant hover:bg-surface-container-low'
                  }`}
                >
                  <div className="w-full flex items-center justify-between gap-xs">
                    <span
                      className={`inline-flex items-center justify-center w-12 h-12 rounded-[12px] overflow-hidden shrink-0 border ${
                        isSelected
                          ? 'bg-primary-container border-primary/30'
                          : 'bg-surface-container-low border-outline-variant/60'
                      }`}
                    >
                      <MedicineFormIcon form={formId} />
                    </span>
                    {isSelected && (
                      <span className="inline-flex items-center gap-[2px] px-[6px] py-[2px] rounded-full bg-success-container text-on-success-container font-label text-label-sm whitespace-nowrap shrink-0">
                        <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                          check
                        </span>
                        <span>{t.selectedLabel}</span>
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col gap-xs">
                    <span
                      className={`font-title text-title-md leading-snug ${
                        isSelected ? 'text-primary' : 'text-on-surface'
                      }`}
                    >
                      {info.title}
                    </span>
                    <span className="font-body text-body-md text-on-surface-variant leading-snug">
                      {info.subtitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </main>

      {/* Bottom Sticky Action */}
      <footer className="sticky bottom-0 z-20 bg-surface border-t border-outline-variant px-lg py-md shadow-sm">
        <button
          type="button"
          onClick={onContinue}
          className="w-full inline-flex items-center justify-center gap-sm min-h-[48px] px-xl py-md rounded-full bg-primary text-on-primary font-label text-label-lg shadow-sm transition-colors duration-state-change hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <span>{t.homeCta}</span>
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </footer>
    </div>
  );
}
