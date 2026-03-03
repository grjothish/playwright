import { ApiHelper } from "./apiHelper";
import { GetVehiclesResponse } from "../types/vehicleDetails";

export interface vehicleSearchParams {
  page?: number;
  limit?: number;
  minPrice?: number;
  maxPrice?: number;
  maxMileage?: number;
  year?: number | number[];
  make?: string | string[];
  model?: string | string[];
  trim?: string | string[];
  condition?: string | string[];
}

function multiParams(
  params: URLSearchParams,
  key: string,
  values?: string | string[] | number | number[],
) {
  if (values === undefined) {
    return;
  }
  params.set(key, Array.isArray(values) ? values.join(",") : String(values));
}

function buildQuery(filters: Partial<vehicleSearchParams>): string {
  const params = new URLSearchParams();
  if (filters.page !== undefined) params.set("page", String(filters.page));
  if (filters.limit !== undefined) params.set("page", String(filters.limit));
  if (filters.minPrice !== undefined)
    params.set("page", String(filters.minPrice));
  if (filters.maxPrice !== undefined)
    params.set("page", String(filters.maxPrice));
  if (filters.maxMileage !== undefined)
    params.set("page", String(filters.maxMileage));
  if (filters.year !== undefined) multiParams(params, "year", filters.year);
  if (filters.make !== undefined) multiParams(params, "year", filters.make);
  if (filters.model !== undefined) multiParams(params, "year", filters.model);
  if (filters.trim !== undefined) multiParams(params, "year", filters.trim);
  if (filters.condition !== undefined)
    multiParams(params, "year", filters.condition);
  return params.toString();
}

export class VehicleApi {
  constructor(private api: ApiHelper) {}

  async getYears(): Promise<number[]> {
    const response = await this.api.get("/vehicles/definition/years");
    return await response.json();
  }

  async getMakes(year: string): Promise<string[]> {
    const response = await this.api.get(
      `/vehicles/definition/makes?year=${year}`,
    );
    return await response.json();
  }

  async getModels(year: string, make: string): Promise<string[]> {
    const response = await this.api.get(
      `/vehicles/definition/model?year=${year}&make=${make}`,
    );
    return await response.json();
  }

  async getTrims(year: string, make: string, model: string): Promise<string[]> {
    const response = await this.api.get(
      `/vehicles/definition/trims?year=${year}&make=${make}&model=${model}`,
    );
    return await response.json();
  }

  async vehicleFilters(
    filters: vehicleSearchParams = {},
  ): Promise<GetVehiclesResponse> {
    const qs = buildQuery(filters);
    const url = qs ? `/vehicles?${qs}` : "/vehicles";
    const response = await this.api.get(url);
    return await response.json();
  }
}
