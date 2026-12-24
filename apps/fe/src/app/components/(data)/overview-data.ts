import { CalendarAlt, Clock, Couch, DollarCircle } from '@boxicons/react';
import '@/app/globals.css';
export const overviewCards = [
  { icon: Couch, title: 'Available rooms', value: '4 rooms', route: '/rooms', border_color: 'overview-card--v1', icon_color: 'overview-card-icon--v1' },
  { icon: Clock, title: 'Rooms due out', value: '2 rooms', route: '/guests', border_color: 'overview-card--v2', icon_color: 'overview-card-icon--v2' },
  { icon: CalendarAlt, title: "Today's check-ins", value: '3 rooms', route: '/guests', border_color: 'overview-card--v3', icon_color: 'overview-card-icon--v3' },
  { icon: DollarCircle, title: "Today's revenue", value: '$10,000', route: '/reports', border_color: 'overview-card--v4', icon_color: 'overview-card-icon--v4' },
] as const;

export const scheduleItems = [
  ['09:30', 'CHECK-OUT', 'P.105 · Vo Hoang Long', 'Cozy Double · 2 nights'],
  ['10:30', 'LATE CHECK-OUT', 'P.203 · Tran Hoang Nam', 'Family Suite · Assistance needed'],
  ['14:00', 'CHECK-IN', 'P.204 · Mai Thanh Ha', 'Garden Studio · Paid'],
  ['15:30', 'CHECK-IN', 'P.302 · Dang Quoc Bao', 'Deluxe Balcony · 3 nights'],
] as const;

export const recentBookings = [
  ['#BH2401', 'Le Bao Ngoc', 'Deluxe Balcony · P.201', 'Jun 24–26', '$1,680'],
  ['#BH2402', 'Pham Duc Long', 'Family Suite · P.203', 'Jun 24–27', '$3,450'],
  ['#BH2403', 'Mai Thanh Ha', 'Garden Studio · P.204', 'Jun 24–25', '$890'],
  ['#BH2404', 'Hoang Gia Huy', 'Cozy Double · P.102', 'Jun 25–27', '$1,240'],
] as const;
