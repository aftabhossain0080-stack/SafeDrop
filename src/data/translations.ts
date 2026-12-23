import type { GuideCopy, Language, MedicineFormId, PinAreaInfo } from '../types';

export const DEFAULT_PIN_VALUE = '700156 (New Town, Kolkata)';
export const BIN_MAX_CAPACITY_KG = 25;

export const KNOWN_PIN_AREAS: Record<
  string,
  {
    areaName: string;
    park: string;
    mall: string;
    arterial: string;
    area1: string;
    gcName: string;
    hpName: string;
    civicName: string;
  }
> = {
  '700156': {
    areaName: 'New Town, Kolkata',
    park: 'Central Park',
    mall: 'Axis Mall',
    arterial: 'Biswa Bangla Sarani',
    area1: 'Action Area I',
    gcName: 'GreenCross Pharmacy & Wellness',
    hpName: 'HealthPlus Take-Back Counter',
    civicName: 'Ward 14 Civic Health Center',
  },
  '700091': {
    areaName: 'Salt Lake Sector V, Kolkata',
    park: 'Central Park Salt Lake',
    mall: 'City Centre I',
    arterial: 'EM Bypass',
    area1: 'Sector V Block EP',
    gcName: 'GreenCross Pharmacy — Salt Lake',
    hpName: 'HealthPlus Counter — Bidhannagar',
    civicName: 'Ward 37 Civic Health Center',
  },
  '700016': {
    areaName: 'Park Street, Kolkata',
    park: 'Maidan Park',
    mall: 'Quest Mall',
    arterial: 'Park Street',
    area1: 'Camac Street',
    gcName: 'GreenCross Pharmacy — Park St',
    hpName: 'HealthPlus Take-Back — Mullickbazar',
    civicName: 'Ward 63 Municipal Health Unit',
  },
  '400001': {
    areaName: 'Fort, Mumbai',
    park: 'Horniman Circle',
    mall: 'Flora Fountain',
    arterial: 'DN Road',
    area1: 'Kala Ghoda',
    gcName: 'GreenCross Pharmacy — Fort',
    hpName: 'HealthPlus Take-Back — CST',
    civicName: 'Ward A Civic Health Center',
  },
  '110001': {
    areaName: 'Connaught Place, New Delhi',
    park: 'Central Park CP',
    mall: 'Palika Bazaar',
    arterial: 'Outer Circle',
    area1: 'Barakhamba Rd',
    gcName: 'GreenCross Pharmacy — CP',
    hpName: 'HealthPlus Take-Back — Mandi House',
    civicName: 'NDMC Civic Health Center',
  },
  '560001': {
    areaName: 'MG Road, Bengaluru',
    park: 'Cubbon Park',
    mall: 'UB City',
    arterial: 'MG Road',
    area1: 'Ashok Nagar',
    gcName: 'GreenCross Pharmacy — MG Road',
    hpName: 'HealthPlus Take-Back — Indiranagar',
    civicName: 'BBMP Civic Health Center',
  },
};

export function resolvePinArea(rawInput: string): PinAreaInfo {
  const match = rawInput.match(/\b(\d{6})\b/);
  const pin = match ? match[1] : '700156';
  const known = KNOWN_PIN_AREAS[pin];

  if (known) {
    return {
      pin,
      areaName: known.areaName,
      displayValue: `${pin} (${known.areaName})`,
      isCovered: true,
      landmarks: {
        arterial: known.arterial,
        park: known.park,
        mall: known.mall,
        areaLabel: known.area1,
      },
      locations: {
        greencross: {
          name: known.gcName,
          landmark: known.mall,
          distanceKm: '0.4 km',
          hours: 'Open till 9:30 PM',
        },
        healthplus: {
          name: known.hpName,
          landmark: known.area1,
          distanceKm: '1.1 km',
          driveMins: '6 mins drive',
          hours: 'Open till 9:00 PM',
          routeNote: `${known.area1}, ${known.areaName.split(',')[0]} (6 min drive)`,
          insideNote: 'Look for the green & teal Take-Back Counter inside.',
        },
        ward14: {
          name: known.civicName,
          landmark: 'Community Hall',
          distanceKm: '1.8 km',
          hours: '10:00 AM – 5:00 PM',
        },
      },
    };
  }

  return {
    pin,
    areaName: `PIN ${pin}`,
    displayValue: `${pin} (Unlisted Area)`,
    isCovered: false,
    landmarks: {
      arterial: 'Main Arterial Rd',
      park: 'Town Park',
      mall: 'Market Square',
      areaLabel: `District ${pin.slice(0, 3)}`,
    },
    locations: {
      greencross: {
        name: 'Nearest Partner Pharmacy (Pending)',
        landmark: `Market Square (${pin})`,
        distanceKm: '4.2 km',
        hours: 'Not registered in PIN',
      },
      healthplus: {
        name: 'Regional Take-Back Counter',
        landmark: `District ${pin.slice(0, 3)}`,
        distanceKm: '6.4 km',
        driveMins: '18 mins drive',
        hours: 'Open till 8:00 PM',
        routeNote: `District ${pin.slice(0, 3)} Regional Hub (18 min drive)`,
        insideNote: 'Look for the green & teal Take-Back Counter inside.',
      },
      ward14: {
        name: `Nearest Civic Health Center (${pin})`,
        landmark: 'Municipal Community Hall',
        distanceKm: '2.6 km',
        hours: '10:00 AM – 5:00 PM',
      },
    },
  };
}

