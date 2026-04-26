import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";

interface LanguageToggleProps {
  className?: string;
}

const LanguageToggle: React.FC<LanguageToggleProps> = ({ className }) => {
  const { t } = useTranslation();
  const { language, setLanguage } = useLanguage();
  
  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <Button
        variant="outline"
        size="sm"
        className={`px-2 py-1 text-sm rounded hover:bg-gray-200 ${language === 'en' ? 'bg-gray-200' : 'bg-gray-100'}`}
        onClick={() => setLanguage("en")}
      >
        {t("language.en")}
      </Button>
      <Button
        variant="outline"
        size="sm"
        className={`px-2 py-1 text-sm rounded hover:bg-gray-200 ${language === 'ar' ? 'bg-gray-200' : 'bg-gray-100'}`}
        onClick={() => setLanguage("ar")}
      >
        {t("language.ar")}
      </Button>
    </div>
  );
};

export default LanguageToggle;
