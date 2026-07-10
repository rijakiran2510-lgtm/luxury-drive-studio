import { supabase } from "@/integrations/supabase/client";
import type { Tables, Enums } from "@/integrations/supabase/types";

export type Car = Tables<"cars">;
export type CarStatus = Enums<"car_status">;

export type CarWithImage = Car & {
  signedImageUrl: string | null;
  signedImageUrls: string[];
};

export interface CarInput {
  title: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  category?: string | null;
  fuel_type?: string | null;
  transmission?: string | null;
  mileage?: number | null;
  color?: string | null;
  description?: string | null;
  city?: string | null;
  image_url?: string | null;
  image_urls?: string[];
  contact_name: string;
  contact_phone: string;
  contact_whatsapp?: string | null;
  contact_email?: string | null;
  status: CarStatus;
  // New detail fields
  customer_dealer_name?: string | null;
  engine_capacity?: string | null;
  engine_no?: string | null;
  registration_no?: string | null;
  location?: string | null;
  registered_city?: string | null;
  inspection_date?: string | null;
  not_inspected?: boolean;
  airbags_available?: boolean | null;
  // Condition percentages (0-100)
  rating_overall?: number | null;
  rating_engine?: number | null;
  rating_brakes?: number | null;
  rating_suspension?: number | null;
  rating_interior?: number | null;
  rating_ac_heater?: number | null;
  rating_electrical?: number | null;
  rating_exterior?: number | null;
  rating_tyres?: number | null;
}

const BUCKET = "car-images";

export const MIN_IMAGES = 10;

export const CATEGORIES = [
  "Sedan",
  "SUV",
  "Hatchback",
  "Coupe",
  "Pickup",
  "Van",
  "Sports",
  "Electric",
  "Luxury",
  "Other",
];

export const FUEL_TYPES = ["Petrol", "Diesel", "Hybrid", "Electric", "CNG", "LPG"];
export const TRANSMISSIONS = ["Automatic", "Manual", "CVT", "Dual-Clutch"];

export const STATUS_LABELS: Record<CarStatus, string> = {
  available: "Available",
  reserved: "Reserved",
  sold: "Sold",
};

/** Condition summary fields the seller rates by percentage. */
export const CONDITION_FIELDS: { key: keyof CarInput; label: string }[] = [
  { key: "rating_engine", label: "Engine / Transmission / Clutch" },
  { key: "rating_brakes", label: "Brakes" },
  { key: "rating_suspension", label: "Suspension / Steering" },
  { key: "rating_interior", label: "Interior" },
  { key: "rating_ac_heater", label: "AC / Heater" },
  { key: "rating_electrical", label: "Electrical & Electronics" },
  { key: "rating_exterior", label: "Exterior & Body" },
  { key: "rating_tyres", label: "Tyres" },
];

async function signPath(path: string | null): Promise<string | null> {
  if (!path) return null;
  if (path.startsWith("http")) return path;
  const { data } = await supabase.storage.from(BUCKET).createSignedUrl(path, 60 * 60);
  return data?.signedUrl ?? null;
}

/** Resolve short-lived signed URLs for private storage image paths. */
async function attachSignedUrls(cars: Car[]): Promise<CarWithImage[]> {
  return Promise.all(
    cars.map(async (car) => {
      const paths = (car.image_urls?.length ? car.image_urls : car.image_url ? [car.image_url] : []) as string[];
      const signed = (await Promise.all(paths.map(signPath))).filter(
        (u): u is string => !!u,
      );
      return {
        ...car,
        signedImageUrl: signed[0] ?? null,
        signedImageUrls: signed,
      };
    }),
  );
}

/** Public marketplace listings — only available cars. */
export async function getAvailableCars(): Promise<CarWithImage[]> {
  const { data, error } = await supabase
    .from("cars")
    .select("*")
    .eq("status", "available")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return attachSignedUrls(data ?? []);
}

/** A signed-in user's own listings (any status). */
export async function getMyCars(userId: string): Promise<CarWithImage[]> {
  const { data, error } = await supabase
    .from("cars")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return attachSignedUrls(data ?? []);
}

export async function uploadCarImage(userId: string, file: File): Promise<string> {
  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const path = `${userId}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(path, file, { cacheControl: "3600", upsert: false });
  if (error) throw error;
  return path;
}

/** Upload many images, reporting progress after each finishes. */
export async function uploadCarImages(
  userId: string,
  files: File[],
  onProgress?: (done: number, total: number) => void,
): Promise<string[]> {
  const paths: string[] = [];
  for (let i = 0; i < files.length; i++) {
    paths.push(await uploadCarImage(userId, files[i]));
    onProgress?.(i + 1, files.length);
  }
  return paths;
}

async function removeImages(paths: (string | null)[]) {
  const toRemove = paths.filter(
    (p): p is string => !!p && !p.startsWith("http"),
  );
  if (toRemove.length) await supabase.storage.from(BUCKET).remove(toRemove);
}

export async function createCar(userId: string, input: CarInput): Promise<Car> {
  const { data, error } = await supabase
    .from("cars")
    .insert({ ...input, user_id: userId })
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateCar(id: string, input: Partial<CarInput>): Promise<Car> {
  const { data, error } = await supabase
    .from("cars")
    .update(input)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteCar(car: Pick<Car, "id" | "image_url" | "image_urls">): Promise<void> {
  const { error } = await supabase.from("cars").delete().eq("id", car.id);
  if (error) throw error;
  await removeImages([car.image_url, ...(car.image_urls ?? [])]);
}

export function formatPrice(price: number, currency = "PKR"): string {
  if (currency === "PKR") {
    if (price >= 10000000) return `PKR ${(price / 10000000).toFixed(2)} Cr`;
    if (price >= 100000) return `PKR ${(price / 100000).toFixed(1)} Lac`;
  }
  return `${currency} ${price.toLocaleString()}`;
}
