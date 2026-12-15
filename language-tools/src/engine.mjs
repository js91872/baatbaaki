import {toUnicode as hindi, toKruti} from '@kovapdf/krutidev-unicode';
import {toUnicode as punjabi} from '@atthebunga/gurmukhi-legacy';
export function convert(slug,text){switch(slug){case 'devlys-to-unicode':case 'kruti-dev-to-unicode':return hindi(text);case 'unicode-to-kruti-dev':return toKruti(text);case 'asees-to-unicode':return punjabi(text,'asees');case 'anmol-lipi-to-unicode':return punjabi(text,'anmollipi');default:throw new Error('Unsupported conversion');}}
