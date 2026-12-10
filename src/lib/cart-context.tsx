"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export interface CartLaptop {
  id: string;
  title: string;
  slug: string;
  brandName: string;
  modelName: string;
  mrpPaise: number;
  sellingPricePaise: number;
  grade: string;
  warrantyMonths: number;
  imageUrl: string;
  processor: string;
  ramGb: number;
  storageGb: number;
}

export interface AppliedCoupon {
  code: string;
  discountValue: number;
  discountType: "FLAT" | "PERCENT";
  isPrepaidOnly: boolean;
}

interface CartContextType {
  cart: CartLaptop[];
  addToCart: (laptop: CartLaptop) => { success: boolean; message: string };
  removeFromCart: (laptopId: string) => void;
  clearCart: () => void;
  totalItems: number;
  subtotalPaise: number;
  discountPaise: number;
  shippingPaise: number;
  totalPaise: number;
  appliedCoupon: AppliedCoupon | null;
  applyCoupon: (coupon: AppliedCoupon) => void;
  removeCoupon: () => void;
  
  // Wishlist
  wishlist: string[];
  toggleWishlist: (laptopId: string) => void;
  isInWishlist: (laptopId: string) => boolean;

  // Comparison
  compareList: CartLaptop[];
  toggleCompare: (laptop: CartLaptop) => boolean;
  isInCompare: (laptopId: string) => boolean;
  clearCompare: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartLaptop[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<AppliedCoupon | null>(null);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [compareList, setCompareList] = useState<CartLaptop[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("neoatom_cart");
      if (savedCart) setCart(JSON.parse(savedCart));

      const savedCoupon = localStorage.getItem("neoatom_coupon");
      if (savedCoupon) setAppliedCoupon(JSON.parse(savedCoupon));

      const savedWishlist = localStorage.getItem("neoatom_wishlist");
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));

      const savedCompare = localStorage.getItem("neoatom_compare");
      if (savedCompare) setCompareList(JSON.parse(savedCompare));
    } catch {}
    setMounted(true);
  }, []);

  const saveCartToStorage = (updatedCart: CartLaptop[]) => {
    setCart(updatedCart);
    try {
      localStorage.setItem("neoatom_cart", JSON.stringify(updatedCart));
    } catch {}
  };

  const addToCart = (laptop: CartLaptop): { success: boolean; message: string } => {
    // Retail single-unit constraint
    const exists = cart.some((item) => item.id === laptop.id);
    if (exists) {
      return {
        success: false,
        message: "This refurbished laptop unit is already in your cart (single-unit retail limit).",
      };
    }
    const updated = [...cart, laptop];
    saveCartToStorage(updated);
    return { success: true, message: "Added to cart successfully!" };
  };

  const removeFromCart = (laptopId: string) => {
    const updated = cart.filter((item) => item.id !== laptopId);
    saveCartToStorage(updated);
  };

  const clearCart = () => {
    saveCartToStorage([]);
    setAppliedCoupon(null);
    try {
      localStorage.removeItem("neoatom_coupon");
    } catch {}
  };

  const applyCoupon = (coupon: AppliedCoupon) => {
    setAppliedCoupon(coupon);
    try {
      localStorage.setItem("neoatom_coupon", JSON.stringify(coupon));
    } catch {}
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    try {
      localStorage.removeItem("neoatom_coupon");
    } catch {}
  };

  const toggleWishlist = (laptopId: string) => {
    let updated: string[];
    if (wishlist.includes(laptopId)) {
      updated = wishlist.filter((id) => id !== laptopId);
    } else {
      updated = [...wishlist, laptopId];
    }
    setWishlist(updated);
    try {
      localStorage.setItem("neoatom_wishlist", JSON.stringify(updated));
    } catch {}
  };

  const isInWishlist = (laptopId: string) => wishlist.includes(laptopId);

  const toggleCompare = (laptop: CartLaptop): boolean => {
    const exists = compareList.some((c) => c.id === laptop.id);
    if (exists) {
      const updated = compareList.filter((c) => c.id !== laptop.id);
      setCompareList(updated);
      try {
        localStorage.setItem("neoatom_compare", JSON.stringify(updated));
      } catch {}
      return false;
    }
    if (compareList.length >= 4) {
      alert("You can compare up to 4 laptops at once.");
      return false;
    }
    const updated = [...compareList, laptop];
    setCompareList(updated);
    try {
      localStorage.setItem("neoatom_compare", JSON.stringify(updated));
    } catch {}
    return true;
  };

  const isInCompare = (laptopId: string) => compareList.some((c) => c.id === laptopId);

  const clearCompare = () => {
    setCompareList([]);
    try {
      localStorage.removeItem("neoatom_compare");
    } catch {}
  };

  // Calculations
  const subtotalPaise = cart.reduce((acc, item) => acc + item.sellingPricePaise, 0);
  let discountPaise = 0;
  if (appliedCoupon && subtotalPaise > 0) {
    if (appliedCoupon.discountType === "FLAT") {
      discountPaise = appliedCoupon.discountValue * 100;
    } else {
      discountPaise = Math.round((subtotalPaise * appliedCoupon.discountValue) / 100);
    }
  }
  // Standard free shipping
  const shippingPaise = 0;
  const totalPaise = Math.max(0, subtotalPaise - discountPaise + shippingPaise);

  return (
    <CartContext.Provider
      value={{
        cart: mounted ? cart : [],
        addToCart,
        removeFromCart,
        clearCart,
        totalItems: mounted ? cart.length : 0,
        subtotalPaise: mounted ? subtotalPaise : 0,
        discountPaise: mounted ? discountPaise : 0,
        shippingPaise: mounted ? shippingPaise : 0,
        totalPaise: mounted ? totalPaise : 0,
        appliedCoupon: mounted ? appliedCoupon : null,
        applyCoupon,
        removeCoupon,
        wishlist: mounted ? wishlist : [],
        toggleWishlist,
        isInWishlist,
        compareList: mounted ? compareList : [],
        toggleCompare,
        isInCompare,
        clearCompare,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
