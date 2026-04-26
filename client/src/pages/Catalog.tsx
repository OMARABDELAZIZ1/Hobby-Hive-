import React, { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useLanguage } from "@/context/LanguageContext";
import { useLocation, useParams } from "wouter";
import BookCard from "@/components/ui/book-card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const Catalog: React.FC = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const [location] = useLocation();
  const params = useParams<{ categoryId?: string }>();
  
  const [filters, setFilters] = useState({
    category: params.categoryId ? parseInt(params.categoryId) : 0,
    priceRange: [0, 100] as [number, number],
    rating: 0,
    isNew: false,
    isBestseller: false,
  });
  
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("relevance");
  
  // Parse query parameters
  useEffect(() => {
    const url = new URL(window.location.href);
    const search = url.searchParams.get("search");
    const category = url.searchParams.get("category");
    const minPrice = url.searchParams.get("minPrice");
    const maxPrice = url.searchParams.get("maxPrice");
    const rating = url.searchParams.get("rating");
    const isNew = url.searchParams.get("new");
    const isBestseller = url.searchParams.get("bestseller");
    const sort = url.searchParams.get("sort");
    
    if (search) setSearchQuery(search);
    if (category) setFilters(f => ({ ...f, category: parseInt(category) }));
    if (minPrice && maxPrice) setFilters(f => ({ ...f, priceRange: [parseInt(minPrice), parseInt(maxPrice)] }));
    if (rating) setFilters(f => ({ ...f, rating: parseInt(rating) }));
    if (isNew) setFilters(f => ({ ...f, isNew: isNew === "true" }));
    if (isBestseller) setFilters(f => ({ ...f, isBestseller: isBestseller === "true" }));
    if (sort) setSortBy(sort);
  }, [location]);
  
  // Fetch all books
  const { data: books, isLoading: booksLoading } = useQuery({
    queryKey: ["/api/books"],
  });
  
  // Fetch categories
  const { data: categories, isLoading: categoriesLoading } = useQuery({
    queryKey: ["/api/categories"],
  });
  
  // Filter and sort books
  const filteredBooks = books?.filter(book => {
    // Filter by search query
    if (searchQuery && 
        !book.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !book.titleAr.includes(searchQuery) &&
        !book.authorEn.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !book.authorAr.includes(searchQuery)) {
      return false;
    }
    
    // Filter by category
    if (filters.category && book.categoryId !== filters.category) {
      return false;
    }
    
    // Filter by price
    const price = parseFloat(book.price);
    if (price < filters.priceRange[0] || price > filters.priceRange[1]) {
      return false;
    }
    
    // Filter by rating
    if (filters.rating > 0 && parseFloat(book.rating) < filters.rating) {
      return false;
    }
    
    // Filter by new
    if (filters.isNew && book.isNew !== 1) {
      return false;
    }
    
    // Filter by bestseller
    if (filters.isBestseller && book.isBestseller !== 1) {
      return false;
    }
    
    return true;
  });
  
  // Sort books
  const sortedBooks = filteredBooks?.sort((a, b) => {
    switch (sortBy) {
      case "priceAsc":
        return parseFloat(a.price) - parseFloat(b.price);
      case "priceDesc":
        return parseFloat(b.price) - parseFloat(a.price);
      case "newest":
        return new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime();
      case "rating":
        return parseFloat(b.rating) - parseFloat(a.rating);
      case "relevance":
      default:
        return 0;
    }
  });
  
  const handleFilterChange = (filterName: string, value: any) => {
    setFilters(prev => ({ ...prev, [filterName]: value }));
  };
  
  const clearFilters = () => {
    setFilters({
      category: 0,
      priceRange: [0, 100],
      rating: 0,
      isNew: false,
      isBestseller: false,
    });
    setSearchQuery("");
    setSortBy("relevance");
  };
  
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="font-serif text-3xl font-bold mb-6">
        {t("catalog.title")}
        {filters.category > 0 && categories && `: ${language === "en" ? 
          categories.find(c => c.id === filters.category)?.nameEn : 
          categories.find(c => c.id === filters.category)?.nameAr}`}
      </h1>
      
      <div className="flex flex-col md:flex-row gap-6">
        {/* Filters Sidebar */}
        <div className="w-full md:w-64 bg-white p-4 rounded-lg shadow">
          <h2 className="font-semibold text-lg mb-4">{t("catalog.filter")}</h2>
          
          {/* Category Filter */}
          <div className="mb-6">
            <h3 className="font-medium mb-2">{t("catalog.category")}</h3>
            {categoriesLoading ? (
              <div className="space-y-2">
                {Array(5).fill(0).map((_, i) => (
                  <Skeleton key={i} className="h-4 w-full" />
                ))}
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center">
                  <Checkbox 
                    id="all-categories" 
                    checked={filters.category === 0}
                    onCheckedChange={() => handleFilterChange("category", 0)}
                  />
                  <label htmlFor="all-categories" className="ml-2 text-sm">All Categories</label>
                </div>
                {categories?.map(category => (
                  <div key={category.id} className="flex items-center">
                    <Checkbox 
                      id={`category-${category.id}`} 
                      checked={filters.category === category.id}
                      onCheckedChange={() => handleFilterChange("category", category.id)}
                    />
                    <label htmlFor={`category-${category.id}`} className="ml-2 text-sm">
                      {language === "en" ? category.nameEn : category.nameAr} ({category.bookCount})
                    </label>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          <Separator className="my-4" />
          
          {/* Price Range Filter */}
          <div className="mb-6">
            <h3 className="font-medium mb-2">{t("catalog.price")}</h3>
            <div className="px-2">
              <Slider
                defaultValue={[0, 100]}
                value={filters.priceRange}
                min={0}
                max={100}
                step={1}
                onValueChange={(value) => handleFilterChange("priceRange", value)}
              />
            </div>
            <div className="flex justify-between mt-2 text-sm">
              <span>${filters.priceRange[0]}</span>
              <span>${filters.priceRange[1]}</span>
            </div>
          </div>
          
          <Separator className="my-4" />
          
          {/* Rating Filter */}
          <div className="mb-6">
            <h3 className="font-medium mb-2">{t("catalog.rating")}</h3>
            <div className="space-y-2">
              {[0, 4, 3, 2, 1].map(rating => (
                <div key={rating} className="flex items-center">
                  <Checkbox 
                    id={`rating-${rating}`} 
                    checked={filters.rating === rating}
                    onCheckedChange={() => handleFilterChange("rating", rating)}
                  />
                  <label htmlFor={`rating-${rating}`} className="ml-2 text-sm flex items-center">
                    {rating === 0 ? (
                      "All Ratings"
                    ) : (
                      <>
                        {Array(rating).fill(0).map((_, i) => (
                          <i key={i} className="fas fa-star text-amber-500"></i>
                        ))}
                        <span className="ml-1">& up</span>
                      </>
                    )}
                  </label>
                </div>
              ))}
            </div>
          </div>
          
          <Separator className="my-4" />
          
          {/* New/Bestseller Filters */}
          <div className="mb-6">
            <div className="flex items-center mb-2">
              <Checkbox 
                id="new-books" 
                checked={filters.isNew}
                onCheckedChange={(checked) => handleFilterChange("isNew", checked)}
              />
              <label htmlFor="new-books" className="ml-2 text-sm">{t("book.new")}</label>
            </div>
            <div className="flex items-center">
              <Checkbox 
                id="bestsellers" 
                checked={filters.isBestseller}
                onCheckedChange={(checked) => handleFilterChange("isBestseller", checked)}
              />
              <label htmlFor="bestsellers" className="ml-2 text-sm">{t("book.bestseller")}</label>
            </div>
          </div>
          
          <Button 
            variant="outline" 
            className="w-full"
            onClick={clearFilters}
          >
            {t("catalog.clear")}
          </Button>
        </div>
        
        {/* Books Grid */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-600">
              {booksLoading ? (
                <Skeleton className="h-4 w-32" />
              ) : (
                t("catalog.results", { count: sortedBooks?.length || 0 })
              )}
            </p>
            
            <div className="flex items-center">
              <span className="mr-2 text-sm text-gray-600">{t("catalog.sort")}:</span>
              <Select
                value={sortBy}
                onValueChange={setSortBy}
              >
                <SelectTrigger className="w-48">
                  <SelectValue placeholder={t("catalog.sortOptions.relevance")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">{t("catalog.sortOptions.relevance")}</SelectItem>
                  <SelectItem value="priceAsc">{t("catalog.sortOptions.priceAsc")}</SelectItem>
                  <SelectItem value="priceDesc">{t("catalog.sortOptions.priceDesc")}</SelectItem>
                  <SelectItem value="newest">{t("catalog.sortOptions.newest")}</SelectItem>
                  <SelectItem value="rating">{t("catalog.sortOptions.rating")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          {booksLoading ? (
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
          ) : sortedBooks?.length === 0 ? (
            <div className="text-center py-12">
              <i className="fas fa-book-open text-4xl text-gray-300 mb-4"></i>
              <p className="text-gray-500">{t("catalog.noResults")}</p>
              <Button 
                variant="link" 
                className="mt-2"
                onClick={clearFilters}
              >
                {t("catalog.clear")}
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {sortedBooks?.map(book => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Catalog;
