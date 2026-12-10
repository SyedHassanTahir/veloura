"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

export interface CartItem {
  id: string;
  name: string;
  image: string;
  price: number;
  weight?: number;
  quantity: number;
  giftWrapAvailable?: boolean;
  giftWrapPrice?: number;
  giftPackaging?: string | null;
  giftWrapped?: boolean;
  recipientName?: string;
  recipientMessage?: string;
}

interface StoreContextType {
  cart: CartItem[];
  wishlist: string[];

  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  updateCartQuantity: (
    id: string,
    quantity: number
  ) => void;
  updateCartGiftDetails: (
    id: string,
    details: Partial<
      Pick<
        CartItem,
        "giftWrapped" | "recipientName" | "recipientMessage"
      >
    >
  ) => void;

  toggleWishlist: (id: string) => void;

  clearCart: () => void;

  cartCount: number;
  wishlistCount: number;
}

const StoreContext =
  createContext<StoreContextType | null>(null);

const CART_STORAGE_KEY = "Royal Zahra-cart";
const WISHLIST_STORAGE_KEY = "Royal Zahra-wishlist";
const giftImageReplacements: Record<string, string> = {
  "/images/gifts/gift-placeholder.svg": "/images/gifts/gift-box-editorial.jpg",
  "/images/gifts/gift-hamper.jpg": "/images/gifts/chocolate-hamper.jpg",
  "/images/gifts/anniversary-gift.jpg": "/images/gifts/rose-gift-box.jpg",
  "/images/gifts/gift-wrapping.jpg": "/images/gifts/rose-gift-box.jpg",
  "/images/gifts/luxury-boxes.jpg": "/images/gifts/gift-box-editorial.jpg",
  "/placeholder-product.png": "/images/gifts/gift-box-editorial.jpg",
};

export function StoreProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load saved cart & wishlist
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      const savedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);

      if (savedCart) {
        const savedItems: CartItem[] = JSON.parse(savedCart);
        setCart(
          savedItems.map((item) => ({
            ...item,
            image: giftImageReplacements[item.image] ?? item.image,
          }))
        );
      }

      if (savedWishlist) {
        setWishlist(JSON.parse(savedWishlist));
      }
    } catch (error) {
      console.error(
        "Failed to load Royal Zahra store data:",
        error
      );
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save cart
  useEffect(() => {
    if (!isLoaded) return;

    localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify(cart)
    );
  }, [cart, isLoaded]);

  // Save wishlist
  useEffect(() => {
    if (!isLoaded) return;

    localStorage.setItem(
      WISHLIST_STORAGE_KEY,
      JSON.stringify(wishlist)
    );
  }, [wishlist, isLoaded]);

  // Add to Cart
  const addToCart = (item: CartItem) => {
    setCart((prev) => {
      const existing = prev.find(
        (product) => product.id === item.id
      );

      if (existing) {
        return prev.map((product) =>
          product.id === item.id
            ? {
                ...product,
              weight: item.weight ?? product.weight,
              giftWrapAvailable:
                item.giftWrapAvailable ?? product.giftWrapAvailable,
              giftWrapPrice: item.giftWrapPrice ?? product.giftWrapPrice,
              giftPackaging: item.giftPackaging ?? product.giftPackaging,
              giftWrapped: item.giftWrapped ?? product.giftWrapped,
              recipientName: item.recipientName ?? product.recipientName,
              recipientMessage:
                item.recipientMessage ?? product.recipientMessage,
                quantity:
                  product.quantity + item.quantity,
              }
            : product
        );
      }

      return [...prev, item];
    });
  };

  // Remove from Cart
  const removeFromCart = (id: string) => {
    setCart((prev) =>
      prev.filter(
        (product) => product.id !== id
      )
    );
  };

  // Update Quantity
  const updateCartQuantity = (
    id: string,
    quantity: number
  ) => {
    if (quantity < 1) return;

    setCart((prev) =>
      prev.map((product) =>
        product.id === id
          ? {
              ...product,
              quantity,
            }
          : product
      )
    );
  };

  const updateCartGiftDetails = (
    id: string,
    details: Partial<
      Pick<
        CartItem,
        "giftWrapped" | "recipientName" | "recipientMessage"
      >
    >
  ) => {
    setCart((prev) =>
      prev.map((product) =>
        product.id === id
          ? {
              ...product,
              ...details,
            }
          : product
      )
    );
  };

  // Wishlist
  const toggleWishlist = (id: string) => {
    setWishlist((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  // Clear Cart
  const clearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const wishlistCount = wishlist.length;

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,

        addToCart,
        removeFromCart,
        updateCartQuantity,
        updateCartGiftDetails,

        toggleWishlist,
        clearCart,

        cartCount,
        wishlistCount,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);

  if (!context) {
    throw new Error(
      "useStore must be used inside StoreProvider"
    );
  }

  return context;
}