export interface TranslationPack {
  brand: string;
  brandSub: string;
  caregiver: string;
  operator: string;
  // Home
  welcome: string;
  welcomeSub: string;
  disclaimer: string;
  step1: string;
  detectLocation: string;
  detectedPrefix: string;
  pinPlaceholder: string;
  pinHintInvalid: string;
  step2: string;
  selectedLabel: string;
  forms: Record<MedicineFormId, { title: string; subtitle: string }>;
  homeCta: string;
  // Guide
  backHome: string;
  guidelinesBadge: string;
  stepProgress: string;
  nextStepLabel: string;
  readAloudLabel: string;
  stopReadingLabel: string;
  neverDoHeading: string;
  safeStepsHeading: string;
  prepTapHint: string;
  prepCompletedLabel: string;
  trustBanner: string;
  guideCtaPrefix: string;
  guides: Record<MedicineFormId, GuideCopy>;
  // Lookup
  backGuide: string;
  lookupTitlePrefix: string;
  uncoveredPinNotice: string;
  safeStorageLink: string;
  filterNearest: string;
  filterOpenNow: string;
  binFullLegend: string;
  openLegend: string;
  tapPinJump: string;
  awayLabel: string;
  statusBinFull: string;
  statusOpen: string;
  statusClosed: string;
  gcAlertFull: string;
  gcAlertOpen: string;
  gcAlertClosed: string;
  recoveryCta: string;
  hpAcceptsNote: string;
  navigateBtn: string;
  selectPointBtn: string;
  wardNote: string;
  toastDirectionsPrefix: string;
  // Recovery
  backLookup: string;
  recoveryTitle: string;
  recoveryWarning: string;
  recommendedBadge: string;
  nextNearestHeading: string;
  getDirectionsNow: string;
  navStartedPrefix: string;
  routePillNote: string;
  storageHeading: string;
  storageCheck1: string;
  storageCheck2: string;
  notifyLabel: string;
  reopenAlertPrefix: string;
  mockAlertOff: string;
  confirmReturnBtn: string;
  // Operator
  operatorHeaderTitle: string;
  pickupNotif: string;
  verifiedBadge: string;
  statusSwitcherHeading: string;
  statusOptFull: string;
  statusOptAccepting: string;
  statusOptClosed: string;
  gaugeTitleFull: string;
  gaugeTitleOpen: string;
  gaugeTitleClosed: string;
  gaugeSubUsedLabel: string;
  gaugeSubReachedLabel: string;
  gaugeSubClosed: string;
  gaugeAutoNote: string;
  clearanceHeading: string;
  pickupScheduledText: string;
  pickupClearedText: string;
  pickupPausedText: string;
  clearReopenBtn: string;
  previewCaregiverBtn: string;
  pendingDropOffsHeading: string;
  noPendingTokens: string;
  confirmHandoverBtn: string;
  handoverConfirmedBadge: string;
  handoverToastPrefix: string;
  operatorFooterNote: string;
  // Confirmation (Screen 6)
  confirmHeaderTitle: string;
  confirmTitleDropOff: string;
  confirmSubtitleDropOff: string;
  confirmTitleHome: string;
  confirmSubtitleHome: string;
  passCardHeading: string;
  passTokenLabel: string;
  statusReadyDropOff: string;
  statusSafelyDisposed: string;
  statusHomeStored: string;
  areaPinLabel: string;
  medicineFormLabel: string;
  selectedPointLabel: string;
  homeStorageLocationName: string;
  homeStorageHoursNote: string;
  distanceLabel: string;
  hoursLabel: string;
  acceptedFormLabel: string;
  ecoBadgeTitle: string;
  ecoPerkText: string;
  preDropSummaryHeading: string;
  copyShareBtn: string;
  copiedToast: string;
  copiedInlineMsg: string;
  reminderToggleLabel: string;
  reminderSavedToast: string;
  reminderOffToast: string;
  reopenAlertSavedGreenCross: string;
  reopenAlertOffNote: string;
  confirmNonMedicalFooter: string;
  disposeAnotherBtn: string;
  backToDropOffBtn: string;
}

