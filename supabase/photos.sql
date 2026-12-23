-- ============================================================
-- Rizaabiii's World — Supabase photo setup
-- Project: https://gjnadnykqtmwhvddfngy.supabase.co
--
-- The polaroid gallery reads directly from the public "IMAGES"
-- storage bucket using the browser-safe publishable key.
-- Run this once in the SQL Editor to make sure the bucket is
-- public and readable. (Safe to re-run.)
-- ============================================================

update storage.buckets
  set public = true,
      allowed_mime_types = array['image/jpeg','image/png','image/webp','image/gif']
  where id = 'IMAGES';

drop policy if exists "Public can view polaroid photos" on storage.objects;
create policy "Public can view polaroid photos"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'IMAGES');

-- Add more photos any time:
-- Upload an image to the IMAGES bucket in Supabase Storage.
-- It appears in the website automatically on refresh.
-- Edit data.js -> photos.captions to give a new photo a caption.
