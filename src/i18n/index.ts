import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';

import ptBR from './locales/pt-BR';
import enUS from './locales/en-US';

const resources = {
  'pt-BR': { translation: ptBR },
  'en-US': { translation: enUS },
};

const getDeviceLanguage = () => {
  const locales = Localization.getLocales();
  if (locales && locales.length > 0) {
    return locales[0].languageTag;
  }
  return 'pt-BR';
};

// eslint-disable-next-line import/no-named-as-default-member -- official i18next chaining API
i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: getDeviceLanguage(),
    fallbackLng: 'pt-BR',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
