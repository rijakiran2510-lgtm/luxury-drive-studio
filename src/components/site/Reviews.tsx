import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import {
  Star,
  Quote,
  Loader2,
  ImagePlus,
  Trash2,
  X,
  MessageSquarePlus,
} from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { SectionHeading } from "./SectionHeading";
import { useAuth } from "@/hooks/useAuth";
import {
  getReviews,
  createReview,
  deleteReview,
  uploadReviewImage,
  type ReviewWithImage,
} from "@/services/reviewsApi";

const schema = z.object({
  rating: z.number().int().min(1, "Please select a rating").max(5),
  comment: z.string().trim().max(1000).optional().or(z.literal("")),
});

export function Reviews() {
  const { user, profile, isAuthenticated } = useAuth();
  const queryClient = useQueryClient();
  const [formOpen, setFormOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["reviews"],
    queryFn: getReviews,
  });

  const avg =
    data && data.length
      ? (data.reduce((s, r) => s + r.rating, 0) / data.length).toFixed(1)
      : null;

  const resetForm = () => {
    setRating(0);
    setHover(0);
    setComment("");
    setFile(null);
    setPreview(null);
    setFormOpen(false);
  };

  const handleFile = (f: File | null) => {
    if (!f) return;
    if (!f.type.startsWith("image/")) return toast.error("Please choose an image file.");
    if (f.size > 8 * 1024 * 1024) return toast.error("Image must be under 8MB.");
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving || !user) return;
    const parsed = schema.safeParse({ rating, comment });
    if (!parsed.success) return toast.error(parsed.error.issues[0].message);
    setSaving(true);
    try {
      let imagePath: string | null = null;
      if (file) imagePath = await uploadReviewImage(user.id, file);
      await createReview(user.id, {
        author_name: profile?.full_name || user.email?.split("@")[0] || "Anonymous",
        rating: parsed.data.rating,
        comment: parsed.data.comment || null,
        image_url: imagePath,
      });
      toast.success("Thanks for your review!");
      queryClient.invalidateQueries({ queryKey: ["reviews"] });
      resetForm();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not submit review.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (r: ReviewWithImage) => {
    if (!window.confirm("Delete your review?")) return;
    setDeletingId(r.id);
    try {
      await deleteReview(r.id);
      queryClient.invalidateQueries({ queryKey: ["reviews"] });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not delete review.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section id="reviews" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        center
        eyebrow="Reviews"
        title="What Our"
        highlight="Community Says"
        description="Real reviews from real Car Home members. Share your own experience."
      />

      <div className="mt-8 flex flex-col items-center gap-4">
        {avg && (
          <div className="flex items-center gap-2 rounded-full glass px-5 py-2.5">
            <Star className="h-5 w-5 fill-primary text-primary" />
            <span className="text-lg font-semibold">{avg}</span>
            <span className="text-sm text-muted-foreground">
              · {data!.length} review{data!.length === 1 ? "" : "s"}
            </span>
          </div>
        )}

        {isAuthenticated ? (
          <button
            onClick={() => setFormOpen((o) => !o)}
            className="flex items-center gap-2 rounded-full bg-gradient-accent px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
          >
            <MessageSquarePlus className="h-4 w-4" /> Write a review
          </button>
        ) : (
          <Link
            to="/auth"
            search={{ redirect: "/" }}
            className="flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold hover:border-primary"
          >
            <MessageSquarePlus className="h-4 w-4" /> Sign in to write a review
          </Link>
        )}
      </div>

      {/* Add review form */}
      <AnimatePresence>
        {formOpen && isAuthenticated && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleSubmit}
            className="mx-auto mt-6 max-w-xl overflow-hidden rounded-3xl glass-strong p-6"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold">Your review</h3>
              <button type="button" onClick={resetForm} aria-label="Close">
                <X className="h-4 w-4 text-muted-foreground hover:text-foreground" />
              </button>
            </div>

            <div className="mt-4 flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setRating(n)}
                  onMouseEnter={() => setHover(n)}
                  onMouseLeave={() => setHover(0)}
                  aria-label={`${n} star`}
                >
                  <Star
                    className={`h-7 w-7 transition-colors ${
                      n <= (hover || rating)
                        ? "fill-primary text-primary"
                        : "text-muted-foreground"
                    }`}
                  />
                </button>
              ))}
            </div>

            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={3}
              placeholder="Tell us about your experience (optional)..."
              className="mt-4 w-full rounded-xl border border-border bg-background/40 px-4 py-3 text-sm outline-none focus:border-primary"
            />

            <div className="mt-3 flex items-center gap-3">
              <label className="flex cursor-pointer items-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-medium hover:border-primary">
                <ImagePlus className="h-4 w-4" /> {file ? "Change photo" : "Add photo (optional)"}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
                />
              </label>
              {preview && (
                <img src={preview} alt="Review preview" className="h-12 w-12 rounded-lg object-cover" />
              )}
            </div>

            <button
              type="submit"
              disabled={saving}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-accent py-3 text-sm font-semibold text-primary-foreground disabled:opacity-60"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              Submit review
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Reviews grid */}
      <div className="mt-12">
        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        ) : (data?.length ?? 0) === 0 ? (
          <div className="flex flex-col items-center gap-2 rounded-3xl border border-dashed border-border py-16 text-center">
            <Quote className="h-8 w-8 text-primary/50" />
            <p className="text-sm text-muted-foreground">
              No reviews yet — be the first to share your experience.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data!.map((r) => (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex flex-col rounded-3xl glass p-6"
              >
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      className={`h-4 w-4 ${
                        s < r.rating ? "fill-primary text-primary" : "text-muted-foreground/40"
                      }`}
                    />
                  ))}
                </div>
                {r.comment && (
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90">
                    “{r.comment}”
                  </p>
                )}
                {r.signedImageUrl && (
                  <img
                    src={r.signedImageUrl}
                    alt="Review"
                    className="mt-4 aspect-video w-full rounded-xl object-cover"
                  />
                )}
                <div className="mt-4 flex items-center justify-between">
                  <p className="text-sm font-semibold">{r.author_name}</p>
                  {user?.id === r.user_id && (
                    <button
                      onClick={() => handleDelete(r)}
                      disabled={deletingId === r.id}
                      aria-label="Delete review"
                      className="text-muted-foreground hover:text-destructive disabled:opacity-60"
                    >
                      {deletingId === r.id ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Trash2 className="h-4 w-4" />
                      )}
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
