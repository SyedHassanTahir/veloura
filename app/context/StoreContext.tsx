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
  quantity: number;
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

  toggleWishlist: (id: string) => void;

  clearCart: () => void;

  cartCount: number;
  wishlistCount: number;
}

const StoreContext =
  createContext<StoreContextType | null>(null);

const CART_STORAGE_KEY = "Royal Zahra-cart";
const WISHLIST_STORAGE_KEY = "Royal Zahra-wishlist";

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
        setCart(JSON.parse(savedCart));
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