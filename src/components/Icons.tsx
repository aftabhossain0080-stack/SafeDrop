import { useState } from 'react';
import type { MedicineFormId } from '../types';

export function SafeDropLogo() {
  return (
    <span className="inline-flex items-center justify-center w-9 h-9 rounded-[11px] bg-gradient-to-br from-[#0B6A68] to-[#0D8A7B] shadow-sm ring-1 ring-[#0B6A68]/20 shrink-0">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        {/* Protective shield-drop silhouette */}
        <path
          d="M12 2.4C12 2.4 5.2 9.1 5.2 14.1C5.2 17.9 8.2 21 12 21C15.8 21 18.8 17.9 18.8 14.1C18.8 9.1 12 2.4 12 2.4Z"
          fill="#FFFFFF"
        />
        {/* Emerald water/eco lower crescent inside drop */}
        <path
          d="M6.4 14.8C7.1 17.9 9.3 19.9 12 19.9C14.7 19.9 16.9 17.9 17.6 14.8C15.9 16.1 14 16.7 12 16.7C10 16.7 8.1 16.1 6.4 14.8Z"
          fill="#10B981"
        />
        {/* Centered medical cross */}
        <path
          d="M11 9.6C11 9.15817 11.3582 8.8 11.8 8.8H12.2C12.6418 8.8 13 9.15817 13 9.6V11.3H14.7C15.1418 11.3 15.5 11.6582 15.5 12.1V12.5C15.5 12.9418 15.1418 13.3 14.7 13.3H13V15C13 15.4418 12.6418 15.8 12.2 15.8H11.8C11.3582 15.8 11 15.4418 11 15V13.3H9.3C8.85817 13.3 8.5 12.9418 8.5 12.5V12.1C8.5 11.6582 8.85817 11.3 9.3 11.3H11V9.6Z"
          fill="#0B6A68"
        />
      </svg>
    </span>
  );
}

const MEDICINE_FORM_IMAGES: Record<MedicineFormId, { src: string; alt: string }> = {
  tablets: {
    src: '/src/assets/images/icon_tablets_capsules_1798024804554.jpg',
    alt: 'Tablets and capsules blister strip',
  },
  syrups: {
    src: '/src/assets/images/icon_liquid_syrups_1798024809060.jpg',
    alt: 'Liquid syrup bottle and measuring cup',
  },
  ointments: {
    src: '/src/assets/images/icon_creams_ointments_1798024809019.jpg',
    alt: 'Cream and ointment squeeze tube',
  },
  inhalers: {
    src: '/src/assets/images/icon_inhalers_sharps_1798024808686.jpg',
    alt: 'Inhaler and capped syringe',
  },
};

export function MedicineFormIcon({ form }: { form: MedicineFormId }) {
  const [failed, setFailed] = useState(false);
  const asset = MEDICINE_FORM_IMAGES[form];

  if (failed) {
    return (
      <span className="material-symbols-outlined text-[24px] text-primary" aria-hidden="true">
        medication
      </span>
    );
  }

  return (
    <img
      src={asset.src}
      alt={asset.alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover scale-110"
    />
  );
}

export function DrainBanIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" className="shrink-0" aria-hidden="true">
      <rect width="36" height="36" rx="8" fill="#FFF3E0" />
      <path d="M10 17H26V21C26 23.2 24.2 25 22 25H14C11.8 25 10 23.2 10 21V17Z" stroke="#7C3F00" strokeWidth="1.5" />
      <path d="M15 11C15 9.9 15.9 9 17 9H21V13" stroke="#7C3F00" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 12L24 24M24 12L12 24" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function TrashBanIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" className="shrink-0" aria-hidden="true">
      <rect width="36" height="36" rx="8" fill="#FFF3E0" />
      <path d="M11 13H25L23.5 26H12.5L11 13Z" stroke="#7C3F00" strokeWidth="1.5" />
      <path d="M9 11H27" stroke="#7C3F00" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 12L24 24M24 12L12 24" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

interface ResilientImageProps {
  src: string;
  alt: string;
  className: string;
  fallbackLabel: string;
}

export function ResilientImage({ src, alt, className, fallbackLabel }: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`${className} bg-gradient-to-br from-primary-container via-surface-container-low to-success-container flex items-center justify-center text-on-primary-container`}
        role="img"
        aria-label={alt}
      >
        <div className="flex flex-col items-center gap-xs px-md text-center">
          <span className="material-symbols-outlined text-[28px] text-primary" aria-hidden="true">
            medical_services
          </span>
          <span className="font-label text-label-sm">{fallbackLabel}</span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}
