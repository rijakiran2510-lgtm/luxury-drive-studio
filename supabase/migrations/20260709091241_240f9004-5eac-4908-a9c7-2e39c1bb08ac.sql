-- Availability status enum
CREATE TYPE public.car_status AS ENUM ('available', 'reserved', 'sold');

-- Cars listings table
CREATE TABLE public.cars (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  brand text NOT NULL,
  model text NOT NULL,
  year integer NOT NULL,
  price numeric NOT NULL,
  category text,
  fuel_type text,
  transmission text,
  mileage integer,
  color text,
  description text,
  city text,
  image_url text,
  contact_name text NOT NULL,
  contact_phone text NOT NULL,
  contact_whatsapp text,
  contact_email text,
  status public.car_status NOT NULL DEFAULT 'available',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.cars TO authenticated;
GRANT SELECT ON public.cars TO anon;
GRANT ALL ON public.cars TO service_role;

ALTER TABLE public.cars ENABLE ROW LEVEL SECURITY;

-- Anyone can view available ads
CREATE POLICY "Available cars are viewable by everyone"
  ON public.cars FOR SELECT
  USING (status = 'available');

-- Owners can view all of their own ads (any status)
CREATE POLICY "Owners can view their own cars"
  ON public.cars FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Owners can create their own ads
CREATE POLICY "Owners can insert their own cars"
  ON public.cars FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Owners can update their own ads
CREATE POLICY "Owners can update their own cars"
  ON public.cars FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Owners can delete their own ads
CREATE POLICY "Owners can delete their own cars"
  ON public.cars FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Keep updated_at fresh
CREATE TRIGGER update_cars_updated_at
  BEFORE UPDATE ON public.cars
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();