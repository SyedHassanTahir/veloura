UPDATE "Category"
SET
  "isActive" = FALSE,
  "isDeleted" = TRUE,
  "updatedAt" = NOW()
WHERE "slug" IN (
  'perfume',
  'perfumes',
  'jewelry',
  'bags',
  'makeup',
  'body-spray',
  'attar'
);
