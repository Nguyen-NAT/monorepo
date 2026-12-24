import { CalendarAlt, ChartBarRows, Couch, Group, Home, Cog, Clock,Calendar } from '@boxicons/react';

export const navigationItems = [
  { href: '/', label: 'Overview', mobileLabel: 'Overview', icon: Home },
  { href: '/rooms', label: 'Room management', mobileLabel: 'Rooms', icon: Couch },
  { href: '/guests', label: 'Guests', mobileLabel: 'Guests', icon: Group },
  { href: '/bookings', label: 'Bookings', mobileLabel: 'Booking', icon: Calendar },
  { href: '/schedule', label: 'Check-in / out', mobileLabel: 'Schedule', icon: CalendarAlt },
  { href: '/reports', label: 'Reports', mobileLabel: 'Reports', icon: ChartBarRows },
  { href: '/calendar', label: 'Calendar', mobileLabel: 'Calendar', icon: Clock },
  { href: '/settings', label: 'Settings', mobileLabel: 'Settings', icon: Cog },
  
] as const;
