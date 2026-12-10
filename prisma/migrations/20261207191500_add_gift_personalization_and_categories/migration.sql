ALTER TABLE "Product"
ADD COLUMN "giftWrapAvailable" BOOLEAN NOT NULL DEFAULT FALSE,
ADD COLUMN "giftWrapPrice" DOUBLE PRECISION NOT NULL DEFAULT 0,
ADD COLUMN "giftPackaging" TEXT,
ADD COLUMN "isTrending" BOOLEAN NOT NULL DEFAULT FALSE,
ADD COLUMN "isBestSeller" BOOLEAN NOT NULL DEFAULT FALSE;

CREATE INDEX "Product_isTrending_idx" ON "Product"("isTrending");
CREATE INDEX "Product_isBestSeller_idx" ON "Product"("isBestSeller");

ALTER TABLE "Order"
ADD COLUMN "giftWrapTotal" DOUBLE PRECISION NOT NULL DEFAULT 0;

ALTER TABLE "OrderItem"
ADD COLUMN "giftWrapped" BOOLEAN NOT NULL DEFAULT FALSE,
ADD COLUMN "giftWrapFee" DOUBLE PRECISION NOT NULL DEFAULT 0,
ADD COLUMN "recipientName" TEXT,
ADD COLUMN "recipientMessage" TEXT;

UPDATE "ProductImage"
SET "imageUrl" = CASE "imageUrl"
  WHEN '/images/gifts/gift-placeholder.svg' THEN '/images/gifts/gift-box-editorial.jpg'
  WHEN '/images/gifts/gift-hamper.jpg' THEN '/images/gifts/chocolate-hamper.jpg'
  WHEN '/images/gifts/anniversary-gift.jpg' THEN '/images/gifts/rose-gift-box.jpg'
  WHEN '/images/gifts/gift-wrapping.jpg' THEN '/images/gifts/rose-gift-box.jpg'
  WHEN '/images/gifts/luxury-boxes.jpg' THEN '/images/gifts/gift-box-editorial.jpg'
  ELSE "imageUrl"
END
WHERE "imageUrl" IN (
  '/images/gifts/gift-placeholder.svg',
  '/images/gifts/gift-hamper.jpg',
  '/images/gifts/anniversary-gift.jpg',
  '/images/gifts/gift-wrapping.jpg',
  '/images/gifts/luxury-boxes.jpg'
);

UPDATE "OrderItem"
SET "image" = CASE "image"
  WHEN '/images/gifts/gift-placeholder.svg' THEN '/images/gifts/gift-box-editorial.jpg'
  WHEN '/placeholder-product.png' THEN '/images/gifts/gift-box-editorial.jpg'
  WHEN '/images/gifts/gift-hamper.jpg' THEN '/images/gifts/chocolate-hamper.jpg'
  WHEN '/images/gifts/anniversary-gift.jpg' THEN '/images/gifts/rose-gift-box.jpg'
  WHEN '/images/gifts/gift-wrapping.jpg' THEN '/images/gifts/rose-gift-box.jpg'
  WHEN '/images/gifts/luxury-boxes.jpg' THEN '/images/gifts/gift-box-editorial.jpg'
  ELSE "image"
END
WHERE "image" IN (
  '/images/gifts/gift-placeholder.svg',
  '/placeholder-product.png',
  '/images/gifts/gift-hamper.jpg',
  '/images/gifts/anniversary-gift.jpg',
  '/images/gifts/gift-wrapping.jpg',
  '/images/gifts/luxury-boxes.jpg'
);

INSERT INTO "Category"
  ("id", "name", "slug", "image", "description", "isActive", "isDeleted", "createdAt", "updatedAt")
VALUES
  ('90f70000-0000-4000-8000-000000000001', 'Birthday Gifts', 'birthday-gifts', '/images/gifts/gift-box-editorial.jpg', 'Make their next birthday feel wonderfully personal.', TRUE, FALSE, NOW(), NOW()),
  ('90f70000-0000-4000-8000-000000000002', 'Anniversary Gifts', 'anniversary-gifts', '/images/gifts/rose-gift-box.jpg', 'Thoughtful keepsakes for the moments you share.', TRUE, FALSE, NOW(), NOW()),
  ('90f70000-0000-4000-8000-000000000003', 'Wedding Gifts', 'wedding-gifts', '/images/gifts/rose-gift-box.jpg', 'Elegant gifts for a beautiful beginning.', TRUE, FALSE, NOW(), NOW()),
  ('90f70000-0000-4000-8000-000000000004', 'Gift Hampers', 'gift-hampers', '/images/gifts/chocolate-hamper.jpg', 'A considered collection, beautifully brought together.', TRUE, FALSE, NOW(), NOW()),
  ('90f70000-0000-4000-8000-000000000005', 'Luxury Gift Boxes', 'luxury-boxes', '/images/gifts/gift-box-editorial.jpg', 'Distinctive presentation for meaningful surprises.', TRUE, FALSE, NOW(), NOW()),
  ('90f70000-0000-4000-8000-000000000006', 'Customized Gifts', 'customized-gifts', '/images/gifts/gift-box-editorial.jpg', 'Personal touches, made for someone special.', TRUE, FALSE, NOW(), NOW()),
  ('90f70000-0000-4000-8000-000000000007', 'Corporate Gifts', 'corporate-gifts', '/images/gifts/gift-box-editorial.jpg', 'Memorable gestures for teams and valued clients.', TRUE, FALSE, NOW(), NOW()),
  ('91f70000-0000-4000-8000-000000000008', 'Gift Baskets', 'gift-baskets', '/images/gifts/chocolate-hamper.jpg', 'Thoughtful assortments, arranged and ready to delight.', TRUE, FALSE, NOW(), NOW()),
  ('91f70000-0000-4000-8000-000000000009', 'Flowers', 'flowers', '/images/gifts/rose-gift-box.jpg', 'A graceful gesture for the moments that matter.', TRUE, FALSE, NOW(), NOW()),
  ('91f70000-0000-4000-8000-000000000010', 'Chocolate Gifts', 'chocolate-gifts', '/images/gifts/chocolate-hamper.jpg', 'A beautifully presented treat for every occasion.', TRUE, FALSE, NOW(), NOW()),
  ('91f70000-0000-4000-8000-000000000011', 'Baby Gifts', 'baby-gifts', '/images/gifts/baby-gifts.jpg', 'Welcome a little one with a keepsake made to treasure.', TRUE, FALSE, NOW(), NOW()),
  ('91f70000-0000-4000-8000-000000000012', 'Seasonal Gifts', 'seasonal-gifts', '/images/gifts/gift-box-editorial.jpg', 'Celebrate the season with something thoughtfully chosen.', TRUE, FALSE, NOW(), NOW())
ON CONFLICT ("slug") DO UPDATE SET
  "name" = EXCLUDED."name",
  "image" = EXCLUDED."image",
  "description" = EXCLUDED."description",
  "isActive" = TRUE,
  "isDeleted" = FALSE,
  "updatedAt" = NOW();
