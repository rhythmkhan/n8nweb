import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'bn';

interface Translations {
    [key: string]: {
        en: string;
        bn: string;
    };
}

const translations: Translations = {
    // Navigation
    'nav.home': { en: 'Home', bn: 'হোম' },
    'nav.courses': { en: 'Courses', bn: 'কোর্স' },
    'nav.blog': { en: 'Blog', bn: 'ব্লগ' },
    'nav.community': { en: 'Community', bn: 'কমিউনিটি' },
    'nav.workflows': { en: 'Workflows', bn: 'ওয়ার্কফ্লো' },
    'nav.pricing': { en: 'Pricing', bn: 'মূল্য' },

    // Common
    'common.login': { en: 'Login', bn: 'লগইন' },
    'common.signup': { en: 'Sign Up', bn: 'সাইন আপ' },
    'common.dashboard': { en: 'Dashboard', bn: 'ড্যাশবোর্ড' },
    'common.getStarted': { en: 'Get Started', bn: 'শুরু করুন' },
    'common.learnMore': { en: 'Learn More', bn: 'আরও জানুন' },
    'common.save': { en: 'Save', bn: 'সংরক্ষণ' },
    'common.cancel': { en: 'Cancel', bn: 'বাতিল' },
    'common.submit': { en: 'Submit', bn: 'জমা দিন' },
    'common.loading': { en: 'Loading...', bn: 'লোড হচ্ছে...' },

    // Hero Section
    'hero.title': { en: 'Master n8n Automation in Bangladesh', bn: 'বাংলাদেশে n8n অটোমেশন শিখুন' },
    'hero.subtitle': { en: 'Learn workflow automation with hands-on projects and expert guidance', bn: 'হাতে-কলমে প্রজেক্ট এবং বিশেষজ্ঞ গাইডেন্স সহ ওয়ার্কফ্লো অটোমেশন শিখুন' },

    // Course Page
    'course.enroll': { en: 'Enroll Now', bn: 'এখনই ভর্তি হন' },
    'course.duration': { en: 'Duration', bn: 'সময়কাল' },
    'course.level': { en: 'Level', bn: 'লেভেল' },
    'course.students': { en: 'Students', bn: 'শিক্ষার্থী' },
    'course.certificate': { en: 'Certificate', bn: 'সার্টিফিকেট' },

    // Dashboard
    'dashboard.progress': { en: 'Your Progress', bn: 'আপনার অগ্রগতি' },
    'dashboard.continue': { en: 'Continue Learning', bn: 'শেখা চালিয়ে যান' },
    'dashboard.achievements': { en: 'Achievements', bn: 'অর্জন' },

    // Pricing
    'pricing.monthly': { en: 'Monthly', bn: 'মাসিক' },
    'pricing.yearly': { en: 'Yearly', bn: 'বার্ষিক' },
    'pricing.subscribe': { en: 'Subscribe Now', bn: 'এখনই সাবস্ক্রাইব করুন' },
    'pricing.free': { en: 'Free', bn: 'ফ্রি' },
};

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [language, setLanguage] = useState<Language>(() => {
        const saved = localStorage.getItem('language');
        return (saved === 'bn' || saved === 'en') ? saved : 'en';
    });

    useEffect(() => {
        localStorage.setItem('language', language);
        document.documentElement.lang = language;
    }, [language]);

    const t = (key: string): string => {
        return translations[key]?.[language] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within LanguageProvider');
    }
    return context;
};

// Language Toggle Component
export const LanguageToggle: React.FC = () => {
    const { language, setLanguage } = useLanguage();

    return (
        <button
            onClick={() => setLanguage(language === 'en' ? 'bn' : 'en')}
            className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg transition flex items-center gap-2 text-sm font-medium"
        >
            <span className="text-lg">{language === 'en' ? '🇧🇩' : '🇬🇧'}</span>
            <span>{language === 'en' ? 'বাংলা' : 'English'}</span>
        </button>
    );
};
