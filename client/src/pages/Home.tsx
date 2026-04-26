import React from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useLanguage } from "@/context/LanguageContext";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import BookCard from "@/components/ui/book-card";
import CategoryCard from "@/components/ui/category-card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

const Home: React.FC = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  
  const { data: categories, isLoading: categoriesLoading } = useQuery({
    queryKey: ["/api/categories"],
  });
  
  const { data: featuredBooks, isLoading: featuredLoading } = useQuery({
    queryKey: ["/api/books/featured"],
  });
  
  const { data: newArrivals, isLoading: newArrivalsLoading } = useQuery({
    queryKey: ["/api/books/new"],
  });
  
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-secondary py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center">
            <div className="w-full md:w-1/2 md:pr-12 mb-8 md:mb-0 fade-in">
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 leading-tight">
                {t("hero.title")}
              </h1>
              <p className="text-gray-700 mb-6 text-lg">
                {t("hero.subtitle")}
              </p>
              <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
                <Link href="/catalog">
                  <Button className="bg-accent hover:bg-yellow-700 text-white px-6 py-3 font-semibold shadow-md">
                    {t("hero.browseButton")}
                  </Button>
                </Link>
                <Link href="#categories">
                  <Button variant="outline" className="bg-transparent hover:bg-gray-100 text-primary border border-gray-400 px-6 py-3 font-semibold">
                    {t("hero.categoriesButton")}
                  </Button>
                </Link>
              </div>
            </div>
            <div className="w-full md:w-1/2 grid grid-cols-2 gap-4 fade-in">
              <div className="rounded-lg overflow-hidden shadow-lg transform rotate-1">
                <img 
                  src="https://images.unsplash.com/photo-1507842217343-583bb7270b66" 
                  alt="Stack of books" 
                  className="w-full h-64 object-cover" 
                />
              </div>
              <div className="rounded-lg overflow-hidden shadow-lg transform -rotate-2 mt-4">
                <img 
                  src="https://images.unsplash.com/photo-1495446815901-a7297e633e8d" 
                  alt="Reading person with glasses" 
                  className="w-full h-64 object-cover" 
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Categories Section */}
      <section id="categories" className="py-16 bg-paper">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-3xl font-bold mb-8 text-center">
            {t("categories.title")}
          </h2>
          {categoriesLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {Array(6).fill(0).map((_, i) => (
                <div key={i} className="p-6 rounded-lg shadow-md text-center">
                  <Skeleton className="w-16 h-16 rounded-full mx-auto mb-4" />
                  <Skeleton className="h-4 w-20 mx-auto mb-2" />
                  <Skeleton className="h-3 w-12 mx-auto" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {categories?.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          )}
        </div>
      </section>
      
      {/* Featured Books Section */}
      <section id="featured" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="font-serif text-3xl font-bold">
              {t("featured.title")}
            </h2>
            <div className="flex space-x-2">
              <button id="prev-featured" className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition">
                <i className="fas fa-chevron-left"></i>
              </button>
              <button id="next-featured" className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition">
                <i className="fas fa-chevron-right"></i>
              </button>
            </div>
          </div>
          
          <div className="featured-carousel overflow-hidden">
            {featuredLoading ? (
              <div className="flex space-x-6">
                {Array(4).fill(0).map((_, i) => (
                  <div key={i} className="min-w-[250px] max-w-[250px]">
                    <Skeleton className="h-64 w-full mb-4" />
                    <Skeleton className="h-4 w-3/4 mb-2" />
                    <Skeleton className="h-3 w-1/2 mb-4" />
                    <Skeleton className="h-8 w-full" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex space-x-6" id="featured-books-container">
                {featuredBooks?.map((book) => (
                  <BookCard 
                    key={book.id} 
                    book={book} 
                    className="min-w-[250px] max-w-[250px]" 
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
      
      {/* Bookstore Highlight Section */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center">
            <div className="w-full md:w-1/2 mb-8 md:mb-0">
              <img 
                src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da" 
                alt="Modern bookstore interior" 
                className="rounded-lg shadow-xl" 
              />
            </div>
            <div className="w-full md:w-1/2 md:pl-12">
              <h2 className="font-serif text-3xl font-bold mb-4">
                {t("store.title")}
              </h2>
              <p className="text-gray-700 mb-6">
                {t("store.description")}
              </p>
              <div className="bg-white p-4 rounded-lg shadow-md mb-4">
                <h3 className="font-semibold mb-2">{t("store.downtown.name")}</h3>
                <p className="text-sm text-gray-600">{t("store.downtown.address")}</p>
                <p className="text-sm text-gray-600">{t("store.downtown.hours")}</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-md">
                <h3 className="font-semibold mb-2">{t("store.mall.name")}</h3>
                <p className="text-sm text-gray-600">{t("store.mall.address")}</p>
                <p className="text-sm text-gray-600">{t("store.mall.hours")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* New Arrivals Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-3xl font-bold mb-8">
            {t("newArrivals.title")}
          </h2>
          
          {newArrivalsLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array(4).fill(0).map((_, i) => (
                <div key={i}>
                  <Skeleton className="h-64 w-full mb-4" />
                  <Skeleton className="h-4 w-3/4 mb-2" />
                  <Skeleton className="h-3 w-1/2 mb-4" />
                  <Skeleton className="h-8 w-full" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {newArrivals?.slice(0, 4).map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          )}
        </div>
      </section>
      
      {/* Special Offer Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center bg-white rounded-lg shadow-xl overflow-hidden">
            <div className="w-full md:w-1/2 relative">
              <img 
                src="https://images.unsplash.com/photo-1524578271613-d550eacf6090" 
                alt="Book collection" 
                className="w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/20"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <h2 className="text-white font-serif text-4xl font-bold mb-2">
                    {t("specialOffer.title")}
                  </h2>
                  <p className="text-white text-lg mb-6">
                    {t("specialOffer.subtitle")}
                  </p>
                  <span className="inline-block bg-accent text-white text-xl px-4 py-2 rounded-full font-bold">
                    {t("specialOffer.discount")}
                  </span>
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/2 p-8">
              <h3 className="font-serif text-2xl font-bold mb-4">
                {t("specialOffer.includes")}
              </h3>
              <ul className="mb-6 space-y-3">
                <li className="flex items-start">
                  <i className="fas fa-check-circle text-success mt-1 mr-2"></i>
                  <div>
                    <p className="font-medium">The Silent Patient</p>
                    <p className="text-sm text-gray-600">Psychological thriller by Alex Michaelides</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check-circle text-success mt-1 mr-2"></i>
                  <div>
                    <p className="font-medium">Where the Crawdads Sing</p>
                    <p className="text-sm text-gray-600">Mystery novel by Delia Owens</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check-circle text-success mt-1 mr-2"></i>
                  <div>
                    <p className="font-medium">The Midnight Library</p>
                    <p className="text-sm text-gray-600">Fantasy fiction by Matt Haig</p>
                  </div>
                </li>
              </ul>
              <div className="flex items-center mb-6">
                <span className="text-gray-400 line-through text-lg mr-3">$59.97</span>
                <span className="text-accent font-bold text-2xl">$39.99</span>
              </div>
              <Link href="/special-offers">
                <Button className="w-full bg-accent hover:bg-yellow-700 text-white px-6 py-3 font-semibold shadow-md">
                  {t("specialOffer.viewBundle")}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-3xl font-bold mb-8 text-center">
            {t("testimonials.title")}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-paper p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="h-12 w-12 rounded-full bg-cover bg-center mr-4"
                  style={{ backgroundImage: "url('https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=987&auto=format&fit=crop')" }}>
                </div>
                <div>
                  <h3 className="font-semibold">Sarah Johnson</h3>
                  <div className="text-amber-500 text-sm">
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                  </div>
                </div>
              </div>
              <p className="text-gray-700">"I discovered my new favorite author through Literary Haven's staff recommendations. Their collection is exceptional and the shipping was incredibly fast!"</p>
            </div>
            <div className="bg-paper p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="h-12 w-12 rounded-full bg-cover bg-center mr-4"
                  style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=987&auto=format&fit=crop')" }}>
                </div>
                <div>
                  <h3 className="font-semibold">Michael Chen</h3>
                  <div className="text-amber-500 text-sm">
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star-half-alt"></i>
                  </div>
                </div>
              </div>
              <p className="text-gray-700">"As an avid reader, I appreciate the curated collections and special editions that Literary Haven offers. Their customer service is also top-notch!"</p>
            </div>
            <div className="bg-paper p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="h-12 w-12 rounded-full bg-cover bg-center mr-4"
                  style={{ backgroundImage: "url('https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=987&auto=format&fit=crop')" }}>
                </div>
                <div>
                  <h3 className="font-semibold">Amina Khan</h3>
                  <div className="text-amber-500 text-sm">
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                  </div>
                </div>
              </div>
              <p className="text-gray-700">"The bilingual support is excellent! I can browse books in both English and Arabic with ease. The store's ambiance is perfect for book lovers."</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Newsletter Signup */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl font-bold mb-3">
            {t("newsletter.title")}
          </h2>
          <p className="max-w-2xl mx-auto mb-8">
            {t("newsletter.subtitle")}
          </p>
          
          <form className="max-w-lg mx-auto flex flex-col sm:flex-row gap-3">
            <input 
              type="email" 
              placeholder={t("newsletter.placeholder")} 
              className="flex-grow px-4 py-3 rounded-lg focus:outline-none text-primary" 
            />
            <Button className="bg-accent hover:bg-yellow-700 text-white px-6 py-3 font-semibold shadow-md">
              {t("newsletter.button")}
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
