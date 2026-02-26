import { Service, ServiceCategory } from '../types/service';

export function filterServices(
  services: Service[],
  selectedCategory: ServiceCategory | 'All',
  searchTerm: string
): Service[] {
  const normalizedSearch = searchTerm.trim().toLowerCase();

  return services
    .filter((service) => {
      const matchesCategory =
        selectedCategory === 'All' || service.category === selectedCategory;
      const matchesSearch = service.name.toLowerCase().includes(normalizedSearch);

      return matchesCategory && matchesSearch;
    })
    .sort((left, right) => left.distanceKm - right.distanceKm);
}

export function getNearestEmergencyService(services: Service[]): Service | undefined {
  return services
    .filter(
      (service) => service.category === 'Hospital' || service.category === 'Police'
    )
    .sort((left, right) => left.distanceKm - right.distanceKm)[0];
}

export function isNewServiceInputValid(input: {
  name: string;
  phone: string;
  distanceKm: string;
}): boolean {
  if (!input.name.trim() || !input.phone.trim()) {
    return false;
  }

  const distance = Number.parseFloat(input.distanceKm);

  return Number.isFinite(distance) && distance >= 0;
}
