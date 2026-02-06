/**
 * Strachey Love Letter Generator
 *
 * A faithful reproduction of Christopher Strachey's 1952 program
 * that ran on the Manchester Mark 1 computer.
 *
 * This is one of the first examples of computer-generated literature,
 * predating ELIZA by 14 years. Strachey compiled the word lists from
 * Roget's Thesaurus.
 *
 * The letters were signed "M.U.C." - Manchester University Computer.
 *
 * Sources:
 * - https://www.gingerbeardman.com/loveletter/
 * - https://rhizome.org/editorial/2009/jan/07/loveletters-1952-christopher-strachey/
 */

// Word lists from Strachey's original program
const SALUTATION_1 = [
  'Beloved', 'Darling', 'Dear', 'Dearest', 'Fanciful', 'Honey'
];

const SALUTATION_2 = [
  'Chickpea', 'Dear', 'Duck', 'Jewel', 'Love', 'Moppet', 'Sweetheart'
];

const ADJECTIVES = [
  'affectionate', 'amorous', 'anxious', 'avid', 'beautiful',
  'breathless', 'burning', 'covetous', 'craving', 'curious',
  'eager', 'fervent', 'fondest', 'loveable', 'lovesick',
  'loving', 'passionate', 'precious', 'seductive', 'sweet',
  'sympathetic', 'tender', 'unsatisfied', 'winning', 'wistful'
];

const NOUNS = [
  'adoration', 'affection', 'ambition', 'appetite', 'ardour',
  'being', 'burning', 'charm', 'craving', 'desire',
  'devotion', 'eagerness', 'enchantment', 'enthusiasm', 'fancy',
  'fellow feeling', 'fervour', 'fondness', 'heart', 'hunger',
  'infatuation', 'little liking', 'longing', 'love', 'lust',
  'passion', 'rapture', 'sympathy', 'thirst', 'wish', 'yearning'
];

const ADVERBS = [
  'affectionately', 'ardently', 'anxiously', 'beautifully',
  'burningly', 'covetously', 'curiously', 'eagerly',
  'fervently', 'fondly', 'impatiently', 'keenly',
  'lovingly', 'passionately', 'seductively', 'tenderly', 'wistfully'
];

const VERBS = [
  'adores', 'attracts', 'clings to', 'holds dear', 'hopes for',
  'hungers for', 'likes', 'longs for', 'loves', 'lusts after',
  'pants for', 'pines for', 'sighs for', 'tempts', 'thirsts for',
  'treasures', 'yearns for', 'woos'
];

/**
 * Pick a random element from an array.
 * Uses Math.random() - Strachey used the Mark 1's random number generator.
 */
function pick(array) {
  return array[Math.floor(Math.random() * array.length)];
}

/**
 * Generate a single sentence in Strachey's style.
 * Pattern: "My [adj] [noun] [adv] [verb] your [adj] [noun]."
 */
function generateSentence() {
  return `My ${pick(ADJECTIVES)} ${pick(NOUNS)} ${pick(ADVERBS)} ${pick(VERBS)} your ${pick(ADJECTIVES)} ${pick(NOUNS)}.`;
}

/**
 * Generate a complete love letter.
 *
 * Structure:
 *   [Salutation1] [Salutation2],
 *      [3-5 sentences]
 *         Yours [adverb],
 *            M.U.C.
 */
function generateLetter() {
  const greeting = `${pick(SALUTATION_1)} ${pick(SALUTATION_2)},`;

  // Generate 3-5 sentences (random count adds variety)
  const numSentences = 3 + Math.floor(Math.random() * 3);
  const sentences = [];
  for (let i = 0; i < numSentences; i++) {
    sentences.push(generateSentence());
  }

  const closing = `Yours ${pick(ADVERBS)},`;
  const signature = 'M.U.C.';

  // Format with indentation like the original output
  return `${greeting}

   ${sentences.join('\n   ')}

      ${closing}
         ${signature}`;
}

// Export for use in index.html
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { generateLetter, generateSentence };
}
