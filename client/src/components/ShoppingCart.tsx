import React from "react";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

const ShoppingCart: React.FC = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { cartItems, cartTotal, isLoading, updateQuantity, removeFromCart } = useCart();
  
  const closeCart = () => {
    const cartSidebar = document.getElementById('cart-sidebar');
    if (cartSidebar) {
      cartSidebar.classList.add('translate-x-full');
    }
  };
  
  const continueShopping = () => {
    closeCart();
  };
  
  return (
    <div id="cart-sidebar" className="fixed top-0 right-0 h-full w-full md:w-96 bg-white shadow-xl transform translate-x-full transition-transform duration-300 z-50">
      <div className="p-6 h-full flex flex-col">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-serif font-bold">
            {t("cart.title")} ({cartItems.length})
          </h2>
          <button 
            className="text-gray-500 hover:text-gray-800"
            onClick={closeCart}
          >
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>
        
        <div className="overflow-y-auto flex-grow">
          {isLoading ? (
            Array(3).fill(0).map((_, i) => (
              <div key={i} className="flex border-b border-gray-200 py-4 items-start">
                <Skeleton className="w-16 h-24 rounded" />
                <div className="ml-4 flex-grow">
                  <Skeleton className="h-4 w-3/4 mb-2" />
                  <Skeleton className="h-3 w-1/2 mb-4" />
                  <div className="flex justify-between items-center">
                    <Skeleton className="h-6 w-24" />
                    <Skeleton className="h-4 w-16" />
                  </div>
                </div>
              </div>
            ))
          ) : cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-48">
              <i className="fas fa-shopping-cart text-4xl text-gray-300 mb-4"></i>
              <p className="text-gray-500">{t("cart.emptyMessage")}</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="flex border-b border-gray-200 py-4 items-start">
                <img 
                  src={item.book.coverImage} 
                  alt={language === "en" ? item.book.titleEn : item.book.titleAr} 
                  className="w-16 h-24 object-cover rounded" 
                />
                <div className="ml-4 flex-grow">
                  <h3 className="font-semibold font-serif">
                    {language === "en" ? item.book.titleEn : item.book.titleAr}
                  </h3>
                  <p className="text-sm text-gray-600 mb-1">
                    {language === "en" ? item.book.authorEn : item.book.authorAr}
                  </p>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <button 
                        className="w-6 h-6 border rounded-l text-sm"
                        onClick={() => item.quantity > 1 && updateQuantity(item.id, item.quantity - 1)}
                        disabled={isLoading}
                      >
                        -
                      </button>
                      <span className="w-8 h-6 border-t border-b flex items-center justify-center text-sm">
                        {item.quantity}
                      </span>
                      <button 
                        className="w-6 h-6 border rounded-r text-sm"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        disabled={isLoading}
                      >
                        +
                      </button>
                    </div>
                    <span className="font-bold">${item.book.price}</span>
                  </div>
                </div>
                <button 
                  className="ml-2 text-gray-400 hover:text-red-500"
                  onClick={() => removeFromCart(item.id)}
                  disabled={isLoading}
                >
                  <i className="fas fa-trash-alt"></i>
                </button>
              </div>
            ))
          )}
        </div>
        
        <div className="mt-auto pt-6 border-t border-gray-200">
          <div className="flex justify-between mb-4">
            <span className="font-semibold">{t("cart.subtotal")}</span>
            <span className="font-bold">${cartTotal.toFixed(2)}</span>
          </div>
          <Link href="/checkout">
            <Button
              className="w-full bg-accent hover:bg-yellow-700 text-white"
              disabled={cartItems.length === 0 || isLoading}
              onClick={closeCart}
            >
              {t("cart.checkout")}
            </Button>
          </Link>
          <Button
            variant="ghost"
            className="w-full mt-3 text-primary hover:text-accent"
            onClick={continueShopping}
          >
            {t("cart.continueShopping")}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;
