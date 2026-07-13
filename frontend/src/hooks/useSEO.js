import { useEffect } from 'react';
import { useTranslation, getLocalizedValue } from '../i18n';

export default function useSEO(seoData) {
  const { language } = useTranslation();

  useEffect(() => {
    if (!seoData) return;

    // Title
    const title = getLocalizedValue(seoData.title, language) || 'LocalBoost - Empowering Local Businesses';
    document.title = title;

    // Meta Description
    const description = getLocalizedValue(seoData.description, language) || 'LocalBoost helps businesses grow online.';
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.name = "description";
      document.head.appendChild(metaDescription);
    }
    metaDescription.content = description;

    // Meta Keywords
    const keywords = getLocalizedValue(seoData.keywords, language);
    if (keywords) {
      let metaKeywords = document.querySelector('meta[name="keywords"]');
      if (!metaKeywords) {
        metaKeywords = document.createElement('meta');
        metaKeywords.name = "keywords";
        document.head.appendChild(metaKeywords);
      }
      metaKeywords.content = keywords;
    }

    // OG Image
    if (seoData.ogImage) {
      let ogImage = document.querySelector('meta[property="og:image"]');
      if (!ogImage) {
        ogImage = document.createElement('meta');
        ogImage.setAttribute('property', 'og:image');
        document.head.appendChild(ogImage);
      }
      ogImage.content = seoData.ogImage;
    }

    // Canonical URL
    if (seoData.canonicalUrl) {
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = "canonical";
        document.head.appendChild(canonical);
      }
      canonical.href = seoData.canonicalUrl;
    }

    // Robots
    if (seoData.robots) {
      let metaRobots = document.querySelector('meta[name="robots"]');
      if (!metaRobots) {
        metaRobots = document.createElement('meta');
        metaRobots.name = "robots";
        document.head.appendChild(metaRobots);
      }
      metaRobots.content = seoData.robots;
    }

  }, [seoData, language]);
}
