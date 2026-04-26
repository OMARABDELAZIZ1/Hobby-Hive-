import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/context/LanguageContext";
import { Link } from "wouter";

interface Category {
  id: number;
  nameEn: string;
  nameAr: string;
  icon: string;
  bookCount: number;
}

interface CategoryCardProps {
  category: Category;
  className?: string;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category, className }) => {
  const { language } = useLanguage();
  const name = language === "en" ? category.nameEn : category.nameAr;

  // Category image mapping
  const getCategoryImage = (categoryName: string) => {
    const imageMap: {[key: string]: string} = {
      "Fiction": "https://images.unsplash.com/photo-1474932430478-367dbb6832c1?q=80&w=1170&auto=format&fit=crop",
      "Non-Fiction": "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=1074&auto=format&fit=crop",
      "Children": "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=1198&auto=format&fit=crop",
      "Science": "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=1170&auto=format&fit=crop",
      "History": "https://images.unsplash.com/photo-1461360370896-922624d12aa1?q=80&w=1174&auto=format&fit=crop",
      "Biography": "https://images.unsplash.com/photo-1519682337058-a94d519337bc?q=80&w=1170&auto=format&fit=crop",
    };
    
    return imageMap[categoryName] || "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=1170&auto=format&fit=crop";
  };

  return (
    <Link href={`/catalog/${category.id}`}>
      <Card className={`p-6 text-center hover:shadow-lg transition cursor-pointer ${className}`}>
        <CardContent className="p-0">
          <div 
            className="w-full h-32 rounded-md bg-cover bg-center mb-4"
            style={{ backgroundImage: `url(${getCategoryImage(category.nameEn)})` }}
          >
            <div className="w-full h-full flex items-center justify-center bg-black bg-opacity-30 rounded-md">
              <i className={`fas ${category.icon} text-white text-2xl`}></i>
            </div>
          </div>
          <h3 className="font-semibold">{name}</h3>
          <p className="text-sm text-gray-500">{category.bookCount} books</p>
        </CardContent>
      </Card>
    </Link>
  );
};

export default CategoryCard;
