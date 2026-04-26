import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { useTranslation } from "react-i18next";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import LanguageToggle from "./LanguageToggle";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const Header: React.FC = () => {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const { cartCount } = useCart();
  const [search, setSearch] = useState("");
  const [, navigate] = useLocation();
  const { toast } = useToast();
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/catalog?search=${encodeURIComponent(search)}`);
    } else {
      toast({
        description: "Please enter a search term",
      });
    }
  };
  
  const toggleCart = () => {
    const cartSidebar = document.getElementById('cart-sidebar');
    if (cartSidebar) {
      cartSidebar.classList.toggle('translate-x-full');
    }
  };
  
  const navLinks = [
    { name: t("navigation.home"), path: "/" },
    { name: t("navigation.categories"), path: "/catalog" },
    { name: t("navigation.newReleases"), path: "/new-releases" },
    { name: t("navigation.bestsellers"), path: "/bestsellers" },
    { name: t("navigation.specialOffers"), path: "/special-offers" },
    { name: t("navigation.contact"), path: "/contact" },
  ];
  
  const [currentPath] = useLocation();
  
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-3">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center mb-4 md:mb-0">
            <Link href="/">
              <a className="text-2xl font-serif font-bold text-primary mr-2">
                {t("site.name")}<span className="text-accent">Haven</span>
              </a>
            </Link>
            <div className="text-sm text-gray-500 font-arabic mr-2">{t("site.nameArabic")}</div>
          </div>
          
          <LanguageToggle className="absolute top-4 right-4" />
          
          <form onSubmit={handleSearch} className="w-full md:w-1/3 relative mb-4 md:mb-0">
            <Input
              type="text"
              placeholder={t("search.placeholder")}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Button 
              type="submit" 
              variant="ghost" 
              className="absolute right-2 top-1/2 transform -translate-y-1/2"
              size="icon"
            >
              <i className="fas fa-search text-gray-400"></i>
            </Button>
          </form>
          
          <div className="flex items-center space-x-4">
            <Link href="/favorites">
              <a className="text-primary hover:text-accent transition">
                <i className="far fa-heart"></i>
              </a>
            </Link>
            <div className="relative cursor-pointer" onClick={toggleCart}>
              <i className="fas fa-shopping-cart"></i>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-white rounded-full h-5 w-5 flex items-center justify-center text-xs">
                  {cartCount}
                </span>
              )}
            </div>
            <Link href="/account">
              <a className="text-primary hover:text-accent transition">
                <i className="far fa-user"></i>
              </a>
            </Link>
          </div>
        </div>
        
        <nav className="mt-4">
          <ul className={`flex flex-wrap justify-center md:justify-start ${isRTL ? 'space-x-reverse' : ''} space-x-6 text-sm`}>
            {navLinks.map((link, index) => (
              <li key={index}>
                <Link href={link.path}>
                  <a className={`hover:text-accent pb-1 ${currentPath === link.path ? 'border-b-2 border-accent' : ''}`}>
                    {link.name}
                  </a>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
