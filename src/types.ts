export type ScreenId = 'home' | 'guide' | 'lookup' | 'recovery' | 'operator' | 'confirm';

export type Language = 'en' | 'bn' | 'hi';

export type MedicineFormId = 'tablets' | 'syrups' | 'ointments' | 'inhalers';

export type BinStatus = 'full' | 'accepting' | 'closed';

export type FilterId = 'all' | 'open' | 'form';

export interface GuideCopy {
  title: string;
  shortLabel: string;
  filterLabel: string;
  donot1: string;
  donot2: string;
  steps: [
    { title: string; desc: string },
    { title: string; desc: string },
    { title: string; desc: string }
  ];
}

export interface PinAreaInfo {
  pin: string;
  areaName: string;
  displayValue: string;
  isCovered: boolean;
  landmarks: {
    arterial: string;
    park: string;
    mall: string;
    areaLabel: string;
  };
  locations: {
    greencross: {
      name: string;
      landmark: string;
      distanceKm: string;
      hours: string;
    };
    healthplus: {
      name: string;
      landmark: string;
      distanceKm: string;
      driveMins: string;
      hours: string;
      routeNote: string;
      insideNote: string;
    };
    ward14: {
      name: string;
      landmark: string;
      distanceKm: string;
      hours: string;
    };
  };
}

export interface DropOffToken {
  id: string;
  mode: 'dropoff' | 'home_storage';
  pin: string;
  form: MedicineFormId;
  locationName: string;
  distanceKm: string;
  hours: string;
  status: 'ready' | 'disposed';
  createdAt: string;
  prepChecks: [boolean, boolean, boolean];
}

export interface ToastMessage {
  id: number;
  text: string;
  tone: 'success' | 'info' | 'warning';
}

export type TravelMode = 'driving' | 'walking';

export interface DirectionStep {
  icon: string;
  instruction: string;
  distance: string;
}

export interface MapDestination {
  id: 'greencross' | 'healthplus' | 'ward14';
  name: string;
  distanceKm: string;
  hours: string;
  pin: string;
  areaName: string;
  address: string;
  originLabel: string;
  originIsFull: boolean;
  originLat: number;
  originLng: number;
  destLat: number;
  destLng: number;
  drivingMins: number;
  walkingMins: number;
  drivingSteps: [DirectionStep, DirectionStep, DirectionStep];
  walkingSteps: [DirectionStep, DirectionStep, DirectionStep];
}

