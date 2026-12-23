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

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('VIDEOS', 'VIDEOS', true, 52428800,
        array['video/mp4','video/webm','video/quicktime','video/ogg'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can view polaroid photos" on storage.objects;
create policy "Public can view polaroid photos"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id in ('IMAGES', 'VIDEOS'));

-- Add more photos or videos any time:
-- Upload an image to the IMAGES bucket or a video to the VIDEOS bucket
-- in Supabase Storage. They appear in the website automatically on refresh.
-- Edit data.js -> photos.captions to give an item a caption.
