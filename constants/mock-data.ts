/** Prototype data. Everything the screens show comes from here so the story stays consistent. */

export const USER = {
  name: 'Aisyah',
  initials: 'AY',
  email: 'aisyah@example.com',
  accessNeeds: ['Wheelchair user', 'Step-free routes only'],
  accessSummary: 'Wheelchair user, step-free routes only',
  stats: { rating: 4.9, trips: 34, points: 120 },
  helped: 12,
};

export const STATION = {
  name: 'KL Sentral',
  spot: 'Level 1 concourse',
  updated: 'Updated 2 minutes ago by the station control centre',
  /** Map region for the live map. Change this to centre the map somewhere else. */
  region: { latitude: 3.1337, longitude: 101.6866, latitudeDelta: 0.012, longitudeDelta: 0.012 },
};

export type FacilityKind = 'lift' | 'ramp' | 'toilet';

export type Facility = {
  id: string;
  name: string;
  kind: FacilityKind;
  where: string;
  available: boolean;
  note?: string;
};

export const FACILITIES: Facility[] = [
  { id: 'lift-a', name: 'Lift A', kind: 'lift', where: 'Concourse to platform 1', available: false, note: 'Under maintenance until 6 pm' },
  { id: 'lift-c', name: 'Lift C', kind: 'lift', where: 'Concourse to platform 1', available: true },
  { id: 'ramp-b', name: 'Ramp B', kind: 'ramp', where: 'Concourse to platform level', available: true },
  { id: 'toilet', name: 'Accessible toilet', kind: 'toilet', where: 'Level 1, next to gate B', available: true },
];

export type Buddy = {
  id: string;
  initials: string;
  name: string;
  verified: boolean;
  rating: number;
  trips: number;
  price: number;
  skills: string[];
  languages: number;
  distanceKm: number;
  hue: 'green' | 'teal' | 'amber';
};

export const BUDDIES: Buddy[] = [
  { id: '1', initials: 'NH', name: 'Nurul Hana', verified: true, rating: 4.9, trips: 412, price: 15, skills: ['Wheelchair transfer'], languages: 3, distanceKm: 0.8, hue: 'green' },
  { id: '2', initials: 'DT', name: 'Daniel Tan', verified: true, rating: 4.8, trips: 286, price: 12, skills: ['Wheelchair transfer'], languages: 2, distanceKm: 1.2, hue: 'teal' },
  { id: '3', initials: 'AH', name: 'Arif Hakim', verified: true, rating: 4.7, trips: 158, price: 10, skills: ['Lift and ramp routes'], languages: 2, distanceKm: 1.6, hue: 'amber' },
];

export const RECENT_DESTINATIONS = ['Ampang Park', 'Bukit Bintang', 'Pasar Seni'];

export type NavStep = { id: string; title: string; detail: string };

export function navigationSteps(to: string, rerouted: boolean): NavStep[] {
  const first: NavStep[] = rerouted
    ? [
        { id: 'straight', title: 'Continue straight past Lift A', detail: '30 m along the concourse' },
        { id: 'ramp', title: 'Take Ramp B down', detail: 'To platform level' },
      ]
    : [
        { id: 'to-lift', title: 'Head towards Lift A', detail: '50 m along the concourse' },
        { id: 'lift', title: 'Take Lift A down', detail: 'To platform 1' },
      ];
  return [
    ...first,
    { id: 'board', title: 'Board the Kelana Jaya Line', detail: 'Towards Gombak, step-free boarding' },
    { id: 'arrive', title: `Arrive at ${to}`, detail: 'Lifts are working at every exit' },
  ];
}
