# The POTIFY Chronicles

## Find your way in

| If you are… | Start here | Try this |
| --- | --- | --- |
| A reader | [Read Book I](BOOK-I.md) · [Free edition and soundtrack](https://potify-first-cycle.wile-e-coyot.chatgpt.site/#edition) · [Save the offline HTML reader](https://github.com/jonathanbabec5-hash/potify-chronicles/raw/refs/heads/main/public/book.html) | Bookmark [Chapter II — The First Seed](BOOK-I.md#chapter-ii). In the offline reader its bookmark is `#chapter-2`. |
| A developer | [Inspect the Book I source](src/chronicle.ts) | Follow the canonical paragraph order and section identifiers. |
| A contributor | [Review the reader test](tests/book.test.mjs) | Check that section anchors lead to the intended text. |
| An editor | [Master Reading Order](docs/MASTER-READING-ORDER.md) · [Canon Recovery Ledger](docs/CANON-RECOVERY-LEDGER.md) | Keep confirmed canon separate from unresolved titles and manuscripts. |

[Complete repository directory tree](docs/DIRECTORY.md)

## The Chronicles canon

Book I, **The First Cycle**, is the confirmed public entry point. The broader ten-book branching architecture is being recovered from approved source material. The master reading-order document distinguishes verified information from unresolved titles, branch placements, and release dates. Do not infer later-book canon from promotional titles or assistant summaries.

## A bookmark that still points to the same paragraph

The Cultivator’s Note is a deliberate threshold into Book I of The POTIFY Chronicle. A reader who leaves a thought there and follows the song ought to be able to find their way back. For the developer, that quiet promise lives in a section identifier.

The [Book I source](src/chronicle.ts) retains the paragraph sequence. The [reader check](tests/book.test.mjs) verifies that each canonical section has an anchor in the offline book. Chapters I–V are in this public edition. Later manuscripts and private branches are outside it.

[Open the free edition](https://potify-first-cycle.wile-e-coyot.chatgpt.site/#edition), return to a passage, and note the section name if the link loses your place. A precise bookmark report protects the writing without asking readers to reproduce the manuscript.

**Original Book I text, reader source and offline edition.** Give readers a clean, shareable entry to the story behind POTIFY.

### Setup and usage

Use Node.js 24 for the included checks. Use Python 3 for the local static preview.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory public
```

Read the opening pages. Open http://127.0.0.1:8000/ in a browser.

### Developer entry points

The public sampler opens the website’s Book I source as an offline edition, preserving section identifiers and paragraph order. The original React reader component is retained as implementation reference. Explore `public/`, `reference/`, `src/`, `tests/` in the full tree.

### Verification

The reader includes the full website Book I material from the original source, with a test matching the offline section anchors to the canonical text.

```sh
node --test tests/project.test.mjs
node --test tests/book.test.mjs
```

### Release scope

The public Book I website text, including Chapters I–V, is included. Unreleased Book II and private branching manuscripts remain outside the edition. The ten-book architecture and private branches are documented as unresolved planning material, not manuscript canon.

[Master reading order](docs/MASTER-READING-ORDER.md) · [Canon recovery ledger](docs/CANON-RECOVERY-LEDGER.md) · [Technical whitepaper](docs/WHITEPAPER.md) · [Marketing and sales plan](docs/MARKETING.md) · [Dated developer log](docs/BUILD-LOG.md)

Existing asset and code terms remain applicable. Public access to a recording, illustration, brand or manuscript does not itself grant commercial reuse rights.
