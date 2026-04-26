import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import { useLanguage } from "@/context/LanguageContext";
import ShoppingCart from "./ShoppingCart";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { isRTL } = useLanguage();

  return (
    <div className={`bg-paper text-primary min-h-screen flex flex-col ${isRTL ? 'rtl' : 'ltr'}`}>
      <Header />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
      <ShoppingCart />
    </div>
  );
};

export default Layout;
