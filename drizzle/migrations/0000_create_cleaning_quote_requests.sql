CREATE TABLE public.quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL CHECK (char_length(btrim(full_name)) BETWEEN 2 AND 120),
  email text NOT NULL CHECK (char_length(email) <= 254 AND email ~* '^[A-Z0-9._%+\-]+@[A-Z0-9.\-]+\.[A-Z]{2,}$'),
  phone text NOT NULL CHECK (char_length(btrim(phone)) BETWEEN 6 AND 40),
  service_required text NOT NULL CHECK (service_required IN ('Residential Cleaning', 'Commercial Cleaning', 'Office Cleaning', 'Deep Cleaning', 'Kitchen & Bathroom Cleaning', 'General Cleaning')),
  property_type text NOT NULL CHECK (property_type IN ('Residential', 'Commercial', 'Office', 'Other')),
  address text NOT NULL CHECK (char_length(btrim(address)) BETWEEN 5 AND 300),
  message text NOT NULL DEFAULT '' CHECK (char_length(message) <= 2000),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.quote_requests TO anon;
GRANT ALL ON public.quote_requests TO service_role;
ALTER TABLE public.quote_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors can submit valid quote requests"
  ON public.quote_requests FOR INSERT TO anon
  WITH CHECK (
    char_length(btrim(full_name)) BETWEEN 2 AND 120
    AND char_length(email) <= 254
    AND email ~* '^[A-Z0-9._%+\-]+@[A-Z0-9.\-]+\.[A-Z]{2,}$'
    AND char_length(btrim(phone)) BETWEEN 6 AND 40
    AND service_required IN ('Residential Cleaning', 'Commercial Cleaning', 'Office Cleaning', 'Deep Cleaning', 'Kitchen & Bathroom Cleaning', 'General Cleaning')
    AND property_type IN ('Residential', 'Commercial', 'Office', 'Other')
    AND char_length(btrim(address)) BETWEEN 5 AND 300
    AND char_length(message) <= 2000
  );