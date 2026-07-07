import { vehicles, type Vehicle } from "@/data/vehicles";

/**
 * Single data-access abstraction. Swap the internals for a real REST/GraphQL
 * backend later without touching any component.
 */

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

export interface VehicleFilters {
  brand?: string;
  category?: string;
  fuelType?: string;
  transmission?: string;
  maxPrice?: number;
  query?: string;
}

export async function getVehicles(filters?: VehicleFilters): Promise<Vehicle[]> {
  // Simulated async fetch — mirrors a network call shape.
  await delay(500);

  let result = [...vehicles];

  if (filters) {
    if (filters.brand && filters.brand !== "All") {
      result = result.filter((v) => v.brand === filters.brand);
    }
    if (filters.category && filters.category !== "All") {
      result = result.filter((v) => v.category === filters.category);
    }
    if (filters.fuelType && filters.fuelType !== "All") {
      result = result.filter((v) => v.fuelType === filters.fuelType);
    }
    if (filters.transmission && filters.transmission !== "All") {
      result = result.filter((v) => v.transmission === filters.transmission);
    }
    if (typeof filters.maxPrice === "number") {
      result = result.filter((v) => v.price <= filters.maxPrice!);
    }
    if (filters.query) {
      const q = filters.query.toLowerCase();
      result = result.filter(
        (v) =>
          v.title.toLowerCase().includes(q) ||
          v.brand.toLowerCase().includes(q) ||
          v.model.toLowerCase().includes(q),
      );
    }
  }

  return result;
}

export async function getVehicleById(id: string): Promise<Vehicle | undefined> {
  await delay(200);
  return vehicles.find((v) => v.id === id);
}

export function formatPrice(price: number, currency = "PKR"): string {
  if (currency === "PKR") {
    if (price >= 10000000) return `PKR ${(price / 10000000).toFixed(2)} Cr`;
    if (price >= 100000) return `PKR ${(price / 100000).toFixed(1)} Lac`;
  }
  return `${currency} ${price.toLocaleString()}`;
}
