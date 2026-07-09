-- Anyone can read car images (enables signed URL access for public listings)
CREATE POLICY "Car images are readable by everyone"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'car-images');

-- Authenticated users can upload into their own folder (first path segment = their uid)
CREATE POLICY "Users can upload their own car images"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'car-images'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Users can update their own car images"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'car-images'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Users can delete their own car images"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'car-images'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );