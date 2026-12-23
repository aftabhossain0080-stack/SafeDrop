import type { BinStatus, MapDestination, PinAreaInfo } from '../types';

interface AreaCoords {
  originLat: number;
  originLng: number;
  gcLat: number;
  gcLng: number;
  hpLat: number;
  hpLng: number;
  wardLat: number;
  wardLng: number;
}

// Mock coordinates centered on real neighborhoods — defaults smoothly to PIN 700156 (New Town, Kolkata)
const PIN_COORDS: Record<string, AreaCoords> = {
  '700156': {
    originLat: 22.5797,
    originLng: 88.4596,
    gcLat: 22.5812,
    gcLng: 88.4614,
    hpLat: 22.5844,
    hpLng: 88.4682,
    wardLat: 22.5762,
    wardLng: 88.4728,
  },
  '700091': {
    originLat: 22.5726,
    originLng: 88.4316,
    gcLat: 22.5742,
    gcLng: 88.4335,
    hpLat: 22.5778,
    hpLng: 88.4392,
    wardLat: 22.5688,
    wardLng: 88.4426,
  },
  '700016': {
    originLat: 22.5519,
    originLng: 88.3526,
    gcLat: 22.5535,
    gcLng: 88.3544,
    hpLat: 22.5566,
    hpLng: 88.3608,
    wardLat: 22.5484,
    wardLng: 88.3642,
  },
  '400001': {
    originLat: 18.9322,
    originLng: 72.8336,
    gcLat: 18.9336,
    gcLng: 72.8351,
    hpLat: 18.9369,
    hpLng: 72.8404,
    wardLat: 18.9288,
    wardLng: 72.8432,
  },
  '110001': {
    originLat: 28.6315,
    originLng: 77.2167,
    gcLat: 28.6329,
    gcLng: 77.2185,
    hpLat: 28.6358,
    hpLng: 77.2248,
    wardLat: 28.6279,
    wardLng: 77.2286,
  },
  '560001': {
    originLat: 12.9756,
    originLng: 77.6066,
    gcLat: 12.9772,
    gcLng: 77.6085,
    hpLat: 12.9798,
    hpLng: 77.6148,
    wardLat: 12.9718,
    wardLng: 77.6184,
  },
};

export function buildMapDestination(
  area: PinAreaInfo,
  locationId: 'greencross' | 'healthplus' | 'ward14',
  greenCrossStatus: BinStatus = 'full'
): MapDestination {
  const coords = PIN_COORDS[area.pin] ?? PIN_COORDS['700156'];
  const isGcFull = greenCrossStatus === 'full';
  const originLabel = isGcFull ? 'You / GreenCross (Full)' : 'You (PIN ' + area.pin + ')';

  if (locationId === 'greencross') {
    const gc = area.locations.greencross;
    return {
      id: 'greencross',
      name: gc.name,
      distanceKm: gc.distanceKm,
      hours: gc.hours,
      pin: area.pin,
      areaName: area.areaName,
      address: `${gc.name}, near ${gc.landmark}, ${area.areaName} ${area.pin}`,
      originLabel: 'You (PIN ' + area.pin + ')',
      originIsFull: false,
      originLat: coords.originLat,
      originLng: coords.originLng,
      destLat: coords.gcLat,
      destLng: coords.gcLng,
      drivingMins: 3,
      walkingMins: 6,
      drivingSteps: [
        { icon: 'straight', instruction: `Head north on ${area.landmarks.arterial}`, distance: '220 m' },
        { icon: 'turn_right', instruction: `Turn right near ${gc.landmark}`, distance: '120 m' },
        { icon: 'location_on', instruction: `Arrive at ${gc.name} on the left`, distance: '60 m' },
      ],
      walkingSteps: [
        { icon: 'directions_walk', instruction: `Walk north along the footpath on ${area.landmarks.arterial}`, distance: '220 m' },
        { icon: 'turn_right', instruction: `Cross at ${gc.landmark} pedestrian lane`, distance: '120 m' },
        { icon: 'location_on', instruction: `Arrive at ${gc.name} entrance`, distance: '60 m' },
      ],
    };
  }

  if (locationId === 'ward14') {
    const ward = area.locations.ward14;
    return {
      id: 'ward14',
      name: ward.name,
      distanceKm: ward.distanceKm,
      hours: ward.hours,
      pin: area.pin,
      areaName: area.areaName,
      address: `${ward.name}, ${ward.landmark}, ${area.areaName} ${area.pin}`,
      originLabel,
      originIsFull: isGcFull,
      originLat: coords.originLat,
      originLng: coords.originLng,
      destLat: coords.wardLat,
      destLng: coords.wardLng,
      drivingMins: 9,
      walkingMins: 22,
      drivingSteps: [
        { icon: 'straight', instruction: `Head south on ${area.landmarks.arterial}`, distance: '650 m' },
        { icon: 'turn_left', instruction: `Turn left toward ${ward.landmark}`, distance: '900 m' },
        { icon: 'location_on', instruction: `Arrive at ${ward.name} gate on the right`, distance: '250 m' },
      ],
      walkingSteps: [
        { icon: 'directions_walk', instruction: `Walk south along ${area.landmarks.arterial} sidewalk`, distance: '650 m' },
        { icon: 'turn_left', instruction: `Turn left by ${area.landmarks.park} toward ${ward.landmark}`, distance: '900 m' },
        { icon: 'location_on', instruction: `Arrive at ${ward.name} help desk`, distance: '250 m' },
      ],
    };
  }

  // Default: HealthPlus Take-Back Counter (1.1 km • PIN 700156)
  const hp = area.locations.healthplus;
  return {
    id: 'healthplus',
    name: hp.name,
    distanceKm: hp.distanceKm,
    hours: hp.hours,
    pin: area.pin,
    areaName: area.areaName,
    address: `${hp.name}, ${hp.landmark}, ${area.areaName} ${area.pin}`,
    originLabel,
    originIsFull: isGcFull,
    originLat: coords.originLat,
    originLng: coords.originLng,
    destLat: coords.hpLat,
    destLng: coords.hpLng,
    drivingMins: 6,
    walkingMins: 14,
    drivingSteps: [
      { icon: 'straight', instruction: 'Head east along Main Road', distance: '400 m' },
      { icon: 'turn_left', instruction: `Turn left at the main junction toward ${hp.landmark}`, distance: '550 m' },
      { icon: 'location_on', instruction: `Arrive at ${hp.name} on the right`, distance: '150 m' },
    ],
    walkingSteps: [
      { icon: 'directions_walk', instruction: 'Walk east along the Main Road footpath', distance: '400 m' },
      { icon: 'turn_left', instruction: `Cross at the main junction toward ${hp.landmark}`, distance: '550 m' },
      { icon: 'location_on', instruction: `Arrive at ${hp.name} take-back counter`, distance: '150 m' },
    ],
  };
}

export function buildExternalMapsUrl(destination: MapDestination, mode: 'driving' | 'walking'): string {
  const query = encodeURIComponent(destination.address);
  return `https://www.google.com/maps/dir/?api=1&destination=${query}&travelmode=${mode}`;
}
