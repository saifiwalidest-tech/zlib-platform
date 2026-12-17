# Maktaba Z-Lib (`zlib-platform`)

Bilingual (Arabic RTL / English LTR) web platform built on top of the `zlib` CLI & AI Agent skill suite (`zlib`, `metadata`, `kindle`, `zlib-tui`).

## Features

- **Book Explorer (`zlib` skill):** Live search via Open Library & Google Books APIs with format filtering and matching `zlib search` CLI command generation.
- **Local EPUB Metadata Lab (`metadata` skill):** 100% client-side EPUB (`META-INF/container.xml` → `content.opf`) parser, online Open Library matching, and `zlib meta` / MCP `edit_metadata` command builder.
- **Integrated Skill Studio:** Interactive non-interactive JSON command builder (`search`, `download`, `favorites`, `history`, `profile`, `doctor`), exit code reference, and built-in `SKILL.md` viewer/downloader for `.agents/skills/`.
- **Kindle SMTP & OPDS Setup (`kindle` skill):** Environment variable & CLI generator with TLS/STARTTLS port rules and OPDS quick-start.

## Local Preview

```bash
python3 -m http.server 8000
```
