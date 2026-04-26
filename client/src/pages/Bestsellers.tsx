import React, { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useLanguage } from "@/context/LanguageContext";
import BookCard from "@/components/ui/book-card";
import { Skeleton } from "@/components/ui/skeleton";
import { Book } from "@shared/schema";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Search,
  Award,
  TrendingUp,
  Star,
  Filter,
  BookOpen 
} from "lucide-react";

const Bestsellers: React.FC = () => {
  const { t } = useTranslation();
  const { language, isRTL } = useLanguage();
  const [filteredBooks, setFilteredBooks] = useState<Book[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("rating");
  
  // Fetch bestseller books
  const { data: books, isLoading } = useQuery<Book[]>({
    queryKey: ["/api/books/bestsellers"],
  });
  
  // Filter and sort books when data changes
  useEffect(() => {
    if (!books) return;
    
    let result = [...books];
    
    // Apply search filter if query exists
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(book => 
        book.titleEn.toLowerCase().includes(query) || 
        book.titleAr.toLowerCase().includes(query) ||
        book.authorEn.toLowerCase().includes(query) ||
        book.authorAr.toLowerCase().includes(query)
      );
    }
    
    // Apply sorting
    result.sort((a, b) => {
      switch (sortOption) {
        case "rating":
          return parseFloat(b.rating) - parseFloat(a.rating);
        case "price-asc":
          return parseFloat(a.price) - parseFloat(b.price);
        case "price-desc":
          return parseFloat(b.price) - parseFloat(a.price);
        case "title":
          return language === 'ar' 
            ? a.titleAr.localeCompare(b.titleAr, 'ar') 
            : a.titleEn.localeCompare(b.titleEn);
        default:
          return parseFloat(b.rating) - parseFloat(a.rating);
      }
    });
    
    setFilteredBooks(result);
  }, [books, searchQuery, sortOption, language]);
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
        <div>
          <h1 className={`font-serif text-4xl font-bold mb-3 ${isRTL ? "text-right" : "text-left"}`}>
            {t("navigation.bestsellers")}
          </h1>
          <p className={`text-muted-foreground ${isRTL ? "text-right" : "text-left"}`}>
            {t("bestsellers.description", "Our bestselling books loved by readers around the world.")}
          </p>
        </div>
        <div className="flex items-center mt-4 md:mt-0">
          <Badge variant="secondary" className="mr-2">
            <Award className="h-4 w-4 mr-1" />
            {t("bestsellers.badge")}
          </Badge>
          <Badge variant="outline">
            <TrendingUp className="h-4 w-4 mr-1" />
            {t("bestsellers.topSeller")}
          </Badge>
        </div>
      </div>
      
      <div className={`flex flex-col md:flex-row gap-4 mb-8 ${isRTL ? "md:flex-row-reverse" : ""}`}>
        <div className="relative flex-1">
          <Search className={`absolute top-1/2 transform -translate-y-1/2 text-muted-foreground ${isRTL ? "right-3" : "left-3"}`} size={18} />
          <Input
            className={`pl-10 ${isRTL ? "pr-10 pl-4 text-right" : ""}`}
            placeholder={t("catalog.search")}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex-none w-full md:w-48">
          <Select
            value={sortOption}
            onValueChange={setSortOption}
          >
            <SelectTrigger className={isRTL ? "text-right" : ""}>
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder={t("catalog.sort")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="rating">{t("catalog.sortOptions.rating")}</SelectItem>
              <SelectItem value="price-asc">{t("catalog.sortOptions.priceAsc")}</SelectItem>
              <SelectItem value="price-desc">{t("catalog.sortOptions.priceDesc")}</SelectItem>
              <SelectItem value="title">{t("catalog.sortByTitle")}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array(8).fill(0).map((_, i) => (
            <div key={i} className="rounded-lg border shadow-sm overflow-hidden">
              <Skeleton className="h-64 w-full mb-4" />
              <div className="p-4">
                <Skeleton className="h-5 w-3/4 mb-2" />
                <Skeleton className="h-4 w-1/2 mb-4" />
                <div className="flex justify-between items-center">
                  <Skeleton className="h-6 w-1/3" />
                  <Skeleton className="h-10 w-1/3 rounded-full" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : filteredBooks.length === 0 ? (
        <div className="text-center py-12 border rounded-lg bg-muted/30">
          <BookOpen className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium mb-2">{t("catalog.noResultsFound")}</h3>
          <p className="text-muted-foreground mb-6">{t("catalog.tryDifferentSearch")}</p>
          {searchQuery && (
            <Button 
              variant="outline" 
              onClick={() => setSearchQuery("")}
            >
              {t("catalog.clearSearch")}
            </Button>
          )}
        </div>
      ) : (
        <>
          <p className="mb-6 text-muted-foreground">
            {t("catalog.results", {count: filteredBooks.length})}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredBooks.map(book => (
              <div key={book.id} className="group transition-all duration-300 hover:shadow-md">
                <BookCard book={book} />
              </div>
            ))}
          </div>
        </>
      )}
      
      <div className="mt-16 border-t pt-8">
        <h2 className={`text-2xl font-bold mb-4 ${isRTL ? "text-right" : ""}`}>
          {t("bestsellers.whyBestsellers")}
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className={`p-4 rounded-lg bg-primary/5 ${isRTL ? "text-right" : ""}`}>
            <Star className={`h-7 w-7 text-primary mb-3 ${isRTL ? "mr-auto" : "ml-auto"}`} />
            <h3 className="font-medium text-lg mb-2">{t("bestsellers.highestRated")}</h3>
            <p className="text-muted-foreground">{t("bestsellers.highestRatedDesc")}</p>
          </div>
          <div className={`p-4 rounded-lg bg-primary/5 ${isRTL ? "text-right" : ""}`}>
            <TrendingUp className={`h-7 w-7 text-primary mb-3 ${isRTL ? "mr-auto" : "ml-auto"}`} />
            <h3 className="font-medium text-lg mb-2">{t("bestsellers.popularChoice")}</h3>
            <p className="text-muted-foreground">{t("bestsellers.popularChoiceDesc")}</p>
          </div>
          <div className={`p-4 rounded-lg bg-primary/5 ${isRTL ? "text-right" : ""}`}>
            <Award className={`h-7 w-7 text-primary mb-3 ${isRTL ? "mr-auto" : "ml-auto"}`} />
            <h3 className="font-medium text-lg mb-2">{t("bestsellers.criticallyAcclaimed")}</h3>
            <p className="text-muted-foreground">{t("bestsellers.criticallyAcclaimedDesc")}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Bestsellers;