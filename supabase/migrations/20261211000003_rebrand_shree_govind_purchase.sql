-- =============================================================================
-- Safe Rebranding Migration: Giftolux -> SHREE GOVIND PURCHASE
-- Preserves all existing products, customer accounts, orders, cart items,
-- wishlists, support inquiries, newsletter subscribers, and RLS policies.
-- =============================================================================

-- 1. Update customer-facing brand references and SKU prefix in existing catalog products
update public.products
set
  sku = replace(sku, 'GLX-', 'SGP-'),
  seo_title = case
    when seo_title is not null then replace(seo_title, 'Giftolux', 'SHREE GOVIND PURCHASE')
    else null
  end,
  seo_description = case
    when seo_description is not null then replace(seo_description, 'Giftolux', 'SHREE GOVIND PURCHASE')
    else null
  end,
  description = replace(description, 'Giftolux', 'SHREE GOVIND PURCHASE'),
  care_instructions = replace(care_instructions, 'Giftolux', 'SHREE GOVIND PURCHASE'),
  specifications = replace(specifications::text, 'Giftolux', 'SHREE GOVIND PURCHASE')::jsonb
where
  sku like 'GLX-%'
  or coalesce(seo_title, '') like '%Giftolux%'
  or coalesce(seo_description, '') like '%Giftolux%'
  or description like '%Giftolux%'
  or care_instructions like '%Giftolux%'
  or specifications::text like '%Giftolux%';

-- 2. Add SGP10 privilege code and retire customer-facing GIFTOLUX10 without deleting data
insert into public.coupons (code, discount_type, value, min_order_amount, description, active)
values ('SGP10', 'percentage', 10, 120, '10% welcome privilege on orders over £120', true)
on conflict (code) do update
  set discount_type = excluded.discount_type,
      value = excluded.value,
      min_order_amount = excluded.min_order_amount,
      description = excluded.description,
      active = true;

update public.coupons
set active = false
where code = 'GIFTOLUX10';
