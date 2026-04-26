import React from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useLanguage } from "@/context/LanguageContext";
import BookCard from "@/components/ui/book-card";
import { Skeleton } from "@/components/ui/skeleton";
import { Book } from "@shared/schema";

const NewReleases: React.FC = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  
  // Fetch new books
  const { data: books, isLoading } = useQuery<Book[]>({
    queryKey: ["/api/books/new"],
  });
  
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="font-serif text-3xl font-bold mb-6">
        {t("newArrivals.title")}
      </h1>
      
      <div className="mb-6">
        <p className="text-gray-600">
          {t("newArrivals.description", "Explore our latest book arrivals and stay up-to-date with the newest titles in our collection.")}
        </p>
      </div>
      
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array(8).fill(0).map((_, i) => (
            <div key={i}>
              <Skeleton className="h-64 w-full mb-4" />
              <Skeleton className="h-4 w-3/4 mb-2" />
              <Skeleton className="h-3 w-1/2 mb-4" />
              <Skeleton className="h-8 w-full" />
            </div>
          ))}
        </div>
      ) : books?.length === 0 ? (
        <div className="text-center py-12">
          <i className="fas fa-book-open text-4xl text-gray-300 mb-4"></i>
          <p className="text-gray-500">{t("catalog.noResults")}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {books?.map(book => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </div>
  );
};

export default NewReleases;