import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";

export type Review = Tables<"reviews">;
export type ReviewWithImage = Review & { signedImageUrl: string | null };

const BUCKET = "car-images";

export interface ReviewInput {
  author_name: string;
  rating: number;
  comment?: string | null;
  image_url?: string | null;
}

async function attachSignedUrls(reviews: Review[]): Promise<ReviewWithImage[]> {
  return Promise.all(
    reviews.map(async (r) => {
      if (!r.image_url) return { ...r, signedImageUrl: null };
      if (r.image_url.startsWith("http")) return { ...r, signedImageUrl: r.image_url };
      const { data } = await supabase.storage
        .from(BUCKET)
        .createSignedUrl(r.image_url, 60 * 60);
      return { ...r, signedImageUrl: data?.signedUrl ?? null };
    }),
  );
}

export async function getReviews(): Promise<ReviewWithImage[]> {
  const { data, error } = await supabase
    .from("reviews")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return attachSignedUrls(data ?? []);
}

export async function uploadReviewImage(userId: string, file: File): Promise<string> {
  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const path = `${userId}/review-${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(path, file, { cacheControl: "3600", upsert: false });
  if (error) throw error;
  return path;
}

export async function createReview(userId: string, input: ReviewInput): Promise<Review> {
  const { data, error } = await supabase
    .from("reviews")
    .insert({ ...input, user_id: userId })
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteReview(id: string): Promise<void> {
  const { error } = await supabase.from("reviews").delete().eq("id", id);
  if (error) throw error;
}
