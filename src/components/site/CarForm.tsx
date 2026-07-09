import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Loader2, Upload, ImageOff } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import {
  CATEGORIES,
  FUEL_TYPES,
  TRANSMISSIONS,
  STATUS_LABELS,
  createCar,
  updateCar,
  uploadCarImage,
  type Car,
  type CarInput,
  type CarStatus,
} from "@/services/carsApi";
import { supabase } from "@/integrations/supabase/client";

interface Props {
  open: boolean;
  onClose: () => void;
  onSaved: () => void;
  userId: string;
  editing?: Car | null;
  defaults?: { name?: string; phone?: string; city?: string };
}

const currentYear = new Date().getFullYear();

const schema = z.object({
  title: z.string().trim().min(3, "Give your ad a title").max(120),
  brand: z.string().trim().min(1, "Brand is required").max(60),
  model: z.string().trim().min(1, "Model is required").max(60),
  year: z.coerce.number().int().min(1900, "Enter a valid year").max(currentYear + 1),
  price: z.coerce.number().positive("Enter a valid price").max(1_000_000_000),
  category: z.string().trim().max(40).optional().or(z.literal("")),
  fuel_type: z.string().trim().max(40).optional().or(z.literal("")),
  transmission: z.string().trim().max(40).optional().or(z.literal("")),
  mileage: z.coerce.number().int().min(0).max(2_000_000).optional().or(z.literal("")),
  color: z.string().trim().max(40).optional().or(z.literal("")),
  city: z.string().trim().max(60).optional().or(z.literal("")),
  description: z.string().trim().max(2000).optional().or(z.literal("")),
  contact_name: z.string().trim().min(2, "Contact name is required").max(100),
  contact_phone: z.string().trim().min(6, "Contact phone is required").max(20),
  contact_whatsapp: z.string().trim().max(20).optional().or(z.literal("")),
  contact_email: z.string().trim().email("Enter a valid email").max(255).optional().or(z.literal("")),
  status: z.enum(["available", "reserved", "sold"]),
});

const emptyForm = {
  title: "",
  brand: "",
  model: "",
  year: String(currentYear),
  price: "",
  category: "",
  fuel_type: "",
  transmission: "",
  mileage: "",
  color: "",
  city: "",
  description: "",
  contact_name: "",
  contact_phone: "",
  contact_whatsapp: "",
  contact_email: "",
  status: "available" as CarStatus,
};

