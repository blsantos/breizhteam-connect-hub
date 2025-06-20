
-- Create venues table to store meeting locations
CREATE TABLE public.venues (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  description text,
  address text NOT NULL,
  city text NOT NULL,
  postal_code text,
  phone text,
  email text,
  website text,
  capacity integer,
  amenities text[], -- Array of amenities (WiFi, parking, etc.)
  image_url text,
  host_id uuid REFERENCES public.profiles(id),
  status text DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'pending')),
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.venues ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Everyone can view active venues" 
  ON public.venues 
  FOR SELECT 
  USING (status = 'active');

CREATE POLICY "Hosts can manage their venues" 
  ON public.venues 
  FOR ALL 
  USING (host_id = auth.uid());

CREATE POLICY "Admins can manage all venues" 
  ON public.venues 
  FOR ALL 
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_venues_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for updated_at
CREATE TRIGGER update_venues_updated_at
  BEFORE UPDATE ON public.venues
  FOR EACH ROW
  EXECUTE FUNCTION public.update_venues_updated_at();
