import { describe, expect, it } from 'vitest';
import i18n, { I18N_NAMESPACES, resources } from '../../src/i18n';

function collectLeafKeys(obj: Record<string, unknown>, prefix = ''): string[] {
    const keys: string[] = [];

    for (const [key, value] of Object.entries(obj)) {
        const fullKey = prefix ? `${prefix}.${key}` : key;
        if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
            keys.push(...collectLeafKeys(value as Record<string, unknown>, fullKey));
        } else {
            expect(typeof value).toBe('string');
            expect((value as string).trim().length).toBeGreaterThan(0);
            keys.push(fullKey);
        }
    }

    return keys.sort();
}

describe('i18n locales', () => {
    it('maintains 100% key parity across vi and en in every namespace', () => {
        for (const ns of I18N_NAMESPACES) {
            const viKeys = collectLeafKeys(resources.vi[ns]);
            const enKeys = collectLeafKeys(resources.en[ns]);
            expect(viKeys).toEqual(enKeys);
        }
    });

    it('switches languages dynamically between vi and en', async () => {
        await i18n.changeLanguage('vi');
        expect(i18n.t('home:startButton')).toBe('Bắt đầu giải');
        expect(i18n.t('common:nav.back')).toBe('Quay lại');

        await i18n.changeLanguage('en');
        expect(i18n.t('home:startButton')).toBe('Start Solving');
        expect(i18n.t('common:nav.back')).toBe('Back');
    });
});