export function CarForm({ open, onClose, onSaved, userId, editing, defaults }: Props) {
  const [form, setForm] = useState({ ...emptyForm });
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [existingImage, setExistingImage] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    if (editing) {
      setForm({
        title: editing.title,
        brand: editing.brand,
        model: editing.model,
        year: String(editing.year),
        price: String(editing.price),
        category: editing.category ?? "",
        fuel_type: editing.fuel_type ?? "",
        transmission: editing.transmission ?? "",
        mileage: editing.mileage != null ? String(editing.mileage) : "",
        color: editing.color ?? "",
        city: editing.city ?? "",
        description: editing.description ?? "",
        contact_name: editing.contact_name,
        contact_phone: editing.contact_phone,
        contact_whatsapp: editing.contact_whatsapp ?? "",
        contact_email: editing.contact_email ?? "",
        status: editing.status,
      });
      setExistingImage(editing.image_url);
      resolveExistingPreview(editing.image_url);
    } else {
      setForm({
        ...emptyForm,
        contact_name: defaults?.name ?? "",
        contact_phone: defaults?.phone ?? "",
        city: defaults?.city ?? "",
      });
      setExistingImage(null);
      setPreview(null);
    }
    setFile(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, editing]);

  async function resolveExistingPreview(path: string | null) {
    if (!path) return setPreview(null);
    if (path.startsWith("http")) return setPreview(path);
    const { data } = await supabase.storage.from("car-images").createSignedUrl(path, 3600);
    setPreview(data?.signedUrl ?? null);
  }

  const set = (key: keyof typeof form, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleFile = (f: File | null) => {
    if (!f) return;
    if (!f.type.startsWith("image/")) {
      toast.error("Please choose an image file.");
      return;
    }
    if (f.size > 8 * 1024 * 1024) {
      toast.error("Image must be under 8MB.");
      return;
    }
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    setSaving(true);
    try {
      let imagePath = existingImage;
      if (file) {
        imagePath = await uploadCarImage(userId, file);
      }
      const d = parsed.data;
      const payload: CarInput = {
        title: d.title,
        brand: d.brand,
        model: d.model,
        year: d.year,
        price: d.price,
        category: d.category || null,
        fuel_type: d.fuel_type || null,
        transmission: d.transmission || null,
        mileage: d.mileage === "" || d.mileage == null ? null : Number(d.mileage),
        color: d.color || null,
        city: d.city || null,
        description: d.description || null,
        image_url: imagePath,
        contact_name: d.contact_name,
        contact_phone: d.contact_phone,
        contact_whatsapp: d.contact_whatsapp || null,
        contact_email: d.contact_email || null,
        status: d.status,
      };
      if (editing) {
        await updateCar(editing.id, payload);
        toast.success("Listing updated.");
      } else {
        await createCar(userId, payload);
        toast.success("Your car is now listed.");
      }
      onSaved();
      onClose();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={editing ? "Edit listing" : "Add new car"}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[85] flex items-start justify-center overflow-y-auto bg-background/80 p-4 backdrop-blur-md"
        >
          <motion.form
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSubmit}
            className="relative my-8 w-full max-w-2xl overflow-hidden rounded-3xl border border-border bg-surface p-6 shadow-luxury"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full glass-strong hover:text-primary"
            >
              <X className="h-4 w-4" />
            </button>

            <h2 className="text-xl font-semibold">
              {editing ? "Edit your listing" : "List your car"}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Fill in your car's details and contact info. Fields marked * are required.
            </p>

            {/* Image */}
            <div className="mt-6">
              <span className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground">
                Photo
              </span>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="flex aspect-[16/9] w-full items-center justify-center overflow-hidden rounded-2xl border border-dashed border-border bg-background/40 transition-colors hover:border-primary"
              >
                {preview ? (
                  <img src={preview} alt="Preview" className="h-full w-full object-cover" />
                ) : (
                  <span className="flex flex-col items-center gap-2 text-muted-foreground">
                    <Upload className="h-7 w-7" />
                    <span className="text-sm">Click to upload a photo</span>
                  </span>
                )}
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
              />
              {preview && (
                <button
                  type="button"
                  onClick={() => {
                    setFile(null);
                    setPreview(null);
                    setExistingImage(null);
                  }}
                  className="mt-2 flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive"
                >
                  <ImageOff className="h-3 w-3" /> Remove photo
                </button>
              )}
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Field label="Ad title *" full>
                <Input value={form.title} onChange={(v) => set("title", v)} placeholder="e.g. 2021 Toyota Corolla Altis" />
              </Field>
              <Field label="Brand *">
                <Input value={form.brand} onChange={(v) => set("brand", v)} placeholder="Toyota" />
              </Field>
              <Field label="Model *">
                <Input value={form.model} onChange={(v) => set("model", v)} placeholder="Corolla" />
              </Field>
              <Field label="Year *">
                <Input value={form.year} onChange={(v) => set("year", v)} type="number" />
              </Field>
              <Field label="Price (PKR) *">
                <Input value={form.price} onChange={(v) => set("price", v)} type="number" placeholder="4500000" />
              </Field>
              <Field label="Category">
                <Select value={form.category} onChange={(v) => set("category", v)} options={CATEGORIES} placeholder="Select category" />
              </Field>
              <Field label="Fuel type">
                <Select value={form.fuel_type} onChange={(v) => set("fuel_type", v)} options={FUEL_TYPES} placeholder="Select fuel" />
              </Field>
              <Field label="Transmission">
                <Select value={form.transmission} onChange={(v) => set("transmission", v)} options={TRANSMISSIONS} placeholder="Select transmission" />
              </Field>
              <Field label="Mileage (km)">
                <Input value={form.mileage} onChange={(v) => set("mileage", v)} type="number" placeholder="45000" />
              </Field>
              <Field label="Color">
                <Input value={form.color} onChange={(v) => set("color", v)} placeholder="White" />
              </Field>
              <Field label="City">
                <Input value={form.city} onChange={(v) => set("city", v)} placeholder="Lahore" />
              </Field>
              <Field label="Availability *">
                <Select
                  value={form.status}
                  onChange={(v) => set("status", v)}
                  options={(Object.keys(STATUS_LABELS) as CarStatus[]).map((s) => ({ value: s, label: STATUS_LABELS[s] }))}
                />
              </Field>
              <Field label="Description" full>
                <textarea
                  value={form.description}
                  onChange={(e) => set("description", e.target.value)}
                  rows={3}
                  placeholder="Condition, service history, extras..."
                  className="w-full rounded-xl border border-border bg-background/40 px-4 py-3 text-sm outline-none focus:border-primary"
                />
              </Field>
            </div>

            <div className="mt-6 rounded-2xl border border-border bg-background/30 p-4">
              <h3 className="text-sm font-semibold">Contact information</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Field label="Contact name *">
                  <Input value={form.contact_name} onChange={(v) => set("contact_name", v)} placeholder="Your name" />
                </Field>
                <Field label="Phone *">
                  <Input value={form.contact_phone} onChange={(v) => set("contact_phone", v)} placeholder="+92 300 1234567" />
                </Field>
                <Field label="WhatsApp">
                  <Input value={form.contact_whatsapp} onChange={(v) => set("contact_whatsapp", v)} placeholder="+92 300 1234567" />
                </Field>
                <Field label="Email">
                  <Input value={form.contact_email} onChange={(v) => set("contact_email", v)} type="email" placeholder="you@email.com" />
                </Field>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-border px-5 py-3 text-sm font-medium hover:border-primary"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="flex items-center justify-center gap-2 rounded-xl bg-gradient-accent px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02] disabled:opacity-60"
              >
                {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                {editing ? "Save changes" : "Publish listing"}
              </button>
            </div>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({ label, children, full }: { label: string; children: React.ReactNode; full?: boolean }) {
  return (
    <label className={`block ${full ? "sm:col-span-2" : ""}`}>
      <span className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}

function Input({
  value,
  onChange,
  type = "text",
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <input
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-xl border border-border bg-background/40 px-4 py-3 text-sm outline-none focus:border-primary"
    />
  );
}

function Select({
  value,
  onChange,
  options,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  options: (string | { value: string; label: string })[];
  placeholder?: string;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-xl border border-border bg-background/40 px-4 py-3 text-sm outline-none focus:border-primary"
    >
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((o) => {
        const val = typeof o === "string" ? o : o.value;
        const label = typeof o === "string" ? o : o.label;
        return (
          <option key={val} value={val} className="bg-surface">
            {label}
          </option>
        );
      })}
    </select>
  );
}
