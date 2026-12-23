/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BIN_MAX_CAPACITY_KG,
  DEFAULT_PIN_VALUE,
  resolvePinArea,
  TRANSLATIONS,
} from './data/translations';
import type {
  BinStatus,
  DropOffToken,
  Language,
  MapDestination,
  MedicineFormId,
  ScreenId,
  ToastMessage,
} from './types';
import { HomeScreen } from './components/screens/HomeScreen';
import { DisposalGuideScreen } from './components/screens/DisposalGuideScreen';
import { DropOffLookupScreen } from './components/screens/DropOffLookupScreen';
import { RecoveryFallbackScreen } from './components/screens/RecoveryFallbackScreen';
import { OperatorDashboardScreen } from './components/screens/OperatorDashboardScreen';
import { ConfirmationScreen } from './components/screens/ConfirmationScreen';
import { MapDirectionsSheet } from './components/MapDirectionsSheet';
import { Toast } from './components/Toast';
import { ThemeProvider } from './components/GlobalControls';
import { buildMapDestination } from './data/mapLocations';

const STORAGE_KEY = 'safedrop_greencross_status';

function readInitialStatus(): BinStatus {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'accepting' || saved === 'full' || saved === 'closed') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted sandboxes
  }
  return 'full';
}

function formatNowTime(): string {
  try {
    return new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  } catch {
    return 'Just now';
  }
}

