import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './json/en.json';
import it from './json/it.json';
import { LangCode } from './LanguageUtils';

const resources = {
    en: {
        translation: en,
    },
    it: {
        translation: it,
    },
};

const initalizeI18Next = () => {
    i18n.use(initReactI18next).init({
        debug: false,
        resources,
        lng: LangCode.it,
        fallbackLng: LangCode.it,
        compatibilityJSON: 'v4',
        interpolation: {
            escapeValue: false,
        },
        react: { useSuspense: false },
    });
};

export default { initalizeI18Next };