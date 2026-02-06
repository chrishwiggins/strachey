# Strachey Love Letter Generator

A faithful reproduction of Christopher Strachey's 1952 love letter generator.

## Historical Context

In 1952, **Christopher Strachey** wrote a program on the **Manchester Mark 1** computer that generated love letters. This was one of the first examples of computer-generated literature, predating ELIZA (1966) by 14 years.

Strachey compiled word lists from **Roget's Thesaurus** and used the computer's random number generator to select words and fill in sentence templates. The letters were signed **"M.U.C."** - Manchester University Computer.

The program demonstrates that what looks like meaningful expression can emerge from pure combinatorics - no understanding required. This is the same insight that applies to modern large language models, 70+ years later.

## How It Works

The algorithm is simple:

1. Pick random words from predefined lists (adjectives, nouns, adverbs, verbs)
2. Slot them into sentence templates: "My [adj] [noun] [adv] [verb] your [adj] [noun]."
3. Wrap with a greeting and closing
4. Sign "M.U.C."

View `strachey.js` for the complete implementation.

## Running Locally

Open `index.html` in a browser. No build step required.

## Sources

- [Matt Sephton's reconstruction](https://www.gingerbeardman.com/loveletter/)
- [Rhizome: Loveletters (1952)](https://rhizome.org/editorial/2009/jan/07/loveletters-1952-christopher-strachey/)
- [JSTOR Daily: The Love Letter Generator That Foretold ChatGPT](https://daily.jstor.org/the-love-letter-generator-that-foretold-chatgpt/)
- [Wikipedia: Strachey love letter algorithm](https://en.wikipedia.org/wiki/Strachey_love_letter_algorithm)

## License

Public domain - this is a historical reconstruction for educational purposes.
