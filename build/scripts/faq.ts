import { readdirSync, readFileSync, writeFileSync } from 'fs';
import { basename, dirname } from 'path';
import { toEdition, variantId } from '../../src/types/Edition';
import { __data } from './paths';

interface FAQ {
    q: string;
    a: string;
    ref: string[];
    sources?: string[];
}

type FAQMap = { [key: string]: FAQ };

function generateId(length = 8) {
    let result = '';
    const c = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789',
        l = c.length;
    for (let i = 0; i < length; i++) {
        result += c.charAt(Math.floor(Math.random() * l));
    }
    return result;
}

const faq = {} as FAQMap;
const faqPath = __data + '/faqs';

/** Lists every FAQ file below `dir` as a path relative to it, subfolders included. */
function jsonFiles(dir: string, prefix = ''): string[] {
    return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
        if (entry.isDirectory()) {
            return jsonFiles(`${dir}/${entry.name}`, rel);
        }
        return entry.name.endsWith('.json') ? [rel] : [];
    });
}

const files = jsonFiles(faqPath).sort((a, b) => {
    // Common FAQ records show after the hero-specific ones
    const aBase = basename(a);
    const bBase = basename(b);
    if (aBase === 'common.json') return 1;
    if (bBase === 'common.json') return -1;
    return a.localeCompare(b);
});

for (const file of files) {
    let fMap: FAQMap;
    try {
        fMap = JSON.parse(readFileSync(faqPath + '/' + file).toString());
    } catch (err) {
        console.error('Could not load faq: ' + file);
        throw err;
    }

    if (Array.isArray(fMap)) {
        fMap = Object.assign({}, fMap);
    }

    let fileUpdated = false;
    for (const key of Object.keys(fMap)) {
        let faqKey = key;

        if (Number.isInteger(faqKey) || faqKey.match(/^\d+$/)) {
            // FAQ files live in a printing folder (faqs/1ed/arien.json -> faq-ari1ed-…).
            const heroId = basename(file).substring(0, 3);
            faqKey = `faq-${variantId(heroId, toEdition(dirname(file)))}-${faqKey}`;
        }

        if (faqKey.match(/-\d+$/)) {
            while (true) {
                const newKey = faqKey.replace(/-\d+$/, '-' + generateId());
                if (!faq.hasOwnProperty(newKey)) {
                    faqKey = newKey;
                    break;
                }
            }
        }

        if (faq.hasOwnProperty(faqKey)) {
            throw new Error(`Duplicate FAQ key: ${faqKey} (${file})`);
        }

        if (faqKey === key) {
            faq[key] = fMap[key];
        } else {
            fileUpdated = true;
            faq[faqKey] = fMap[faqKey] = fMap[key];
            delete fMap[key];
        }
    }

    if (fileUpdated) {
        console.log('FAQ file updated: ' + file);
        writeFileSync(faqPath + '/' + file, JSON.stringify(fMap, null, 4));
    }
}

type CardIdToFAQIds = { [key: string]: string[] };

export function cardIndex(filter: string[] = [], warn = true): CardIdToFAQIds {
    const idx: CardIdToFAQIds = {};

    for (const fid of Object.keys(faq)) {
        const record: FAQ = faq[fid];

        if (typeof record.ref === 'string') {
            record.ref = [record.ref];
        }

        if ((!record.ref || record.ref.length === 0) && warn) {
            console.warn(`[FAQ] No cards referenced for ${fid}`);
        }

        for (const cid of record.ref) {
            if (filter.length !== 0 && !filter.includes(cid)) {
                if (warn) {
                    console.warn(`[FAQ] Card \`${cid}\` not found (${fid})`);
                }
                continue;
            }

            if (!idx.hasOwnProperty(cid)) {
                idx[cid] = [];
            }
            idx[cid].push(fid);
        }
    }

    return idx;
}

interface TranslationMap {
    [key: string]: string;
}

export function translationMap(filter: string[] = []): TranslationMap {
    const t: TranslationMap = {};

    for (const fid of Object.keys(faq)) {
        if (filter.length !== 0 && !filter.includes(fid)) {
            continue;
        }

        const record: FAQ = faq[fid];

        if (t.hasOwnProperty(`${fid}.answer`)) {
            throw new Error('FAQ index is not unique: ' + fid);
        }

        t[`${fid}.question`] = record.q;
        t[`${fid}.answer`] = record.a;
    }

    return t;
}
