export const giftTypes = [
  "Gift Bags",
  "Gift Boxes",
  "Gift Baskets",
  "Anniversary Gifts",
  "Birthday Gifts",
  "Wedding Gifts",
  "Customized Gifts",
  "Couple Gifts",
  "Luxury Hampers",
  "Corporate Gifts",
  "Accessories",
  "Flowers",
  "Chocolate Gifts",
  "Baby Gifts",
  "Seasonal Gifts",
] as const;

export type GiftType = (typeof giftTypes)[number];

export const giftOccasions = [
  "Birthday",
  "Anniversary",
  "Wedding",
  "Couple",
  "Corporate",
  "Congratulations",
  "Thank You",
  "Mother's Day",
  "Father's Day",
  "Baby Shower",
  "Valentine's Day",
  "Graduation",
  "Eid",
  "Seasonal",
  "Other",
] as const;

export type GiftOccasion = (typeof giftOccasions)[number];

export function isGiftType(value: unknown): value is GiftType {
  return typeof value === "string" && giftTypes.some((giftType) => giftType === value);
}

export function isGiftOccasion(value: unknown): value is GiftOccasion {
  return (
    typeof value === "string" &&
    giftOccasions.some((occasion) => occasion === value)
  );
}

export const giftCategories = [
  {
    name: "Birthday Gifts",
    slug: "birthday-gifts",
    description: "Make their next birthday feel wonderfully personal.",
    image: "/images/gifts/birthday-balloons.jpg",
    filterKey: "occasion",
    filterValue: "Birthday",
  },
  {
    name: "Anniversary Gifts",
    slug: "anniversary-gifts",
    description: "Thoughtful keepsakes for the moments you share.",
    image: "/images/gifts/rose-gift-box.jpg",
    filterKey: "occasion",
    filterValue: "Anniversary",
  },
  {
    name: "Wedding Gifts",
    slug: "wedding-gifts",
    description: "Elegant gifts for a beautiful beginning.",
    image: "/images/gifts/wedding-flowers.jpg",
    filterKey: "occasion",
    filterValue: "Wedding",
  },
  {
    name: "Gift Hampers",
    slug: "gift-hampers",
    description: "A considered collection, beautifully brought together.",
    image: "/images/gifts/chocolate-hamper.jpg",
    filterKey: "giftType",
    filterValue: "Luxury Hampers",
  },
  {
    name: "Gift Baskets",
    slug: "gift-baskets",
    description: "Thoughtful assortments, arranged and ready to delight.",
    image: "/images/gifts/basket-hamper.jpg",
    filterKey: "giftType",
    filterValue: "Gift Baskets",
  },
  {
    name: "Flowers",
    slug: "flowers",
    description: "A graceful gesture for the moments that matter.",
    image: "/images/gifts/floral-gift-box.jpg",
    filterKey: "giftType",
    filterValue: "Flowers",
  },
  {
    name: "Corporate Gifts",
    slug: "corporate-gifts",
    description: "Memorable gestures for teams and valued clients.",
    image: "/images/gifts/corporate-gifts.jpg",
    filterKey: "giftType",
    filterValue: "Corporate Gifts",
  },
  {
    name: "Chocolate Gifts",
    slug: "chocolate-gifts",
    description: "A beautifully presented treat for every occasion.",
    image: "/images/gifts/chocolate-gift.jpg",
    filterKey: "giftType",
    filterValue: "Chocolate Gifts",
  },
  {
    name: "Baby Gifts",
    slug: "baby-gifts",
    description: "Welcome a little one with a keepsake made to treasure.",
    image: "/images/gifts/baby-gifts.jpg",
    filterKey: "giftType",
    filterValue: "Baby Gifts",
  },
  {
    name: "Luxury Gift Boxes",
    slug: "luxury-boxes",
    description: "Distinctive presentation for meaningful surprises.",
    image: "/images/gifts/gift-box-editorial.jpg",
    filterKey: "giftType",
    filterValue: "Gift Boxes",
  },
  {
    name: "Customized Gifts",
    slug: "customized-gifts",
    description: "Personal touches, made for someone special.",
    image: "/images/gifts/custom-gift-wrap.jpg",
    filterKey: "giftType",
    filterValue: "Customized Gifts",
  },
  {
    name: "Seasonal Gifts",
    slug: "seasonal-gifts",
    description: "Celebrate the season with something thoughtfully chosen.",
    image: "/images/gifts/gift-box-editorial.jpg",
    filterKey: "giftType",
    filterValue: "Seasonal Gifts",
  },
] as const;
