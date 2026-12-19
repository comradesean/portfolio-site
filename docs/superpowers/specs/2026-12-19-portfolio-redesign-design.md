# Portfolio redesign — factual fact-sheet theme

Date: 2026-12-19
Status: approved in conversation (chat, 2026-12-19)

## Intent

Replace the story-driven "digital archaeology" content layer with a plain, factual
voice, restructure project entries as fact sheets, and add a click-to-expand detail
view. The user rejected the previous theme ("magical story fairytale") and wants
"just the facts with a story about why they were brought back."

## Goals

- Factual voice everywhere: what it is → why it exists → how it works. No metaphors,
  no narrative arc, no invented dates or motivations.
- Card entries carry a category tag (server emulator / save-file tool / repair tool)
  and the two-part what/why description.
- Clicking a card expands it into a full-screen detail view (native `<dialog>`,
  shared-element View Transition so it grows out of the card; CSS fallback when
  unsupported or reduced motion).
- Detail view shows: what / why / how, status + stack facts, GitHub link, and a real
  README excerpt fetched from the GitHub API at build time.
- Visual shell: spike C (aurora, glass cards, spring hovers), kept quieter — the one
  deliberate interaction moment is the card expansion.

## Non-goals / anti-goals

- No per-project pages or routing (single page + dialog).
- No story framing, no "excavation/transmission/never died" language.
- No fabricated facts: shutdown claims only where verifiable from repo material.
- Spikes A/B/C are throwaway and get deleted once this lands.

## Approaches considered

1. Story-driven preservation theme (original) — rejected by user.
2. Three visual spikes (A signal console, B excavation scroll, C polish pass) — user
   preferred C; A/B share scroll machinery with the rejected framing and were dropped.
3. Fact-sheet theme modeled on cdahmedeh.net (title → one-line fact → links →
   description with background) plus minimal-portfolio consensus (design gets out of
   the way; one delightful interaction). Chosen.

## Decisions (mine, per conversation)

- Dialog-based expansion with shared-element View Transitions, not dedicated pages.
- README excerpts fetched at build time via a script into `src/data/readme-excerpts.json`;
  markdown stripped to plain text; page ships no markdown renderer.
- All styles live in `index.astro` scoped `<style>`; `global.css` left in place but
  unused by the new page.
- Facts sourced from `api.github.com/users/comradesean/repos` (fetched 2026-12-19).

## Left to the builder

- Exact category labels, excerpt length, dialog layout, and any copy polish that stays
  within the factual register.