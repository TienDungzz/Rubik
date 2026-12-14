import { useTranslation } from 'react-i18next';
import { SUPPORTED_LANGUAGES, type SupportedLanguage } from '../../i18n';

const LANGUAGE_LABELS: Record<SupportedLanguage, string> = {
    vi: 'VI',
    en: 'EN',
};

export default function LanguageSwitcher() {
    const { i18n, t } = useTranslation('common');
    const resolvedLang = (i18n.resolvedLanguage ?? i18n.language ?? 'en').slice(0, 2);

    return (
        <div className="lang-switcher" role="group" aria-label={t('language.label')}>
            {SUPPORTED_LANGUAGES.map((lang) => {
                const isSelected = resolvedLang === lang;
                const fullName = t(`language.${lang}`);

                return (
                    <button
                        key={lang}
                        type="button"
                        className="lang-switcher__btn"
                        aria-pressed={isSelected}
                        aria-label={fullName}
                        title={fullName}
                        onClick={() => {
                            void i18n.changeLanguage(lang);
                        }}
                    >
                        {LANGUAGE_LABELS[lang]}
                    </button>
                );
            })}
        </div>
    );
}
