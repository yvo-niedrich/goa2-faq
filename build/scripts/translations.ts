import { __public, __root } from './paths';
import { readFileSync, writeFileSync } from 'fs';

import { locales, fallbackLocale } from '../../src/stores/language';

type TranslationMap = { [key: string]: string };

const _cache: { [key: string]: TranslationMap } = {};
export const path = __public + '/locales';
export const source = fallbackLocale;
export const translations = Object.keys(locales).filter((l) => l !== fallbackLocale);

export function applicationTranslations(): TranslationMap {
    return {
        'app.header.overview': 'Heroes',
        'app.header.dashboard': 'My Dashboard',
        'app.header.dashboard.hint': 'Pick a hero first',
        'app.header.settings': 'Settings',
        'app.button.search': 'Search...',
        'app.button.select': 'Select',
        'app.button.close': 'Close',
        'app.button.back': 'All heroes',
        'app.faq.title': 'Rules & clarifications',
        'app.faq.hint': 'Rules clarifications available',
        'app.hero.favorite.add': 'Use this hero on my dashboard',
        'app.hero.favorite.remove': 'Remove from my dashboard',
        'app.hero.reset': 'Reset to starting cards',
        'app.hero.about': 'Lore & tips',
        'app.hero.edition': 'Printing',
        'app.search.filter': 'Filter',
        'app.search.sort': 'Sort',
        'app.search.empty': 'Nothing matches your search.',
        'app.language.experimental.badge': 'beta',
        'app.settings.generate-qr': 'QR Code',
        'app.settings.propose-FAQ': 'Add a question',
        'app.settings.edition': 'Preferred printing',
        'app.settings.edition.hint':
            'Heroes that were not published in this printing are shown in their newest printing. You can switch the printing of each hero on its page.',
        'app.settings.edition.reset': 'Forget the printings chosen per hero ({n})',
        'app.settings.edition.any': 'Don’t set a printing',
        'app.edition.1ed': '1st printing',
        'app.edition.1ed.short': '1st',
        'app.edition.2ed': '2nd printing',
        'app.edition.2ed.short': '2nd',
        'app.sortby.box': 'Expansion',
        'app.sortby.complexity': 'Complexity',
        'app.sortby.name': 'Name',
        'app.last-update': 'Last update',
        'app.card.upgrade': 'Upgrade',
        'app.card.downgrade': 'Downgrade',
        'app.card.previous': 'Previous card',
        'app.card.next': 'Next card',
        'app.card-type.basic': 'Basic',
        'app.card-type.basic.attack': 'Basic Attack',
        'app.card-type.basic.defense': 'Basic Defense',
        'app.card-type.basic.movement': 'Basic Movement',
        'app.card-type.basic.skill': 'Basic Skill',
        'app.card-type.ranged': 'Ranged',
        'app.card-type.attack': 'Attack',
        'app.card-type.movement': 'Movement',
        'app.card-type.ultimate': 'Ultimate',
        'app.card-type.skill': 'Skill',
        'app.card-type.defense': 'Defense',
        'app.spell-school.cantrip': 'Cantrip',
        'app.spell-school.evocation': 'Evocation',
        'app.spell-school.necromancy': 'Necromancy',
        'app.spell-school.abjuration': 'Abjuration',
        'app.spell-school.conjuration': 'Conjuration',
        'app.spell-school.enchantment': 'Enchantment',
        'app.spell-school.transmutation': 'Transmutation',
        'app.spell-school.wish': 'Wish',
        'app.stat.attack': 'Attack',
        'app.stat.defense': 'Defense',
        'app.stat.initiative': 'Initiative',
        'app.stat.movement': 'Movement',
    };
}

function load(lang: string, cache = false) {
    if (cache && _cache.hasOwnProperty(lang)) {
        return _cache[lang];
    }

    let langData: TranslationMap;
    try {
        langData = JSON.parse(readFileSync(`${path}/${lang}.json`).toString());
    } catch (err) {
        console.warn(err);
        writeFileSync(`${path}/${lang}.json`, '{}');
        return {};
    }

    if (cache) {
        _cache[lang] = langData;
    }

    return langData;
}

export function verifyTranslations(lang: string) {
    const sourceData = load(source, true);
    const sourceKeys = Object.keys(sourceData);

    const langData = load(lang);
    const langKeys = Object.keys(langData);

    const missing = [] as string[];
    const unexpected = [] as string[];

    for (const k of sourceKeys) {
        if (!langKeys.includes(k)) {
            missing.push(k);
        }
    }

    for (const k of langKeys) {
        if (!sourceKeys.includes(k)) {
            unexpected.push(k);
        }
    }

    if (unexpected.length) {
        console.warn('Unexpected translations in ' + lang + '.json:', unexpected);
    }

    if (missing.length) {
        const missingEntries = missing.reduce((acc, k) => {
            acc[k] = sourceData[k];
            return acc;
        }, {} as TranslationMap);

        console.warn(`Missing Translations: ${lang}.missing.json (${missing.length})`);
        writeFileSync(`${__root}/${lang}.missing.json`, JSON.stringify(missingEntries, null, 2), {
            flag: 'w',
        });
    }
}
