import React, { createContext, useState, useContext, useEffect } from "react";
import { apiRequest } from "@/lib/queryClient";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface CartItem {
  id: number;
  userId: string;
  bookId: number;
  quantity: number;
  book: {
    id: number;
    titleEn: string;
    titleAr: string;
    authorEn: string;
    authorAr: string;
    price: string;
    coverImage: string;
  };
}

interface CartContextType {
  cartItems: CartItem[];
  cartCount: number;
  cartTotal: number;
  isLoading: boolean;
  addToCart: (bookId: number, quantity: number) => Promise<void>;
  updateQuantity: (itemId: number, quantity: number) => Promise<void>;
  removeFromCart: (itemId: number) => Promise<void>;
  clearCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType>({
  cartItems: [],
  cartCount: 0,
  cartTotal: 0,
  isLoading: false,
  addToCart: async () => {},
  updateQuantity: async () => {},
  removeFromCart: async () => {},
  clearCart: async () => {},
});

export const useCart = () => useContext(CartContext);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  
  // For simplicity, we'll use a fixed userId for this demo
  const userId = "guest-user";
  
  const fetchCart = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/cart/${userId}`);
      if (!response.ok) throw new Error("Failed to fetch cart");
      const data = await response.json();
      setCartItems(data);
    } catch (error) {
      console.error("Error fetching cart:", error);
      toast({
        title: "Error",
        description: "Failed to load your cart. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  useEffect(() => {
    fetchCart();
  }, []);
  
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  
  const cartTotal = cartItems.reduce(
    (total, item) => total + item.quantity * parseFloat(item.book.price),
    0
  );
  
  const addToCart = async (bookId: number, quantity: number) => {
    setIsLoading(true);
    try {
      await apiRequest("POST", "/api/cart", {
        userId,
        bookId,
        quantity,
      });
      
      await queryClient.invalidateQueries({ queryKey: [`/api/cart/${userId}`] });
      await fetchCart();
      
      toast({
        title: "Added to cart",
        description: "The book has been added to your cart.",
      });
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast({
        title: "Error",
        description: "Failed to add the book to your cart. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const updateQuantity = async (itemId: number, quantity: number) => {
    setIsLoading(true);
    try {
      await apiRequest("PATCH", `/api/cart/${itemId}`, { quantity });
      await queryClient.invalidateQueries({ queryKey: [`/api/cart/${userId}`] });
      await fetchCart();
    } catch (error) {
      console.error("Error updating quantity:", error);
      toast({
        title: "Error",
        description: "Failed to update quantity. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const removeFromCart = async (itemId: number) => {
    setIsLoading(true);
    try {
      await apiRequest("DELETE", `/api/cart/${itemId}`, undefined);
      await queryClient.invalidateQueries({ queryKey: [`/api/cart/${userId}`] });
      await fetchCart();
      
      toast({
        title: "Removed from cart",
        description: "The book has been removed from your cart.",
      });
    } catch (error) {
      console.error("Error removing from cart:", error);
      toast({
        title: "Error",
        description: "Failed to remove the book from your cart. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const clearCart = async () => {
    setIsLoading(true);
    try {
      await apiRequest("DELETE", `/api/cart/user/${userId}`, undefined);
      await queryClient.invalidateQueries({ queryKey: [`/api/cart/${userId}`] });
      await fetchCart();
    } catch (error) {
      console.error("Error clearing cart:", error);
      toast({
        title: "Error",
        description: "Failed to clear your cart. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartTotal,
        isLoading,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
