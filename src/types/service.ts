export type ServiceCategory = 'Hospital' | 'Police' | 'Pharmacy' | 'Shelter';

export type Service = {
  id: string;
  name: string;
  category: ServiceCategory;
  distanceKm: number;
  phone: string;
  verified: boolean;
  createdAt: string;
};

export type NewServiceInput = {
  name: string;
  category: ServiceCategory;
  distanceKm: string;
  phone: string;
};
