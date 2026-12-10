ALTER TABLE "Product"
ADD COLUMN "giftType" TEXT,
ADD COLUMN "occasion" TEXT;

CREATE INDEX "Product_giftType_idx" ON "Product"("giftType");
CREATE INDEX "Product_occasion_idx" ON "Product"("occasion");

INSERT INTO "Category"
  ("id", "name", "slug", "image", "description", "isActive", "isDeleted", "createdAt", "updatedAt")
VALUES
  ('90f70000-0000-4000-8000-000000000001', 'Birthday Gifts', 'birthday-gifts', '/images/categories/birthday.svg', 'Make their next birthday feel wonderfully personal.', TRUE, FALSE, NOW(), NOW()),
  ('90f70000-0000-4000-8000-000000000002', 'Anniversary Gifts', 'anniversary-gifts', '/images/categories/anniversary.svg', 'Thoughtful keepsakes for the moments you share.', TRUE, FALSE, NOW(), NOW()),
  ('90f70000-0000-4000-8000-000000000003', 'Wedding Gifts', 'wedding-gifts', '/images/categories/wedding.svg', 'Elegant gifts for a beautiful beginning.', TRUE, FALSE, NOW(), NOW()),
  ('90f70000-0000-4000-8000-000000000004', 'Gift Hampers', 'gift-hampers', '/images/categories/hampers.svg', 'A considered collection, beautifully brought together.', TRUE, FALSE, NOW(), NOW()),
  ('90f70000-0000-4000-8000-000000000005', 'Luxury Boxes', 'luxury-boxes', '/images/categories/luxury-boxes.svg', 'Distinctive presentation for meaningful surprises.', TRUE, FALSE, NOW(), NOW()),
  ('90f70000-0000-4000-8000-000000000006', 'Customized Gifts', 'customized-gifts', '/images/categories/customized.svg', 'Personal touches, made for someone special.', TRUE, FALSE, NOW(), NOW()),
  ('90f70000-0000-4000-8000-000000000007', 'Corporate Gifts', 'corporate-gifts', '/images/categories/corporate.svg', 'Memorable gestures for teams and valued clients.', TRUE, FALSE, NOW(), NOW())
ON CONFLICT DO NOTHING;