export default function App() {
  const [screen, setScreen] = useState<ScreenId>('home');
  const [lastCaregiverScreen, setLastCaregiverScreen] = useState<Exclude<ScreenId, 'operator'>>('home');
  const [language, setLanguage] = useState<Language>('en');
  const [pinInput, setPinInput] = useState<string>(DEFAULT_PIN_VALUE);
  const [gpsConfirmed, setGpsConfirmed] = useState(false);
  const [selectedForm, setSelectedForm] = useState<MedicineFormId>('syrups');
  const [prepChecks, setPrepChecks] = useState<[boolean, boolean, boolean]>([true, true, true]);

  const initialStatus = useMemo(readInitialStatus, []);
  const [greenCrossStatus, setGreenCrossStatus] = useState<BinStatus>(initialStatus);
  const [binWeightKg, setBinWeightKg] = useState<number>(initialStatus === 'full' ? BIN_MAX_CAPACITY_KG : 0);

  const [tokens, setTokens] = useState<DropOffToken[]>([]);
  const [tokenSeq, setTokenSeq] = useState<number>(4);
  const [activeTokenId, setActiveTokenId] = useState<string | null>(null);

  const [notifyEnabled, setNotifyEnabled] = useState(true);
  const [reminderEnabled, setReminderEnabled] = useState(false);
  const [mapSheet, setMapSheet] = useState<{
    destination: MapDestination;
    source: 'lookup' | 'recovery' | 'confirm';
  } | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const toastTimerRef = useRef<number | null>(null);

  const t = TRANSLATIONS[language];
  const resolvedArea = useMemo(() => resolvePinArea(pinInput), [pinInput]);
  const activeToken = useMemo(
    () => tokens.find((tok) => tok.id === activeTokenId) ?? tokens[0] ?? null,
    [activeTokenId, tokens]
  );

  const showToast = useCallback((text: string, tone: ToastMessage['tone'] = 'info') => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), text, tone });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const navigateTo = useCallback((target: ScreenId) => {
    setScreen(target);
    if (target !== 'operator') {
      setLastCaregiverScreen(target);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSwitchRole = useCallback(
    (role: 'caregiver' | 'operator') => {
      if (role === 'operator') {
        if (screen !== 'operator') {
          setLastCaregiverScreen(screen);
        }
        navigateTo('operator');
      } else {
        navigateTo(lastCaregiverScreen);
      }
    },
    [lastCaregiverScreen, navigateTo, screen]
  );

  const handleDetectLocation = useCallback(() => {
    setPinInput(DEFAULT_PIN_VALUE);
    setGpsConfirmed(true);
    showToast(`${t.detectedPrefix} ${DEFAULT_PIN_VALUE}`, 'success');
  }, [showToast, t.detectedPrefix]);

  const handlePinChange = useCallback((val: string) => {
    setPinInput(val);
    setGpsConfirmed(false);
  }, []);

  const handleTogglePrepCheck = useCallback((index: 0 | 1 | 2) => {
    setPrepChecks((prev) => {
      const next: [boolean, boolean, boolean] = [...prev];
      next[index] = !next[index];
      return next;
    });
  }, []);

  const createTokenAndConfirm = useCallback(
    (
      mode: 'dropoff' | 'home_storage',
      location: { name: string; distanceKm: string; hours: string }
    ) => {
      const padded = String(tokenSeq).padStart(2, '0');
      const tokenId = `SD-${resolvedArea.pin}-${padded}`;
      const newToken: DropOffToken = {
        id: tokenId,
        mode,
        pin: resolvedArea.pin,
        form: selectedForm,
        locationName: location.name,
        distanceKm: location.distanceKm,
        hours: location.hours,
        status: 'ready',
        createdAt: formatNowTime(),
        prepChecks: [...prepChecks],
      };
      setTokenSeq((prev) => prev + 1);
      setTokens((prev) => [newToken, ...prev]);
      setActiveTokenId(tokenId);
      setScreen('confirm');
      setLastCaregiverScreen('confirm');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return tokenId;
    },
    [prepChecks, resolvedArea.pin, selectedForm, tokenSeq]
  );

  const handleSelectOpenLocation = useCallback(
    (location: {
      id: 'greencross' | 'healthplus' | 'ward14';
      name: string;
      distanceKm: string;
      hours: string;
    }) => {
      const destination = buildMapDestination(resolvedArea, location.id, greenCrossStatus);
      setMapSheet({ destination, source: 'lookup' });
    },
    [greenCrossStatus, resolvedArea]
  );

  const handleGoToHealthPlusFromRecovery = useCallback(() => {
    const destination = buildMapDestination(resolvedArea, 'healthplus', greenCrossStatus);
    setMapSheet({ destination, source: 'recovery' });
  }, [greenCrossStatus, resolvedArea]);

  const handleProceedFromMapSheet = useCallback(() => {
    if (!mapSheet) return;
    const { destination, source } = mapSheet;
    setMapSheet(null);
    if (source === 'confirm') {
      return;
    }
    const tokenId = createTokenAndConfirm('dropoff', {
      name: destination.name,
      distanceKm: destination.distanceKm,
      hours: destination.hours,
    });
    showToast(`${t.toastDirectionsPrefix} ${destination.name} (${tokenId})`, 'success');
  }, [createTokenAndConfirm, mapSheet, showToast, t.toastDirectionsPrefix]);

  const handleConfirmHomeStorage = useCallback(() => {
    const tokenId = createTokenAndConfirm('home_storage', {
      name: t.homeStorageLocationName,
      distanceKm: '—',
      hours: t.homeStorageHoursNote,
    });
    showToast(`${t.confirmTitleHome} (${tokenId})`, 'success');
  }, [createTokenAndConfirm, showToast, t.confirmTitleHome, t.homeStorageHoursNote, t.homeStorageLocationName]);

  const handleToggleReminder = useCallback(() => {
    const next = !reminderEnabled;
    setReminderEnabled(next);
    showToast(next ? t.reminderSavedToast : t.reminderOffToast, next ? 'success' : 'info');
  }, [reminderEnabled, showToast, t.reminderOffToast, t.reminderSavedToast]);

  const handleCopyDetails = useCallback(
    async (summaryText: string): Promise<boolean> => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(summaryText);
          showToast(t.copiedToast, 'success');
          return true;
        }
      } catch {
        // Fallback below
      }
      try {
        const textarea = document.createElement('textarea');
        textarea.value = summaryText;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        const copied = document.execCommand('copy');
        document.body.removeChild(textarea);
        if (copied) {
          showToast(t.copiedToast, 'success');
        }
        return copied;
      } catch {
        return false;
      }
    },
    [showToast, t.copiedToast]
  );

  const handleDisposeAnother = useCallback(() => {
    setPrepChecks([true, true, true]);
    setReminderEnabled(false);
    setActiveTokenId(null);
    navigateTo('home');
  }, [navigateTo]);

  const handleUpdateBinStatus = useCallback(
    (nextStatus: BinStatus) => {
      setGreenCrossStatus(nextStatus);
      if (nextStatus === 'accepting') {
        setBinWeightKg(0);
      } else if (nextStatus === 'full') {
        setBinWeightKg(BIN_MAX_CAPACITY_KG);
      }
      try {
        window.localStorage.setItem(STORAGE_KEY, nextStatus);
      } catch {
        // Ignore storage write errors
      }
      if (nextStatus === 'accepting') {
        showToast('GreenCross Pharmacy updated to Open • 0% Full', 'success');
      } else if (nextStatus === 'full') {
        showToast('GreenCross Pharmacy marked Bin Full (100%)', 'warning');
      } else {
        showToast('GreenCross Pharmacy marked Closed Today', 'info');
      }
    },
    [showToast]
  );

  const handleConfirmHandover = useCallback(
    (tokenId: string) => {
      setTokens((prev) =>
        prev.map((tok) => (tok.id === tokenId ? { ...tok, status: 'disposed' } : tok))
      );
      setBinWeightKg((prev) => Math.min(BIN_MAX_CAPACITY_KG, +(prev + 0.5).toFixed(1)));
      showToast(`${t.handoverToastPrefix} ${tokenId} — ${t.handoverConfirmedBadge}`, 'success');
    },
    [showToast, t.handoverConfirmedBadge, t.handoverToastPrefix]
  );

  const handleToggleNotify = useCallback(() => {
    const next = !notifyEnabled;
    setNotifyEnabled(next);
    showToast(next ? `${t.reopenAlertPrefix} ${resolvedArea.pin}` : t.mockAlertOff, next ? 'success' : 'info');
  }, [notifyEnabled, resolvedArea.pin, showToast, t.mockAlertOff, t.reopenAlertPrefix]);

  return (
    <ThemeProvider>
      <div className="min-h-screen w-full bg-mint-surface text-on-surface font-body antialiased transition-colors duration-surface-enter">
        <div className="min-h-screen max-w-[390px] mx-auto bg-mint-surface flex flex-col">
        {screen === 'home' && (
          <HomeScreen
            t={t}
            language={language}
            onChangeLanguage={setLanguage}
            onSwitchRole={handleSwitchRole}
            pinInput={pinInput}
            onChangePinInput={handlePinChange}
            resolvedArea={resolvedArea}
            gpsConfirmed={gpsConfirmed}
            onDetectLocation={handleDetectLocation}
            selectedForm={selectedForm}
            onSelectForm={setSelectedForm}
            onContinue={() => navigateTo('guide')}
          />
        )}

        {screen === 'guide' && (
          <DisposalGuideScreen
            t={t}
            language={language}
            onChangeLanguage={setLanguage}
            onSwitchRole={handleSwitchRole}
            selectedForm={selectedForm}
            resolvedArea={resolvedArea}
            prepChecks={prepChecks}
            onTogglePrepCheck={handleTogglePrepCheck}
            onBack={() => navigateTo('home')}
            onFindDropOff={() => navigateTo('lookup')}
          />
        )}

        {screen === 'lookup' && (
          <DropOffLookupScreen
            t={t}
            language={language}
            onChangeLanguage={setLanguage}
            onSwitchRole={handleSwitchRole}
            selectedForm={selectedForm}
            resolvedArea={resolvedArea}
            greenCrossStatus={greenCrossStatus}
            onBack={() => navigateTo('guide')}
            onOpenRecovery={() => navigateTo('recovery')}
            onSelectOpenLocation={handleSelectOpenLocation}
          />
        )}

        {screen === 'recovery' && (
          <RecoveryFallbackScreen
            t={t}
            language={language}
            onChangeLanguage={setLanguage}
            onSwitchRole={handleSwitchRole}
            resolvedArea={resolvedArea}
            notifyEnabled={notifyEnabled}
            onToggleNotify={handleToggleNotify}
            onBack={() => navigateTo('lookup')}
            onGoToHealthPlus={handleGoToHealthPlusFromRecovery}
            onConfirmHomeStorage={handleConfirmHomeStorage}
          />
        )}

        {screen === 'operator' && (
          <OperatorDashboardScreen
            t={t}
            language={language}
            onChangeLanguage={setLanguage}
            onSwitchRole={handleSwitchRole}
            resolvedArea={resolvedArea}
            status={greenCrossStatus}
            binWeightKg={binWeightKg}
            tokens={tokens}
            onUpdateStatus={handleUpdateBinStatus}
            onConfirmHandover={handleConfirmHandover}
            onPreviewLookup={() => navigateTo('lookup')}
          />
        )}

        {screen === 'confirm' && activeToken && (
          <ConfirmationScreen
            t={t}
            language={language}
            onChangeLanguage={setLanguage}
            onSwitchRole={handleSwitchRole}
            token={activeToken}
            notifyEnabled={notifyEnabled}
            reminderEnabled={reminderEnabled}
            onToggleReminder={handleToggleReminder}
            onCopyDetails={handleCopyDetails}
            onBack={() => navigateTo('lookup')}
            onDisposeAnother={handleDisposeAnother}
          />
        )}
      </div>

      {mapSheet && (
        <MapDirectionsSheet
          destination={mapSheet.destination}
          primaryButtonLabel={
            mapSheet.source === 'confirm'
              ? 'Back to Disposal Pass ✓'
              : 'Proceed to Disposal Pass ✓'
          }
          onProceed={handleProceedFromMapSheet}
          onClose={() => setMapSheet(null)}
        />
      )}

        <Toast toast={toast} onDismiss={() => setToast(null)} />
      </div>
    </ThemeProvider>
  );
}
