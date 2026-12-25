import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';

import viCommon from './locales/vi/common.json';
import viHome from './locales/vi/home.json';
import viPlay from './locales/vi/play.json';
import viPuzzles from './locales/vi/puzzles.json';
import viGuides from './locales/vi/guides.json';

import enCommon from './locales/en/common.json';
import enHome from './locales/en/home.json';
import enPlay from './locales/en/play.json';
import enPuzzles from './locales/en/puzzles.json';
import enGuides from './locales/en/guides.json';

export const LANGUAGE_STORAGE_KEY = 'rubik-language';
export const SUPPORTED_LANGUAGES = ['vi', 'en'] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

export const I18N_NAMESPACES = ['common', 'home', 'play', 'puzzles', 'guides'] as const;

export const resources = {
    vi: {
        common: viCommon,
        home: viHome,
        play: viPlay,
        puzzles: viPuzzles,
        guides: viGuides,
    },
    en: {
        common: enCommon,
        home: enHome,
        play: enPlay,
        puzzles: enPuzzles,
        guides: enGuides,
    },
} as const;

if (!i18n.isInitialized) {
    i18n.use(LanguageDetector)
        .use(initReactI18next)
        .init({
            resources,
            fallbackLng: 'en',
            supportedLngs: [...SUPPORTED_LANGUAGES],
            nonExplicitSupportedLngs: true,
            defaultNS: 'common',
            ns: [...I18N_NAMESPACES],
            detection: {
                order: ['localStorage', 'navigator'],
                lookupLocalStorage: LANGUAGE_STORAGE_KEY,
                caches: ['localStorage'],
            },
            interpolation: {
                escapeValue: false,
            },
        });
}

export default i18n;
