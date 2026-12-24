export const roomImages = {
  201: '/rooms/room-201.jpg',
  202: '/rooms/room-202.jpg',
  203: '/rooms/room-203.jpg',
  204: '/rooms/room-204.jpg',
} as const;

export const roomInventory = [
  ['P.101', 'Deluxe Balcony', 'Vacant', 'bg-acid-soft text-ink', roomImages[201]],
  ['P.102', 'Cozy Double', 'Booked', 'bg-violet-soft text-violet', roomImages[202]],
  ['P.103', 'Family Suite', 'In-house', 'bg-teal-soft text-teal', roomImages[203]],
  ['P.104', 'Garden Studio', 'Cleaning', 'bg-coral-soft text-coral', roomImages[204]],
  ['P.201', 'Deluxe Balcony', 'In-house', 'bg-teal-soft text-teal', roomImages[201]],
  ['P.202', 'Cozy Double', 'Vacant', 'bg-acid-soft text-ink', roomImages[202]],
  ['P.203', 'Family Suite', 'Due out', 'bg-coral-soft text-coral', roomImages[203]],
  ['P.204', 'Garden Studio', 'Booked', 'bg-violet-soft text-violet', roomImages[204]],
] as const;

export type RoomStatus = 'staying' | 'empty' | 'checkout' | 'booked';

export interface RoomConditionItem {
  id: string;
  type: string;
  guest: string;
  status: RoomStatus;
  detail: string;
  image: string;
}

export const defaultRoomConditions: RoomConditionItem[] = [
  { id: 'P.201', type: 'Deluxe Balcony', guest: 'Nguyen Minh Anh', status: 'staying', detail: 'Due at 12:00', image: roomImages[201] },
  { id: 'P.202', type: 'Cozy Double', guest: 'Vacant', status: 'empty', detail: 'Room cleaning', image: roomImages[202] },
  { id: 'P.203', type: 'Family Suite', guest: 'Tran Hoang Nam', status: 'checkout', detail: 'Due at 10:30', image: roomImages[203] },
  { id: 'P.204', type: 'Garden Studio', guest: 'Awaiting arrival', status: 'booked', detail: 'Guest: Thu Ha', image: roomImages[204] },
];
