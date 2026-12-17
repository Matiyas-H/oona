# Translations

The site is in English and Finnish. English pages keep their URLs (`/pricing`);
Finnish ones are under `/fi` (`/fi/pricing`). Every page exists in both.

All copy lives here, not in the code. The code only names it by ID:
`t("hero.voiceAiForCustomerExperience")`.

| File | What it is |
|---|---|
| `en.json` | The English for every ID. **Edit the English copy here.** |
| `fi.json` | The Finnish for the same IDs, on the same lines as in `en.json`, so the two files can be compared side by side. Edit freely. |
| `fi.lock.json` | For each ID, the English its Finnish was written from. When the English changes, the check lists the ID and `translate.mjs` updates its Finnish (generated). |
| `content/<blog\|pages>/<slug>.json` | The long pages (blog posts, comparisons, legal): each paragraph's English and Finnish as a pair. Edit the Finnish here. |
| `client.json` | Which IDs the browser needs (generated). |
| `glossary.md` | The terms and style every translation follows. |

The long pages are written in MDX in `../content/blog` and `../content/pages`, in English.
`../content/fi/` is generated from the English page and its pairs: don't edit it.

Names that read the same in every language (Omnia Voice, plan names, model and partner names) stay in the code; `scripts/i18n/check.mjs` keeps the list.

## Changing copy

```sh
# 1. Edit the English: messages/en.json, or content/<blog|pages>/*.mdx for a long page.
#    New copy: add an ID to en.json and use it in the code with t("…").
node scripts/i18n/check.mjs                                # what's missing, unused, or needs translating
OPENAI_API_KEY=… node scripts/i18n/translate.mjs           # new IDs, and IDs whose English changed
OPENAI_API_KEY=… node scripts/i18n/translate-content.mjs   # new or changed paragraphs of the long pages
node scripts/i18n/check.mjs                                # again: should say No problems
```

For an ID whose English changed, `translate.mjs` doesn't start over: it gets the old English, the old Finnish and the new English, and changes the Finnish only as much as the edit needs, so reviewed wording stays. The long pages work the same way, paragraph by paragraph.

Editor pass, any time:

```sh
OPENAI_API_KEY=… node scripts/i18n/review.mjs              # proposes fixes in messages/review.json
OPENAI_API_KEY=… node scripts/i18n/review.mjs --verify     # a second call checks each fix against the English ("check")
node scripts/i18n/review.mjs --apply                       # after you've read them and deleted the ones you don't want
```

Commit `messages/` and `content/fi/` with the change, so the Finnish can be read in the pull request.
An ID with no Finnish yet shows in English, so a missed run never breaks a page.

## In the code

- Server components: `const { t, href, localize } = await getI18n()` (`lib/i18n/server.ts`).
- Client components: `const { t, href, localize } = useI18n()` (`lib/i18n/client.tsx`); `useSitePath()` instead of `usePathname()`.
- `t("pages.contact.talkToSales")` for a piece of copy, `t("common.logo", { name })` with a value in it, `rich(t("pages.contact.ratherBuildItYourselfStart"), { link: … })` for a sentence with a link in it.
- Data (`config/`): prose fields (`title`, `body`, `question`…) hold IDs, and `localize(data)` swaps in the text and points `href`s at the page in the current language.
- `href("/contact")` for internal links: `/contact` or `/fi/contact`.
- IDs are `<page or component>.<camelCaseOfTheEnglish>`; copy used in several places is under `common`.

## Reviewing

The scripts use gpt-6.2-sol (set `I18N_MODEL` to use another model). The Finnish was first written by gpt-5.5 following `glossary.md` and then went through two editor passes with `review.mjs`:

1. gpt-5.5 proposed 465 fixes. That pass removed calques, slang and wrong words such as “vastaanottaja” for receptionist.
2. gpt-6.2-sol first revised the glossary. It found some of the first pass's bans too strict and preferred everyday terms (“siirto välipuhelulla”, “soittokampanja”, “puhetekoäly”). It then proposed 984 rewrites aimed at Finnish that reads as if it were written in Finnish. `--verify` flagged 381 of them. Most flags were the checker being very literal. About 60 were real: wrong words (“tilinumero” for account number), claims made stronger or weaker than the English, and the legal pages drifting from the English meaning.

Claude Code read the proposals in both passes, rejected or rewrote the bad ones and applied the rest.

After that, Claude Code rewrote about 270 strings by hand as Finnish copy rather than translation: the homepage, pricing, contact, and the product and use-case pages. Those strings are shorter and plainer than the model output; when `review.mjs` proposes changes to them, prefer keeping the hand-written version unless the proposal fixes a real error. No native speaker has checked any of it yet.

### Native speakers, on staging

https://staging.omnia-voice.com serves the `feat/finnish` branch. On its Finnish pages a **Review translation** button lets a reviewer click or select any text and see the English it came from, the Finnish now, and a box for how it should read and why (`components/review/translation-review.tsx`). Each suggestion is saved in the project's private Blob store and emailed to `REVIEW_NOTIFY_TO` when that is set in Vercel; **All suggestions** lists them for everyone reviewing. The tool, and its API at `/api/review`, exist only on previews and in `next dev` (`lib/review/enabled.ts`); previews also send `X-Robots-Tag: noindex`.

`node scripts/i18n/suggestions.mjs` downloads them to `messages/suggestions.json` and prints each one with its `ref`: the ID in `fi.json`, or `content/<kind>/<slug>.json#<block>` for a long page (with “a piece of it” when the reviewer picked one cell or list item of that block). Apply the accepted ones there, then run `catalog.mjs` and `check.mjs` as for any copy change.

A native speaker should still read the glossary first, then the pages. To change a term everywhere, fix it in the glossary and run `review.mjs`: it proposes the change wherever the old wording appears. 

The Finnish legal pages say that the English version applies.
