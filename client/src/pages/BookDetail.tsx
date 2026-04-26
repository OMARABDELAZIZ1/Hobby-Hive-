import React, { useState } from "react";
import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";

const BookDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { addToCart, isLoading: cartLoading } = useCart();
  const [quantity, setQuantity] = useState(1);
  const { toast } = useToast();
  
  const { data: book, isLoading } = useQuery({
    queryKey: [`/api/books/${id}`],
  });
  
  const { data: category } = useQuery({
    queryKey: [`/api/categories/${book?.categoryId}`],
    enabled: !!book?.categoryId,
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-full md:w-1/3">
            <Skeleton className="w-full h-96 rounded-lg" />
          </div>
          <div className="w-full md:w-2/3">
            <Skeleton className="h-12 w-3/4 mb-4" />
            <Skeleton className="h-6 w-1/2 mb-6" />
            <div className="flex items-center mb-4">
              <Skeleton className="h-6 w-24 mr-2" />
              <Skeleton className="h-6 w-24" />
            </div>
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-3/4 mb-8" />
            <div className="flex items-center space-x-4 mb-6">
              <Skeleton className="h-10 w-32" />
              <Skeleton className="h-10 w-40" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-serif font-bold mb-4">Book Not Found</h1>
        <p className="mb-8">Sorry, the book you're looking for doesn't exist.</p>
        <Button onClick={() => window.history.back()}>Go Back</Button>
      </div>
    );
  }

  const title = language === "en" ? book.titleEn : book.titleAr;
  const author = language === "en" ? book.authorEn : book.authorAr;
  const description = language === "en" ? book.descriptionEn : book.descriptionAr;
  const categoryName = category ? (language === "en" ? category.nameEn : category.nameAr) : "";
  
  const renderBadge = () => {
    if (book.isNew) return <Badge className="bg-accent text-white">{t("book.new")}</Badge>;
    if (book.isBestseller) return <Badge className="bg-success text-white">{t("book.bestseller")}</Badge>;
    if (book.isPopular) return <Badge className="bg-secondary text-primary">{t("book.popular")}</Badge>;
    return null;
  };

  const handleAddToCart = () => {
    addToCart(book.id, quantity).then(() => {
      toast({
        title: "Added to cart",
        description: `${title} has been added to your cart.`,
      });
    });
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const increaseQuantity = () => {
    if (quantity < book.stock) {
      setQuantity(quantity + 1);
    } else {
      toast({
        description: "Cannot add more of this item - stock limit reached",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Book Cover */}
        <div className="w-full md:w-1/3">
          <div 
            className="w-full h-96 bg-cover bg-center rounded-lg shadow-lg" 
            style={{ backgroundImage: `url(${book.coverImage})` }}
          ></div>
        </div>
        
        {/* Book Details */}
        <div className="w-full md:w-2/3">
          <div className="flex items-start justify-between mb-2">
            <h1 className="text-3xl font-serif font-bold">{title}</h1>
            {renderBadge()}
          </div>
          
          <h2 className="text-xl text-gray-600 mb-4">{author}</h2>
          
          <div className="flex items-center mb-4">
            <div className="text-amber-500 mr-4">
              {Array.from({ length: Math.floor(parseFloat(book.rating)) }).map((_, i) => (
                <i key={i} className="fas fa-star"></i>
              ))}
              {parseFloat(book.rating) % 1 >= 0.5 && <i className="fas fa-star-half-alt"></i>}
              <span className="text-gray-600 text-sm ml-1">{book.rating}</span>
            </div>
            
            <span className="font-bold text-xl text-primary">${book.price}</span>
            {book.discountPrice && (
              <span className="text-gray-400 line-through ml-2">${book.discountPrice}</span>
            )}
          </div>
          
          <p className="text-gray-700 mb-6">{description}</p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
            <div>
              <h3 className="text-sm font-semibold text-gray-500">{t("book.category")}</h3>
              <p>{categoryName}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-500">{t("book.published")}</h3>
              <p>{format(new Date(book.publishDate), "MMMM d, yyyy")}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-500">{t("book.quantity")}</h3>
              <p>{book.stock > 0 ? `${book.stock} in stock` : "Out of stock"}</p>
            </div>
          </div>
          
          <Separator className="my-6" />
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex items-center border rounded-md">
              <button 
                className="px-3 py-2 border-r"
                onClick={decreaseQuantity}
                disabled={quantity <= 1 || book.stock <= 0}
              >
                <i className="fas fa-minus text-gray-500"></i>
              </button>
              <span className="px-4 py-2">{quantity}</span>
              <button 
                className="px-3 py-2 border-l"
                onClick={increaseQuantity}
                disabled={quantity >= book.stock}
              >
                <i className="fas fa-plus text-gray-500"></i>
              </button>
            </div>
            
            <Button 
              className="bg-accent hover:bg-yellow-700 text-white py-2 px-6"
              onClick={handleAddToCart}
              disabled={cartLoading || book.stock <= 0}
            >
              {book.stock > 0 ? t("book.addToCart") : "Out of Stock"}
            </Button>
            
            <Button variant="ghost" className="text-primary">
              <i className="far fa-heart mr-2"></i> Add to Wishlist
            </Button>
          </div>
          
          <div className="mt-6 bg-gray-50 p-4 rounded-lg">
            <div className="flex items-center text-gray-700">
              <i className="fas fa-truck mr-2"></i>
              <p>Free shipping on orders over $35</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Book Details Tabs */}
      <div className="mt-12">
        <div className="border-b">
          <div className="flex space-x-8">
            <button className="px-4 py-2 border-b-2 border-accent font-medium">
              {t("book.description")}
            </button>
            <button className="px-4 py-2 text-gray-500">
              {t("book.reviews")}
            </button>
          </div>
        </div>
        
        <div className="py-6">
          <p className="text-gray-700 leading-relaxed">{description}</p>
        </div>
      </div>
      
      {/* Related Books - This would be implemented in a real app */}
      <div className="mt-12">
        <h2 className="text-2xl font-serif font-bold mb-6">You Might Also Like</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* This would be populated with related books in a real implementation */}
          <Card className="opacity-50 pointer-events-none">
            <CardContent className="p-4 text-center">
              <p className="mt-4">Related books would be displayed here in a real implementation</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;
