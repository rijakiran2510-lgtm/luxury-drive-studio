import { supabase } from "@/integrations/supabase/client";
import type { Tables, Enums } from "@/integrations/supabase/types";

export type Car = Tables<"cars">;
export type CarStatus = Enums<"car_status">;

export type CarWithImage = Car & { signedImageUrl: string | null };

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
  contact_name: string;
  contact_phone: string;
  contact_whatsapp?: string | null;
  contact_email?: string | null;
  status: CarStatus;
}

const BUCKET = "car-images";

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
export const TRANSMISSIONS = ["Automatic", "Manual"];

export const STATUS_LABELS: Record<CarStatus, string> = {
  available: "Available",
  reserved: "Reserved",
  sold: "Sold",
};

/** Resolve short-lived signed URLs for private storage image paths. */
async function attachSignedUrls(cars: Car[]): Promise<CarWithImage[]> {
  return Promise.all(
    cars.map(async (car) => {
      if (!car.image_url) return { ...car, signedImageUrl: null };
      // Full URLs (legacy) can be used directly.
      if (car.image_url.startsWith("http")) {
        return { ...car, signedImageUrl: car.image_url };
      }
      const { data } = await supabase.storage
        .from(BUCKET)
        .createSignedUrl(car.image_url, 60 * 60);
      return { ...car, signedImageUrl: data?.signedUrl ?? null };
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

async function removeImage(path: string | null) {
  if (!path || path.startsWith("http")) return;
  await supabase.storage.from(BUCKET).remove([path]);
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

export async function deleteCar(car: Pick<Car, "id" | "image_url">): Promise<void> {
  const { error } = await supabase.from("cars").delete().eq("id", car.id);
  if (error) throw error;
  await removeImage(car.image_url);
}

export function formatPrice(price: number, currency = "PKR"): string {
  if (currency === "PKR") {
    if (price >= 10000000) return `PKR ${(price / 10000000).toFixed(2)} Cr`;
    if (price >= 100000) return `PKR ${(price / 100000).toFixed(1)} Lac`;
  }
  return `${currency} ${price.toLocaleString()}`;
}
