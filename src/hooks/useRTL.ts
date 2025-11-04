// hooks/useRTL.ts
import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';

export const useRTL = () => {
  const { i18n } = useTranslation();
  const [isRTL, setIsRTL] = useState(i18n.language === 'ar');

  useEffect(() => {
    const handleLanguageChange = (lng: string) => {
      const rtl = lng === 'ar';
      setIsRTL(rtl);
      document.documentElement.dir = rtl ? 'rtl' : 'ltr';
      document.documentElement.lang = lng;
    };

    // Écouter les changements de langue
    i18n.on('languageChanged', handleLanguageChange);

    // Initialisation
    handleLanguageChange(i18n.language);

    return () => {
      i18n.off('languageChanged', handleLanguageChange);
    };
  }, [i18n]);

  return { isRTL };
};