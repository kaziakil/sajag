# Editorial Workflow and Permissions

`publishAwarenessArticle()` (`src/server/awareness/service.ts`) enforces `assertAdminPermission(session, "content:manage")`. Draft articles (`internal-unpublished-draft-guide`) are excluded from `listPublishedAwareness()`, `getPublishedArticleBySlug()`, `/api/v1/awareness`, and `sitemap.ts` (`tests/unit/awareness.test.ts`).
