# Search and Discovery Implementation

`listPublishedAwareness({ contentType, query })` and `searchGlossary(query)` search across bilingual titles, summaries, categories, and glossary terms while strictly filtering `art.status === "published"` so drafts never appear in public search or API responses.
