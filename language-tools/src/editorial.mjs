// Editorial content: examples are drawn from the regression fixtures.
export const editorial={
'kruti-dev-to-unicode':{
intro:'Use this direction when an existing Kruti Dev 010 document needs to become searchable Hindi for email, websites, or a modern word processor. Selecting Mangal on the original encoded text alone will not perform the conversion.',
examples:[['fnu','दिन'],['deZ','कर्म'],['esjk  uke','मेरा  नाम']],
tips:[['The ि matra appears in the wrong place','Compare the word with the source. Legacy typing order and Unicode character order differ, so manually moving the vowel in the raw input may make the conversion worse.'],['English names become Hindi','Convert only the portions originally formatted in Kruti Dev. Keep Latin-script names, email addresses and identifiers separate.'],['A PDF gives unreadable text','First check whether its text can be selected correctly. Scanned pages and PDFs with incorrect character maps need a separate extraction or OCR workflow.']],
workflow:'In Word, select a short paragraph and verify the font is Kruti Dev 010. Convert the paragraph, paste the result into a duplicate document, apply Mangal or Noto Sans Devanagari, and compare names, amounts and punctuation before converting the rest.'
},
'unicode-to-kruti-dev':{
intro:'Choose this direction only when your destination explicitly requires the Kruti Dev 010 encoding, for example a legacy publishing workflow. Unicode is normally the better format for new documents and web content.',
examples:[['भारत सरकार','Hkkjr ljdkj'],['दिन','fnu']],
tips:[['Output looks like Roman letters','This is expected in a Unicode font. Paste the encoded result into your local editor and apply the actual Kruti Dev 010 font. The font is not supplied by BaatBaaki.'],['Some modern characters do not match','Unicode supports more characters than a legacy font. Check nukta letters, unusual conjuncts, symbols and punctuation visually; do not assume a lossless round trip.'],['The receiving office still cannot read the file','Confirm the required font and version with the recipient. A Unicode document styled to resemble Kruti Dev is not necessarily encoded in Kruti Dev.']],
workflow:'Keep your Unicode master copy. Convert a sample, paste it as plain text into a new document, apply Kruti Dev 010 and compare the rendered Hindi. Save the legacy copy separately.'
},
'devlys-to-unicode':{
intro:'This converter is limited to the common DevLys 010 encoding, which shares character mappings with Kruti Dev 010. It is not a universal converter for every DevLys font or modified keyboard layout.',
examples:[['gSA','है।'],['Hkkjr fnu deZ','भारत दिन कर्म']],
tips:[['Only some words are correct','Verify the complete font name in your source file. Other versions or custom encodings may differ even when the rendered letters look similar.'],['A document contains both DevLys and Unicode','Select separate runs of legacy text. Converting the entire mixed document can change text that is already correct.'],['Numbers or punctuation look different','Check dates, reference numbers and amounts directly against the displayed original rather than relying on visual similarity.']],
workflow:'Duplicate the document, select a representative paragraph in DevLys 010 and compare the Unicode result in a Devanagari font. If the sample contains unexpected substitutions, stop and identify the original encoding.'
},
'chanakya-to-unicode':{
intro:'Chanakya uses its own legacy mapping, so text copied from a Chanakya document should not be processed with a Kruti Dev converter. The raw text can contain accented Latin letters that represent Hindi glyphs.',
examples:[['ÚUæÁSÍæÙ','राजस्थान'],['ÚUæÁSÍæÙ çßçÙØæð»','राजस्थान विनियोग']],
tips:[['Accented Latin characters appear in the input','Keep these characters exactly as copied. Removing accents or running a Latin-text cleanup before conversion may destroy the encoded Hindi.'],['Copied PDF text does not match the document','Try the original editable source. Some PDFs contain embedded subsets or character mappings that prevent recovery of the original Chanakya sequence.'],['Conjuncts or vowel signs look wrong','Check the displayed original word by word. Do not replace ambiguous characters globally until the intended text has been established.']],
workflow:'Copy a short sample from an editable Chanakya document, preserving every character. Convert it, open the result in a Unicode Hindi font and compare it with the source before processing longer text.'
},
'asees-to-unicode':{
intro:'Asees is a legacy Punjabi font encoding. Use this converter for Gurmukhi text copied from documents explicitly using Asees, not for Roman Punjabi transliteration or Shahmukhi.',
examples:[['fJ','ਇ']],
tips:[['Punjabi letters do not match the original','Check whether the selected text uses Asees or another Punjabi legacy font. Gurmukhi fonts with similar appearances can use different mappings.'],['Vowel signs appear as separate marks','Unicode Gurmukhi rendering depends on the font and shaping support. Try Raavi or Noto Sans Gurmukhi and compare the complete syllable.'],['There are English names in a Punjabi paragraph','Convert only the Asees text runs; keep English names, numbers and already-Unicode Punjabi separate and review the combined result.']],
workflow:'In your source editor, inspect the font of a Punjabi paragraph. Copy only the Asees text into the tool, then paste the result into a Unicode Gurmukhi document. Review sihari, bindi, tippi and addak wherever present.'
},
'anmol-lipi-to-unicode':{
intro:'Anmol Lipi text may appear as Latin characters when copied into an editor without that font. This tool interprets the legacy encoding and produces Unicode Gurmukhi; it does not translate Punjabi into another language.',
examples:[['gurmuKI','ਗੁਰਮੁਖੀ']],
tips:[['The input looks like a readable Roman Punjabi word','Do not assume it is transliteration. Check the original document font, because legacy Anmol Lipi character sequences can resemble Romanized Punjabi.'],['The result contains unexpected letters','Verify that the source is Anmol Lipi rather than Asees, another font, or an already-Unicode font.'],['The converted document has lost formatting','This is a plain-text tool. Reapply headings, tables, alignment and font sizes in your destination editor after checking the letters.']],
workflow:'Keep the original Anmol Lipi file. Convert a short passage, check Gurmukhi vowel signs and marks in a Unicode font, and then convert the remaining font-specific text in manageable sections.'
}
};
