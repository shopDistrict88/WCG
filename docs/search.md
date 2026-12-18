# Search

Public search is built in the browser from the same published records the site already renders: ventures, published journal entries, archive records, service and location pages, and public company pages. There is no second database and no external search host.

Unpublished journal drafts (`editorial-review-required`) are left out. Routes under `/os`, `/portal`, and `/hq` are not documents.

The overlay opens from the header, from the mobile menu, and with Ctrl+K or Command+K when the cursor is not in a form field. Escape closes it. `/search?q=` is a shareable results page and is marked `noindex`. Query URLs are not in the sitemap.

Ranking prefers a title, alias, or keyword over a passing mention in a paragraph. A small phrase list boosts the page a question is actually about, such as a website request to the websites service. Spelling tolerance is an edit distance of one or two against real titles and aliases, and only when the token is at least five characters. The correction is shown. It is not described as a model.

Recent queries stay in `localStorage` on that browser. Analytics events (`search_opened`, `search_submitted`, `search_no_results`, `search_result_clicked`, `search_to_project_started`) fire only when a measurement id is configured, and they do not include the query text.

Synonyms and aliases live in `src/search/synonyms.ts` and `src/search/documents.ts`. A new public venture is indexed from its record without a change to the search interface. Extra phrases are optional.

`npx tsx scripts/search-check.ts` checks representative queries.

Willa is not connected to public search. There is no administrative analytics screen, because no search log is stored on a server.
