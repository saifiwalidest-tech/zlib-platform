---
name: metadata
description: Fix the metadata of a local e-book (EPUB, FB2, DOCX, MOBI, AZW3, PDF) with zlib - read what the file holds, look the book up in online catalogues, choose which fields to take, write them and rename the file. Use for a wrong or missing title, author, ISBN, series, publisher, date, language, cover or file name. Works through the zlib MCP tools or the zlib CLI.
license: MIT
---

# E-book metadata

zlib reads and writes the metadata of a local e-book, and looks a book up in Open
Library, Google Books, Goodreads, Douban and WeRead. Searching or downloading books is the
[zlib skill](../zlib/SKILL.md); sending a file to a reader is the
[Kindle skill](../kindle/SKILL.md).

## Choose the route

- **MCP tools**, when the `zlib` MCP server is connected: `read_metadata`,
  `lookup_metadata` and `edit_metadata` (`edit_metadata` is absent on a read-only
  server). Prefer them: inputs are checked, results are structured, and
  `edit_metadata` has `dry_run`.
- **CLI**, otherwise: `zlib meta`, with the forms in the
  [CLI reference](references/cli.md). If `zlib version` fails, install it as the
  [zlib skill](../zlib/SKILL.md) describes.

Both do the same thing and read the same settings, so use either.

## Work in four steps

1. **Read the file.** `read_metadata` (CLI: `zlib meta "<file>" --json`) shows
   what the file holds, `cannot_store` (fields its format cannot hold) and the
   `query` a lookup would search for with where each part came from. A title
   marked `title_guessed` came from the file name. Show the user what is there
   before changing anything.
2. **Look the book up.** `lookup_metadata` with `file_path` (CLI:
   `zlib meta "<file>" --fetch --json`). Matches come ranked. Pass `title`,
   `authors` or `isbn` when the search read the wrong book; an ISBN finds the
   exact edition. Leave `sources` unset unless the user named a catalogue: the
   defaults follow the user's settings and the book's language, and `weread`
   sends the title to Tencent under the user's account.
3. **Choose the fields with the user.** Each match lists the fields it would
   change: what the file holds (`old`), what the match says (`new`), whether it
   fills an empty field (`fill`), and whether it is safe to take (`selected`).
   - `match: isbn` with `score: 1` is the book itself: its selected fields are
     safe to take.
   - `match: title` is a guess about the edition. Its publisher, date, language
     and identifiers carry `check edition`: confirm them before taking them.
   - An `isbn` match with a score below 1, or a field noted
     `may be another book`, is not confirmed: the ISBN belongs to a book with a
     different title. Do not take it without the user's say.
   - A field that replaces something the file already holds needs the user's
     decision; one that fills an empty field is the usual choice.
4. **Write, then check.** `edit_metadata` with `dry_run: true` first (CLI:
   field options on `zlib meta "<file>"`), show the changes, then repeat without
   `dry_run` once the user agrees. Read the file again to confirm. A field the
   format cannot store is reported as `skipped` and not written.
