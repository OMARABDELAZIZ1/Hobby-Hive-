import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { useTranslation } from "react-i18next";
import { Badge } from "@/components/ui/badge";

interface Book {
  id: number;
  titleEn: string;
  titleAr: string;
  authorEn: string;
  authorAr: string;
  price: string;
  discountPrice?: string;
  coverImage: string;
  rating: string;
  isBestseller: number;
  isNew: number;
  isPopular: number;
  isFeatured: number;
}

interface BookCardProps {
  book: Book;
  className?: string;
}

const BookCard: React.FC<BookCardProps> = ({ book, className }) => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { addToCart, isLoading } = useCart();

  const title = language === "en" ? book.titleEn : book.titleAr;
  const author = language === "en" ? book.authorEn : book.authorAr;

  const renderBadge = () => {
    if (book.isNew) return <Badge className="bg-accent text-white">{t("book.new")}</Badge>;
    if (book.isBestseller) return <Badge className="bg-success text-white">{t("book.bestseller")}</Badge>;
    if (book.isPopular) return <Badge className="bg-secondary text-primary">{t("book.popular")}</Badge>;
    return null;
  };

  const handleAddToCart = () => {
    addToCart(book.id, 1);
  };

  return (
    <Card className={`overflow-hidden transition-transform duration-300 hover:translate-y-[-4px] hover:shadow-lg ${className}`}>
      <div 
        className="h-64 bg-cover bg-center" 
        style={{ backgroundImage: `url(${book.coverImage})` }}
      ></div>
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold font-serif">{title}</h3>
          {renderBadge()}
        </div>
        <p className="text-sm text-gray-600 mb-2">{author}</p>
        <div className="flex justify-between items-center mb-3">
          <div className="text-amber-500">
            {Array.from({ length: Math.floor(parseFloat(book.rating)) }).map((_, i) => (
              <i key={i} className="fas fa-star"></i>
            ))}
            {parseFloat(book.rating) % 1 >= 0.5 && <i className="fas fa-star-half-alt"></i>}
            <span className="text-gray-600 text-xs ml-1">{book.rating}</span>
          </div>
          <span className="font-bold text-primary">${book.price}</span>
        </div>
        <Button 
          className="w-full bg-primary hover:bg-gray-700 text-white" 
          onClick={handleAddToCart}
          disabled={isLoading}
        >
          {t("book.addToCart")}
        </Button>
      </CardContent>
    </Card>
  );
};

export default BookCard;
