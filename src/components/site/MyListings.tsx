import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Plus, Pencil, Trash2, Loader2, Car as CarIcon, ImageOff, RotateCcw, ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import {
  getMyCars,
  deleteCar,
  updateCar,
  formatPrice,
  STATUS_LABELS,
  type Car,
  type CarStatus,
  type CarWithImage,
} from "@/services/carsApi";
import { CarForm } from "./CarForm";
import { useAuth } from "@/hooks/useAuth";

export function MyListings() {
  const { user, profile } = useAuth();
  const userId = user?.id ?? "";
  const queryClient = useQueryClient();

  const emailVerified = !!user?.email_confirmed_at;
  const phoneOnFile = !!profile?.phone?.trim();
  const canList = emailVerified && phoneOnFile;

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Car | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [statusBusyId, setStatusBusyId] = useState<string | null>(null);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["my-cars", userId],
    queryFn: () => getMyCars(userId),
    enabled: !!userId,
  });

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ["my-cars", userId] });
    queryClient.invalidateQueries({ queryKey: ["cars", "available"] });
  };

  const openAdd = () => {
    if (!emailVerified) {
      toast.error("Please verify your email first — check your inbox for the confirmation link.");
      return;
    }
    if (!phoneOnFile) {
      toast.error("Add and save your phone number in your profile before listing a car.");
      return;
    }
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (car: Car) => {
    setEditing(car);
    setFormOpen(true);
  };

  const handleDelete = async (car: CarWithImage) => {
    if (!window.confirm(`Delete "${car.title}"? This cannot be undone.`)) return;
    setDeletingId(car.id);
    try {
      await deleteCar(car);
      toast.success("Listing removed.");
      invalidate();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not delete listing.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleStatus = async (car: Car, status: CarStatus) => {
    setStatusBusyId(car.id);
    try {
      await updateCar(car.id, { status });
      invalidate();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not update status.");
    } finally {
      setStatusBusyId(null);
    }
  };

  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Your car listings</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Post a car, manage availability, edit or remove anytime.
          </p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 rounded-full bg-gradient-accent px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
        >
          <Plus className="h-4 w-4" /> Add a car
        </button>
      </div>

      {!canList && (
        <div className="mt-4 flex items-start gap-3 rounded-2xl border border-primary/30 bg-primary/5 p-4 text-sm">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <div className="text-muted-foreground">
            <p className="font-medium text-foreground">Verify your account to list a car</p>
            <ul className="mt-1 list-disc space-y-0.5 pl-4">
              {!emailVerified && <li>Confirm your email using the link we sent to your inbox.</li>}
              {!phoneOnFile && <li>Add and save your phone number in the profile panel.</li>}
            </ul>
          </div>
        </div>
      )}


      <div className="mt-6">
        {isLoading && (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        )}

        {isError && (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-surface/60 py-12 text-center">
            <p className="text-sm text-muted-foreground">Couldn't load your listings.</p>
            <button
              onClick={() => refetch()}
              className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold hover:border-primary"
            >
              <RotateCcw className="h-4 w-4" /> Retry
            </button>
          </div>
        )}

        {!isLoading && !isError && (data?.length ?? 0) === 0 && (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border py-14 text-center">
            <CarIcon className="h-8 w-8 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">You haven't posted any cars yet.</p>
            <button
              onClick={openAdd}
              className="flex items-center gap-2 rounded-full bg-gradient-accent px-5 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              <Plus className="h-4 w-4" /> Post your first car
            </button>
          </div>
        )}

        {!isLoading && !isError && (data?.length ?? 0) > 0 && (
          <div className="space-y-4">
            {data!.map((car) => (
              <motion.div
                key={car.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col gap-4 rounded-2xl border border-border bg-surface/60 p-4 sm:flex-row"
              >
                <div className="h-28 w-full shrink-0 overflow-hidden rounded-xl bg-background sm:w-44">
                  {car.signedImageUrl ? (
                    <img src={car.signedImageUrl} alt={car.title} className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                      <ImageOff className="h-6 w-6" />
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-muted-foreground">
                      {car.brand} · {car.year}
                    </p>
                    <h3 className="text-base font-semibold">{car.title}</h3>
                    <p className="mt-0.5 text-sm font-semibold text-gradient">{formatPrice(car.price)}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs text-muted-foreground">Status:</span>
                      <select
                        value={car.status}
                        disabled={statusBusyId === car.id}
                        onChange={(e) => handleStatus(car, e.target.value as CarStatus)}
                        className="rounded-full border border-border bg-background/40 px-3 py-1.5 text-xs outline-none focus:border-primary disabled:opacity-60"
                      >
                        {(Object.keys(STATUS_LABELS) as CarStatus[]).map((s) => (
                          <option key={s} value={s} className="bg-surface">
                            {STATUS_LABELS[s]}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="ml-auto flex items-center gap-2">
                      <button
                        onClick={() => openEdit(car)}
                        className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-semibold hover:border-primary hover:text-primary"
                      >
                        <Pencil className="h-3.5 w-3.5" /> Edit
                      </button>
                      <button
                        onClick={() => handleDelete(car)}
                        disabled={deletingId === car.id}
                        className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-semibold hover:border-destructive hover:text-destructive disabled:opacity-60"
                      >
                        {deletingId === car.id ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Trash2 className="h-3.5 w-3.5" />
                        )}
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <CarForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSaved={invalidate}
        userId={userId}
        editing={editing}
        defaults={{
          name: profile?.full_name ?? "",
          phone: profile?.phone ?? "",
          city: profile?.city ?? "",
        }}
      />
    </>
  );
}
