import React from "react";
import { Link } from "wouter";
import { useTranslation } from "react-i18next";

const Footer: React.FC = () => {
  const { t } = useTranslation();
  
  const exploreLinks = [
    { name: t("footer.links.categories"), path: "/catalog" },
    { name: t("footer.links.newReleases"), path: "/catalog?new=true" },
    { name: t("footer.links.bestsellers"), path: "/catalog?bestseller=true" },
    { name: t("footer.links.specialOffers"), path: "/catalog?offers=true" },
    { name: t("footer.links.giftCards"), path: "/gift-cards" },
  ];
  
  const customerServiceLinks = [
    { name: t("footer.links.helpCenter"), path: "/help" },
    { name: t("footer.links.orderStatus"), path: "/orders" },
    { name: t("footer.links.shipping"), path: "/shipping" },
    { name: t("footer.links.returns"), path: "/returns" },
    { name: t("footer.links.contactUs"), path: "/contact" },
  ];
  
  const aboutUsLinks = [
    { name: t("footer.links.ourStory"), path: "/about" },
    { name: t("footer.links.storeLocations"), path: "/locations" },
    { name: t("footer.links.careers"), path: "/careers" },
    { name: t("footer.links.affiliateProgram"), path: "/affiliate" },
    { name: t("footer.links.blog"), path: "/blog" },
  ];
  
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-serif font-bold mb-4">
              Literary<span className="text-accent">Haven</span>
            </h3>
            <p className="text-gray-400 mb-4">{t("footer.description")}</p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <i className="fab fa-goodreads-g"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">{t("footer.explore")}</h4>
            <ul className="space-y-2 text-gray-400">
              {exploreLinks.map((link, index) => (
                <li key={index}>
                  <Link href={link.path}>
                    <a className="hover:text-white transition">{link.name}</a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">{t("footer.customerService")}</h4>
            <ul className="space-y-2 text-gray-400">
              {customerServiceLinks.map((link, index) => (
                <li key={index}>
                  <Link href={link.path}>
                    <a className="hover:text-white transition">{link.name}</a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">{t("footer.aboutUs")}</h4>
            <ul className="space-y-2 text-gray-400">
              {aboutUsLinks.map((link, index) => (
                <li key={index}>
                  <Link href={link.path}>
                    <a className="hover:text-white transition">{link.name}</a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">{t("footer.copyright")}</p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
            <Link href="/privacy">
              <a className="hover:text-white transition">{t("footer.links.privacyPolicy")}</a>
            </Link>
            <Link href="/terms">
              <a className="hover:text-white transition">{t("footer.links.termsOfService")}</a>
            </Link>
            <Link href="/accessibility">
              <a className="hover:text-white transition">{t("footer.links.accessibility")}</a>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
