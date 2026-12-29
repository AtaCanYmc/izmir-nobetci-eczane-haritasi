import {describe, expect, it} from 'vitest';
import {formatPhone, normalizeForSearch} from './textUtils.ts';

describe('normalizeForSearch', () => {
    it.each([
        ['ÇİĞLİ', 'çiğli'],
        ['YENI FILIZ ECZANESİ', 'yeni filiz'],
        ['ALTINDAĞ', 'altındağ'],
        ['KARŞIYAKA', 'Karşıyaka'],
    ])('matches %s when searching for %s', (source, query) => {
        expect(normalizeForSearch(source)).toContain(normalizeForSearch(query));
    });
});

describe('formatPhone', () => {
    it('groups an 11 digit number', () => {
        expect(formatPhone('02324337033')).toBe('0232 433 70 33');
    });

    it('returns unexpected formats unchanged', () => {
        expect(formatPhone('444 40 35')).toBe('444 40 35');
        expect(formatPhone('')).toBe('');
    });
});
