# Translations

The site is in English and Finnish. English pages keep their URLs (`/pricing`);
Finnish ones are under `/fi` (`/fi/pricing`). Every page exists in both.

| File | What it is |
|---|---|
| `en.json` | Every English string on the site, generated from the code. Don't edit. |
| `fi.json` | The Finnish for each of them. Edit freely: fixes made here are kept. |
| `client.json` | Which strings the browser needs (generated). |
| `glossary.md` | The terms and style every translation follows. |
| `content-sources.json` | Fingerprints of the English blog, comparison and legal pages, so only changed ones are translated again (generated). |
| `../content/fi/` | The Finnish blog posts, comparison and legal pages. Edit freely. |

## When you change English copy

```sh
node scripts/i18n/extract.mjs --check        # updates en.json; lists any visible text not marked for translation
OPENAI_API_KEY=… node scripts/i18n/translate.mjs           # translates new strings into fi.json
OPENAI_API_KEY=… node scripts/i18n/translate-content.mjs   # translates new or changed content/ pages
OPENAI_API_KEY=… node scripts/i18n/review.mjs              # an editor pass: proposes fixes in messages/review.json
node scripts/i18n/review.mjs --apply                       # after you've read them and deleted the ones you don't want
```

Commit `messages/` and `content/fi/` with the change, so the Finnish can be read in the pull request.
A string without a Finnish translation shows in English, so a missed run never breaks a page.

## In the code

Strings are keyed by their English text.

- Server components: `const { t, href, localize } = await getI18n()` (`lib/i18n/server.ts`).
- Client components: `const { t, href, localize } = useI18n()` (`lib/i18n/client.tsx`); `useSitePath()` instead of `usePathname()`.
- `t("Talk to sales")` for a string, `t("{name} logo", { name })` with a value in it, `rich(t("Read the <link>guide</link>"), { link: … })` for a sentence with a link in it.
- `localize(data)` for config data: it translates the prose fields (`title`, `body`, `question`…) and points `href`s at the page in the current language.
- `href("/contact")` for internal links: `/contact` or `/fi/contact`.

## Reviewing

The Finnish was written by gpt-5.5 following `glossary.md`, then put through `review.mjs`: gpt-5.5 as a Finnish editor proposed 465 fixes. Claude Code read each one, rejected or rewrote about 30, and applied the rest. No native speaker has checked them yet. That pass removed the first draft's calques (“salattu levossa”, “suuressa mittakaavassa”), its slang (“briiffata”, “hostata”, “mockata”) and some wrong words, such as “vastaanottaja” for receptionist. The glossary's “Ei …” notes record them.

A native speaker should still read the glossary first, then the pages. To change a term everywhere, fix it in the glossary and run `review.mjs`: it proposes the change wherever the old wording appears. Don't use `--all` for that: it translates everything again from scratch, which throws away the reviewed fixes.

The Finnish legal pages say that the English version applies.
