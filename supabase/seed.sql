-- Run AFTER schema.sql in Supabase SQL Editor
-- Dashboard → SQL → New query → paste schema.sql then this file

truncate table public.order_items, public.orders, public.products restart identity cascade;

insert into public.products (
  id, slug, sku, index_label, name, category, material, finish, color,
  price_inr, compare_at_price_inr, description_short, description_long,
  height_cm, diameter_cm, weight_kg, drainage_hole, placement,
  stock_quantity, featured, bestseller, vibe, image_url, images,
  box_length_cm, box_width_cm, box_height_cm, is_active
) values
(
  '11111111-1111-1111-1111-111111111101', 'terra-planter', 'IMP-TERRA-01', '01', 'Terra Planter',
  'Planter', 'Stoneware ceramic', 'Matte terracotta', 'Warm earth', 2499, null,
  'A grounded vessel with soft curves and a matte terracotta finish.',
  'The Terra Planter is shaped for rooted calm — wide at the base, gentle at the lip.',
  18, 16, 1.8, true, 'indoor', 12, true, true, 'Wide base, calm presence',
  'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=1000&q=80', '{}',
  22, 22, 24, true
),
(
  '11111111-1111-1111-1111-111111111102', 'ora-vessel', 'IMP-ORA-01', '02', 'Ora Vessel',
  'Planter', 'Wheel-thrown stoneware', 'Unglazed exterior', 'Natural sand', 3299, null,
  'Tall silhouette with a quiet, sculptural presence.',
  'Ora rises vertically — designed for corners, entryways, and reading chairs.',
  28, 14, 2.4, true, 'indoor', 8, true, true, 'Vertical, sculptural form',
  'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=1000&q=80', '{}',
  20, 20, 34, true
),
(
  '11111111-1111-1111-1111-111111111103', 'onda-planter', 'IMP-ONDA-01', '03', 'Onda Planter',
  'Planter', 'Sculpted ceramic', 'Satin charcoal', 'Charcoal', 4199, 4599,
  'Organic waves in a deep charcoal satin glaze.',
  'Onda catches light along its curved ridges. A statement piece for shelves and side tables.',
  22, 20, 2.1, true, 'indoor', 6, true, true, 'Light-catching ridges',
  'https://images.unsplash.com/photo-1631679706908-411a78024e47?w=1000&q=80', '{}',
  26, 26, 28, true
),
(
  '11111111-1111-1111-1111-111111111104', 'luna-bowl', 'IMP-LUNA-01', '04', 'Luna Bowl',
  'Planter', 'Glazed porcelain', 'Soft ivory glaze', 'Ivory', 1899, null,
  'Low, wide form — ideal for succulents and trailing greens.',
  'Luna sits close to the surface it rests on. A wide bowl planter in soft ivory porcelain glaze.',
  12, 22, 1.2, true, 'both', 15, true, false, 'Low profile, trailing greens',
  'https://images.unsplash.com/photo-1565389023419-8bd32607ac72?w=1000&q=80', '{}',
  28, 28, 18, true
),
(
  '11111111-1111-1111-1111-111111111105', 'sage-cylinder', 'IMP-SAGE-01', '05', 'Sage Cylinder',
  'Planter', 'Stoneware ceramic', 'Matte sage', 'Sage green', 2199, null,
  'Clean cylinder form in a muted sage matte glaze.',
  'Sage is restraint made physical — a straight cylinder with a matte sage finish.',
  20, 15, 1.6, true, 'indoor', 10, false, false, null,
  'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=1000&q=80', '{}',
  20, 20, 26, true
),
(
  '11111111-1111-1111-1111-111111111106', 'arka-urn', 'IMP-ARKA-01', '06', 'Arka Urn',
  'Planter', 'Terracotta', 'Raw terracotta', 'Rust', 2799, null,
  'Classical urn silhouette in raw terracotta.',
  'Arka references classical forms without ornament. Raw terracotta, unglazed, breathable.',
  24, 18, 2.0, true, 'both', 9, false, false, null,
  'https://images.unsplash.com/photo-1572688484438-313a6e19c672?w=1000&q=80', '{}',
  24, 24, 30, true
),
(
  '11111111-1111-1111-1111-111111111107', 'mehra-pot', 'IMP-MEHRA-01', '07', 'Mehra Pot',
  'Planter', 'Stoneware ceramic', 'Speckled white', 'Speckled white', 1599, null,
  'Compact pot with a speckled white glaze.',
  'Mehra is the smallest gesture in the collection. Suited for desks and windowsills.',
  14, 13, 0.9, true, 'indoor', 20, false, false, null,
  'https://images.unsplash.com/photo-1459411552885-abecd8d2b7ab?w=1000&q=80', '{}',
  18, 18, 20, true
),
(
  '11111111-1111-1111-1111-111111111108', 'noor-vessel', 'IMP-NOOR-01', '08', 'Noor Vessel',
  'Planter', 'Glazed ceramic', 'Gloss sand', 'Sand', 3499, null,
  'Rounded shoulders and a gloss sand glaze.',
  'Noor means light — rounded shoulders, gloss sand glaze, generous opening.',
  26, 22, 2.8, true, 'indoor', 5, false, false, null,
  'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=1000&q=80', '{}',
  28, 28, 32, true
),
(
  '11111111-1111-1111-1111-111111111109', 'kora-basin', 'IMP-KORA-01', '09', 'Kora Basin',
  'Planter', 'Stoneware ceramic', 'Matte charcoal', 'Charcoal', 2999, null,
  'Wide basin form in matte charcoal.',
  'Kora spreads horizontally. A wide basin planter for statement greenery.',
  16, 28, 3.2, true, 'indoor', 4, false, false, null,
  'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=1000&q=80', '{}',
  34, 34, 22, true
),
(
  '11111111-1111-1111-1111-111111111110', 'vana-planter', 'IMP-VANA-01', '10', 'Vana Planter',
  'Planter', 'Terracotta', 'Weathered clay', 'Clay', 1299, null,
  'Entry-level planter in weathered clay.',
  'Vana is where the collection begins. Weathered clay terracotta, versatile size.',
  15, 14, 1.0, true, 'both', 24, false, false, null,
  'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1000&q=80', '{}',
  18, 18, 20, true
);
