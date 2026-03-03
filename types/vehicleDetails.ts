export interface Vehicle {
  year: number;
  make: string;
  model: string;
  trim: string;
  vin: string;
  mileage: number;
  color: string;
  msrp: string;
  condition: string;
}

export interface VehicleDetails extends Vehicle {
  monthlyPmt: number;
  term: string;
  accessories: { [key: string]: number };
  apr: number;
  total: number;
}

export interface VehiclesMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface GetVehiclesResponse {
  data: Vehicle[];
  meta: VehiclesMeta;
}
