import { Service, ServiceCategory } from '../types/service';

export const CATEGORIES: Array<ServiceCategory | 'All'> = [
  'All',
  'Hospital',
  'Police',
  'Pharmacy',
  'Shelter',
];

export const INITIAL_SERVICES: Service[] = [
  {
    id: 'svc-1',
    name: 'Hope General Hospital',
    category: 'Hospital',
    distanceKm: 1.2,
    phone: '+1-555-0100',
    verified: true,
    createdAt: new Date('2026-01-12').toISOString(),
  },
  {
    id: 'svc-2',
    name: 'Central Police Post',
    category: 'Police',
    distanceKm: 2.5,
    phone: '+1-555-0110',
    verified: true,
    createdAt: new Date('2026-01-05').toISOString(),
  },
  {
    id: 'svc-3',
    name: 'Sunrise Pharmacy',
    category: 'Pharmacy',
    distanceKm: 0.9,
    phone: '+1-555-0120',
    verified: false,
    createdAt: new Date('2026-02-10').toISOString(),
  },
  {
    id: 'svc-4',
    name: 'Safe Night Shelter',
    category: 'Shelter',
    distanceKm: 3.1,
    phone: '+1-555-0130',
    verified: true,
    createdAt: new Date('2026-01-20').toISOString(),
  },
];