export const TRANSLATIONS: Record<Language, TranslationPack> = {
  en: {
    brand: 'SafeDrop',
    brandSub: 'SafeDrop MedGuide',
    caregiver: 'Caregiver',
    operator: 'Operator',
    welcome: 'Secure Your Home — Safely Dispose Unused Medicines',
    welcomeSub: 'Quick, local, and eco-friendly drop-off steps.',
    disclaimer:
      'For Safe Disposal Only • Not Medical Advice • Never start or stop prescribed medicines without consulting your doctor.',
    step1: 'Your Area PIN Code',
    detectLocation: 'Detect Current Location',
    detectedPrefix: 'Detected PIN',
    pinPlaceholder: 'Enter 6-digit PIN (e.g. 700156)',
    pinHintInvalid: 'Showing nearest mock points for 700156 — type any 6-digit PIN to switch area.',
    step2: 'Select Medicine Form to Dispose',
    selectedLabel: 'Selected',
    forms: {
      tablets: { title: 'Tablets & Capsules', subtitle: 'Blister strips & pills' },
      syrups: { title: 'Liquid Syrups', subtitle: 'Bottles & measuring caps' },
      ointments: { title: 'Creams & Ointments', subtitle: 'Squeeze tubes & gels' },
      inhalers: { title: 'Inhalers & Sharps', subtitle: 'Pumps & capped syringes' },
    },
    homeCta: 'Find Safe Disposal Steps',
    backHome: 'Back to Home',
    guidelinesBadge: 'CDSCO & CPCB Guidelines',
    stepProgress: 'Step 1 of 3: Preparation',
    nextStepLabel: 'Next: Find Drop-Off',
    readAloudLabel: 'Listen',
    stopReadingLabel: 'Stop',
    neverDoHeading: 'NEVER DO THIS',
    safeStepsHeading: '3 SAFE STEPS TO PREPARE',
    prepTapHint: 'Tap each step to check it off before drop-off',
    prepCompletedLabel: 'ready',
    trustBanner: 'Need medical advice on a prescription? Consult your doctor or pharmacist.',
    guideCtaPrefix: 'Find Nearest Drop-Off Points in',
    guides: {
      tablets: {
        title: 'Tablets & Capsules — Disposal Guide',
        shortLabel: 'Tablets & Capsules',
        filterLabel: 'Accepts Tablets',
        donot1: 'Do NOT flush leftover tablets or capsules down the toilet.',
        donot2: 'Do NOT crush pills or throw loose blister strips in open bins.',
        steps: [
          { title: 'Keep in Blister Pack', desc: 'Leave unused tablets inside their original foil strips.' },
          { title: 'Deface Label', desc: 'Scratch out patient name & prescription details for privacy.' },
          { title: 'Safe Storage', desc: 'Place strips in a sealed pouch away from children until drop-off.' },
        ],
      },
      syrups: {
        title: 'Liquid Syrups — Disposal Guide',
        shortLabel: 'Liquid Syrups',
        filterLabel: 'Accepts Syrups',
        donot1: 'Do NOT pour down drains, sinks, or toilets (contaminates water).',
        donot2: 'Do NOT toss loose glass bottles in regular household trash.',
        steps: [
          { title: 'Keep Sealed', desc: 'Ensure the bottle cap is tightly closed to prevent leakage.' },
          { title: 'Deface Label', desc: 'Scratch out patient name & prescription details for privacy.' },
          { title: 'Safe Storage', desc: 'Keep sealed in a secure bag, out of reach of children until drop-off.' },
        ],
      },
      ointments: {
        title: 'Creams & Ointments — Disposal Guide',
        shortLabel: 'Creams & Ointments',
        filterLabel: 'Accepts Ointments',
        donot1: 'Do NOT squeeze leftover creams into sinks or drains.',
        donot2: 'Do NOT puncture pressurized or foil ointment tubes.',
        steps: [
          { title: 'Cap Tightly', desc: 'Keep the screw cap firmly closed on the tube.' },
          { title: 'Deface Label', desc: 'Remove or black out personal prescription details.' },
          { title: 'Seal in Bag', desc: 'Store in a leak-proof pouch until drop-off.' },
        ],
      },
      inhalers: {
        title: 'Inhalers & Sharps — Disposal Guide',
        shortLabel: 'Inhalers & Sharps',
        filterLabel: 'Accepts Inhalers',
        donot1: 'Do NOT puncture, crush, or incinerate inhaler canisters.',
        donot2: 'Do NOT discard uncapped needles or syringes in household trash.',
        steps: [
          { title: 'Cap & Secure', desc: 'Ensure mouthpiece caps and needle shields are locked in place.' },
          { title: 'Rigid Container', desc: 'Place sharps inside a puncture-proof rigid container.' },
          { title: 'Verified Drop-Off', desc: 'Hand directly to a CPCB-authorized pharmacy or civic counter.' },
        ],
      },
    },
    backGuide: 'Back to Disposal Guide',
    lookupTitlePrefix: 'Drop-Off Points near',
    uncoveredPinNotice:
      'No registered partner pharmacy in this PIN yet — showing nearest civic health center & safe home-storage steps.',
    safeStorageLink: 'Open Safe Home-Storage Steps',
    filterNearest: 'Nearest (3)',
    filterOpenNow: 'Open Now',
    binFullLegend: 'Bin Full',
    openLegend: 'Open',
    tapPinJump: 'Tap pin to jump',
    awayLabel: 'away',
    statusBinFull: 'BIN FULL — TEMPORARILY UNAVAILABLE',
    statusOpen: 'Open • Accepting Medicines',
    statusClosed: 'Closed Today',
    gcAlertFull: 'Drop-off container at capacity. Pickup scheduled for tomorrow.',
    gcAlertOpen: 'Bin cleared & accepting unused medicines.',
    gcAlertClosed: 'Counter temporarily closed today. Please use another verified point.',
    recoveryCta: 'See Recovery & Safe Fallback Options',
    hpAcceptsNote: 'Accepts: Syrups, Tablets, Ointments',
    navigateBtn: 'Navigate',
    selectPointBtn: 'Select & Get Pass',
    wardNote: 'Municipal Collection Point',
    toastDirectionsPrefix: 'Pass generated for',
    backLookup: 'Back to Drop-Off Points',
    recoveryTitle: 'Alternative & Fallback Safe Options',
    recoveryWarning:
      'GreenCross Pharmacy bin is currently full. Please do not discard medicines in household waste. Try these safe recovery options:',
    recommendedBadge: 'Recommended',
    nextNearestHeading: 'Next Nearest Verified Drop-Off Point',
    getDirectionsNow: 'Get Directions & Go There Now',
    navStartedPrefix: 'Navigation started:',
    routePillNote: '6 mins drive • Open & Accepting Syrups',
    storageHeading: 'If you cannot travel today: Safe Home Storage Checklist',
    storageCheck1: 'Store in a tightly capped leak-proof pouch',
    storageCheck2: 'Keep in a high, locked cabinet away from kids and pets',
    notifyLabel: 'Notify me when GreenCross bin has space',
    reopenAlertPrefix: 'Reopen alert saved for PIN',
    mockAlertOff: 'Reopen alert turned off',
    confirmReturnBtn: 'Confirm & Return to Home Screen',
    operatorHeaderTitle: 'SafeDrop MedGuide — Operator Dashboard',
    pickupNotif: 'Pickup #BMW-904 confirmed for Tomorrow, 10:30 AM.',
    verifiedBadge: 'Verified',
    statusSwitcherHeading: 'Bin Status Switcher',
    statusOptFull: 'Bin Full — Collection Scheduled',
    statusOptAccepting: 'Accepting Medicines',
    statusOptClosed: 'Closed',
    gaugeTitleFull: '100% FULL',
    gaugeTitleOpen: '0% FULL — READY',
    gaugeTitleClosed: 'CLOSED TODAY',
    gaugeSubUsedLabel: 'Capacity:',
    gaugeSubReachedLabel: 'reached',
    gaugeSubClosed: 'Bin paused until counter reopens',
    gaugeAutoNote: 'Auto-notified waste collector (Biomedical Waste Logistics).',
    clearanceHeading: 'Scheduled Clearance',
    pickupScheduledText: 'Tomorrow, 10:30 AM • Pickup ID #BMW-904',
    pickupClearedText: 'Cleared • Ready for Community Drop-Offs',
    pickupPausedText: 'Counter Closed • Drop-Offs Paused',
    clearReopenBtn: 'Mark Cleared & Reopen Bin',
    previewCaregiverBtn: 'Preview Live Status on Caregiver Lookup',
    pendingDropOffsHeading: 'Pending Caregiver Drop-Offs',
    noPendingTokens: 'No pending drop-off tokens yet. Select an open drop-off in Caregiver view to generate one.',
    confirmHandoverBtn: 'Confirm Handover',
    handoverConfirmedBadge: 'Safely Disposed ✓',
    handoverToastPrefix: 'Handover confirmed:',
    operatorFooterNote: 'Operator view: Keeping drop-off status live protects your community.',
    confirmHeaderTitle: 'Disposal Plan Confirmed',
    confirmTitleDropOff: 'Safe Disposal Plan Confirmed!',
    confirmSubtitleDropOff: 'Thank you for keeping expired medicines out of local water and household trash.',
    confirmTitleHome: 'Safe Home Storage Confirmed!',
    confirmSubtitleHome: 'Keep medicines sealed and locked away until your next drop-off visit.',
    passCardHeading: 'SafeDrop Reference Pass',
    passTokenLabel: 'Reference Token',
    statusReadyDropOff: 'Ready for Drop-Off',
    statusSafelyDisposed: 'Safely Disposed ✓',
    statusHomeStored: 'Safe Home Storage',
    areaPinLabel: 'Area PIN Code',
    medicineFormLabel: 'Medicine Form',
    selectedPointLabel: 'Selected Drop-Off Location',
    homeStorageLocationName: 'Temporary Safe Home Storage',
    homeStorageHoursNote: 'Store until next pharmacy drop-off',
    distanceLabel: 'Distance',
    hoursLabel: 'Open Hours',
    acceptedFormLabel: 'Accepted Form',
    ecoBadgeTitle: 'Water & Community Protector ✓',
    ecoPerkText:
      'Partner Pharmacy Thank-You Perk: Flat 5% off daily wellness items (soap, sanitizer, first-aid) at HealthPlus Counter — 1 flat coupon per visit (Mock). No cash or per-pill rewards.',
    preDropSummaryHeading: 'Pre-Drop Quick Verification',
    copyShareBtn: 'Copy Details to Share with Family',
    copiedToast: 'Details copied — ready to share with family',
    copiedInlineMsg: 'Disposal pass summary copied to clipboard.',
    reminderToggleLabel: 'Remind me at 6:00 PM today (Mock)',
    reminderSavedToast: '6:00 PM reminder saved (Mock)',
    reminderOffToast: 'Evening reminder turned off',
    reopenAlertSavedGreenCross: 'Reopen alert saved for GreenCross Pharmacy',
    reopenAlertOffNote: 'GreenCross Pharmacy reopen alert is turned off.',
    confirmNonMedicalFooter:
      'Disposal guidance only — not medical advice. Ask a doctor or pharmacist before stopping or changing any prescription.',
    disposeAnotherBtn: 'Dispose Another Medicine',
    backToDropOffBtn: 'Back to Drop-Off Points',
  },
  bn: {
    brand: 'SafeDrop',
    brandSub: 'SafeDrop MedGuide',
    caregiver: 'কেয়ারগিভার',
    operator: 'অপারেটর',
    welcome: 'আপনার ঘর সুরক্ষিত রাখুন — অব্যবহৃত ওষুধ নিরাপদে নিষ্পত্তি করুন',
    welcomeSub: 'দ্রুত, স্থানীয় এবং পরিবেশবান্ধব ড্রপ-অফ ধাপ।',
    disclaimer:
      'শুধুমাত্র নিরাপদ নিষ্পত্তির জন্য • চিকিৎসকের পরামর্শ নয় • ডাক্তারের পরামর্শ ছাড়া ওষুধ শুরু বা বন্ধ করবেন না।',
    step1: 'আপনার এলাকার পিন কোড',
    detectLocation: 'বর্তমান অবস্থান খুঁজুন',
    detectedPrefix: 'শনাক্তকৃত পিন',
    pinPlaceholder: '৬-সংখ্যার পিন লিখুন (যেমন 700156)',
    pinHintInvalid: '700156-এর কাছাকাছি পয়েন্ট দেখানো হচ্ছে — এলাকা বদলাতে ৬-সংখ্যার পিন লিখুন।',
    step2: 'নিষ্পত্তির জন্য ওষুধের ধরন বেছে নিন',
    selectedLabel: 'নির্বাচিত',
    forms: {
      tablets: { title: 'ট্যাবলেট ও ক্যাপসুল', subtitle: 'ব্লিস্টার স্ট্রিপ ও পিল' },
      syrups: { title: 'তরল সিরাপ', subtitle: 'বোতল ও পরিমাপের ঢাকনা' },
      ointments: { title: 'ক্রিম ও মলম', subtitle: 'টিউব ও জেল' },
      inhalers: { title: 'ইনহেলার ও শার্পস', subtitle: 'পাম্প ও ক্যাপযুক্ত সিরিঞ্জ' },
    },
    homeCta: 'নিরাপদ নিষ্পত্তির ধাপ দেখুন',
    backHome: 'হোমে ফিরে যান',
    guidelinesBadge: 'CDSCO ও CPCB নির্দেশিকা',
    stepProgress: 'ধাপ ১ / ৩: প্রস্তুতি',
    nextStepLabel: 'পরবর্তী: ড্রপ-অফ খুঁজুন',
    readAloudLabel: 'শুনুন',
    stopReadingLabel: 'থামান',
    neverDoHeading: 'কখনই এটি করবেন না',
    safeStepsHeading: 'প্রস্তুতির ৩টি নিরাপদ ধাপ',
    prepTapHint: 'ড্রপ-অফের আগে প্রতিটি ধাপে ট্যাপ করে টিক দিন',
    prepCompletedLabel: 'সম্পন্ন',
    trustBanner: 'প্রেসক্রিপশন নিয়ে পরামর্শ দরকার? আপনার ডাক্তার বা ফার্মাসিস্টের সাথে কথা বলুন।',
    guideCtaPrefix: 'নিকটতম ড্রপ-অফ পয়েন্ট খুঁজুন:',
    guides: {
      tablets: {
        title: 'ট্যাবলেট ও ক্যাপসুল — নিষ্পত্তি নির্দেশিকা',
        shortLabel: 'ট্যাবলেট ও ক্যাপসুল',
        filterLabel: 'ট্যাবলেট গ্রহণ করে',
        donot1: 'অব্যবহৃত ট্যাবলেট বা ক্যাপসুল টয়লেটে ফ্লাশ করবেন না।',
        donot2: 'ওষুধ গুঁড়ো করবেন না বা খোলা ডাস্টবিনে ফয়েল স্ট্রিপ ফেলবেন না।',
        steps: [
          { title: 'ব্লিস্টার প্যাকে রাখুন', desc: 'ওষুধগুলো মূল ফয়েল স্ট্রিপের ভেতরেই রাখুন।' },
          { title: 'লেবেল মুছে ফেলুন', desc: 'গোপনীয়তার জন্য রোগীর নাম ও প্রেসক্রিপশন তথ্য ঘষে মুছে দিন।' },
          { title: 'নিরাপদ সংরক্ষণ', desc: 'ড্রপ-অফ না করা পর্যন্ত শিশুদের নাগালের বাইরে সিল করা পাউচে রাখুন।' },
        ],
      },
      syrups: {
        title: 'তরল সিরাপ — নিষ্পত্তি নির্দেশিকা',
        shortLabel: 'তরল সিরাপ',
        filterLabel: 'সিরাপ গ্রহণ করে',
        donot1: 'ড্রেন, সিঙ্ক বা টয়লেটে ঢালবেন না (পানি দূষিত হয়)।',
        donot2: 'সাধারণ গৃহস্থালি বর্জ্যে খোলা কাঁচের বোতল ফেলবেন না।',
        steps: [
          { title: 'ভালোভাবে বন্ধ রাখুন', desc: 'লিক হওয়া ঠেকাতে বোতলের ঢাকনা শক্ত করে বন্ধ করুন।' },
          { title: 'লেবেল মুছে ফেলুন', desc: 'গোপনীয়তার জন্য রোগীর নাম ও প্রেসক্রিপশন তথ্য মুছে দিন।' },
          { title: 'নিরাপদ সংরক্ষণ', desc: 'ড্রপ-অফ না করা পর্যন্ত শিশুদের নাগালের বাইরে সুরক্ষিত ব্যাগে রাখুন।' },
        ],
      },
      ointments: {
        title: 'ক্রিম ও মলম — নিষ্পত্তি নির্দেশিকা',
        shortLabel: 'ক্রিম ও মলম',
        filterLabel: 'মলম গ্রহণ করে',
        donot1: 'সিঙ্ক বা ড্রেনে অব্যবহৃত ক্রিম চেপে ফেলবেন না।',
        donot2: 'চাপযুক্ত বা ফয়েল মলমের টিউব ছিদ্র করবেন না।',
        steps: [
          { title: 'ঢাকনা শক্ত করে লাগান', desc: 'টিউবের ঢাকনা ভালোভাবে বন্ধ রাখুন।' },
          { title: 'লেবেল মুছে ফেলুন', desc: 'ব্যক্তিগত প্রেসক্রিপশন তথ্য সরিয়ে বা কালো করে দিন।' },
          { title: 'ব্যাগে সিল করুন', desc: 'ড্রপ-অফ না করা পর্যন্ত লিক-প্রুফ পাউচে রাখুন।' },
        ],
      },
      inhalers: {
        title: 'ইনহেলার ও শার্পস — নিষ্পত্তি নির্দেশিকা',
        shortLabel: 'ইনহেলার ও শার্পস',
        filterLabel: 'ইনহেলার গ্রহণ করে',
        donot1: 'ইনহেলার ক্যানিস্টার ছিদ্র করবেন না, ভাঙবেন না বা পোড়াবেন না।',
        donot2: 'ক্যাপবিহীন সুই বা সিরিঞ্জ ঘরের আবর্জনায় ফেলবেন না।',
        steps: [
          { title: 'ক্যাপ লাগিয়ে নিরাপদ করুন', desc: 'মাউথপিস ক্যাপ ও সুইয়ের ঢাকনা ঠিকমতো লক করুন।' },
          { title: 'শক্ত পাত্রে রাখুন', desc: 'শার্পস একটি পাংচার-প্রুফ শক্ত পাত্রে রাখুন।' },
          { title: 'অনুমোদিত ড্রপ-অফ', desc: 'সরাসরি CPCB-অনুমোদিত ফার্মেসি বা নাগরিক কেন্দ্রে জমা দিন।' },
        ],
      },
    },
    backGuide: 'নির্দেশিকায় ফিরে যান',
    lookupTitlePrefix: 'ড্রপ-অফ পয়েন্ট:',
    uncoveredPinNotice:
      'এই পিনে এখনো নিবন্ধিত পার্টনার ফার্মেসি নেই — নিকটতম নাগরিক স্বাস্থ্য কেন্দ্র ও নিরাপদ হোম-স্টোরেজ ধাপ দেখানো হচ্ছে।',
    safeStorageLink: 'নিরাপদ হোম-স্টোরেজ ধাপ দেখুন',
    filterNearest: 'নিকটতম (3)',
    filterOpenNow: 'এখন খোলা',
    binFullLegend: 'বিন ভর্তি',
    openLegend: 'খোলা',
    tapPinJump: 'পিনে ট্যাপ করুন',
    awayLabel: 'দূরে',
    statusBinFull: 'বিন ভর্তি — সাময়িকভাবে বন্ধ',
    statusOpen: 'খোলা • ওষুধ গ্রহণ করছে',
    statusClosed: 'আজ বন্ধ',
    gcAlertFull: 'ড্রপ-অফ পাত্র ভর্তি। আগামীকাল সংগ্রহের সময় নির্ধারিত।',
    gcAlertOpen: 'বিন খালি করা হয়েছে এবং অব্যবহৃত ওষুধ গ্রহণ করছে।',
    gcAlertClosed: 'কাউন্টার আজ সাময়িকভাবে বন্ধ। অনুগ্রহ করে অন্য কেন্দ্র ব্যবহার করুন।',
    recoveryCta: 'বিকল্প ও নিরাপদ উপায় দেখুন',
    hpAcceptsNote: 'গ্রহণ করে: সিরাপ, ট্যাবলেট, মলম',
    navigateBtn: 'দিকনির্দেশনা',
    selectPointBtn: 'নির্বাচন ও পাস নিন',
    wardNote: 'পৌর সংগ্রহ কেন্দ্র',
    toastDirectionsPrefix: 'পাস তৈরি হয়েছে:',
    backLookup: 'ড্রপ-অফ তালিকায় ফিরুন',
    recoveryTitle: 'বিকল্প ও নিরাপদ সংরক্ষণ উপায়',
    recoveryWarning:
      'GreenCross ফার্মেসির বিন বর্তমানে ভর্তি। অনুগ্রহ করে ঘরের আবর্জনায় ওষুধ ফেলবেন না। এই নিরাপদ বিকল্পগুলো চেষ্টা করুন:',
    recommendedBadge: 'সুপারিশকৃত',
    nextNearestHeading: 'পরবর্তী নিকটতম যাচাইকৃত ড্রপ-অফ পয়েন্ট',
    getDirectionsNow: 'দিকনির্দেশনা নিন ও এখনই যান',
    navStartedPrefix: 'নেভিগেশন শুরু হয়েছে:',
    routePillNote: '৬ মিনিট ড্রাইভ • খোলা ও সিরাপ গ্রহণ করছে',
    storageHeading: 'আজ যেতে না পারলে: নিরাপদ হোম স্টোরেজ তালিকা',
    storageCheck1: 'শক্ত ঢাকনাযুক্ত লিক-প্রুফ পাউচে সংরক্ষণ করুন',
    storageCheck2: 'শিশু ও পোষা প্রাণীর নাগালের বাইরে উঁচু, তালাবদ্ধ আলমারিতে রাখুন',
    notifyLabel: 'GreenCross বিনে জায়গা হলে আমাকে জানান',
    reopenAlertPrefix: 'পুনরায় খোলার অ্যালার্ট সংরক্ষিত: পিন',
    mockAlertOff: 'অ্যালার্ট বন্ধ করা হয়েছে',
    confirmReturnBtn: 'নিশ্চিত করুন ও হোমে ফিরে যান',
    operatorHeaderTitle: 'SafeDrop MedGuide — অপারেটর ড্যাশবোর্ড',
    pickupNotif: 'পিকআপ #BMW-904 আগামীকাল সকাল ১০:৩০-এ নিশ্চিত।',
    verifiedBadge: 'যাচাইকৃত',
    statusSwitcherHeading: 'বিন স্ট্যাটাস সুইচার',
    statusOptFull: 'বিন ভর্তি — সংগ্রহ নির্ধারিত',
    statusOptAccepting: 'ওষুধ গ্রহণ করছে',
    statusOptClosed: 'বন্ধ',
    gaugeTitleFull: '১০০% ভর্তি',
    gaugeTitleOpen: '০% ভর্তি — প্রস্তুত',
    gaugeTitleClosed: 'আজ বন্ধ',
    gaugeSubUsedLabel: 'ধারণক্ষমতা:',
    gaugeSubReachedLabel: 'পূর্ণ',
    gaugeSubClosed: 'কাউন্টার খোলা পর্যন্ত স্থগিত',
    gaugeAutoNote: 'বর্জ্য সংগ্রাহককে স্বয়ংক্রিয়ভাবে জানানো হয়েছে।',
    clearanceHeading: 'নির্ধারিত সংগ্রহ',
    pickupScheduledText: 'আগামীকাল, ১০:৩০ AM • পিকআপ আইডি #BMW-904',
    pickupClearedText: 'খালি করা হয়েছে • কমিউনিটি ড্রপ-অফের জন্য প্রস্তুত',
    pickupPausedText: 'কাউন্টার বন্ধ • ড্রপ-অফ স্থগিত',
    clearReopenBtn: 'খালি চিহ্নিত করুন ও বিন পুনরায় খুলুন',
    previewCaregiverBtn: 'কেয়ারগিভার লুকআপে লাইভ স্ট্যাটাস দেখুন',
    pendingDropOffsHeading: 'অপেক্ষমাণ কেয়ারগিভার ড্রপ-অফ',
    noPendingTokens: 'এখনো কোনো অপেক্ষমাণ টোকেন নেই। কেয়ারগিভার ভিউ থেকে একটি খোলা কেন্দ্র নির্বাচন করুন।',
    confirmHandoverBtn: 'হস্তান্তর নিশ্চিত করুন',
    handoverConfirmedBadge: 'নিরাপদে নিষ্পত্তি ✓',
    handoverToastPrefix: 'হস্তান্তর নিশ্চিত:',
    operatorFooterNote: 'অপারেটর ভিউ: স্ট্যাটাস হালনাগাদ রাখা আপনার এলাকাকে সুরক্ষিত রাখে।',
    confirmHeaderTitle: 'নিষ্পত্তি পরিকল্পনা নিশ্চিত',
    confirmTitleDropOff: 'নিরাপদ নিষ্পত্তি পরিকল্পনা নিশ্চিত!',
    confirmSubtitleDropOff: 'মেয়াদোত্তীর্ণ ওষুধ স্থানীয় পানি ও ঘরের আবর্জনা থেকে দূরে রাখার জন্য ধন্যবাদ।',
    confirmTitleHome: 'নিরাপদ হোম স্টোরেজ নিশ্চিত!',
    confirmSubtitleHome: 'পরবর্তী ড্রপ-অফের আগ পর্যন্ত ওষুধ সিল করে নিরাপদে রাখুন।',
    passCardHeading: 'SafeDrop রেফারেন্স পাস',
    passTokenLabel: 'রেফারেন্স টোকেন',
    statusReadyDropOff: 'ড্রপ-অফের জন্য প্রস্তুত',
    statusSafelyDisposed: 'নিরাপদে নিষ্পত্তি ✓',
    statusHomeStored: 'নিরাপদ হোম স্টোরেজ',
    areaPinLabel: 'এলাকার পিন কোড',
    medicineFormLabel: 'ওষুধের ধরন',
    selectedPointLabel: 'নির্বাচিত ড্রপ-অফ অবস্থান',
    homeStorageLocationName: 'অস্থায়ী নিরাপদ হোম স্টোরেজ',
    homeStorageHoursNote: 'পরবর্তী ফার্মেসি ভিজিট পর্যন্ত সংরক্ষণ করুন',
    distanceLabel: 'দূরত্ব',
    hoursLabel: 'খোলার সময়',
    acceptedFormLabel: 'ওষুধের ধরন',
    ecoBadgeTitle: 'পানি ও কমিউনিটি রক্ষাকারী ✓',
    ecoPerkText:
      'পার্টনার ফার্মেসি ধন্যবাদ অফার: HealthPlus কাউন্টারে দৈনন্দিন ওয়েলনেস পণ্যে (সাবান, স্যানিটাইজার, ফার্স্ট-এইড) ফ্ল্যাট ৫% ছাড় — প্রতি ভিজিটে ১টি ফ্ল্যাট কুপন (মক)। কোনো নগদ বা পিল-প্রতি পুরস্কার নয়।',
    preDropSummaryHeading: 'ড্রপ-অফের আগে দ্রুত যাচাইকরণ',
    copyShareBtn: 'পরিবারের সাথে শেয়ার করতে তথ্য কপি করুন',
    copiedToast: 'তথ্য কপি হয়েছে — শেয়ার করার জন্য প্রস্তুত',
    copiedInlineMsg: 'ডিসপোজাল পাসের তথ্য ক্লিপবোর্ডে কপি হয়েছে।',
    reminderToggleLabel: 'আজ সন্ধ্যা ৬:০০টায় মনে করিয়ে দিন (মক)',
    reminderSavedToast: 'সন্ধ্যা ৬:০০টার রিমাইন্ডার সেট হয়েছে (মক)',
    reminderOffToast: 'রিমাইন্ডার বন্ধ করা হয়েছে',
    reopenAlertSavedGreenCross: 'GreenCross ফার্মেসি পুনরায় খোলার অ্যালার্ট সংরক্ষিত',
    reopenAlertOffNote: 'GreenCross ফার্মেসির অ্যালার্ট বন্ধ আছে।',
    confirmNonMedicalFooter:
      'শুধুমাত্র নিষ্পত্তি নির্দেশিকা — চিকিৎসকের পরামর্শ নয়। প্রেসক্রিপশন বন্ধ বা পরিবর্তন করার আগে ডাক্তার বা ফার্মাসিস্টকে জিজ্ঞাসা করুন।',
    disposeAnotherBtn: 'আরেকটি ওষুধ নিষ্পত্তি করুন',
    backToDropOffBtn: 'ড্রপ-অফ পয়েন্টে ফিরে যান',
  },
  hi: {
    brand: 'SafeDrop',
    brandSub: 'SafeDrop MedGuide',
    caregiver: 'केयरगिवर',
    operator: 'ऑपरेटर',
    welcome: 'अपने घर को सुरक्षित रखें — बची हुई दवाएं सुरक्षित निपटाएं',
    welcomeSub: 'त्वरित, स्थानीय और पर्यावरण-अनुकूल ड्रॉप-ऑफ़ चरण।',
    disclaimer:
      'केवल सुरक्षित निपटान के लिए • चिकित्सा सलाह नहीं • डॉक्टर से पूछे बिना कोई भी दवा शुरू या बंद न करें।',
    step1: 'आपका क्षेत्र पिन कोड',
    detectLocation: 'वर्तमान स्थान पहचानें',
    detectedPrefix: 'पहचाना गया पिन',
    pinPlaceholder: '6-अंकों का पिन दर्ज करें (जैसे 700156)',
    pinHintInvalid: '700156 के निकटतम केंद्र दिखाए जा रहे हैं — क्षेत्र बदलने के लिए 6-अंकों का पिन लिखें।',
    step2: 'निपटान के लिए दवा का रूप चुनें',
    selectedLabel: 'चयनित',
    forms: {
      tablets: { title: 'टैबलेट और कैप्सूल', subtitle: 'ब्लिस्टर स्ट्रिप्स व गोलियां' },
      syrups: { title: 'तरल सिरप', subtitle: 'बोतलें व मापने के ढक्कन' },
      ointments: { title: 'क्रीम और मलहम', subtitle: 'ट्यूब और जैल' },
      inhalers: { title: 'इनहेलर और शार्प्स', subtitle: 'पंप व ढकी हुई सिरिंज' },
    },
    homeCta: 'सुरक्षित निपटान चरण खोजें',
    backHome: 'होम पर लौटें',
    guidelinesBadge: 'CDSCO व CPCB दिशानिर्देश',
    stepProgress: 'चरण 1 / 3: तैयारी',
    nextStepLabel: 'अगला: ड्रॉप-ऑफ़ खोजें',
    readAloudLabel: 'सुनें',
    stopReadingLabel: 'रोकें',
    neverDoHeading: 'यह कभी न करें',
    safeStepsHeading: 'तैयारी के 3 सुरक्षित चरण',
    prepTapHint: 'ड्रॉप-ऑफ़ से पहले प्रत्येक चरण पर टैप करके टिक करें',
    prepCompletedLabel: 'पूर्ण',
    trustBanner: 'प्रिस्क्रिप्शन पर सलाह चाहिए? अपने डॉक्टर या फार्मासिस्ट से संपर्क करें।',
    guideCtaPrefix: 'निकटतम ड्रॉप-ऑफ़ केंद्र खोजें:',
    guides: {
      tablets: {
        title: 'टैबलेट और कैप्सूल — निपटान गाइड',
        shortLabel: 'टैबलेट व कैप्सूल',
        filterLabel: 'टैबलेट स्वीकार्य',
        donot1: 'बची हुई टैबलेट या कैप्सूल को टॉयलेट में फ्लश न करें।',
        donot2: 'गोलियों को कुचलें नहीं या खुली स्ट्रिप्स सामान्य कूड़ेदान में न फेंकें।',
        steps: [
          { title: 'ब्लिस्टर पैक में रखें', desc: 'बची हुई दवाओं को उनकी मूल फ़ॉइल स्ट्रिप में ही रहने दें।' },
          { title: 'लेबल मिटाएं', desc: 'गोपनीयता के लिए रोगी का नाम और प्रिस्क्रिप्शन विवरण खरोंचकर मिटा दें।' },
          { title: 'सुरक्षित संग्रहण', desc: 'ड्रॉप-ऑफ़ तक स्ट्रिप्स को बच्चों से दूर सीलबंद पाउच में रखें।' },
        ],
      },
      syrups: {
        title: 'तरल सिरप — निपटान गाइड',
        shortLabel: 'तरल सिरप',
        filterLabel: 'सिरप स्वीकार्य',
        donot1: 'नाली, सिंक या टॉयलेट में न बहाएं (पानी दूषित होता है)।',
        donot2: 'खुली कांच की बोतलें सामान्य घरेलू कचरे में न फेंकें।',
        steps: [
          { title: 'सीलबंद रखें', desc: 'रिसाव रोकने के लिए बोतल का ढक्कन कसकर बंद रखें।' },
          { title: 'लेबल मिटाएं', desc: 'गोपनीयता के लिए रोगी का नाम और प्रिस्क्रिप्शन विवरण मिटा दें।' },
          { title: 'सुरक्षित संग्रहण', desc: 'ड्रॉप-ऑफ़ तक बच्चों की पहुंच से दूर सुरक्षित बैग में रखें।' },
        ],
      },
      ointments: {
        title: 'क्रीम और मलहम — निपटान गाइड',
        shortLabel: 'क्रीम व मलहम',
        filterLabel: 'मलहम स्वीकार्य',
        donot1: 'बची हुई क्रीम को सिंक या नाली में न निचोड़ें।',
        donot2: 'दबावयुक्त या फ़ॉइल मलहम ट्यूब को पंचर न करें।',
        steps: [
          { title: 'ढक्कन कसकर बंद करें', desc: 'ट्यूब पर स्क्रू कैप अच्छी तरह बंद रखें।' },
          { title: 'लेबल मिटाएं', desc: 'व्यक्तिगत प्रिस्क्रिप्शन विवरण हटाएं या काला कर दें।' },
          { title: 'बैग में सील करें', desc: 'ड्रॉप-ऑफ़ तक लीक-प्रूफ़ पाउच में रखें।' },
        ],
      },
      inhalers: {
        title: 'इनहेलर और शार्प्स — निपटान गाइड',
        shortLabel: 'इनहेलर व शार्प्स',
        filterLabel: 'इनहेलर स्वीकार्य',
        donot1: 'इनहेलर कैनिस्टर को पंचर न करें, कुचलें नहीं या जलाएं नहीं।',
        donot2: 'बिना ढक्कन वाली सुई या सिरिंज घरेलू कचरे में न फेंकें।',
        steps: [
          { title: 'ढक्कन लगाकर सुरक्षित करें', desc: 'माउथपीस कैप और सुई का कवर लॉक रखें।' },
          { title: 'मज़बूत डिब्बे में रखें', desc: 'शार्प्स को पंचर-प्रूफ़ सख्त कंटेनर में रखें।' },
          { title: 'प्रमाणित ड्रॉप-ऑफ़', desc: 'सीधे CPCB-अधिकृत फ़ार्मेसी या नागरिक केंद्र में जमा करें।' },
        ],
      },
    },
    backGuide: 'निपटान गाइड पर लौटें',
    lookupTitlePrefix: 'ड्रॉप-ऑफ़ केंद्र:',
    uncoveredPinNotice:
      'इस पिन में अभी पंजीकृत पार्टनर फ़ार्मेसी नहीं है — निकटतम नागरिक स्वास्थ्य केंद्र व सुरक्षित घर-संग्रहण चरण दिखाए जा रहे हैं।',
    safeStorageLink: 'सुरक्षित घर-संग्रहण चरण खोलें',
    filterNearest: 'निकटतम (3)',
    filterOpenNow: 'अभी खुला',
    binFullLegend: 'बिन भरा',
    openLegend: 'खुला',
    tapPinJump: 'पिन पर टैप करें',
    awayLabel: 'दूर',
    statusBinFull: 'बिन भरा है — अस्थायी रूप से अनुपलब्ध',
    statusOpen: 'खुला है • दवाएं स्वीकार कर रहा है',
    statusClosed: 'आज बंद',
    gcAlertFull: 'ड्रॉप-ऑफ़ कंटेनर भर चुका है। कल पिकअप निर्धारित है।',
    gcAlertOpen: 'बिन खाली कर दिया गया है और बची हुई दवाएं स्वीकार कर रहा है।',
    gcAlertClosed: 'काउंटर आज अस्थायी रूप से बंद है। कृपया दूसरा प्रमाणित केंद्र चुनें।',
    recoveryCta: 'वैकल्पिक व सुरक्षित विकल्प देखें',
    hpAcceptsNote: 'स्वीकार करता है: सिरप, टैबलेट, मलहम',
    navigateBtn: 'दिशा-निर्देश',
    selectPointBtn: 'चुनें और पास लें',
    wardNote: 'नगर संग्रह केंद्र',
    toastDirectionsPrefix: 'पास तैयार:',
    backLookup: 'ड्रॉप-ऑफ़ सूची पर लौटें',
    recoveryTitle: 'वैकल्पिक और सुरक्षित विकल्प',
    recoveryWarning:
      'GreenCross फ़ार्मेसी बिन अभी भरा है। कृपया दवाएं घरेलू कचरे में न फेंकें। इन सुरक्षित विकल्पों को आज़माएं:',
    recommendedBadge: 'अनुशंसित',
    nextNearestHeading: 'अगला निकटतम प्रमाणित ड्रॉप-ऑफ़ केंद्र',
    getDirectionsNow: 'दिशा-निर्देश पाएं और अभी जाएं',
    navStartedPrefix: 'नेविगेशन शुरू हुआ:',
    routePillNote: '6 मिनट ड्राइव • खुला व सिरप स्वीकार्य',
    storageHeading: 'आज नहीं जा सकते? सुरक्षित घर संग्रहण चेकलिस्ट',
    storageCheck1: 'कसकर बंद लीक-प्रूफ़ पाउच में रखें',
    storageCheck2: 'बच्चों व पालतू जानवरों से दूर ऊंची, बंद अलमारी में रखें',
    notifyLabel: 'GreenCross बिन खाली होने पर मुझे सूचित करें',
    reopenAlertPrefix: 'पुनः खुलने का अलर्ट सहेजा गया: पिन',
    mockAlertOff: 'अलर्ट बंद किया गया',
    confirmReturnBtn: 'पुष्टि करें और होम स्क्रीन पर लौटें',
    operatorHeaderTitle: 'SafeDrop MedGuide — ऑपरेटर डैशबोर्ड',
    pickupNotif: 'पिकअप #BMW-904 कल सुबह 10:30 बजे के लिए निर्धारित।',
    verifiedBadge: 'प्रमाणित',
    statusSwitcherHeading: 'बिन स्थिति स्विचर',
    statusOptFull: 'बिन भरा — संग्रह निर्धारित',
    statusOptAccepting: 'दवाएं स्वीकार कर रहा है',
    statusOptClosed: 'बंद',
    gaugeTitleFull: '100% भरा हुआ',
    gaugeTitleOpen: '0% भरा — तैयार',
    gaugeTitleClosed: 'आज बंद',
    gaugeSubUsedLabel: 'क्षमता:',
    gaugeSubReachedLabel: 'पूर्ण',
    gaugeSubClosed: 'काउंटर खुलने तक सेवा रुकी है',
    gaugeAutoNote: 'अपशिष्ट संग्राहक को स्वतः सूचना भेजी गई।',
    clearanceHeading: 'निर्धारित निकासी',
    pickupScheduledText: 'कल, 10:30 AM • पिकअप आईडी #BMW-904',
    pickupClearedText: 'खाली किया गया • सामुदायिक ड्रॉप-ऑफ़ के लिए तैयार',
    pickupPausedText: 'काउंटर बंद • ड्रॉप-ऑफ़ रोका गया',
    clearReopenBtn: 'खाली चिह्नित करें और बिन फिर खोलें',
    previewCaregiverBtn: 'केयरगिवर लूकअप में लाइव स्थिति देखें',
    pendingDropOffsHeading: 'लंबित केयरगिवर ड्रॉप-ऑफ़',
    noPendingTokens: 'अभी कोई लंबित टोकन नहीं है। टोकन बनाने के लिए केयरगिवर व्यू में कोई खुला केंद्र चुनें।',
    confirmHandoverBtn: 'हैंडओवर की पुष्टि करें',
    handoverConfirmedBadge: 'सुरक्षित निपटान ✓',
    handoverToastPrefix: 'हैंडओवर की पुष्टि हुई:',
    operatorFooterNote: 'ऑपरेटर व्यू: लाइव स्थिति अपडेट रखना आपके समुदाय की रक्षा करता है।',
    confirmHeaderTitle: 'निपटान योजना की पुष्टि',
    confirmTitleDropOff: 'सुरक्षित निपटान योजना की पुष्टि!',
    confirmSubtitleDropOff: 'एक्सपायर्ड दवाओं को स्थानीय पानी और घरेलू कचरे से दूर रखने के लिए धन्यवाद।',
    confirmTitleHome: 'सुरक्षित घर संग्रहण की पुष्टि!',
    confirmSubtitleHome: 'अगली ड्रॉप-ऑफ़ यात्रा तक दवाएं सीलबंद और सुरक्षित रखें।',
    passCardHeading: 'SafeDrop रेफ़रेंस पास',
    passTokenLabel: 'रेफ़रेंस टोकन',
    statusReadyDropOff: 'ड्रॉप-ऑफ़ के लिए तैयार',
    statusSafelyDisposed: 'सुरक्षित निपटान ✓',
    statusHomeStored: 'सुरक्षित घर संग्रहण',
    areaPinLabel: 'क्षेत्र पिन कोड',
    medicineFormLabel: 'दवा का रूप',
    selectedPointLabel: 'चयनित ड्रॉप-ऑफ़ स्थान',
    homeStorageLocationName: 'अस्थायी सुरक्षित घर संग्रहण',
    homeStorageHoursNote: 'अगली फ़ार्मेसी यात्रा तक सुरक्षित रखें',
    distanceLabel: 'दूरी',
    hoursLabel: 'खुलने का समय',
    acceptedFormLabel: 'स्वीकृत रूप',
    ecoBadgeTitle: 'जल और समुदाय रक्षक ✓',
    ecoPerkText:
      'पार्टनर फ़ार्मेसी धन्यवाद लाभ: HealthPlus काउंटर पर दैनिक वेलनेस वस्तुओं (साबुन, सैनिटाइज़र, फ़र्स्ट-एड) पर फ्लैट 5% छूट — प्रति विज़िट 1 फ्लैट कूपन (मॉक)। कोई नकद या प्रति-गोली इनाम नहीं।',
    preDropSummaryHeading: 'ड्रॉप-ऑफ़ से पहले त्वरित सत्यापन',
    copyShareBtn: 'परिवार के साथ साझा करने के लिए विवरण कॉपी करें',
    copiedToast: 'विवरण कॉपी हो गया — परिवार के साथ साझा करने के लिए तैयार',
    copiedInlineMsg: 'डिस्पोज़ल पास विवरण क्लिपबोर्ड पर कॉपी हो गया है।',
    reminderToggleLabel: 'आज शाम 6:00 बजे याद दिलाएं (मॉक)',
    reminderSavedToast: 'शाम 6:00 बजे का रिमाइंडर सहेजा गया (मॉक)',
    reminderOffToast: 'ड्रॉप-ऑफ़ रिमाइंडर बंद किया गया',
    reopenAlertSavedGreenCross: 'GreenCross फ़ार्मेसी के पुनः खुलने का अलर्ट सहेजा गया',
    reopenAlertOffNote: 'GreenCross फ़ार्मेसी का पुनः खुलने का अलर्ट बंद है।',
    confirmNonMedicalFooter:
      'केवल निपटान मार्गदर्शन — चिकित्सा सलाह नहीं। किसी भी प्रिस्क्रिप्शन को रोकने या बदलने से पहले डॉक्टर या फार्मासिस्ट से पूछें।',
    disposeAnotherBtn: 'दूसरी दवा का निपटान करें',
    backToDropOffBtn: 'ड्रॉप-ऑफ़ केंद्रों पर लौटें',
  },
};
