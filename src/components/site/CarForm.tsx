import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Loader2, Upload, Trash2 } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import {
  CATEGORIES,
  FUEL_TYPES,
  TRANSMISSIONS,
  STATUS_LABELS,
  CONDITION_FIELDS,
  MIN_IMAGES,
  createCar,
  updateCar,
  uploadCarImages,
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
  category: z.string().trim().min(1, "Category is required").max(40),
  fuel_type: z.string().trim().min(1, "Fuel type is required").max(40),
  transmission: z.string().trim().min(1, "Transmission type is required").max(40),
  mileage: z.coerce.number({ invalid_type_error: "Mileage is required" }).int().min(0).max(2_000_000),
  color: z.string().trim().min(1, "Color is required").max(40),
  city: z.string().trim().max(60).optional().or(z.literal("")),
  description: z.string().trim().max(2000).optional().or(z.literal("")),
  customer_dealer_name: z.string().trim().min(2, "Customer/Dealer name is required").max(100),
  engine_capacity: z.string().trim().min(1, "Engine capacity is required").max(40),
  engine_no: z.string().trim().max(60).optional().or(z.literal("")),
  registration_no: z.string().trim().max(60).optional().or(z.literal("")),
  location: z.string().trim().min(1, "Location city is required").max(120),
  registered_city: z.string().trim().min(1, "Registered city is required").max(60),
  inspection_date: z.string().max(20).optional().or(z.literal("")),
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
  customer_dealer_name: "",
  engine_capacity: "",
  engine_no: "",
  registration_no: "",
  location: "",
  registered_city: "",
  inspection_date: "",
  contact_name: "",
  contact_phone: "",
  contact_whatsapp: "",
  contact_email: "",
  status: "available" as CarStatus,
};

type ConditionState = Record<string, number>;

const emptyConditions = (): ConditionState => {
  const base: ConditionState = { rating_overall: 100 };
  CONDITION_FIELDS.forEach((f) => (base[f.key as string] = 100));
  return base;
};

interface ExistingImage {
  path: string;
  url: string;
}

export function CarForm({ open, onClose, onSaved, userId, editing, defaults }: Props) {
  const [form, setForm] = useState({ ...emptyForm });
  const [conditions, setConditions] = useState<ConditionState>(emptyConditions());
  const [notInspected, setNotInspected] = useState(false);
  const [airbags, setAirbags] = useState<"yes" | "no" | "">("");
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [existing, setExisting] = useState<ExistingImage[]>([]);
  const [saving, setSaving] = useState(false);
  const [uploadMsg, setUploadMsg] = useState("");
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
        customer_dealer_name: editing.customer_dealer_name ?? "",
        engine_capacity: editing.engine_capacity ?? "",
        engine_no: editing.engine_no ?? "",
        registration_no: editing.registration_no ?? "",
        location: editing.location ?? "",
        registered_city: editing.registered_city ?? "",
        inspection_date: editing.inspection_date ?? "",
        contact_name: editing.contact_name,
        contact_phone: editing.contact_phone,
        contact_whatsapp: editing.contact_whatsapp ?? "",
        contact_email: editing.contact_email ?? "",
        status: editing.status,
      });
      setNotInspected(editing.not_inspected ?? false);
      setAirbags(editing.airbags_available == null ? "" : editing.airbags_available ? "yes" : "no");
      setConditions({
        rating_overall: editing.rating_overall ?? 100,
        rating_engine: editing.rating_engine ?? 100,
        rating_brakes: editing.rating_brakes ?? 100,
        rating_suspension: editing.rating_suspension ?? 100,
        rating_interior: editing.rating_interior ?? 100,
        rating_ac_heater: editing.rating_ac_heater ?? 100,
        rating_electrical: editing.rating_electrical ?? 100,
        rating_exterior: editing.rating_exterior ?? 100,
        rating_tyres: editing.rating_tyres ?? 100,
      });
      resolveExisting(editing);
    } else {
      setForm({
        ...emptyForm,
        contact_name: defaults?.name ?? "",
        customer_dealer_name: defaults?.name ?? "",
        contact_phone: defaults?.phone ?? "",
        city: defaults?.city ?? "",
      });
      setConditions(emptyConditions());
      setNotInspected(false);
      setAirbags("");
      setExisting([]);
    }
    setFiles([]);
    setPreviews([]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, editing]);

  async function resolveExisting(car: Car) {
    const paths = (car.image_urls?.length ? car.image_urls : car.image_url ? [car.image_url] : []) as string[];
    const resolved = await Promise.all(
      paths.map(async (path) => {
        if (path.startsWith("http")) return { path, url: path };
        const { data } = await supabase.storage.from("car-images").createSignedUrl(path, 3600);
        return { path, url: data?.signedUrl ?? "" };
      }),
    );
    setExisting(resolved.filter((r) => r.url));
  }

  const set = (key: keyof typeof form, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const incoming = Array.from(list).filter((f) => {
      if (!f.type.startsWith("image/")) {
        toast.error(`${f.name} is not an image.`);
        return false;
      }
      if (f.size > 8 * 1024 * 1024) {
        toast.error(`${f.name} is over 8MB.`);
        return false;
      }
      return true;
    });
    if (!incoming.length) return;
    setFiles((prev) => [...prev, ...incoming]);
    setPreviews((prev) => [...prev, ...incoming.map((f) => URL.createObjectURL(f))]);
  };

  const removeNew = (i: number) => {
    setFiles((prev) => prev.filter((_, idx) => idx !== i));
    setPreviews((prev) => prev.filter((_, idx) => idx !== i));
  };

  const removeExisting = (i: number) =>
    setExisting((prev) => prev.filter((_, idx) => idx !== i));

  const totalImages = existing.length + files.length;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    if (!notInspected && !form.inspection_date) {
      toast.error("Please provide the inspection date, or tick \"Not inspected\".");
      return;
    }
    if (totalImages < MIN_IMAGES) {
      toast.error(`Please upload at least ${MIN_IMAGES} photos of the car (${totalImages}/${MIN_IMAGES}).`);
      return;
    }
    setSaving(true);
    try {
      let newPaths: string[] = [];
      if (files.length) {
        setUploadMsg(`Uploading photos 0/${files.length}...`);
        newPaths = await uploadCarImages(userId, files, (done, total) =>
          setUploadMsg(`Uploading photos ${done}/${total}...`),
        );
      }
      const allPaths = [...existing.map((e) => e.path), ...newPaths];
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
        mileage: Number(d.mileage),
        color: d.color || null,
        city: d.city || null,
        description: d.description || null,
        image_url: allPaths[0] ?? null,
        image_urls: allPaths,
        contact_name: d.contact_name,
        contact_phone: d.contact_phone,
        contact_whatsapp: d.contact_whatsapp || null,
        contact_email: d.contact_email || null,
        status: d.status,
        customer_dealer_name: d.customer_dealer_name,
        engine_capacity: d.engine_capacity || null,
        engine_no: d.engine_no || null,
        registration_no: d.registration_no || null,
        location: d.location || null,
        registered_city: d.registered_city || null,
        inspection_date: notInspected || !d.inspection_date ? null : d.inspection_date,
        not_inspected: notInspected,
        airbags_available: airbags === "" ? null : airbags === "yes",
        rating_overall: conditions.rating_overall,
        rating_engine: conditions.rating_engine,
        rating_brakes: conditions.rating_brakes,
        rating_suspension: conditions.rating_suspension,
        rating_interior: conditions.rating_interior,
        rating_ac_heater: conditions.rating_ac_heater,
        rating_electrical: conditions.rating_electrical,
        rating_exterior: conditions.rating_exterior,
        rating_tyres: conditions.rating_tyres,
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
      setUploadMsg("");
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
              Fill in your car's details. Fields marked * are required.
            </p>

            {/* Images */}
            <SectionTitle>Photos (at least {MIN_IMAGES})</SectionTitle>
            <p className="-mt-3 mb-3 text-xs text-muted-foreground">
              {totalImages}/{MIN_IMAGES} uploaded
              {totalImages < MIN_IMAGES && " — add more to publish"}
            </p>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {existing.map((img, i) => (
                <Thumb key={`e-${img.path}`} url={img.url} onRemove={() => removeExisting(i)} />
              ))}
              {previews.map((url, i) => (
                <Thumb key={`n-${i}`} url={url} onRemove={() => removeNew(i)} />
              ))}
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="flex aspect-square items-center justify-center rounded-xl border border-dashed border-border bg-background/40 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Upload className="h-6 w-6" />
              </button>
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => addFiles(e.target.files)}
            />

            {/* Car details */}
            <SectionTitle>Car details</SectionTitle>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Ad title *" full>
                <Input value={form.title} onChange={(v) => set("title", v)} placeholder="e.g. 2021 Toyota Corolla Altis" />
              </Field>
              <Field label="Customer / Dealer name *">
                <Input value={form.customer_dealer_name} onChange={(v) => set("customer_dealer_name", v)} placeholder="Name" />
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
              <Field label="Category *">
                <Select value={form.category} onChange={(v) => set("category", v)} options={CATEGORIES} placeholder="Select category" />
              </Field>
              <Field label="Engine capacity *">
                <Input value={form.engine_capacity} onChange={(v) => set("engine_capacity", v)} placeholder="e.g. 1300 cc" />
              </Field>
              <Field label="Mileage (km) *">
                <Input value={form.mileage} onChange={(v) => set("mileage", v)} type="number" placeholder="45000" />
              </Field>
              <Field label="Transmission type *">
                <Select value={form.transmission} onChange={(v) => set("transmission", v)} options={TRANSMISSIONS} placeholder="Select transmission" />
              </Field>
              <Field label="Fuel type *">
                <Select value={form.fuel_type} onChange={(v) => set("fuel_type", v)} options={FUEL_TYPES} placeholder="Select fuel" />
              </Field>
              <Field label="Color *">
                <Input value={form.color} onChange={(v) => set("color", v)} placeholder="White" />
              </Field>
              <Field label="Engine no.">
                <Input value={form.engine_no} onChange={(v) => set("engine_no", v)} placeholder="Engine number" />
              </Field>
              <Field label="Registration no.">
                <Input value={form.registration_no} onChange={(v) => set("registration_no", v)} placeholder="e.g. ABC-123" />
              </Field>
              <Field label="Registered city *">
                <Input value={form.registered_city} onChange={(v) => set("registered_city", v)} placeholder="Rawalpindi" />
              </Field>
              <Field label="Location city *">
                <Input value={form.location} onChange={(v) => set("location", v)} placeholder="Where the car is" />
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
              <Field label="Inspection date *">
                <Input
                  value={notInspected ? "" : form.inspection_date}
                  onChange={(v) => set("inspection_date", v)}
                  type="date"
                  disabled={notInspected}
                />
                <label className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                  <input
                    type="checkbox"
                    checked={notInspected}
                    onChange={(e) => setNotInspected(e.target.checked)}
                    className="h-4 w-4 accent-[var(--primary)]"
                  />
                  Not inspected
                </label>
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

            {/* Safety */}
            <SectionTitle>Safety</SectionTitle>
            <Field label="Air bags available?">
              <div className="flex gap-2">
                {(["yes", "no"] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setAirbags(opt)}
                    className={`flex-1 rounded-xl border px-4 py-3 text-sm font-medium capitalize transition-colors ${
                      airbags === opt
                        ? "border-primary bg-primary/10 text-foreground"
                        : "border-border bg-background/40 text-muted-foreground hover:border-primary"
                    }`}
                  >
                    {opt === "yes" ? "Available" : "Not available"}
                  </button>
                ))}
              </div>
            </Field>

            {/* Condition summary */}
            <SectionTitle>Condition summary</SectionTitle>
            <p className="-mt-3 mb-4 text-xs text-muted-foreground">
              Rate what percent of each is working perfectly.
            </p>
            <div className="space-y-4">
              <Slider
                label="Overall rating"
                value={conditions.rating_overall}
                onChange={(v) => setConditions((c) => ({ ...c, rating_overall: v }))}
                highlight
              />
              {CONDITION_FIELDS.map((f) => (
                <Slider
                  key={f.key as string}
                  label={f.label}
                  value={conditions[f.key as string]}
                  onChange={(v) => setConditions((c) => ({ ...c, [f.key as string]: v }))}
                />
              ))}
            </div>

            {/* Contact */}
            <SectionTitle>Contact information</SectionTitle>
            <div className="grid gap-4 sm:grid-cols-2">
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

            <div className="mt-6 flex items-center justify-end gap-3">
              {uploadMsg && (
                <span className="mr-auto text-xs text-muted-foreground">{uploadMsg}</span>
              )}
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

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-4 mt-8 border-t border-border pt-6 text-sm font-semibold uppercase tracking-widest text-primary">
      {children}
    </h3>
  );
}

function Thumb({ url, onRemove }: { url: string; onRemove: () => void }) {
  return (
    <div className="group relative aspect-square overflow-hidden rounded-xl border border-border">
      <img src={url} alt="Car" className="h-full w-full object-cover" />
      <button
        type="button"
        onClick={onRemove}
        aria-label="Remove photo"
        className="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-background/80 text-foreground opacity-0 transition-opacity hover:text-destructive group-hover:opacity-100"
      >
        <Trash2 className="h-3.5 w-3.5" />
      </button>
    </div>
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

function Slider({
  label,
  value,
  onChange,
  highlight,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  highlight?: boolean;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className={highlight ? "font-semibold" : "text-muted-foreground"}>{label}</span>
        <span className={`font-semibold ${highlight ? "text-gradient" : "text-foreground"}`}>{value}%</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        step={5}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[var(--primary)]"
      />
    </div>
  );
}

function Input({
  value,
  onChange,
  type = "text",
  placeholder,
  disabled,
}: {
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  disabled?: boolean;
}) {
  return (
    <input
      type={type}
      value={value}
      placeholder={placeholder}
      disabled={disabled}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-xl border border-border bg-background/40 px-4 py-3 text-sm outline-none focus:border-primary disabled:opacity-50"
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
